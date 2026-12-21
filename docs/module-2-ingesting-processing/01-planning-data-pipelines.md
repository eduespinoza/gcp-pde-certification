---
id: planning-data-pipelines
title: 2.1 Planning Data Pipelines
sidebar_label: 2.1 Pipeline Planning
---

# 2.1 Planning Data Pipelines

Planning a scalable data pipeline requires aligning data sources, sinks, compute engines, and secure networking infrastructure to meet throughput and latency objectives while keeping costs predictable.

---

## 🚰 Sources and Sinks Architecture

A data pipeline connects upstream producer systems (sources) to downstream analytical, operational, or machine learning repositories (sinks).

```mermaid
graph LR
    subgraph Sources ["Sources"]
        IoT[IoT / Mobile Telemetry]
        DB[("Cloud SQL / AlloyDB")]
        Logs[App Logs / Syslog]
        Files[CSV / Parquet in GCS]
    end

    subgraph Ingestion_Processing ["Ingestion & Processing"]
        PubSub[Cloud Pub/Sub / Kafka]
        Dataflow[Cloud Dataflow Engine]
        Dataproc[Cloud Dataproc / Spark]
    end

    subgraph Sinks ["Sinks"]
        BQ[("BigQuery: Data Warehouse")]
        BT[("Cloud Bigtable: Fast KV / Time Series")]
        GCS_Sink[("GCS Data Lake")]
        Vertex[Vertex AI Feature Store]
    end

    IoT --> PubSub
    Logs --> PubSub
    DB --> Dataflow
    Files --> Dataproc
    PubSub --> Dataflow
    Dataflow --> BQ
    Dataflow --> BT
    Dataflow --> GCS_Sink
    Dataproc --> BQ
    Dataflow --> Vertex
```

### Source & Sink Selection Matrix

| Source / Sink Pattern | Recommended Technology | Processing Mode | Characteristics |
| :--- | :--- | :--- | :--- |
| **High-volume event streaming** | Cloud Pub/Sub → Dataflow → Bigtable / BigQuery | Real-time Streaming | Sub-second latency, horizontal auto-scaling, millions of messages/sec |
| **Microservices Messaging (FIFO)** | Pub/Sub with Ordering Keys → Dataflow | Streaming | Guarantees ordered processing per key while scaling horizontally |
| **Transactional Database CDC** | Datastream → BigQuery / GCS | Continuous / Micro-batch | Log-based Change Data Capture with minimal database overhead |
| **Bulk Analytical Exports** | BigQuery → Cloud Storage | Batch Export | Native `EXPORT DATA` supporting Parquet, CSV, and JSON |
| **High-throughput Key-Value Lookups** | Dataflow → Cloud Bigtable | Streaming / Batch | Write throughput scaling linearly with cluster node count |

---

## 🔄 ETL vs. ELT: When to Choose Which?

The debate between Extract-Transform-Load (ETL) and Extract-Load-Transform (ELT) is a classic exam topic.

```mermaid
graph TD
    subgraph ETL_Paradigm ["ETL Paradigm"]
        E1[Extract Source] --> T1[Transform in Dataflow / Dataproc Compute]
        T1 --> L1[Load Clean Structured Data into BigQuery]
    end

    subgraph ELT_Paradigm ["ELT Paradigm"]
        E2[Extract Source] --> L2[Load Raw Data directly into BigQuery Staging]
        L2 --> T2[Transform in-place using BigQuery SQL / Dataform]
    end
```

### Decision Framework:

| Criteria | Choose ETL (Dataflow / Dataproc) | Choose ELT (BigQuery / Dataform) |
| :--- | :--- | :--- |
| **Data Cleanliness & Privacy** | Strict compliance: PII must be masked or tokenized **before** entering data storage. | PII can be safely stored in restricted raw datasets and masked at view time. |
| **Processing Paradigm** | Streaming events requiring sub-second windowing and enrichment. | Scheduled batch transformations of tabular or semi-structured data. |
| **Transformation Complexity** | Complex non-SQL logic (e.g. computer vision inference, custom Java/Python libraries). | SQL-friendly transformations, aggregations, joins, and window functions. |
| **Cost & Operational Simplicity** | Requires maintaining pipeline jobs and worker capacity. | Serverless; leverages BigQuery's petabyte-scale slot query engine. |

---

## 🌐 Secure Pipeline Networking Fundamentals

Google Cloud data processing workers (Dataflow worker VMs, Dataproc cluster instances, Cloud Composer worker pods) run within a Virtual Private Cloud (VPC). Securing their communication without exposing pipelines to the public internet is essential.

```mermaid
graph TD
    subgraph VPC_Network_Customer_Private_VPC ["VPC Network [Customer Private VPC]"]
        subgraph Private_Subnet_Subnet_without_External_IPs ["Private Subnet [Subnet without External IPs]"]
            DF_Worker[Dataflow Worker VM]
            DP_Worker[Dataproc Worker VM]
        end
        PGA[Private Google Access: Enabled]
    end

    subgraph Google_APIs_Services ["Google APIs & Services"]
        GCS[("Cloud Storage")]
        BQ[("BigQuery")]
        PS[Cloud Pub/Sub]
        KMS[Cloud KMS]
    end

    DF_Worker -->|Internal IP Only| PGA
    DP_Worker -->|Internal IP Only| PGA
    PGA -->|Google Private Fiber| GCS
    PGA -->|Google Private Fiber| BQ
    PGA -->|Google Private Fiber| PS
    PGA -->|Google Private Fiber| KMS
```

### Critical Networking Concepts Tested on the Exam:

