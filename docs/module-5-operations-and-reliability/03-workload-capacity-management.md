---
id: workload-capacity-management
title: "5.3 Workload & Capacity Management: BigQuery Editions & Slots"
sidebar_label: "5.3 Workload & Reservations"
---

# 5.3 Workload & Capacity Management: BigQuery Editions & Slots

Managing compute capacity ensures business-critical analytics execute reliably without encountering noisy-neighbor bottlenecks or unpredictable billing spikes. BigQuery organizes compute resources through **Editions**, **Reservations**, and **Job Prioritization**.

---

## 🏛️ BigQuery Editions: Standard vs. Enterprise vs. Enterprise Plus

Google Cloud structures BigQuery capacity into three tiered Editions designed for varying operational and governance requirements:

```mermaid
graph LR
    Std[Standard Edition<br/>Ad-hoc / Basic SQL<br/>Autoscaling slots] --> Ent[Enterprise Edition<br/>Fine-grained security, BigLake<br/>Multi-cloud Omni, Reservations]
    Ent --> EntPlus[Enterprise Plus<br/>Mission-critical SLA 99.99%<br/>FedRAMP / HIPAA compliance<br/>CMEK & Data residency]
```

### Edition Feature Comparison:

| Feature | Standard | Enterprise | Enterprise Plus |
| :--- | :--- | :--- | :--- |
| **Pricing Model** | Autoscaling slots (pay per slot-hour) | Baseline slots + Autoscaling slots (1-year / 3-year commitments optional) | Baseline slots + Autoscaling slots with highest discounts |
| **Data Masking & Column Security** | Basic | **Full support** | **Full support** |
| **BigLake Multi-Cloud (Omni)** | No | **Yes** | **Yes** |
| **BigQuery ML** | Supported | Supported | Supported |
| **Availability SLA** | 99.9% | 99.99% | **99.99%** |
| **Target Workload** | Low-cost ad-hoc analytical queries, dev/test | Enterprise production workloads, complex governance, BI Engine | Highly regulated financial/healthcare workloads, mission-critical DR |

---

## 🎟️ Capacity Management: Reservations & Slot Allocations

A **slot** is BigQuery's virtual CPU unit used to execute SQL queries. When using BigQuery Editions, capacity is managed via **Reservations**.

```mermaid
graph TD
    Pool[Total Slot Capacity: e.g. 1000 Baseline Slots + 500 Autoscale]
    
    ResProd[Reservation: prod-pipeline<br/>Allocated: 800 Slots<br/>Ignore Idle Slots: TRUE]
    ResAnalytics[Reservation: adhoc-analysts<br/>Allocated: 200 Slots<br/>Ignore Idle Slots: FALSE]

    Pool --> ResProd
    Pool --> ResAnalytics

    ResProd --> Assign1[Assignment: Project `production-etl`]
    ResAnalytics --> Assign2[Assignment: Project `bi-reporting`]
```

### Key Reservation Mechanics:
1. **Baseline Slots**: Dedicated slots provisioned continuously to handle steady-state query loads.
2. **Autoscaling Slots**: Dynamically added in response to query bursts, then scaled back down to zero when demand subsides.
3. **Idle Slot Sharing (`ignore_idle_slots = FALSE`)**:
   - If `prod-pipeline` is idle, its unutilized slots can be temporarily consumed by `adhoc-analysts`.
   - When `prod-pipeline` submits a new query, it immediately reclaims its baseline slots, throttling ad-hoc queries if necessary.
   - Set `ignore_idle_slots = TRUE` when strict latency guarantees are required and zero noisy-neighbor interference is permitted.
4. **Assignments**:
   - Link reservations to an Organization, Folder, or Project.
   - Can target specific job types: `QUERY`, `PIPELINE` (Dataform, load jobs), or `ML_EXTERNAL`.

---

## ⏳ Interactive vs. Batch Query Priorities

When submitting queries to BigQuery, you can configure query priority:

```mermaid
graph TD
    Query[Query Submitted] --> Priority{Job Priority?}
    Priority -->|"INTERACTIVE (Default)"| Immediate["Executes immediately<br/>Consumes active slot pool"]
    Priority -->|BATCH| Queued["Queued until idle cluster slots are free<br/>Runs within 24 hours without counting against concurrent query limits"]
```

### When to Use Batch Priority:
- **Nightly Aggregations & ETL**: Jobs that do not require instant human-facing output.
- **Bypassing Concurrency Limits**: Interactive queries have strict concurrent rate limits (e.g. 100 concurrent queries per project). Batch queries queue gracefully in the background and execute automatically as capacity permits without failing.

