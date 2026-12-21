---
id: monitoring-and-troubleshooting
title: 5.4 Monitoring, Observability & Troubleshooting
sidebar_label: 5.4 Monitoring & Debugging
---

# 5.4 Monitoring, Observability & Troubleshooting

Maintaining visibility into data platform health enables prompt detection of pipeline failures, slot bottlenecks, and cost anomalies.

---

## 📈 BigQuery Observability with `INFORMATION_SCHEMA`

BigQuery exposes real-time administrative telemetry through system views in `INFORMATION_SCHEMA`. This is the primary method for diagnosing high query costs, runaway slot usage, and execution failures.

```mermaid
graph TD
    InfoSchema[BigQuery INFORMATION_SCHEMA]
    InfoSchema --> Jobs[JOBS_BY_*<br/>Execution time, slots used, bytes billed, error codes]
    InfoSchema --> Res[RESERVATIONS_TIMELINE<br/>Slot utilization, autoscale triggers]
    InfoSchema --> Stream[STREAMING_TIMELINE<br/>Storage Write API throughput & latency]
```

### Finding the Top 5 Most Expensive Queries in the Last 24 Hours:
```sql
SELECT
  job_id,
  user_email,
  query,
  total_bytes_billed / POW(10, 12) AS tb_billed,
  (total_bytes_billed / POW(10, 12)) * 6.25 AS estimated_cost_usd,
  total_slot_ms / (1000 * 60) AS slot_minutes,
  creation_time
FROM
  `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE
  creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 24 HOUR)
  AND job_type = 'QUERY'
ORDER BY
  total_bytes_billed DESC
LIMIT 5;
```

### Identifying Queries Experiencing Severe Slot Contention:
```sql
SELECT
  job_id,
  user_email,
  start_time,
  end_time,
  -- High wait ratio indicates query spent time waiting for slots
  job_stages[SAFE_OFFSET(0)].wait_ms_avg AS first_stage_wait_ms,
  total_slot_ms
FROM
  `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE
  creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR)
  AND error_result IS NULL
ORDER BY
  first_stage_wait_ms DESC
LIMIT 10;
```

---

## 🚨 Troubleshooting Common Data Platform Errors

The certification exam frequently presents exact error codes and asks for the proper diagnosis:

| Error Code / Symptom | Root Cause | Recommended Remedy |
| :--- | :--- | :--- |
| **`quotaExceeded: Exceeded rate limits`** | Too many table modifications or API requests per second (e.g. creating/dropping tables or streaming inserts). | Implement **exponential backoff with jitter** in producer clients; consolidate micro-batch table writes; use BigQuery Storage Write API with batch commits. |
| **`resourcesExceeded: Query exceeded memory limits during shuffle`** | Intermediate shuffle memory exhausted during massive un-indexed `JOIN` or unpartitioned `ORDER BY`. | Filter data prior to joins; do not join large tables on un-clustered high-cardinality strings; remove global `ORDER BY` from non-final subqueries. |
| **Dataflow: `System lag keeps growing`** | The streaming Dataflow pipeline cannot keep pace with the ingestion volume from Pub/Sub. | Check worker CPU/memory in Cloud Monitoring; increase max workers (`--maxNumWorkers`); verify that external downstream sinks (e.g. Bigtable) are not throttling writes. |
| **Pub/Sub: `Oldest unacknowledged message age spike`** | Downstream consumers (Dataflow workers or subscribers) are crashing or unable to process messages fast enough. | Check consumer worker logs in Cloud Logging for unhandled exceptions; inspect dead-letter subscription for schema anomalies. |

---

## 💰 Billing Anomaly Alerts & Budgets

To protect against runaway cloud costs:
1. **Cloud Billing Budgets & Alerts**:
   - Set threshold alerts at 50%, 80%, 100%, and 120% of forecasted monthly budget.
   - Attach a Cloud Pub/Sub notification to trigger a Cloud Function that automatically disables billing or caps query quotas when spend exceeds critical limits.
