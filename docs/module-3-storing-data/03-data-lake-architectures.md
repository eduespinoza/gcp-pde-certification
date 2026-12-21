---
id: data-lake-architectures
title: 3.3 Data Lake Architectures & BigLake
sidebar_label: 3.3 Data Lake & BigLake
---

# 3.3 Data Lake Architectures & BigLake

A data lake on Google Cloud provides cost-effective, durable storage for structured, semi-structured, and unstructured data at exabyte scale using Cloud Storage (GCS) and BigLake.

---

## 🌊 Cloud Storage (GCS) as the Enterprise Data Lake Foundation

Cloud Storage acts as the primary data lake repository on Google Cloud due to its 99.999999999% (11 nines) annual durability, virtually unlimited scale, and fine-grained access control.

```mermaid
graph TD
    Raw[Raw Ingestion Tier: gs://datalake-bronze<br/>Immutable raw JSON, CSV, logs] -->|Dataproc Serverless Spark Cleaning| Clean[Standardized Tier: gs://datalake-silver<br/>Cleaned, validated Apache Parquet / Iceberg]
    Clean -->|Dataform / BigLake Modeling| Curated[Curated Tier: gs://datalake-gold / BigQuery<br/>Aggregated business marts & feature tables]
```

### Directory Partitioning Conventions (Hive Partitioning)
When storing Parquet or ORC files in GCS, structuring directories with key-value pairs enables query engines (BigQuery, Spark, Presto) to automatically perform partition pruning:
```
gs://my-datalake/events/dt=2026-11-01/region=US/part-0001.parquet
gs://my-datalake/events/dt=2026-11-01/region=EU/part-0002.parquet
gs://my-datalake/events/dt=2026-11-02/region=US/part-0003.parquet
```

---

## 💎 BigLake: Unified Storage Engine with Fine-Grained Governance

Historically, data engineers faced a dilemma:
- **BigQuery Native Storage**: Provides fine-grained security (column-level, row-level, data masking), but requires copying files into proprietary BigQuery storage.
- **External GCS Tables**: Open file formats (Parquet, ORC, Iceberg), but access was binary (all-or-nothing GCS bucket permissions) and query performance suffered.

**BigLake solves this dilemma** by decoupling compute and governance from the storage format.

```mermaid
graph TD
    subgraph QueryEngines ["Multi-Compute Query Engines"]
        BQ[BigQuery Studio]
        Spark[Dataproc Spark / PySpark]
        Trino[Trino / Presto]
        TensorFlow[Vertex AI / TensorFlow]
    end

    subgraph SecurityLayer ["BigLake Metastore & Security Layer"]
        BigLake["BigLake Engine & Policy Enforcement<br/>Row-Level Security • Column-Level Tags • Dynamic Data Masking"]
    end

    subgraph StorageLayers ["Open Storage Layers"]
        GCS[("Google Cloud Storage: Parquet, Iceberg, ORC")]
        S3[("Amazon S3")]
        Azure[("Azure Data Lake Storage Gen2")]
    end

    BQ --> BigLake
    Spark --> BigLake
    Trino --> BigLake
    TensorFlow --> BigLake
    BigLake --> GCS
    BigLake --> S3
    BigLake --> Azure
```

### BigLake Architectural Superpowers:
1. **Access Delegation via Service Connections**:
   - End-users and analysts do not need read permissions on the underlying GCS buckets.
   - Queries connect via a **BigQuery Connection Resource**, which uses a dedicated service account to access files securely.
2. **Fine-Grained Column and Row-Level Security on Open Formats**:
   - You can apply BigQuery policy tags and row-level security directly to Parquet or Iceberg tables residing in GCS without moving the files!
3. **Storage Performance Acceleration**:
   - Caches external metadata and leverages BigQuery BI Engine to accelerate queries over GCS files.

### Creating a BigLake Table over Parquet in GCS:
```sql
CREATE EXTERNAL TABLE `enterprise_lake.sales_biglake`
WITH CONNECTION `us-central1.gcs_lake_connection`
OPTIONS (
  format = 'PARQUET',
  uris = ['gs://enterprise-datalake/sales/*.parquet'],
  hive_partition_uri_prefix = 'gs://enterprise-datalake/sales/'
);
```

---

## ⚡ Processing Lake Data with Dataproc Serverless

Legacy data lakes require provisioning, sizing, and managing permanent Hadoop/Spark VM clusters. **Dataproc Serverless** eliminates cluster management completely.

```mermaid
flowchart LR
    Job[Submit PySpark / Spark Job] --> DP_Serverless[Dataproc Serverless Runtime]
    DP_Serverless -->|Dynamically spins up Spark executors| Compute[Executors: Auto-scaled]
    Compute -->|Read Parquet| GCS_In[("Raw GCS Bucket")]
    Compute -->|Transform & Cleanse| GCS_Out[("Curated GCS Bucket")]
    Compute -->|Job Finished| Teardown[Instant Teardown & 0 cost when idle]
```

