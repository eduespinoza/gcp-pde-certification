---
id: modern-data-platform-dataplex
title: 3.4 Modern Data Platform with Dataplex & Data Mesh
sidebar_label: 3.4 Dataplex & Data Mesh
---

# 3.4 Modern Data Platform with Dataplex & Data Mesh

Enterprise organizations with hundreds of teams and petabytes of data face a common problem: centralized monolithic data lakes become operational bottlenecks. Google Cloud implements the **Data Mesh** pattern natively through **Dataplex**.

---

## 🕸️ The Data Mesh Paradigm on Google Cloud

Data Mesh shifts data architecture away from centralized engineering teams to decentralized, domain-driven ownership:

```mermaid
graph TD
    subgraph Data_Mesh_Pillars ["Data Mesh Pillars"]
        P1[1. Domain Ownership<br/>Domain teams own their data end-to-end]
        P2[2. Data as a Product<br/>Data assets treated with high quality SLAs & docs]
        P3[3. Self-Serve Data Platform<br/>Automated infrastructure provisioning]
        P4[4. Federated Computational Governance<br/>Central security, compliance & discovery policies]
    end
```

### Mapping Data Mesh to Google Cloud Services:
- **Domains**: Individual GCP projects owned by functional business units (e.g. `finance-domain`, `supply-chain-domain`).
- **Data Products**: BigQuery tables, views, BigLake tables, and GCS buckets curated for consumers.
- **Central Governance & Catalog**: **Dataplex** and **Dataplex Catalog**.
- **Data Sharing**: **Analytics Hub**.

---

## 🏛️ Dataplex Structural Hierarchy

Dataplex manages distributed data without requiring physical data movement into a single central project.

```mermaid
graph TD
    DP[Dataplex Mesh / Organization]
    LakeSales[Dataplex Lake: Sales Domain]
    LakeSupply[Dataplex Lake: Supply Chain Domain]

    DP --> LakeSales
    DP --> LakeSupply

    subgraph Lake_Sales_Domain ["Lake: Sales Domain"]
        ZoneRaw[Raw Zone: Data in landing state]
        ZoneCurated[Curated Zone: Standardized & Clean]
    end

    LakeSales --> ZoneRaw
    LakeSales --> ZoneCurated

    ZoneRaw --> Asset1[Asset: GCS Ingestion Bucket]
    ZoneCurated --> Asset2[Asset: BigQuery Sales Dataset]
    ZoneCurated --> Asset3[Asset: Curated Parquet Bucket]
```

### Components:
1. **Dataplex Lake**: A logical container representing a business domain or regulatory boundary.
2. **Dataplex Zone**: A category inside a Lake:
   - **Raw Zone**: Contains data that is raw and uncurated. Flexible format requirements.
   - **Curated Zone**: Contains cleaned, curated data ready for production consumption. Requires structured/columnar formats (Parquet, ORC, Avro, BigQuery native tables).
3. **Dataplex Asset**: Points to physical Cloud Storage buckets or BigQuery datasets. The underlying storage stays physically in its original GCP project!

---

## 🔍 Dataplex Catalog & Automated Data Discovery

- **Automatic Metadata Crawling**: Dataplex automatically scans Cloud Storage buckets, extracts schemas (JSON, CSV, Avro, Parquet), registers them as external tables in BigQuery, and indexes them in Dataplex Catalog.
- **Data Profiling**: Dataplex executes automated profiling jobs calculating column statistics (min, max, null percentages, distinct value counts, quartile distributions) without exposing raw PII.
- **Data Quality Tasks**: Define declarative YAML rules (or Cloud Storage / BigQuery assertions) that run on a schedule:
  ```yaml
  rules:
    - column: customer_id
      ruleType: NOT_NULL
    - column: order_total
      ruleType: VALUE_RANGE
      threshold: 1.0
      params:
        minValue: 0
    - column: email
      ruleType: REGEX_MATCH
      params:
        regex: "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
  ```