2. **BigQuery Custom Quotas**:
   - Set maximum daily query usage limits per project or per user (e.g., limit developer ad-hoc queries to 2 TB scanned per day).

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m5-l4-q1"
  domain="Domain 5: Operations & Reliability"
  question="A streaming Dataflow pipeline consumes messages from Cloud Pub/Sub and writes analytical records to Cloud Bigtable. At 14:00, operational alarms fire: Pub/Sub oldest unacknowledged message age rises rapidly, Dataflow system latency jumps from 2 seconds to 35 minutes, and Dataflow worker VMs have reached `--maxNumWorkers` at 95% CPU utilization. What is the first diagnostic step and recommended remediation?"
  options={[
    "A. Delete the Pub/Sub topic and re-create it.",
    "B. Inspect Cloud Bigtable CPU utilization and write latency metrics in Cloud Monitoring; if Bigtable is throttled or hot-spotting, add Bigtable nodes or fix row-key hashing, and increase Dataflow `--maxNumWorkers`.",
    "C. Switch Dataflow to DirectRunner.",
    "D. Grant the Dataflow service account `roles/owner` permissions."
  ]}
  correctAnswer="B"
  explanation="Rising Pub/Sub backlog age and Dataflow system lag alongside saturated worker CPUs signals backpressure or sink throttling. When writing to Cloud Bigtable, sink throttling (100% CPU or key hot-spotting) backs up Dataflow workers in memory, spiking CPU and lag. Inspecting Bigtable metrics and scaling nodes/fixing row keys clears the bottleneck."
  distractors={{
    A: "Deleting the Pub/Sub topic permanently drops unread production messages without fixing sink throttling.",
    C: "DirectRunner executes single-machine local testing and cannot scale to production streaming volumes.",
    D: "Permission elevation (`roles/owner`) violates least privilege and does not solve compute or Bigtable sink capacity saturation."
  }}
/>

<Quiz
  id="m5-l4-q2"
  domain="Domain 5: Operations & Reliability"
  question="BigQuery finance analysts report that daily reporting queries occasionally spike to 40 minutes of execution time even though they process very little data. You need to inspect historical job metadata across the project—specifically finding queries with the highest slot wait times (`first_stage_wait_ms`), total slot milliseconds, and bytes billed over the past 14 days using SQL. Which system view should you query?"
  options={[
    "A. `SELECT * FROM \`region-us\`.INFORMATION_SCHEMA.JOBS_BY_PROJECT`",
    "B. `SELECT * FROM \`my_dataset\`.__TABLES__`",
    "C. Cloud Storage Object Lifecycle logs.",
    "D. `SHOW PROCESSLIST;` in Cloud Spanner."
  ]}
  correctAnswer="A"
  explanation="`region-<REGION>.INFORMATION_SCHEMA.JOBS_BY_PROJECT` provides rich per-job telemetry (total_slot_ms, total_bytes_billed, job_stages, wait times, user_email) across all queries in the project, allowing engineers to diagnose slot contention, skew, and expensive rogue queries directly in SQL."
  distractors={{
    B: "`__TABLES__` only returns static storage row counts and byte sizes of tables inside one dataset, not execution telemetry or wait times.",
    C: "Cloud Storage lifecycle logs only track object class transitions and deletions in GCS buckets.",
    D: "Cloud Spanner process lists track relational OLTP transactions, not BigQuery analytical job slots."
  }}
/>

<Quiz
  id="m5-l4-q3"
  domain="Domain 5: Operations & Reliability"
  question="Another team notices their streaming Dataflow job writing from Pub/Sub to BigQuery exhibits increasing `data_watermark_age` (growing lag), EXCEPT Dataflow worker CPU utilization is near 10% and `--maxNumWorkers` has not been reached. What is the most probable root cause?"
  options={[
    "A. Workers are I/O-bound or blocked waiting on downstream synchronous calls/BigQuery streaming buffer backpressure, or a stuck stateful DoFn / external API timeout rather than compute-bound CPU.",
    "B. Cloud Composer is out of Celery worker slots.",
    "C. BigQuery tables have automatically transitioned to Coldline storage.",
    "D. Pub/Sub automatically deleted messages after 5 minutes."
  ]}
  correctAnswer="A"
  explanation="Increasing watermark lag paired with very low CPU (~10%) indicates workers are blocked waiting rather than actively crunching data. Common causes include slow external API calls inside `DoFn`, BigQuery streaming quota/rate throttling without sufficient parallelism, or a single hot key in a stateful `DoFn` / `GroupByKey` stalling watermark advancement."
  distractors={{
    B: "Once Dataflow streaming is running, it runs continuously on GCE VMs independently of Cloud Composer Celery workers.",
    C: "BigQuery long-term storage pricing is strictly a billing discount after 90 days; it has zero impact on streaming ingestion availability or latency.",
    D: "Pub/Sub default message retention is 7 days (configurable up to 31 days), not 5 minutes."
  }}
/>