### CLI Command to Submit Dataproc Serverless Spark Job:
```bash
gcloud dataproc batches submit pyspark gs://my-scripts/cleanse_lake.py \
    --project=my-data-project \
    --region=us-central1 \
    --deps-bucket=gs://my-lake-staging \
    --subnet=default
```
- No cluster to create or delete.
- Billing is charged strictly per second of CPU and memory used by the Spark driver and executors.

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m3-l3-q1"
  domain="Domain 3: Storing Data"
  question="A data science organization stores 3 PB of raw and curated data in Apache Parquet format in Google Cloud Storage. The Chief Compliance Officer mandates that: 1) Analysts must only query records relevant to their geographic territories (Row-level security), 2) Credit card numbers must be masked for non-finance users (Column-level data masking), and 3) Data scientists must continue running Spark and BigQuery queries without duplicating data into proprietary storage. Which architecture meets all requirements?"
  options={[
    "A. Ingest all Parquet files into standard BigQuery managed tables and delete the files from GCS.",
    "B. Implement BigLake tables over the GCS Parquet files, define BigQuery row-level access policies, and apply Dataplex taxonomy policy tags for column-level masking.",
    "C. Create separate GCS buckets for each geographic territory and duplicate filtered files using Cloud Functions.",
    "D. Rely on POSIX file permissions on Cloud Storage to restrict directory access."
  ]}
  correctAnswer="B"
  explanation="BigLake extends BigQuery's enterprise governance—including Row-Level Security (RLS), Column-Level Security (CLS), and dynamic data masking—directly to open table formats (Parquet, ORC, Iceberg) in Cloud Storage without copying data, while allowing both Spark (via BigQuery Storage Read API / BigLake connector) and BigQuery to share one governed view."
  distractors={{
    A: "Moving data strictly into managed BigQuery tables and deleting GCS Parquet violates the requirement to query open GCS files with Spark without duplicating or locking data.",
    C: "Manually splitting buckets and duplicating filtered copies via Cloud Functions creates massive storage bloat, consistency bugs, and cannot mask individual columns dynamically.",
    D: "Cloud Storage is an object store without POSIX directory permissions or row/column-level evaluation capabilities."
  }}
/>

<Quiz
  id="m3-l3-q2"
  domain="Domain 3: Storing Data"
  question="A financial lakehouse stores Hive-partitioned Parquet files in Cloud Storage following gs://lake-bucket/transactions/year=2026/month=11/day=20/*.parquet. When querying a single day of transactions via BigQuery BigLake external tables, queries scan the entire 500 TB bucket instead of only that day's files. What configuration change fixes this?"
  options={[
    "A. Rename the folders to remove the key=value Hive syntax.",
    "B. Specify hive_partition_uri_prefix and set hive_partitioning_mode in the BigLake external table definition.",
    "C. Move all files into the Cloud Storage Archive class so metadata scans run faster.",
    "D. Enable BigQuery BI Engine without changing the external table definition."
  ]}
  correctAnswer="B"
  explanation="When defining a BigLake or external table over Hive-partitioned directories, you must specify hive_partitioning_mode (AUTO or CUSTOM) along with hive_partition_uri_prefix (the root path before key=value segments). This registers year, month, and day as virtual partition columns so BigQuery prunes non-matching GCS prefixes before reading any Parquet files."
  distractors={{
    A: "Removing key=value syntax breaks Hive partitioning detection entirely.",
    C: "Storage class (Standard vs Archive) does not perform file path pruning and Archive adds retrieval charges.",
    D: "BI Engine accelerates queries on cached tables/sub-queries but does not fix missing partition pruning metadata on external GCS scans."
  }}
/>

<Quiz
  id="m3-l3-q3"
  domain="Domain 3: Storing Data"
  question="A retail enterprise maintains an open data lake in Cloud Storage and wants ACID transactions, schema evolution, and time-travel rollbacks on files stored in GCS, while enabling BigQuery, Spark, and Trino engines to read and write the same tables interchangeably without vendor lock-in. Which table format and GCP capability should they standardize on?"
  options={[
    "A. Raw CSV files stored with Cloud Storage Object Versioning enabled.",
    "B. BigLake tables for Apache Iceberg stored in Cloud Storage.",
    "C. Uncompressed JSON lines files queried via standard BigQuery Federated Views.",
    "D. Cloud Bigtable snapshots exported to Avro daily."
  ]}
  correctAnswer="B"
  explanation="Apache Iceberg is an open table format providing ACID transactions, partition evolution, schema evolution, and time travel on object storage. BigQuery supports BigLake tables for Apache Iceberg (including BigQuery metastore-managed Iceberg tables), enabling BigQuery, Spark, and other open engines to read/write open Parquet files in GCS with warehouse-grade semantics."
  distractors={{
    A: "CSV with GCS Object Versioning does not provide table-level ACID transactions, schema evolution, or multi-engine metadata snapshots.",
    C: "JSON lines files lack columnar compression, ACID transactional consistency, and snapshot isolation.",
    D: "Daily Avro exports from Bigtable are static snapshots and do not provide transactional open lakehouse read/write capabilities."
  }}
/>