1. **Private Google Access (PGA)**:
   - When Dataflow or Dataproc workers are launched without external (public) IP addresses for security compliance, PGA **must be enabled on the subnet**.
   - Enables instances with private RFC 1918 IPs to reach Google Cloud APIs and storage services over internal Google network routing.
2. **Disable Public IPs (`--no-use-public-ips`)**:
   - Google best practice: Always pass the `--no-use-public-ips` flag when submitting Dataflow jobs to adhere to enterprise security guidelines.
3. **Private Service Connect (PSC)**:
   - Allows private, secure communication between consumer VPCs and managed producer services (or SaaS platforms) via private endpoints without VPC peering.
4. **VPC Service Controls (VPC-SC)**:
   - Creates a cryptographic perimeter around GCP services (BigQuery, GCS, Cloud KMS) to prevent data exfiltration, even by authorized users with valid IAM credentials.

---

## 🔒 In-Flight and At-Rest Encryption Standards

- **In-Flight Encryption**: All network traffic between Google Cloud facilities, instances, and Google APIs is automatically encrypted using **TLS 1.3** and Google's internal ALTS (Application Layer Transport Security).
- **At-Rest Encryption**: Handled via default keys or **CMEK (Customer-Managed Encryption Keys)** via Cloud KMS. For Dataflow and Dataproc, workers can use CMEK to encrypt pipeline scratch disks, intermediate shuffle state, and persistent disks.

---

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m2-l1-q1"
  domain="Domain 2: Ingesting & Processing"
  question="Your organization enforces a strict enterprise security rule: No compute instances or worker virtual machines may have external (public) IP addresses, and data flowing into Google Cloud must never traverse the public internet. You are configuring a Cloud Dataflow pipeline with '--no-use-public-ips' to read files from Cloud Storage, transform them, and load them into BigQuery. When you submit the pipeline job, the Dataflow workers fail to communicate with Cloud Storage and BigQuery, and the job aborts. What configuration change must you implement?"
  options={[
    "A. Grant the Dataflow worker service account roles/owner on the project.",
    "B. Attach a Cloud NAT gateway to the VPC and assign static public IP addresses to the NAT router.",
    "C. Enable Private Google Access on the subnet where the Dataflow worker instances are provisioned.",
    "D. Provision a Cloud VPN tunnel between the Dataflow workers and the BigQuery API endpoint."
  ]}
  correctAnswer="C"
  explanation="When Dataflow worker VMs are provisioned without public IP addresses (via '--no-use-public-ips'), they cannot resolve or reach Google APIs (like Cloud Storage, BigQuery, or Cloud KMS) unless Private Google Access is enabled on their subnet. Enabling Private Google Access routes API traffic through Google's internal private network backbone without requiring public IPs or NAT."
  distractors={{
    A: "IAM roles do not resolve network routing bottlenecks; without Private Google Access, VM network packets cannot reach Google API endpoints.",
    B: "Cloud NAT provides access to external internet sites, which is unnecessary for reaching internal Google APIs and violates corporate directives.",
    D: "Cloud VPN connects on-premises environments to GCP VPCs, not internal worker VMs to Google API endpoints."
  }}
/>

<Quiz
  id="m2-l1-q2"
  domain="Domain 2: Ingesting & Processing"
  question="A mobile telemetry company ingests 200,000 JSON messages per second via Cloud Pub/Sub. The data team wants to store these raw messages directly into a BigQuery table with minimal latency. No data transformation, enrichment, or filtering is needed prior to storage. What is the most cost-effective and operationally simple ingestion pattern?"
  options={[
    "A. Create a BigQuery Subscription directly on the Pub/Sub topic.",
    "B. Deploy an Apache Beam streaming pipeline on Cloud Dataflow.",
    "C. Write a Python script on Compute Engine that consumes messages and executes batch SQL INSERT statements.",
    "D. Deploy a 5-node persistent Cloud Dataproc Spark Streaming cluster."
  ]}
  correctAnswer="A"
  explanation="Pub/Sub BigQuery Subscriptions stream messages directly from Pub/Sub into designated BigQuery tables without requiring an intermediate Dataflow pipeline or Compute Engine instance, minimizing operational overhead and ingestion costs."
  distractors={{
    B: "A Dataflow pipeline introduces additional compute worker VM costs when no transformation logic is required.",
    C: "Compute Engine VMs require manual OS management, failure recovery scripts, and hit BigQuery quota limits.",
    D: "A persistent Dataproc cluster incurs continuous idle VM costs and requires cluster sizing."
  }}
/>

<Quiz
  id="m2-l1-q3"
  domain="Domain 2: Ingesting & Processing"
  question="An infrastructure architect needs to design a high-throughput event streaming pipeline for 10 million continuous daily events. The primary business constraint is to minimize cloud messaging costs by up to 80%, and the team is willing to pre-allocate storage and throughput per zone. Which messaging service should be selected?"
  options={[
    "A. Pub/Sub Lite",
    "B. Standard Cloud Pub/Sub",
    "C. Cloud Tasks",
    "D. Firestore Realtime Listeners"
  ]}
  correctAnswer="A"
  explanation="Pub/Sub Lite offers significant cost savings (up to 80%) for high-volume, predictable streaming workloads where the data engineering team can pre-provision zonal storage capacity and partition throughput."
  distractors={{
    B: "Standard Pub/Sub is fully serverless with dynamic autoscaling, but costs more than Pub/Sub Lite for high-volume steady streams.",
    C: "Cloud Tasks is designed for asynchronous task execution rate-limiting and microservice dispatch, not high-throughput event streaming.",
    D: "Firestore listeners are designed for client-side mobile document synchronization, not high-scale enterprise stream ingestion."
  }}
/>