- **Automated Alerts**: Publishes data quality metric failures directly to Cloud Monitoring and Cloud Logging.

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m3-l4-q1"
  domain="Domain 3: Storing Data"
  question="A global conglomerate operates 15 distinct business units across multiple continents, each operating independent Google Cloud projects with separate budgets and engineering teams. The Chief Data Officer wants each unit to retain autonomy over pipelines and storage while allowing analysts to search all datasets from a single portal and enforcing centralized quality scans and column-level tags. Which architectural approach meets these requirements?"
  options={[
    "A. Force all 15 business units to replicate their data daily into a single centralized BigQuery dataset in a corporate root project.",
    "B. Implement a Data Mesh architecture using Dataplex, registering each business unit's GCS buckets and BigQuery datasets as Dataplex Assets organized into domain Lakes, with centralized metadata indexed in Dataplex Catalog.",
    "C. Use gsutil rsync to copy all files to an on-premises Hadoop cluster for metadata indexing.",
    "D. Write custom Python scripts to poll BigQuery metadata tables every hour and store results in Cloud SQL."
  ]}
  correctAnswer="B"
  explanation="Dataplex is Google Cloud's native platform for implementing a federated Data Mesh. Business units retain physical ownership and budget isolation in their own projects while Dataplex discovers, profiles, validates, and governs assets centrally via domain-oriented Lakes, Zones, and Dataplex Catalog."
  distractors={{
    A: "Forcing physical consolidation into one project breaks domain autonomy, duplicates storage costs, and creates an administrative bottleneck.",
    C: "Copying cloud assets to an on-premises cluster defeats managed cloud governance and increases egress and latency.",
    D: "Custom polling scripts in Cloud SQL cannot enforce column-level IAM policy tags, automatic lineage, or serverless quality scans."
  }}
/>

<Quiz
  id="m3-l4-q2"
  domain="Domain 3: Storing Data"
  question="A healthcare company needs automated checks on newly landed BigQuery billing tables to verify that patient_id is never null, charge_amount is strictly >= 0, and email fields match a regex pattern. Failures must trigger alerts in Cloud Monitoring without writing custom Apache Beam or Spark code. What should the data engineer configure?"
  options={[
    "A. Dataplex Auto Data Quality (AutoDQ) scans attached to the BigQuery tables.",
    "B. Cloud Armor WAF rules on the Cloud Storage buckets.",
    "C. Cloud SQL triggers checking every inserted row.",
    "D. BigQuery Scheduled Queries that fail silently if rows exist."
  ]}
  correctAnswer="A"
  explanation="Dataplex Auto Data Quality (AutoDQ) lets engineers define declarative YAML/UI quality rules (non-null, range checks, regex, uniqueness, or SQL assertions) directly on BigQuery tables or BigLake tables. Scans execute serverlessly, export results to BigQuery, and emit metrics directly to Cloud Monitoring for alerting."
  distractors={{
    B: "Cloud Armor protects HTTP/S load balancers against web attacks and DDoS; it cannot inspect BigQuery table schemas or column values.",
    C: "Cloud SQL triggers only operate within relational Cloud SQL databases, not BigQuery.",
    D: "While Scheduled Queries can run custom SQL checks, AutoDQ is the declarative serverless service engineered for automated profiling, rule recommendation, pass/fail thresholds, and Cloud Monitoring integration."
  }}
/>

<Quiz
  id="m3-l4-q3"
  domain="Domain 3: Storing Data"
  question="During an audit, a compliance officer asks how a specific financial metric column in an executive BigQuery table was derived—specifically which upstream Dataflow pipelines, BigQuery SQL transforms, and Cloud Composer DAGs produced it over the past month. Which GCP feature provides this end-to-end provenance graph automatically?"
  options={[
    "A. Cloud Audit Logs filtering solely for IAM policy updates.",
    "B. Dataplex Data Lineage integrated with BigQuery, Dataflow, and Cloud Composer.",
    "C. Cloud Storage Object Lifecycle Management logs.",
    "D. Enabling VPC Flow Logs on the analytics subnet."
  ]}
  correctAnswer="B"
  explanation="Dataplex Data Lineage automatically tracks how data moves and transforms across Google Cloud systems—capturing events natively from BigQuery jobs (CTAS, INSERT, MERGE), Dataflow, Dataproc, and Cloud Composer—and visualizes the interactive lineage graph directly inside Dataplex and BigQuery UI."
  distractors={{
    A: "IAM audit logs track permission changes and API calls, not table-to-table or pipeline transformation provenance.",
    C: "Lifecycle management logs only record storage class transitions and object deletions in GCS.",
    D: "VPC Flow Logs record network IP/port packet metadata, not dataset or column transformation history."
  }}
/>
