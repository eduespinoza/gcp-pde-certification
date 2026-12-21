---
id: automation-and-dag-design
title: 5.2 Designing Automation & Cloud Composer DAG Best Practices
sidebar_label: 5.2 Composer DAG Design
---

# 5.2 Designing Automation & Cloud Composer DAG Best Practices

Cloud Composer (managed Apache Airflow) is Google Cloud's premier orchestration platform. Authoring performant, resilient, and repeatable DAGs requires adhering to strict architectural best practices tested thoroughly on the certification exam.

---

## 📐 Core Principles of Resilient DAG Design

```mermaid
graph TD
    DAG[Production Airflow DAG] --> P1[1. Idempotency: Running twice produces identical state]
    DAG --> P2[2. Zero Top-Level Execution: Fast DAG parsing < 1s]
    DAG --> P3["3. Non-Blocking Sensors: mode=reschedule"]
    DAG --> P4[4. Decoupled Compute: Operators trigger serverless jobs]
```

### 1. The Rule of Idempotency
A pipeline task is **idempotent** if running it multiple times with the exact same inputs produces the identical state as running it once.
- **Anti-pattern**: An `INSERT INTO` query without truncation or partition replacement. Retrying a failed task results in duplicate records.
- **Best Practice**: In BigQuery, use `WRITE_TRUNCATE` for target partitions, or use SQL `MERGE` statements:
  ```sql
  MERGE `analytics.daily_users` T
  USING `staging.daily_users` S
  ON T.user_id = S.user_id AND T.date = S.date
  WHEN MATCHED THEN
    UPDATE SET T.session_count = S.session_count
  WHEN NOT MATCHED THEN
    INSERT (user_id, date, session_count) VALUES (S.user_id, S.date, S.session_count);
  ```

### 2. Eliminating Top-Level Code in DAG Files
Airflow's scheduler parses every Python file in the `dags/` folder continuously (every 30 seconds).
- ❌ **Anti-Pattern**: Putting database queries, API calls, or heavy file reads at the global module level of the DAG file.
  ```python
  # BAD: This API call runs every 30 seconds on every DAG parsing loop!
  active_users = requests.get("https://api.internal/users").json()
  ```
- ✅ **Best Practice**: Move all computational logic inside tasks, operators, or Python functions executed by the `PythonOperator`.

### 3. Sensor Optimization: `reschedule` vs. `poke`
When waiting for upstream data (e.g. waiting for a file in GCS or an external BigQuery partition):
- `mode="poke"` (Default): The worker process stays alive, holding a worker slot and occupying cluster resources 24/7 while sleeping between checks.
- `mode="reschedule"` (Recommended): The sensor releases the worker slot between checks and goes to sleep, allowing other pipeline tasks to execute.

```python
wait_for_raw_file = GCSObjectExistenceSensor(
    task_id="wait_for_raw_file",
    bucket="enterprise-landing",
    object="incoming/{{ ds }}/orders.csv",
    mode="reschedule",  # Frees worker slot between checks!
    poke_interval=300,  # Checks every 5 minutes
    timeout=3600,       # Fails after 1 hour
)
```

---

## 🛠️ Complete Multi-Service Cloud Composer DAG

```python
from datetime import datetime, timedelta
from airflow import DAG
from airflow.providers.google.cloud.sensors.gcs import GCSObjectExistenceSensor
from airflow.providers.google.cloud.operators.dataproc import (
    DataprocCreateClusterOperator,
    DataprocSubmitJobOperator,
    DataprocDeleteClusterOperator
)
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

CLUSTER_NAME = "ephemeral-spark-{{ ds_nodash }}"
PROJECT_ID = "company-analytics"
REGION = "us-central1"

CLUSTER_CONFIG = {
    "master_config": {"num_instances": 1, "machine_type_uri": "n2-standard-4"},
    "worker_config": {"num_instances": 2, "machine_type_uri": "n2-standard-4"},
    "secondary_worker_config": {
        "num_instances": 10,
        "machine_type_uri": "n2-standard-4",
        "is_preemptible": True,
    },
}

with DAG(
    "ecommerce_nightly_etl",
    schedule_interval="0 1 * * *",
    start_date=datetime(2026, 1, 1),
    catchup=False,
    default_args={"retries": 2, "retry_delay": timedelta(minutes=5)},
) as dag:

    # 1. Wait for raw file with non-blocking sensor
    check_file = GCSObjectExistenceSensor(
        task_id="check_file",
        bucket="company-landing",
        object="raw/{{ ds }}/transactions.json",
        mode="reschedule",
        poke_interval=180,
    )

    # 2. Spin up ephemeral Dataproc cluster
    create_cluster = DataprocCreateClusterOperator(
        task_id="create_dataproc_cluster",
        project_id=PROJECT_ID,
        region=REGION,
        cluster_name=CLUSTER_NAME,
        cluster_config=CLUSTER_CONFIG,
    )

    # 3. Submit Spark Job
    submit_spark = DataprocSubmitJobOperator(
        task_id="submit_spark_job",
        project_id=PROJECT_ID,
        region=REGION,
        job={
            "placement": {"cluster_name": CLUSTER_NAME},
            "pyspark_job": {
                "main_python_file_uri": "gs://company-scripts/spark_transform.py",
                "args": ["--date", "{{ ds }}"],
            },
        },
    )

    # 4. Tear down cluster immediately
    delete_cluster = DataprocDeleteClusterOperator(
        task_id="delete_dataproc_cluster",
        project_id=PROJECT_ID,
        region=REGION,
        cluster_name=CLUSTER_NAME,
        trigger_rule="all_done",  # Deletes cluster even if Spark job fails!
    )

    # 5. Refresh BigQuery Data Marts
    refresh_bq = BigQueryInsertJobOperator(
        task_id="refresh_bq_marts",
        configuration={
            "query": {
                "query": "CALL `company-analytics.marts.refresh_sales`('{{ ds }}');",
                "useLegacySql": False,
            }
        },
    )

    check_file >> create_cluster >> submit_spark >> delete_cluster >> refresh_bq
```

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m5-l2-q1"
  domain="Domain 5: Operations & Reliability"
  question="A data team maintains an Apache Airflow DAG in Cloud Composer with 40 sensor tasks that wait for partner files to land on an SFTP server throughout the day. Although overall pipeline throughput is low, other critical DAGs are frequently delayed in a 'queued' state, and Celery workers show 100% capacity utilization. What is the root cause and optimal architectural fix?"
  options={[
    "A. The Airflow scheduler has crashed; restart the Cloud Composer environment.",
    "B. Sensor tasks are running in default `poke` mode, occupying all available worker slots while sleeping; change the sensor mode to `reschedule` so worker slots are released between checks.",
    "C. GKE node auto-repair is disabling compute instances; turn off GKE auto-repair.",
    "D. Double the number of BigQuery slots allocated to the project."
  ]}
  correctAnswer="B"
  explanation="By default, Airflow sensors run in `poke` mode, holding onto an active Celery worker slot continuously while sleeping between checks. With 40 sensors waiting simultaneously, worker slots are exhausted and starve critical DAGs. Switching sensors to `mode='reschedule'` releases the worker slot between intervals (or better yet, using Deferrable Operators frees worker slots altogether)."
  distractors={{
    A: "If the scheduler had crashed, DAGs would not even be queued; 100% Celery worker saturation confirms worker-slot starvation from blocking sensors.",
    C: "Disabling GKE auto-repair harms cluster reliability and does not release occupied Airflow sensor worker slots.",
    D: "BigQuery compute slots have no relationship to Cloud Composer Airflow Celery worker slot exhaustion."
  }}
