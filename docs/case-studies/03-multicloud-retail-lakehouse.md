---
id: multicloud-retail-lakehouse
title: "Case Study 3: Multi-Cloud Retail Lakehouse & Analytics Sharing"
sidebar_label: "3. Multi-Cloud Retail Lakehouse"
---

# Case Study 3: Multi-Cloud Retail Lakehouse & Analytics Sharing

Enterprise acquisitions and multi-cloud architectures create fragmented data silos. This case study demonstrates how to design a modern multi-cloud data lakehouse combining **BigQuery Omni**, **BigLake with Apache Iceberg**, **Dataplex Data Mesh governance**, and **Analytics Hub** zero-copy data sharing.

---

## 🏢 Business Scenario & SLAs

**Meridian Commerce** is an international retail conglomerate that recently acquired an e-commerce platform whose historical orders and inventory telemetry resides in **Amazon AWS S3** in Apache Iceberg format (**2.5 Petabytes**). Meridian's central business intelligence, finance, and marketing data teams operate entirely in **Google Cloud (BigQuery)**.

### Core Architectural Requirements & Constraints:
1. **Zero Raw Data Egress**: Transferring 2.5 PB of raw telemetry from AWS S3 to Google Cloud Storage would incur tens of thousands of dollars in cloud egress fees and take months. Analytical SQL queries must analyze S3 data **in-place without migrating raw files**.
2. **Unified Data Lakehouse Semantics**: The analytics platform must support ACID transactions, time travel, and schema evolution across both GCS and S3 files using open table formats (Apache Iceberg).
3. **Decentralized Data Mesh Governance**: Domain teams (Logistics, Merchandising, Digital Marketing) must own their respective data products while adhering to centralized security classification, automated schema discovery, and automated data quality audits.
4. **Zero-Copy External Partner Distribution**: Meridian must share daily aggregated sales benchmarks and category trends with **800+ independent third-party merchant suppliers**. The solution must not require exporting CSV files to SFTP servers, must protect proprietary margins, and must bill the query slot compute to the consuming suppliers rather than Meridian.

---

## 🏗️ End-to-End Architecture Blueprint

```mermaid
graph TD
    subgraph AWS_Cloud ["Amazon AWS Infrastructure (Raw Data Lake)"]
        S3[("AWS S3 Buckets<br/>2.5 PB Apache Iceberg Tables<br/>Parquet format")]
        IAM_Role[AWS IAM Role<br/>Trust Relationship with GCP Service Account]
    end

    subgraph GCP_Control_Plane ["Google Cloud Platform (BigQuery Omni)"]
        OmniConn[BigQuery Omni AWS Connection<br/>Direct query execution in `aws-us-east-1`]
        BigLake[BigLake External Tables<br/>Iceberg Manifest Integration]
    end

    subgraph Governance_Mesh ["Dataplex Data Mesh Governance"]
        DataplexLake[Dataplex Enterprise Lake<br/>Zones: Raw, Curated, Reporting]
        DQ[Auto Data Quality Scans<br/>YAML-defined completeness & freshness rules]
        Lineage[Automated Data Lineage]
    end

    subgraph Analytics_Hub_Exchange ["Analytics Hub: Zero-Copy Sharing"]
        Exchange[Meridian Retail Exchange]
        Listing1[Listing: Supplier Category Trends]
        Listing2[Listing: Aggregated Product Demand]
    end

    subgraph Consumers ["800+ External Suppliers & Partners"]
        Supplier1[Supplier A (BigQuery Project)]
        Supplier2[Supplier B (BigQuery Project)]
    end

    IAM_Role -. Secure Identity Federation .-> OmniConn
    S3 --> BigLake
    OmniConn --> BigLake
    BigLake --> DataplexLake
    DataplexLake --> DQ
    DataplexLake --> Lineage
    BigLake --> Exchange
    Exchange --> Listing1
    Exchange --> Listing2
    Listing1 -->|Zero-Copy Linked Dataset| Supplier1
    Listing2 -->|Zero-Copy Linked Dataset| Supplier2
```

---

## 🧭 Technology Decision Rationale: Why These Services?

| Pipeline Stage | Selected Technology | Alternative Rejected | Architectural Decision Rationale |
| :--- | :--- | :--- | :--- |
| **Cross-Cloud Querying** | **BigQuery Omni** | Continuous Replication (Storage Transfer Service) | Replicating 2.5 PB from AWS S3 to Google Cloud Storage incurs massive cross-cloud egress bandwidth fees ($0.09/GB ≈ $225,000) and ongoing synchronization maintenance. BigQuery Omni runs Google's Anthos-managed Dremel query engine physically inside the AWS cloud, returning only small aggregated query results to the GCP console. |
| **Table Storage Engine** | **BigLake with Apache Iceberg** | Standard BigQuery Managed Tables | Open table formats (Apache Iceberg) avoid vendor lock-in, enabling compute engines in AWS (EMR, Athena) and GCP (BigQuery, Dataproc) to query the exact same files with full ACID transaction guarantees and partition evolution without data duplication. |
| **Governance & Quality** | **Dataplex** | Manual metadata catalogs / custom scripts | Dataplex implements the Data Mesh architecture natively. It automatically crawls disparate storage assets across projects and buckets, maps them to logical business lakes and zones, tracks automated lineage, and executes automated data quality (Auto DQ) scans. |
| **Data Sharing** | **BigQuery Analytics Hub** | Exporting CSVs to SFTP / GCS signed URLs | SFTP/GCS exports produce stale data copies, security leakage risks, and high storage duplication. Analytics Hub creates a zero-copy "linked dataset" inside the consumer's BigQuery project; the publisher's raw tables remain protected, and query execution compute is billed to the consumer's reservations or on-demand project. |

