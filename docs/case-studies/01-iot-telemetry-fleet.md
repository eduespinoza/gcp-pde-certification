---
id: iot-telemetry-fleet
title: "Case Study 1: Global IoT Telemetry & Fleet Tracking"
sidebar_label: "1. Global IoT Fleet Platform"
---

# Case Study 1: Global IoT Telemetry & Fleet Tracking

This case study analyzes a high-scale real-time Internet of Things (IoT) ingestion and analytical architecture designed for global connected vehicle fleets. It mirrors the design patterns tested in Google Cloud Professional Data Engineer scenario questions.

---

## 🏢 Business Scenario & SLAs

**Apex Logistics** operates a global commercial freight fleet consisting of **500,000 connected transport vehicles**. Each vehicle transmits GPS location, engine diagnostics, temperature metrics, and fuel consumption once every 2 seconds.

### Core Architectural Requirements & Constraints:
1. **High Ingestion Throughput**: System must ingest up to **250,000 events/second** continuously, scaling up to 500,000 events/second during peak logistics windows.
2. **Sub-10ms Operational Lookups**: Dispatch systems require sub-10ms read latency to fetch the latest 60 seconds of telemetry for any vehicle by ID.
3. **Late-Arriving & Out-of-Order Data**: Vehicles frequently pass through cellular dead zones in rural transit corridors, buffering sensor records locally and transmitting them in bursts up to **30 minutes late**.
4. **Historical Analytics & Reporting**: Business analysts require SQL access over 5 years of historical fleet records to calculate fuel efficiency, driver performance, and maintenance risk.
5. **Zero Data Loss**: Telemetry data containing corrupted or unparseable JSON packets must be quarantined immediately for inspection without stalling downstream processing.

---

## 🏗️ End-to-End Architecture Blueprint

```mermaid
graph TD
    subgraph Edge_Fleet ["Vehicles & Edge Gateways"]
        V[500,000 Connected Trucks]
    end

    subgraph Ingestion_Layer ["Ingestion Tier"]
        PS[Cloud Pub/Sub<br/>Topic: `fleet-telemetry-raw`<br/>Regional endpoint + Ordering Keys]
        DLQ_Topic[Pub/Sub DLQ Topic<br/>`fleet-telemetry-poison`]
    end

    subgraph Processing_Layer ["Stream Processing Tier"]
        DF[Cloud Dataflow<br/>Apache Beam Streaming Engine<br/>Auto-scaling 20 to 120 Workers]
        MetaGCS[("GCS Bucket: Static Fleet Metadata<br/>Truck Make, Model, Depots")]
    end

    subgraph Operational_Storage ["Operational Serving Tier (< 10ms)"]
        BT[("Cloud Bigtable<br/>SSD Cluster across 2 Zones<br/>Row Key: `prefix#truck_id#rev_ts`")]
    end

    subgraph Analytical_Storage ["Analytical Warehouse Tier"]
        BQ[("BigQuery Table: `fleet.historical_telemetry`<br/>Partitioned by DATE(event_timestamp)<br/>Clustered by depot_id, truck_id")]
    end

    subgraph Dead_Letter_Storage ["Quarantine & Audit"]
        PoisonGCS[("GCS Bucket: `gs://quarantined-payloads/`")]
    end

    V -->|TLS / MQTT Gateway| PS
    PS --> DF
    MetaGCS -. Slow-Changing Side Input .-> DF
    DF -->|High-throughput KV writes| BT
    DF -->|Streaming buffer / Storage Write API| BQ
    DF -->|Poison pill / Schema error| DLQ_Topic
    DLQ_Topic --> PoisonGCS
```

---

## 🧭 Technology Decision Rationale: Why These Services?

Exam scenario questions focus heavily on **why** a specific Google Cloud managed service is selected over alternatives.

| Pipeline Stage | Selected Technology | Alternative Rejected | Architectural Decision Rationale |
| :--- | :--- | :--- | :--- |
| **Ingestion** | **Cloud Pub/Sub** | Self-hosted Apache Kafka | Pub/Sub is fully serverless and dynamically scales to millions of QPS without partition rebalancing, node provisioning, or ZooKeeper/KRaft maintenance. |
| **Processing** | **Cloud Dataflow (Apache Beam)** | Cloud Dataproc (Spark Streaming) | Dataflow provides native support for event-time watermarking, flexible sliding/session windowing, exactly-once processing guarantees, and Liquid Shuffling without pre-allocated worker pools. |
| **Operational Storage** | **Cloud Bigtable** | Cloud SQL / Spanner | At 250,000 writes/second with sub-10ms latency SLA, relational databases (Cloud SQL) cannot handle the write IOPS without extreme cost and sharding complexity. Bigtable delivers sub-10ms key-value latency and scales throughput linearly with SSD nodes. |
| **Analytical Storage** | **BigQuery** | Bigtable for Analytics | Bigtable is optimized for point lookups and sequential range scans on row keys; running ad-hoc multi-dimensional aggregations and joins on petabytes in Bigtable causes node starvation. BigQuery separates compute from storage, allowing parallel multi-slot SQL queries at zero operational overhead. |
| **Error Handling** | **Dead Letter Queue (DLQ)** | Crashing pipeline / Dropping bad records | Dropping corrupted records violates regulatory compliance and audit requirements. Failing or restarting the Beam pipeline causes worker retry loops and massive latency backlog. Routing poison records to a DLQ isolates corrupted payloads while maintaining streaming velocity. |

---

## 🔑 Bigtable Schema & Row Key Engineering

The design of the Bigtable **Row Key** is the single most tested topic in Bigtable certification questions.

### The Problem: Monotonically Increasing Key Hotspotting
If the row key is designed as `TIMESTAMP#TRUCK_ID` (e.g. `20261121150000#TRUCK_001`), every vehicle writing at timestamp `2026-11-21 15:00:00` hits the **exact same tablet server**. One Bigtable node runs at 100% CPU while all other nodes remain completely idle.

