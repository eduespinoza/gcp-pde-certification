---
id: building-pipelines
title: 2.2 Building the Pipelines
sidebar_label: 2.2 Building Pipelines
---

# 2.2 Building Pipelines

Transforming raw streams and batches into clean, enriched datasets is the core responsibility of a Google Cloud Data Engineer. This lesson covers service selection, the Apache Beam programming model, streaming window mechanics, and AI data enrichment.

---

## ⚙️ Service Selection: Dataflow vs. Dataproc vs. Cloud Data Fusion vs. BigQuery

A common exam challenge is determining whether to use Cloud Dataflow, Cloud Dataproc, Cloud Data Fusion, or native BigQuery for pipeline execution.

```mermaid
graph TD
    Start[Data Pipeline Decision] --> Q1{Is there existing Apache Spark / Hadoop code?}
    Q1 -->|Yes, lift & shift existing code/jobs| DP[Cloud Dataproc]
    Q1 -->|No, greenfield development| Q2{Preferred pipeline interface?}
    
    Q2 -->|Visual drag-and-drop / No-code ETL| CDF[Cloud Data Fusion]
    Q2 -->|SQL-only transformations on warehouse data| BQ[BigQuery / Dataform]
    Q2 -->|Code: Python / Java / Go with unified batch & stream| DF[Cloud Dataflow / Apache Beam]
```

### Comprehensive Comparison Matrix

| Feature | Cloud Dataflow | Cloud Dataproc | Cloud Data Fusion | BigQuery |
| :--- | :--- | :--- | :--- | :--- |
| **Underlying Engine** | Apache Beam execution engine | Apache Spark, Hadoop, Hive, Presto, Flink | CDAP on Dataproc | Google Dremel SQL engine |
| **Serverless?** | **Yes**: Fully serverless, dynamic autoscaling, worker rebalancing | Optional: Dataproc Serverless or managed cluster VMs | Managed UI, provisions Dataproc clusters behind scenes | **Yes**: Serverless slot allocation |
| **Streaming Support** | Sub-second latency, unified batch/streaming semantics | Spark Structured Streaming (micro-batch) | Real-time pipelines via Spark Streaming | Streaming inserts / BigQuery Storage Write API |
| **Scaling Mechanism** | Horizontal auto-scaling of worker VMs + Liquid Shuffling | Auto-scaling policies on Dataproc worker nodes | Dataproc worker scaling | Dynamic slot allocation |
| **Operational Effort** | **Zero infrastructure management** | Requires cluster sizing, init actions, OS/package maintenance | Low to medium | **Zero infrastructure management** |
| **Primary Sweet Spot** | Unified batch & streaming pipelines with complex windowing | Migrating existing Spark/Hadoop applications with minimal code rewrites | Enterprise GUI-driven ETL integration | Analytical SQL aggregations, joins, and feature preparation |

---

## 🌊 Apache Beam & Dataflow Concepts

The Apache Beam programming model defines four fundamental primitives:

```mermaid
flowchart LR
    PCollection1[PCollection: Raw Input] -->|PTransform: Filter / Map| PCollection2[PCollection: Filtered]
    PCollection2 -->|ParDo DoFn: Process & Enrich| PCollection3[PCollection: Enriched]
    PCollection3 -->|PTransform: GroupByKey| PCollection4[PCollection: Aggregated]
    PCollection4 -->|WriteToBigQuery Sink| BQ[("BigQuery Table")]
```

### Core Primitives:
1. **Pipeline**: Encapsulates the entire DAG of data processing operations.
2. **PCollection**: Represents a distributed, multi-element dataset (can be bounded for batch or unbounded for streaming). Immutable.
3. **PTransform**: An operation that takes one or more PCollections as input and produces one or more output PCollections.
4. **ParDo / DoFn**: The core parallel processing transform. Similar to `map` and `flat_map`. Each worker receives elements and yields zero or more outputs.

### Python Apache Beam Pipeline Example:
```python
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions, StandardOptions

options = PipelineOptions()
options.view_as(StandardOptions).streaming = True

with beam.Pipeline(options=options) as p:
    (
        p
        | "ReadFromPubSub" >> beam.io.ReadFromPubSub(subscription="projects/my-proj/subscriptions/events-sub")
        | "ParseJSON" >> beam.Map(json.loads)
        | "FilterHighValue" >> beam.Filter(lambda x: x['amount'] > 100)
        | "AddTimestamp" >> beam.Map(lambda x: beam.window.TimestampedValue(x, x['timestamp']))
        | "WindowIntoHours" >> beam.WindowInto(beam.window.FixedWindows(3600))
        | "SumPerUser" >> beam.CombinePerKey(sum)
        | "WriteToBigQuery" >> beam.io.WriteToBigQuery(
            table='my-proj:analytics.hourly_user_totals',
            schema='user_id:STRING, total:FLOAT',
            write_disposition=beam.io.BigQueryDisposition.WRITE_APPEND
        )
    )
```