---

## 🛠️ Implementation Blueprints & Code Patterns

### 1. BigLake Apache Iceberg Table on AWS S3 via BigQuery Omni:
```sql
-- 1. Create external table pointing directly to AWS S3 Iceberg data
CREATE EXTERNAL TABLE `meridian_dw.aws_orders_iceberg`
WITH CONNECTION `aws-us-east-1.s3-omni-conn`
OPTIONS (
  format = 'ICEBERG',
  uris = ['s3://meridian-us-east-1-datalake/orders/metadata/*.metadata.json']
);

-- 2. Query data in place on AWS and project aggregated revenue back to GCP
SELECT
  o.category_id,
  DATE(o.order_timestamp) AS order_date,
  COUNT(DISTINCT o.order_id) AS total_orders,
  SUM(o.net_sales_amount) AS category_revenue
FROM
  `meridian_dw.aws_orders_iceberg` AS o
WHERE
  DATE(o.order_timestamp) >= '2026-11-01'
GROUP BY
  1, 2;
```

### 2. Dataplex Auto Data Quality Scan Definition (YAML):
```yaml
# Dataplex Data Quality Specification for Orders Data Product
rules:
  - column: order_id
    dimension: Completeness
    ruleType: NOT_NULL
  - column: order_id
    dimension: Uniqueness
    ruleType: UNIQUE
  - column: net_sales_amount
    dimension: Validity
    ruleType: MIN
    params:
      min_value: 0.01
  - column: order_timestamp
    dimension: Freshness
    ruleType: FRESHNESS
    params:
      max_staleness: 24h
```

---

## 🎯 Case Study Exam Scenarios

<Quiz
  id="cs3-q1"
  domain="Domain 1: Designing Data Processing Systems"
  question="Meridian Commerce needs to run periodic analytical joins between a 500 TB customer table stored in Google Cloud BigQuery and a 2 PB historical inventory table residing in Amazon AWS S3. The solution must minimize ongoing network egress charges and avoid creating long-term synchronization jobs. Which architecture should the data engineer implement?"
  options={[
    "A. Provision a continuous Storage Transfer Service synchronization job to replicate all 2 PB of S3 objects into a Google Cloud Storage bucket daily.",
    "B. Configure BigQuery Omni by establishing an authorized AWS IAM trust connection; query the inventory table in place in AWS S3 and summarize data locally before projecting results into BigQuery.",
    "C. Export the BigQuery customer table to CSV in GCS, download it to an EC2 instance, and run joins using MySQL.",
    "D. Provision a Cloud Dedicated Interconnect between AWS and GCP and stream all S3 records using Kafka."
  ]}
  correctAnswer="B"
  explanation="BigQuery Omni allows BigQuery to execute query logic locally within AWS compute infrastructure where the S3 data physically lives. Only the small final aggregated result sets are transmitted across cloud boundaries back to Google Cloud, avoiding millions of gigabytes of network egress fees and eliminating the need to copy 2 PB of data."
  distractors={{
    A: "Transferring 2 PB across cloud boundaries incurs massive data egress costs and requires maintaining continuous data synchronization pipelines.",
    C: "Exporting data to an EC2 instance with MySQL creates an unmanaged relational bottleneck that cannot scale to petabyte analytical joins.",
    D: "Interconnect provides private high-bandwidth connectivity, but still incurs huge egress charges and requires complex custom infrastructure compared to serverless BigQuery Omni."
  }}
/>

<Quiz
  id="cs3-q2"
  domain="Domain 4: Preparing and Using Data for Analysis"
  question="Meridian wants to share daily category sales benchmarks with 800 retail suppliers. Requirements specify: (1) Suppliers must query data using SQL in their own BigQuery projects; (2) Data must be zero-copy and reflect publisher updates automatically; (3) Suppliers must pay for their own query compute slots rather than Meridian incurring the query billing. How should Meridian distribute this data?"
  options={[
    "A. Export the aggregated dataset to CSV files in a publicly readable GCS bucket, and instruct suppliers to load the files.",
    "B. Publish a shared listing in BigQuery Analytics Hub; suppliers subscribe to the listing, which creates a linked read-only dataset inside their own GCP projects where query jobs run on their own project billing.",
    "C. Grant each of the 800 supplier user groups the `roles/bigquery.admin` role on Meridian's central data warehouse project.",
    "D. Create authorized views in Meridian's project and grant suppliers `roles/bigquery.user`."
  ]}
  correctAnswer="B"
  explanation="Analytics Hub is designed specifically for multi-tenant, zero-copy data exchange. When a consumer subscribes to an Analytics Hub listing, a linked read-only dataset is mounted into the consumer's project. The underlying storage remains single-copy in the publisher's project, but queries executed by suppliers consume compute slots billed to the supplier's own project."
  distractors={{
    A: "GCS exports duplicate storage, cause data staleness, and fail to provide managed SQL query interfaces.",
    C: "Granting admin roles on Meridian's core warehouse project causes catastrophic security risks, data exfiltration exposure, and cross-tenant data leakage.",
    D: "Creating authorized views inside Meridian's project causes all query compute slot consumption to be billed directly to Meridian rather than to the suppliers."
  }}
/>