### The Solution: Field Promotion with Reversed Timestamp
To distribute write operations evenly across all tablet servers while enabling fast range queries for the most recent readings of a given truck:

```text
Row Key Format = MOD_HASH(truck_id, 10) # truck_id # (9999999999999 - epoch_millis)
```

```
Row Key Example:
"3#TRUCK_88412#9999974268392"
```

1. **Prefix Modulo/Salt (`3#`)**: Distributes trucks evenly across internal Bigtable tablet partitions.
2. **Truck ID (`TRUCK_88412`)**: Collocates all readings for a single vehicle together.
3. **Reversed Timestamp (`9999999999999 - timestamp`)**: Bigtable sorts keys lexicographically. By subtracting epoch time from a high constant, the **newest** events sort first. Fetching the last 60 seconds of telemetry requires scanning only the first few sequential rows rather than scanning millions of past entries!

---

## 💻 Production Apache Beam Pipeline Blueprint

The streaming pipeline cleanses sensor records, enriches them with static truck metadata using a **Side Input**, handles late arrivals up to 30 minutes, and routes unparseable payloads to a Dead Letter Queue:

```python
import json
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions, StandardOptions
from apache_beam.transforms.window import FixedWindows, SlidingWindows, AfterWatermark, AfterProcessingTime, AccumulationMode

class ParseAndValidateFn(beam.DoFn):
    DEAD_LETTER_TAG = 'dead_letter'
    VALID_TAG = 'valid'

    def process(self, element):
        try:
            payload = json.loads(element.decode('utf-8'))
            if 'truck_id' not in payload or 'timestamp' not in payload:
                raise ValueError("Missing required fields")
            yield beam.pvalue.TaggedOutput(self.VALID_TAG, payload)
        except Exception as e:
            # Route unparseable poison pill to quarantine
            error_record = {
                'raw_payload': str(element),
                'error': str(e)
            }
            yield beam.pvalue.TaggedOutput(self.DEAD_LETTER_TAG, error_record)

def run():
    options = PipelineOptions()
    options.view_as(StandardOptions).streaming = True

    with beam.Pipeline(options=options) as p:
        # 1. Read static truck metadata into a Side Input (PCollectionView as Dict)
        truck_metadata = (
            p
            | "ReadTruckMetadata" >> beam.io.ReadFromText("gs://apex-config/truck_metadata.csv")
            | "ParseMetadata" >> beam.Map(lambda line: (line.split(',')[0], line.split(',')[1]))
        )
        metadata_view = beam.pvalue.AsDict(truck_metadata)

        # 2. Ingest streaming telemetry from Pub/Sub
        raw_events = (
            p
            | "IngestPubSub" >> beam.io.ReadFromPubSub(subscription="projects/apex-prod/subscriptions/telemetry-sub")
        )

        # 3. Branching: Parse & Quarantine
        parsed = raw_events | "ValidatePayload" >> beam.ParDo(ParseAndValidateFn()).with_outputs(
            ParseAndValidateFn.DEAD_LETTER_TAG,
            ParseAndValidateFn.VALID_TAG
        )

        valid_events = parsed[ParseAndValidateFn.VALID_TAG]
        dead_letter_events = parsed[ParseAndValidateFn.DEAD_LETTER_TAG]

        # 4. Route Dead Letter Queue to GCS
        (
            dead_letter_events
            | "FormatDLQ" >> beam.Map(json.dumps)
            | "WriteDLQToGCS" >> beam.io.WriteToText("gs://apex-quarantine/errors", file_name_suffix=".json")
        )

        # 5. Attach event timestamp and apply Sliding Windows with 30m allowed lateness
        windowed_events = (
            valid_events
            | "AssignTimestamps" >> beam.Map(lambda x: beam.window.TimestampedValue(x, x['timestamp']))
            | "SlidingWindowWithLateness" >> beam.WindowInto(
                SlidingWindows(size=300, period=60), # 5-min sliding window computed every 60s
                allowed_lateness=1800,               # 30 minutes of late arrival tolerance
                accumulation_mode=AccumulationMode.ACCUMULATING
            )
        )

        # 6. Write real-time key-value points to Cloud Bigtable
        # (Bigtable I/O transform mapping key to Mod#TruckId#RevTs)
        
        # 7. Write clean analytics dataset directly to BigQuery Storage Write API
        (
            valid_events
            | "WriteToBigQuery" >> beam.io.WriteToBigQuery(
                table='apex-prod:fleet.historical_telemetry',
                schema='truck_id:STRING, event_timestamp:TIMESTAMP, speed_mph:FLOAT, engine_temp:FLOAT, latitude:FLOAT, longitude:FLOAT',
                write_disposition=beam.io.BigQueryDisposition.WRITE_APPEND,
                create_disposition=beam.io.BigQueryDisposition.CREATE_IF_NEEDED
            )
        )

if __name__ == '__main__':
    run()
```