---

## ⏱️ Streaming Mechanics: Windowing, Watermarks, and Triggers

Streaming pipelines process unbounded data. To perform aggregations (e.g. calculating counts or averages), data must be grouped into finite temporal chunks.

### 1. Types of Windows

```mermaid
graph TD
    subgraph Fixed_Windows_Tumbling ["Fixed Windows / Tumbling"]
        W1[Window 1: 00:00 - 00:10]
        W2[Window 2: 00:10 - 00:20]
        W3[Window 3: 00:20 - 00:30]
        W1 -. Non-overlapping .-> W2 -. Non-overlapping .-> W3
    end

    subgraph Sliding_Windows_Hopping ["Sliding Windows / Hopping"]
        S1[Window A: 00:00 - 00:15]
        S2[Window B: 00:05 - 00:20]
        S3[Window C: 00:10 - 00:25]
        S1 === S2 === S3
    end

    subgraph Session_Windows ["Session Windows"]
        U1[User 1: Active 00:01, 00:04, 00:06 -> Session 1]
        U1_Gap[Gap > 30 min inactivity]
        U1_S2[User 1: Active 00:45 -> Session 2]
    end
```

- **Fixed (Tumbling) Windows**: Discrete, uniform, non-overlapping time intervals (e.g., every 5 minutes). Every element belongs to exactly one window.
- **Sliding (Hopping) Windows**: Overlapping time intervals defined by a duration and a slide frequency (e.g., 10-minute window sliding every 2 minutes). An element belongs to multiple windows.
- **Session Windows**: Dynamic intervals grouped by a period of user inactivity (gap duration). Highly effective for website user journey tracking.

### 2. Event Time vs. Processing Time
- **Event Time**: The instant the event physically occurred at the source device/app (embedded inside the record payload).
- **Processing Time**: The wall-clock time when the Dataflow pipeline worker receives and processes the record.

### 3. Watermarks & Late-Arriving Data
Network latency or mobile disconnections cause records to arrive out of order.
- **Watermark**: The system's notion of when all data up to a certain event time has arrived.
- **Allowed Lateness**: Specifies how long the pipeline should wait for delayed data after the watermark passes a window's end.
- **Triggers**: Determine when the window's accumulated computation is emitted (e.g., emit early estimates, emit at the watermark, or emit updates for late data).

```mermaid
sequenceDiagram
    autonumber
    participant Event as Device Event
    participant PubSub as Cloud Pub/Sub
    participant DF as Dataflow Window
    participant Sink as BigQuery Output

    Event->>PubSub: Generates event at 12:01 (Event Time)
    Note over PubSub: Delayed in network transit
    PubSub->>DF: Delivered to Dataflow at 12:08 (Processing Time)
    Note over DF: Window is 12:00-12:05.<br/>Watermark is at 12:06.<br/>Record is LATE!
    alt If Allowed Lateness >= 5 minutes
        DF->>Sink: Triggers updated aggregation for 12:00-12:05 window
    else If Allowed Lateness exceeded
        DF->>Sink: Dropped or routed to Dead-Letter Topic
    end
```

---

## 🤖 AI Data Enrichment in Pipelines

Modern data engineering pipelines incorporate machine learning enrichment directly into the ingestion stream:

1. **BigQuery ML SQL Enrichment**:
   - Call Gemini or text-bison models directly from SQL using `ML.GENERATE_TEXT`:
   ```sql
   SELECT
     review_id,
     ml_generate_text_result['predictions'][0]['content'] AS sentiment_analysis
   FROM
     ML.GENERATE_TEXT(
       MODEL `my_project.ml_models.gemini_pro`,
       TABLE `my_project.raw_data.customer_reviews`,
       STRUCT(
         'Classify the sentiment of this review as POSITIVE, NEGATIVE, or NEUTRAL:' AS prompt,
         0.2 AS temperature
       )
     );
   ```

2. **Dataflow with Vertex AI Endpoints**:
   - Use Beam's `RunInference` transform to run model predictions against models hosted on **Vertex AI Endpoints** or embedded PyTorch/TensorFlow models with automatic batching and GPU acceleration.