/>

<Quiz
  id="m5-l2-q2"
  domain="Domain 5: Operations & Reliability"
  question="A Cloud Composer pipeline loads daily sales CSVs from GCS into a partitioned BigQuery table `sales.daily_orders` using `GCSToBigQueryOperator` with `write_disposition='WRITE_APPEND'`. After a transient failure, an engineer clicks 'Clear / Rerun' on yesterday's failed DAG run, only to discover duplicate rows in `daily_orders`. How should the engineer redesign the DAG task to guarantee idempotency across retries and backfills?"
  options={[
    "A. Target the exact partition decorator (`sales.daily_orders${{ ds_nodash }}`) and set `write_disposition='WRITE_TRUNCATE'` (or execute a BigQuery `MERGE` statement).",
    "B. Disable retries (`retries=0`) so tasks never rerun after failure.",
    "C. Run `SELECT DISTINCT *` every Sunday night via Cloud Scheduler.",
    "D. Switch `write_disposition` to `WRITE_EMPTY` so retries append nothing and fail."
  ]}
  correctAnswer="A"
  explanation="Idempotent pipelines produce the exact same result even when executed multiple times for the same logical execution date (`{{ ds }}`). Targeting the specific partition decorator (`table$YYYYMMDD`) with `WRITE_TRUNCATE` cleanly overwrites only that day's slice without disturbing other partitions or duplicating rows."
  distractors={{
    B: "Disabling retries leaves production pipelines fragile against transient network blips and breaks automated recovery.",
    C: "Rewriting the entire table with `SELECT DISTINCT *` once a week leaves dashboards showing corrupted duplicate revenue totals for up to 7 days.",
    D: "`WRITE_EMPTY` fails whenever the partition already contains partial data, blocking legitimate automated backfills."
  }}
/>

<Quiz
  id="m5-l2-q3"
  domain="Domain 5: Operations & Reliability"
  question="Shortly after deploying 15 new DAG Python files to Cloud Composer's `/dags` GCS bucket, the Airflow UI freezes, DAG parse times spike above 60 seconds, and Cloud SQL CPU jumps to 95%. Inspection of the DAG files reveals that developers wrote `Variable.get(...)` and BigQuery client API calls directly at the top module level outside any `PythonOperator` function. What should you instruct developers to do?"
  options={[
    "A. Move all `Variable.get()` lookups into Airflow Jinja templates (`{{ var.value.my_var }}`) or inside task execution functions, eliminating top-level API/DB calls.",
    "B. Increase the `schedule_interval` from daily to hourly.",
    "C. Store the DAG Python files in Bigtable instead of Cloud Storage.",
    "D. Grant `roles/editor` to the Cloud SQL database."
  ]}
  correctAnswer="A"
  explanation="The Airflow scheduler parses every Python file in `/dags` roughly every 30 seconds. Any top-level code (outside operators/callables) executes during every parse cycle, hammering the Airflow metadata database (Cloud SQL) and external APIs. Using Jinja templates (`{{ var.value... }}`) or reading variables inside task callables ensures calls happen only when a task actually runs."
  distractors={{
    B: "Changing `schedule_interval` does not stop the scheduler from continuously parsing top-level Python module code every few seconds.",
    C: "Cloud Composer strictly reads DAG definitions from its synchronized GCS `/dags` folder, not Bigtable.",
    D: "IAM permissions on Cloud SQL do not alleviate CPU overload caused by constant metadata queries during DAG parsing."
  }}
/>
