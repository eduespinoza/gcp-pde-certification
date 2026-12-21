---
id: data-sharing-analytics-hub
title: 4.3 Secure Data Sharing & Analytics Hub
sidebar_label: 4.3 Sharing & Analytics Hub
---

# 4.3 Secure Data Sharing & Analytics Hub

Sharing data across corporate business units, partners, and external customers without creating costly, insecure data copies is a core competency on the PDE exam.

---

## 🏛️ BigQuery Analytics Hub Architecture

Historically, sharing data between organizations required exporting files to SFTP or GCS buckets, exposing companies to security leaks, stale data, and massive egress costs. 

**Analytics Hub** enables zero-copy, secure, multi-tenant data sharing across organizations and projects:

```mermaid
graph TD
    subgraph Publisher_Organization ["Publisher Organization"]
        BaseData[("Source BigQuery Datasets")] --> Exchange[Analytics Hub Data Exchange]
        Exchange --> Listing1[Listing: Daily Market Trends]
        Exchange --> Listing2[Listing: Anonymized Demographics]
    end

    subgraph Consumer_Organization_A ["Consumer Organization A"]
        Listing1 -->|Zero-Copy Subscribe| SubscribedDatasetA[("Linked Dataset in Consumer Project")]
        SubscribedDatasetA --> ConsumerQueryA[Consumer Queries: Billed to Consumer Slots!]
    end

    subgraph Consumer_Organization_B ["Consumer Organization B"]
        Listing1 -->|Zero-Copy Subscribe| SubscribedDatasetB[("Linked Dataset in Consumer Project")]
        SubscribedDatasetB --> ConsumerQueryB[Consumer Queries: Billed to Consumer Slots!]
    end
```

### Core Concepts of Analytics Hub:
1. **Data Exchange**: A secure container for grouping listings. Can be private (within an organization or invited partners) or public (commercial marketplace).
2. **Listing**: References a BigQuery dataset (or view) published with metadata, documentation, and licensing terms.
3. **Linked Dataset**: When a subscriber subscribes to a listing, a read-only **linked dataset** is created in their BigQuery project.
   - **Zero Data Copying**: Data is not replicated. Queries in the consumer project read directly from the publisher's storage blocks.
   - **Real-Time Freshness**: Any update committed by the publisher is immediately visible to all subscribers.
   - **Cost Segregation**: **The consumer pays for the compute slots** used to query the linked dataset. The publisher only pays for their primary storage!

---

## 🧼 Privacy-Centric Data Clean Rooms

In regulated sectors (such as advertising, retail media, and healthcare), multiple companies want to join their first-party data (e.g. matching ad exposures with retail in-store purchases) without either company revealing raw customer identities or PII.

```mermaid
flowchart LR
    subgraph Clean_Room_Environment ["Clean Room Environment"]
        PartyA[("Merchant First-Party Data")] --> CleanRoom[Analytics Hub Clean Room]
        PartyB[("Publisher First-Party Data")] --> CleanRoom
        CleanRoom --> Analysis[Privacy-Protected Join Query]
    end
    Analysis --> Output[Aggregated Output Only: e.g. Co-occurrence > 100]
    Output -. No raw identifiers leaked .-> Analysts[Analysts]
```

### Clean Room Controls in BigQuery:
- **Analysis Rules**: Publishers attach rules restricting what queries can be run (e.g., forbidding `SELECT *`, requiring minimum aggregation thresholds such as `COUNT() >= 50` to prevent differential privacy attacks).
- **Column Protections**: Certain columns can only be used in `JOIN` clauses and cannot appear in the output `SELECT` projection.

---

## 👁️ Authorized Views & Authorized Datasets

When sharing specific slices of data within the same organization without granting direct table permissions:

```mermaid
graph LR
    User[Analyst User] -->|Query Permission| AuthView[Authorized View / Dataset]
    AuthView -->|Delegated Access| SourceTable[("Restricted Source Table with PII")]
    User -. NO DIRECT ACCESS .-> SourceTable
```

