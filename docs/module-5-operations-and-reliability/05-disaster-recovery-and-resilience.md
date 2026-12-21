---
id: disaster-recovery-and-resilience
title: 5.5 Resilience, Failover & Disaster Recovery
sidebar_label: 5.5 DR, Failover & Snapshots
---

# 5.5 Resilience, Failover & Disaster Recovery

Data loss, human error (accidental table drops), and regional infrastructure outages must be planned for in advance. This lesson covers recovery techniques, replication models, and zero-copy data protection mechanisms.

---

## 🛡️ Defending Against Data Corruption: BigQuery Time Travel & Snapshots

When a junior engineer accidentally executes `DELETE FROM production.users WHERE 1=1` or runs a faulty ETL job that overwrites a partition, BigQuery provides built-in safety mechanisms.

```mermaid
graph TD
    Table[Production BigQuery Table] --> TT[Time Travel Window: 2 to 7 Days<br/>Query table as it existed at any historical timestamp]
    Table --> Snap[Table Snapshots<br/>Zero-copy read-only or mutable point-in-time backup]
    
    TT --> Restore1[Restore corrupted rows via FOR SYSTEM_TIME AS OF]
    Snap --> Restore2[Instantly clone snapshot back to active table]
```

### 1. BigQuery Time Travel (`FOR SYSTEM_TIME AS OF`)
BigQuery preserves historical versions of table data for up to **7 days** (configurable from 2 to 7 days at the dataset level):

```sql
-- Querying table state exactly as it existed 4 hours ago
SELECT *
FROM `production.users`
FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 4 HOUR);

-- Restoring a deleted table or corrupted partition
CREATE OR REPLACE TABLE `production.users` AS
SELECT *
FROM `production.users`
FOR SYSTEM_TIME AS OF TIMESTAMP '2026-11-08 12:00:00 UTC';
```

### 2. BigQuery Table Snapshots
- **Zero-Copy Storage**: Creating a table snapshot does not duplicate physical storage. You only pay for delta storage when rows change or are deleted in the base table.
- **Syntax**:
  ```sql
  CREATE SNAPSHOT TABLE `backup_dataset.orders_snapshot_20261108`
  CLONE `production.orders`
  OPTIONS(
    expiration_timestamp = TIMESTAMP '2026-12-08 00:00:00 UTC'
  );
  ```

---

## 🔄 High Availability & Failover Architectures

```mermaid
graph TD
    subgraph Cloud_SQL_High_Availability_HA ["Cloud SQL High Availability HA"]
        SQL_Primary[Primary Instance: Zone A] -->|Synchronous Persistent Disk Replication| SQL_Standby[Standby Instance: Zone B]
        SQL_Primary -. Automatic Failover 60s .-> SQL_Standby
    end

    subgraph Cloud_Spanner_Multi_Region ["Cloud Spanner Multi-Region"]
        Span1[Region US-East: Leader/Read-Write] <-->|TrueTime + Paxos Consensus Sync| Span2[Region US-Central: Read-Write]
        Span2 <-->|TrueTime + Paxos Consensus Sync| Span3[Region US-West: Read-Write]
    end

    subgraph Cloud_Bigtable_Multi_Cluster ["Cloud Bigtable Multi-Cluster"]
        BTC1[Cluster 1: us-central1-a] <-->|Asynchronous Replication| BTC2[Cluster 2: us-east1-b]
    end
```

### Failover Comparison:

| Storage Service | Replication Mechanism | Failover Characteristics | RPO / RTO Profile |
| :--- | :--- | :--- | :--- |
| **Cloud SQL HA** | Synchronous block-level persistent disk replication between two zones in the same region. | Automatic failover within 60–120 seconds. DNS endpoint reroutes seamlessly. | **RPO = 0** (Zero data loss across zones) / **RTO ≈ 1–2 minutes**. |
| **Cloud Spanner** | Synchronous multi-region / multi-zone Paxos quorum consensus with TrueTime atomic clocks. | Instant transparent failover. If a zone or region fails, remaining quorum continues serving transactions. | **RPO = 0** / **RTO = 0** (Instant, continuous availability 99.999% SLA). |
| **Cloud Bigtable** | Asynchronous multi-cluster replication across zones or regions. | Multi-cluster Anycast routing automatically reroutes traffic to healthy cluster. | **RPO ≈ seconds** (asynchronous lag) / **RTO ≈ 0** (instant traffic diversion). |
| **Cloud Memorystore (Redis)** | High Availability tier with master and read replicas across zones. | Automatic failover to replica in ~30 seconds. | In-memory cache recovery. |

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m5-l5-q1"
  domain="Domain 5: Operations & Reliability"
  question="At 10:15 AM, an ETL deployment script accidentally ran with an inverted filter, truncating and corrupting the main 50 TB `customer_loyalty` table in BigQuery queried by operational APIs 24/7. The lead engineer must restore the table to its exact state as of 10:00 AM this morning with minimal downtime and without re-importing 50 TB from Cloud Storage backup archives. What is the fastest and most cost-effective solution?"
  options={[
    "A. Open a Google Cloud support ticket and request a tape backup restore.",
    "B. Restore the table using BigQuery Time Travel by running a `CREATE OR REPLACE TABLE` query utilizing `FOR SYSTEM_TIME AS OF TIMESTAMP '2026-11-08 10:00:00 UTC'`.",
    "C. Export Cloud Logging audit records and replay every SQL mutation manually.",
    "D. Drop the dataset and redeploy empty schemas from Terraform."
  ]}
  correctAnswer="B"
  explanation="BigQuery Time Travel retains table state history for up to 7 days (configurable 2–7 days). Executing `CREATE OR REPLACE TABLE` with `FOR SYSTEM_TIME AS OF` uses internal storage metadata pointers to restore all 50 TB to its exact pre-incident state in seconds with zero egress or GCS re-ingestion cost."
  distractors={{
    A: "Tape restores are slow legacy processes; self-service Time Travel takes seconds.",
    C: "Audit logs capture job metadata and SQL strings, not row-level pre-mutation data blocks.",
    D: "Terraform recreates empty table schemas, losing all 50 TB of customer loyalty records."
  }}
/>

<Quiz
  id="m5-l5-q2"
  domain="Domain 5: Operations & Reliability"
  question="An auditing regulation mandates preserving an immutable point-in-time recovery copy of a 100 TB BigQuery production table at the end of every month for 12 months—exceeding BigQuery's 7-day Time Travel window—while minimizing storage duplication costs. Most rows change only 2% month-over-month. Which BigQuery feature should you automate?"
  options={[
    "A. BigQuery Table Snapshots (`CREATE SNAPSHOT TABLE ...`) taken monthly with a 365-day expiration.",
    "B. Full `CREATE TABLE ... AS SELECT *` clones scheduled monthly.",
    "C. Exporting uncompressed CSV dumps to Cloud Storage Standard buckets.",
    "D. Increasing Time Travel retention to 365 days."
  ]}
  correctAnswer="A"
  explanation="BigQuery Table Snapshots store lightweight, read-only point-in-time references indefinitely (beyond the 7-day Time Travel cap). Snapshots only bill storage for changed/deleted bytes relative to the base table—so with 2% monthly churn, you only pay for the 2% deltas instead of duplicating 100 TB every month."
  distractors={{
    B: "Full CTAS copies duplicate 100 TB of base storage each month, multiplying storage costs 12x.",
    C: "Exporting uncompressed CSVs to GCS Standard loses columnar compression and incurs high storage costs plus slow re-import RTO.",
    D: "BigQuery Time Travel has a hard maximum window of 7 days (168 hours) and cannot be set to 365 days."
  }}
/>

<Quiz
  id="m5-l5-q3"
  domain="Domain 5: Operations & Reliability"
  question="A payment processing backend relies on Cloud SQL for PostgreSQL and must guarantee zero data loss (RPO = 0) if an entire datacenter zone experiences a sudden power failure, with automated recovery inside the same region in roughly 60 seconds. Which Cloud SQL topology is required?"
  options={[
    "A. Single-zone Cloud SQL instance with daily automated backups enabled.",
    "B. Cloud SQL High Availability (HA) configuration with synchronous persistent disk replication across two zones in the same region.",
    "C. Cloud SQL with an asynchronous Read Replica in another continent.",
    "D. Storing Cloud SQL binary backups exclusively in Archive storage."
  ]}
  correctAnswer="B"
  explanation="Cloud SQL High Availability (HA) provisions a primary instance and a synchronous standby replica in a different zone within the same region. Every write commits synchronously to both zones' persistent disks (guaranteeing RPO = 0 upon single-zone loss) and triggers automatic failover in ~60–120 seconds."
  distractors={{
    A: "Automated backups happen once per day, risking up to 24 hours of data loss (RPO = 24h) and slower manual restore.",
    C: "Read replicas use asynchronous replication, meaning recent committed transactions on the primary may be lost upon sudden zonal failure (RPO > 0).",
    D: "Archive backups do not provide automated high-availability failover or RPO = 0."
  }}
/>
