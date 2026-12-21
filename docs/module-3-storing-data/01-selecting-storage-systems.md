---
id: selecting-storage-systems
title: 3.1 Selecting Storage Systems
sidebar_label: 3.1 Storage Selection Matrix
---

# 3.1 Selecting Storage Systems

Choosing the optimal Google Cloud storage technology is one of the most heavily tested domains on the Professional Data Engineer exam. This lesson equips you with an exhaustive evaluation matrix, access pattern taxonomy, and storage lifecycle management strategies.

---

## 🗄️ Master Storage Selection Decision Tree

```mermaid
graph TD
    Start[Data Storage Selection] --> Structured{Data Format?}
    
    Structured -->|Unstructured: Images, Videos, CSV, Parquet, Backups| GCS[Cloud Storage: GCS]
    
    Structured -->|Key-Value In-Memory Cache: < 1ms latency| Memo[Cloud Memorystore: Redis / Memcached]
    
    Structured -->|Document / Hierarchical JSON / Mobile Offline Sync| FS[Cloud Firestore]
    
    Structured -->|Massive Write Throughput / Low Latency KV / Time Series| BT[Cloud Bigtable]

    Structured -->|Relational OLTP / Strict ACID| Relational{Global Scale or Standard?}
    Relational -->|Global / Multi-region / > 64TB / 99.999% SLA| Spanner[Cloud Spanner]
    Relational -->|Standard RDBMS <= 64TB: MySQL, Postgres, SQL Server| CloudSQL[Cloud SQL / AlloyDB]

    Structured -->|Analytical OLAP / Data Warehouse / Petabyte SQL| BQ[BigQuery / BigLake]
```

---

## 📊 Comprehensive Storage Comparison Matrix

| Storage Service | Type / Paradigm | Latency | Max Capacity | Consistency | Primary Exam Triggers & Keywords |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BigQuery** | Serverless Columnar Data Warehouse (OLAP) | Seconds to Sub-seconds | Unlimited (Petabytes / Exabytes) | Strong | Complex SQL analytics, aggregations, data warehousing, BI Engine, BigQuery ML. |
| **Cloud Bigtable** | Wide-column NoSQL Key-Value Store | Sub-10ms (1-5ms typical) | Petabytes (scales linearly per node) | Single-row atomic; Eventual across clusters | High-throughput writes (> 100K QPS), time-series, IoT telemetry, AdTech, financial tickers. Row-key design is critical. |
| **Cloud Spanner** | Globally Distributed Relational Database (OLTP) | Low milliseconds (10-20ms) | Unlimited (horizontal scaling) | **External Consistency** (TrueTime) | Global ACID transactions, inventory management across regions, 99.999% SLA, relational schema at massive scale. |
| **Cloud SQL** | Managed RDBMS (MySQL, PostgreSQL, SQL Server) | Low milliseconds | 64 TB per instance | Strong | Standard relational web applications, legacy ERP/CRM migration, regional ACID transactions up to 64TB. |
| **AlloyDB for PostgreSQL** | High-performance enterprise PostgreSQL | Low milliseconds | Hundreds of Terabytes | Strong | High-performance transactional workloads, up to 4x faster than standard PostgreSQL, AI vector search integration (`pgvector`). |
| **Cloud Firestore** | Serverless NoSQL Document Store | Low milliseconds | Scales horizontally | Strong (documents) | Mobile apps, web clients, user profiles, shopping carts, offline device synchronization. |
| **Cloud Storage (GCS)** | Object Storage (Unstructured/Blobs) | Milliseconds to Seconds | Unlimited | Strong read-after-write & metadata | Staging raw files, data lake storage, backups, disaster recovery archives, media assets. |
| **Cloud Memorystore** | Managed In-Memory Cache (Redis / Memcached) | **Sub-millisecond** | Up to hundreds of GBs | In-memory | Session state, gaming leaderboards, low-latency caching layer in front of relational databases. |

---

## ⏳ Data Lifecycle Management

Managing storage tiers and automatic deletion is vital for cost governance.

### 1. Cloud Storage (GCS) Storage Classes & Lifecycle Rules

```mermaid
graph LR
    Standard[Standard Storage<br/>Frequent Access] -->|30 Days No Access| Nearline[Nearline Storage<br/>Accessed < 1x/month]
    Nearline -->|90 Days No Access| Coldline[Coldline Storage<br/>Accessed < 1x/quarter]
    Coldline -->|365 Days No Access| Archive[Archive Storage<br/>Accessed < 1x/year]
    Archive -->|7 Years| Delete[Permanent Deletion]
```

#### GCS Lifecycle Configuration (JSON):
```json
{
  "rule": [
    {
      "action": {"type": "SetStorageClass", "storageClass": "NEARLINE"},
      "condition": {"age": 30, "matchesPrefix": ["logs/"]}
    },
    {
      "action": {"type": "SetStorageClass", "storageClass": "ARCHIVE"},
      "condition": {"age": 90}
    },
    {
      "action": {"type": "Delete"},
      "condition": {"age": 365}
    }
  ]
}
```