```bash
# Submitting a query with BATCH priority using the bq CLI
bq query \
  --use_legacy_sql=false \
  --batch=true \
  "SELECT customer_id, SUM(amount) FROM \`analytics.orders\` GROUP BY 1;"
```

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m5-l3-q1"
  domain="Domain 5: Operations & Reliability"
  question="A company runs its mission-critical real-time executive dashboard alongside dozens of ad-hoc exploratory queries executed by data science interns within the same GCP organization. Occasionally, large exploratory queries by interns cause the executive dashboard to breach its 5-second latency SLA. What capacity management strategy guarantees dashboard performance without completely isolating interns into a separate billing account?"
  options={[
    "A. Switch all queries (including executive dashboards) to BATCH priority.",
    "B. Create two distinct BigQuery Reservations under Enterprise Edition: one dedicated to the executive dashboard project with guaranteed baseline slots and ignore_idle_slots = TRUE, and a second reservation with autoscaling slots for the intern project.",
    "C. Delete the intern dataset and migrate interns to Cloud SQL.",
    "D. Manually restart the BigQuery slot allocation daemon every morning."
  ]}
  correctAnswer="B"
  explanation="Dedicated BigQuery Reservations isolate compute capacity per project or workload. Assigning guaranteed baseline slots to the executive dashboard reservation with ignore_idle_slots = TRUE ensures strict SLA predictability with zero noisy-neighbor interference from ad-hoc intern queries."
  distractors={{
    A: "Switching executive dashboards to BATCH priority queues queries for up to 24 hours, breaking the 5-second interactive latency requirement.",
    C: "Cloud SQL is a transactional RDBMS unsuitable for large-scale ad-hoc analytical scanning.",
    D: "BigQuery is fully managed and serverless; there is no user-managed slot allocation daemon to restart."
  }}
/>

<Quiz
  id="m5-l3-q2"
  domain="Domain 5: Operations & Reliability"
  question="An enterprise runs nightly BigQuery ETL pipelines that execute 250 concurrent transformation queries every night at 01:00 UTC. Recently, several queries failed with `rateLimitExceeded` because the project exceeded BigQuery's concurrent interactive query limit (100 concurrent queries). These ETL tables only need to be ready by 06:00 UTC. How should the engineer eliminate concurrency failures without paying for extra reservations?"
  options={[
    "A. Submit the nightly ETL queries with priority set to `BATCH` (`--batch=true`).",
    "B. Increase the Cloud Storage bucket class to Standard.",
    "C. Wrap every query inside `SELECT *` subqueries.",
    "D. Split the BigQuery tables across 5 different GCP regions."
  ]}
  correctAnswer="A"
  explanation="Submitting queries with `BATCH` priority tells BigQuery to queue jobs internally and run them automatically when idle cluster capacity becomes available (guaranteed within 24 hours). Crucially, `BATCH` queries do not count toward the strict per-project concurrent interactive query limit."
  distractors={{
    B: "Cloud Storage tiering does not affect BigQuery API concurrent query rate limits.",
    C: "Adding `SELECT *` subqueries increases bytes scanned and query latency without bypassing concurrent interactive query quotas.",
    D: "Splitting tables across 5 regions breaks cross-dataset SQL joins and increases cross-region egress fees."
  }}
/>

<Quiz
  id="m5-l3-q3"
  domain="Domain 5: Operations & Reliability"
  question="A BigQuery Administration project manages an organization-wide reservation pool of 1,000 slots divided evenly: 500 slots assigned to Finance (`ignore_idle_slots = FALSE`) and 500 slots assigned to Marketing (`ignore_idle_slots = FALSE`). At 03:00 UTC, Finance has zero active jobs running, while Marketing launches a massive campaign attribution backfill requiring 950 slots. What happens?"
  options={[
    "A. Marketing is strictly capped at 500 slots and the remaining 500 Finance slots sit completely idle.",
    "B. Marketing temporarily borrows Finance's 500 idle slots, scaling up to 1,000 slots seamlessly, and yields them back immediately if Finance submits an active query.",
    "C. The Marketing job fails with `resourcesExceeded`.",
    "D. Finance is billed extra per-TiB On-Demand fees for Marketing's backfill."
  ]}
  correctAnswer="B"
  explanation="When `ignore_idle_slots = FALSE` (the default setting), BigQuery dynamically shares any unutilized baseline slots across reservations within the same admin project and region. If Finance suddenly submits a high-priority query, BigQuery preemptively reclaims Finance's 500 baseline slots within seconds."
  distractors={{
    A: "Idle slot sharing only stops when `ignore_idle_slots = TRUE` is explicitly configured on the reservation.",
    C: "Slot contention causes stage queuing or dynamic slot sharing, not an automatic `resourcesExceeded` failure (unless shuffle memory per slot overflows).",
    D: "Reservations operate under capacity billing; sharing idle slots within the same reservation pool does not trigger On-Demand per-TiB charges."
  }}
/>