---

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m2-l2-q1"
  domain="Domain 2: Ingesting & Processing"
  question="A ride-sharing application streams GPS location events from millions of driver mobile devices into Cloud Pub/Sub. The data engineering team must calculate the average driver speed over 10-minute intervals evaluated every 2 minutes. Because mobile phones regularly enter tunnels and lose cellular connectivity, GPS data packets frequently arrive up to 15 minutes late. The business intelligence team requires accurate aggregate statistics, and late-arriving points must update the corresponding historical averages. How should you design the Dataflow pipeline windowing and triggering logic?"
  options={[
    "A. Use Fixed (Tumbling) windows of 10 minutes with processing-time triggers and zero allowed lateness.",
    "B. Use Sliding windows of 10-minute duration with a 2-minute slide period, event-time watermarking, and an allowed lateness of at least 15 minutes with accumulation mode.",
    "C. Use Session windows with a 15-minute gap duration and write outputs directly to Cloud Storage.",
    "D. Ingest data directly into BigQuery via batch streaming inserts and run a cron query every 2 minutes."
  ]}
  correctAnswer="B"
  explanation="Evaluating 10-minute intervals every 2 minutes requires a Sliding (Hopping) window. Mobile devices traversing dead zones generate late data in event time; pairing event-time watermarking with an allowed lateness of 15+ minutes and Accumulation mode ensures late records update historical averages."
  distractors={{
    A: "Fixed windows do not overlap and cannot compute 2-minute sliding averages. Processing-time triggers ignore the actual time of event generation.",
    C: "Session windows group by periods of activity separated by gaps; they do not calculate periodic sliding interval averages.",
    D: "Batch streaming inserts followed by cron queries create heavy query slot contention and cannot handle event-time watermarking."
  }}
/>

<Quiz
  id="m2-l2-q2"
  domain="Domain 2: Ingesting & Processing"
  question="A data engineer needs to deploy a bug fix to the parsing logic of an active, production Apache Beam streaming pipeline running on Cloud Dataflow. The pipeline maintains hours of accumulated windowed state and unacknowledged messages. What deployment strategy applies the code fix without losing in-flight state or dropping incoming Pub/Sub messages?"
  options={[
    "A. Deploy the updated pipeline with the '--update' pipeline option, ensuring the Job Name and transform names match the running job.",
    "B. Cancel the active pipeline job from the Cloud Console and deploy the replacement job immediately.",
    "C. Drain the active pipeline and purge the Pub/Sub subscription.",
    "D. Delete the Dataflow worker Compute Engine VMs in the cloud console."
  ]}
  correctAnswer="A"
  explanation="Dataflow supports in-place job updates via `--update`. Dataflow validates DAG compatibility and safely carries forward in-flight messages and buffered window state to the new pipeline version without downtime or data loss."
  distractors={{
    B: "Canceling a job immediately halts workers and permanently discards buffered in-flight state.",
    C: "Purging the Pub/Sub subscription permanently destroys unacknowledged messages.",
    D: "Terminating worker VMs triggers Dataflow's self-healing autoscaling to recreate VMs, disrupting the pipeline without updating the code."
  }}
/>

<Quiz
  id="m2-l2-q3"
  domain="Domain 2: Ingesting & Processing"
  question="An Apache Beam streaming pipeline processes 50,000 transactions per second. For each transaction, the pipeline must lookup customer loyalty tier information stored in a slow-changing table in Cloud Storage. Querying an external database inside the DoFn causes extreme worker throttling. How should this lookup be architected?"
  options={[
    "A. Pass the loyalty tier dataset into the ParDo transform as a Beam Side Input (PCollectionView as a Dict).",
    "B. Increase the JDBC connection pool size on the database to 100,000 connections.",
    "C. Write all transactions to worker local SSD disks.",
    "D. Hardcode customer records in the Python source script."
  ]}
  correctAnswer="A"
  explanation="Beam Side Inputs allow streaming transforms to access auxiliary, slow-changing reference data. The side input data is broadcast and cached across workers, eliminating millions of external network round-trips."
  distractors={{
    B: "Opening tens of thousands of database connections from autoscaling worker VMs exhausts database memory and causes database crashes.",
    C: "Worker local disks are ephemeral, isolated to single VMs, and not shared across workers.",
    D: "Hardcoding records in source code requires full redeployments whenever customer loyalty tiers update."
  }}
/>