### 2. BigQuery Table & Partition Expiration
- Set **default partition expiration** at the dataset or table level:
  ```sql
  CREATE TABLE `analytics.audit_events`
  (
    event_id STRING,
    event_timestamp TIMESTAMP
  )
  PARTITION BY DATE(event_timestamp)
  OPTIONS(
    partition_expiration_days = 90
  );
  ```
  Partitions older than 90 days are automatically purged without incurring manual deletion operations.

### 3. Cloud Bigtable Garbage Collection (GC) Policies
Bigtable maintains multiple versions of cell data. GC policies dictate automatic pruning:
- **Max Versions**: Retain only the latest $N$ versions (e.g. keep the 3 most recent GPS pings).
- **Max Age (TTL)**: Retain cells only for a specific duration (e.g. delete records older than 30 days).
- **Compound Rules**: Union (`OR`) or Intersection (`AND`) of Age and Versions.

---

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m3-l1-q1"
  domain="Domain 3: Storing Data"
  question="A connected autonomous vehicle manufacturer receives telemetry from 500,000 vehicles every second. Each vehicle transmits GPS location, speed, engine temperature, and diagnostic codes. The ingest system must support over 1,500,000 write operations per second with sub-10ms latency. Analytics engineers periodically query the most recent 24 hours of data for individual vehicle VINs. The data architecture must scale horizontally by adding nodes as the vehicle fleet expands. Which Google Cloud service should the data engineer choose for storing this real-time telemetry?"
  options={[
    "A. Cloud Spanner with a multi-region configuration.",
    "B. Cloud SQL for PostgreSQL configured with 10 read replicas.",
    "C. Cloud Bigtable with an optimized row key prefixing with vehicle VIN and reversed timestamp.",
    "D. Cloud Firestore in Datastore mode."
  ]}
  correctAnswer="C"
  explanation="Cloud Bigtable is purpose-built for massive write throughput (millions of writes per second), sub-10 millisecond latency, and petabyte-scale horizontal scaling. Structuring the row key with VIN and reversed timestamp allows fast range scans over the most recent 24 hours."
  distractors={{
    A: "Cloud Spanner is designed for multi-region relational ACID transactions and costs significantly more per write operation.",
    B: "Cloud SQL is single-master for writes and cannot sustain 1.5 million write IOPS.",
    D: "Cloud Firestore is a document store designed for mobile/web app state, not petabyte-scale million-QPS sensor streams."
  }}
/>

<Quiz
  id="m3-l1-q2"
  domain="Domain 3: Storing Data"
  question="An enterprise stores 200 TB of regulatory audit documents in Cloud Storage. Business rules state: documents are accessed frequently during the first 30 days, accessed once a month between days 31 and 90, accessed once a year between days 91 and 365, and accessed less than once a decade after year 1. What Object Lifecycle Management rules minimize total storage costs?"
  options={[
    "A. Transition from Standard to Nearline at 30 days, to Coldline at 90 days, and to Archive at 365 days.",
    "B. Retain all objects in Standard storage permanently.",
    "C. Write all objects directly to Archive storage on Day 1.",
    "D. Delete all objects at 90 days."
  ]}
  correctAnswer="A"
  explanation="Cloud Storage lifecycle management transitions objects between tiers matching access patterns: Standard (active) → Nearline (30-day min) → Coldline (90-day min) → Archive (365-day min), achieving massive cost savings while preserving immediate access."
  distractors={{
    B: "Keeping data in Standard storage incurs the highest storage pricing.",
    C: "Archive storage charges high retrieval fees and imposes a 365-day minimum storage billing period, making active first-month access very expensive.",
    D: "Deleting objects violates regulatory compliance mandates."
  }}
/>

<Quiz
  id="m3-l1-q3"
  domain="Domain 3: Storing Data"
  question="A gaming company requires a centralized session cache for active online players. The system must support sub-millisecond read and write latency, support complex key-value data structures (hashes, sets, sorted sets), and provide automated failover across zones in under 30 seconds. Which service should be chosen?"
  options={[
    "A. Cloud Memorystore for Redis in the High Availability (Standard) tier.",
    "B. Cloud Bigtable with HDD disks.",
    "C. Cloud Storage Multi-Region.",
    "D. Compute Engine with attached Local SSD."
  ]}
  correctAnswer="A"
  explanation="Cloud Memorystore for Redis provides a fully managed in-memory caching tier with sub-millisecond latency. The Standard tier automatically provisions a cross-zone replica with automatic failover in ~30 seconds."
  distractors={{
    B: "Cloud Bigtable provides sub-10ms latency (slower than sub-millisecond RAM), and HDD storage is not suited for low-latency session caching.",
    C: "Cloud Storage is an object store with 50–100ms latency.",
    D: "Local SSDs are ephemeral to a single VM, lack cross-zone replication, and lose all data on machine termination."
  }}
/>