- **Authorized View**: Allows you to share query results (with row filters, aggregations, or column exclusions) with specific users without giving them access to the underlying tables.
- **Authorized Dataset**: Authorizes an entire dataset containing multiple views to query a source dataset, simplifying permissions management for large reporting suites.

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m4-l3-q1"
  domain="Domain 4: Analyzing & Modeling Data"
  question="A market research agency aggregates credit card transaction trends across hundreds of retailers and wants to provide 50 enterprise client companies with real-time access to daily sales benchmarks. Engineering mandates that: 1) Data must be shared without copying or exporting petabytes daily, 2) Clients see updates immediately upon publication, and 3) Query compute costs must be paid by each individual client company rather than the agency. Which BigQuery feature should be implemented?"
  options={[
    "A. Create a Dataflow pipeline writing daily CSV files to a public Cloud Storage bucket.",
    "B. Grant roles/bigquery.dataViewer to each client's Google Group directly on the agency's internal BigQuery dataset.",
    "C. Publish the datasets to an Analytics Hub Data Exchange and have clients subscribe to create linked datasets in their own Google Cloud projects.",
    "D. Write a Python script to execute EXPORT DATA into each client's individual BigQuery project every midnight."
  ]}
  correctAnswer="C"
  explanation="Analytics Hub enables publishers to share datasets via Data Exchanges. Subscribers create read-only linked datasets inside their own GCP projects accessing live data via zero-copy references (real-time freshness, zero storage duplication), and all query compute slots/bytes scanned are billed directly to each subscriber's project."
  distractors={{
    A: "Writing CSVs to a public bucket creates security/compliance risks, delays freshness, and duplicates storage.",
    B: "Direct IAM viewer access on an internal dataset risks hitting the agency's project slot quotas and blurs publisher-subscriber isolation and monetization.",
    D: "Nightly EXPORT DATA pipelines duplicate petabytes of storage, break real-time freshness, and add brittle operational overhead."
  }}
/>

<Quiz
  id="m4-l3-q2"
  domain="Domain 4: Analyzing & Modeling Data"
  question="Two competing pharmaceutical companies want to collaborate in BigQuery to measure combined clinical trial overlaps. Neither company is allowed to execute SELECT * on the partner's raw patient table or inspect cohorts containing fewer than 50 individuals (preventing re-identification attacks). Which Analytics Hub capability enforces these privacy guardrails natively?"
  options={[
    "A. Authorized Views without any aggregation restrictions.",
    "B. Analytics Hub Data Clean Rooms with Differential Privacy / Aggregation Thresholds (COUNT >= 50) and join-only column protections.",
    "C. Exporting both tables to Google Sheets and hiding columns.",
    "D. Granting roles/bigquery.dataOwner to both companies on a shared GCS bucket."
  ]}
  correctAnswer="B"
  explanation="Analytics Hub Data Clean Rooms let mutually untrusted parties analyze shared datasets together while strictly enforcing publisher-defined analysis rules: banning row-level SELECT * dumps, locking sensitive ID columns as join-only, and enforcing minimum aggregation thresholds (e.g., COUNT(*) >= 50) or differential privacy noise."
  distractors={{
    A: "Standard Authorized Views do not dynamically inspect arbitrary subscriber query ASTs to block sub-threshold cohorts across multi-party clean-room joins.",
    C: "Exporting clinical data to Sheets violates compliance, exposes raw records, and fails at warehouse scale.",
    D: "GCS dataOwner access allows reading raw unmasked objects directly."
  }}
/>

<Quiz
  id="m4-l3-q3"
  domain="Domain 4: Analyzing & Modeling Data"
  question="Within a single company, the HR analytics team owns a BigQuery dataset `hr_raw.employees` containing salaries and SSNs. They want finance analysts to query department headcounts and total payroll costs via a reporting view in `finance_reporting.dept_summary` without giving finance analysts any IAM read permissions on `hr_raw`. What should be configured?"
  options={[
    "A. Configure `finance_reporting` as an Authorized Dataset (or authorize the specific reporting view) inside the `hr_raw` dataset's sharing permissions.",
    "B. Grant finance analysts roles/bigquery.admin at the organization level.",
    "C. Copy the entire `hr_raw.employees` table with SSNs into `finance_reporting` nightly.",
    "D. Enable VPC Service Controls egress rules for Finance."
  ]}
  correctAnswer="A"
  explanation="An Authorized View (or Authorized Dataset containing multiple views) delegates query permission from `hr_raw` to the approved view in `finance_reporting`. Finance analysts only receive `roles/bigquery.dataViewer` on `finance_reporting` and have zero direct IAM access to query `hr_raw.employees`."
  distractors={{
    B: "Organization-wide bigquery.admin grants full access to all raw salaries and SSNs, violating least privilege.",
    C: "Copying raw tables with SSNs exposes PII to finance analysts and duplicates storage.",
    D: "VPC Service Controls establish network perimeters to prevent data exfiltration, not SQL row/column view delegation inside BigQuery."
  }}
/>