---

## 🎯 Case Study Exam Scenarios

<Quiz
  id="cs1-q1"
  domain="Domain 2: Ingesting and Processing Data"
  question="Apex Logistics observes that during sudden cellular reconnects, tens of thousands of delayed sensor records arrive from trucks 20 minutes after their original event timestamps. The monitoring dashboard requires 5-minute aggregations emitted every 1 minute. How should the team configure Dataflow windowing and triggers to ensure historical aggregations incorporate these delayed records without losing intermediate window calculations?"
  options={[
    "A. Use Tumbling Windows of 5 minutes with a processing-time trigger and an allowed lateness of 0 seconds.",
    "B. Use Sliding Windows of 5-minute duration with a 1-minute slide, event-time watermarking, an allowed lateness of at least 25 minutes, and Accumulation mode.",
    "C. Use Session Windows with a 30-minute gap duration and Discarding mode.",
    "D. Use a Global Window with a count-based trigger firing after every 500 elements."
  ]}
  correctAnswer="B"
  explanation="Sliding windows (5-minute size, 1-minute period) fulfill the 5-minute metric every 1-minute requirement. Event-time watermarking ensures calculations track the actual time when the truck recorded the sensor value, not when the cell network delivered it. An allowed lateness of >= 25 minutes ensures records arriving 20 minutes late are not discarded. Accumulation mode re-emits updated metrics for previously closed windows as late records arrive."
  distractors={{
    A: "Processing-time triggers evaluate records based on the clock time of the Dataflow worker VM, not when the physical event occurred. Zero allowed lateness drops all records arriving late.",
    C: "Session windows group events separated by inactivity gaps; they do not emit regular 1-minute sliding interval aggregates.",
    D: "Count-based triggers in a global window produce non-deterministic temporal metrics unrelated to time intervals, making time-series aggregations invalid."
  }}
/>

<Quiz
  id="cs1-q2"
  domain="Domain 3: Storing Data"
  question="The dispatch operations team reports that Cloud Bigtable CPU utilization on one node spikes to 100% whenever trucks start their morning shifts at 08:00 AM, while the remaining 9 nodes remain idle at under 10% CPU. The current Bigtable row key is structured as: `YYYYMMDDHHMMSS#TRUCK_ID`. What structural schema modification solves this bottleneck?"
  options={[
    "A. Switch the Bigtable cluster storage from SSD to HDD to absorb sequential write bursts.",
    "B. Redesign the row key by prefixing it with a hash or modulo of the truck ID: `MOD_HASH(TRUCK_ID, 10)#TRUCK_ID#REVERSED_TIMESTAMP`.",
    "C. Double the number of Bigtable nodes from 10 to 20 without altering the row key.",
    "D. Change the primary key to a monotonically increasing integer auto-increment sequence."
  ]}
  correctAnswer="B"
  explanation="Monotonically increasing keys (such as timestamps starting with YYYYMMDD...) sort adjacently in Bigtable's lexicographical order, concentrating all write traffic on a single tablet server (hotspotting). Prepending a hash or modulo of the truck ID uniformly distributes incoming writes across all tablet nodes in the cluster. Appending a reversed timestamp allows reverse-chronological sequential range scans for the newest records."
  distractors={{
    A: "HDD storage provides significantly lower IOPS than SSD and does nothing to solve the tablet server hotspotting problem.",
    C: "Adding nodes does not solve hotspotting because all sequential keys will still map to the single tablet server hosting that specific timestamp range.",
    D: "Auto-incrementing integers are monotonically increasing and worsen the exact same hotspotting defect."
  }}
/>
