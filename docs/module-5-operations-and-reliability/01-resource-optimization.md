---
id: resource-optimization
title: "5.1 Resource Optimization: Compute & Cost"
sidebar_label: "5.1 Resource Optimization"
---

# 5.1 Resource Optimization: Compute & Cost

Optimizing compute and storage resources allows organizations to maximize throughput while minimizing cloud expenditures. On the PDE exam, a primary focus is optimizing **Dataproc clusters** and storage configurations.

---

## 💻 Dataproc: Ephemeral (Job-Scoped) vs. Persistent Clusters

A common operational dilemma on Google Cloud is whether to maintain long-running 24/7 Dataproc clusters or spin up ephemeral clusters per job.

```mermaid
graph TD
    Decision{What is the cluster workload pattern?}
    Decision -->|Scheduled batch jobs / Predictable daily pipelines| Ephemeral["Ephemeral (Job-Scoped) Cluster<br/>Spun up by Cloud Composer / CLI<br/>Runs job, tears down immediately<br/>0 cost when idle"]
    Decision -->|Ad-hoc interactive data science / Multiple streaming jobs| Persistent["Persistent Cluster with Autoscaling<br/>Uses Spot / Secondary Workers<br/>Shared metastore"]
```

### Head-to-Head Comparison:

| Dimension | Ephemeral (Job-Scoped) Clusters | Persistent Standing Clusters |
| :--- | :--- | :--- |
| **Lifecycle** | Created specifically for a single job or workflow; deleted as soon as the job finishes. | Runs 24/7 or for extended multi-month durations. |
| **Idle Cost** | **Zero idle cost** (no VMs running when there is no work). | Significant idle cost unless aggressively scaled to zero. |
| **Job Isolation** | Complete isolation. No risk of one misbehaved Spark job exhausting RAM or crashing another job. | Shared resources; risk of resource contention and noisy neighbors. |
| **Version Flexibility** | Each job can specify its own cluster image version, Java version, and Python libraries. | Upgrading Spark or OS packages requires migrating all existing pipelines. |
| **Startup Overhead** | Adds 90–180 seconds for cluster provisioning before job execution starts. | Immediate job execution (0 startup delay). |
| **Best Used For** | Scheduled nightly ETL/ELT pipelines orchestrated by Cloud Composer. | Interactive Jupyter / Zeppelin notebooks, Ad-hoc data discovery, continuous 24/7 streaming. |

---

## 💰 Dataproc Cost Optimization: Spot VMs & Autoscaling

To drive down Dataproc compute costs by up to 60–80%, use **Secondary Worker Nodes** configured with **Spot (Preemptible) VMs**.

```mermaid
graph TD
    subgraph Dataproc_Architecture ["Dataproc Architecture"]
        Master[Master Node: Standard VM / Highly Available 3 Masters]
        Primary[Primary Workers: Standard VMs / HDFS DataNodes]
        Secondary[Secondary Workers: Spot VMs / Compute-Only NodeManagers]
    end

    Master --> Primary
    Master --> Secondary
    Primary -->|Stores HDFS State| StorageHDFS[HDFS Local Storage]
    Secondary -. Compute Only: No HDFS Block Storage .-> Primary
```

### Golden Rules for Dataproc Spot Workers:
1. **Master Node**: Must **never** be Spot/Preemptible. Losing a master terminates the cluster.
2. **Primary Workers**: Must be standard persistent VMs. Primary workers host the Hadoop Distributed File System (HDFS) DataNode daemons. If too many DataNodes disappear simultaneously, HDFS experiences data corruption.
3. **Secondary Workers**: Can be up to **100% Spot VMs**. Secondary workers act purely as compute nodes (YARN NodeManagers). If Google Cloud reclaims a Spot VM, YARN simply reschedules the affected task onto another worker with zero job failure!
4. **Decouple with Cloud Storage Connector**:
   - Never store input or output data permanently in local HDFS disks.
   - Use the native **Google Cloud Storage connector (`gs://`)** as your storage layer. This allows clusters to be spun up and torn down at will without risking data loss.

---

## ⚡ BigQuery Cost Optimization Checklist

1. **Avoid `SELECT *`**: BigQuery charges based on the number of bytes read in queried columns. Projecting only needed columns reduces costs proportionally.
2. **Always Filter by Partition**: Ensure analytical queries specify partition boundaries (`WHERE date_col >= ...`) to prune unneeded physical storage segments.
3. **Enforce Query Maximum Bytes Billed**:
   - Prevent runaway rogue queries by setting the `--maximum_bytes_billed` limit on queries or setting project/user-level custom quotas.
4. **Utilize Table and Partition Expiration**: Automatically transition or delete stale scratch tables.

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m5-l1-q1"
  domain="Domain 5: Operations & Reliability"
  question="A marketing analytics company runs an Apache Spark job every night at 02:00 UTC that transforms customer clickstream data, taking 45 minutes on a 20-node cluster. During the remaining 23 hours of the day, no Spark jobs run. The company wants to minimize compute costs and prevent infrastructure sprawl while ensuring job failures do not occur due to machine preemption. Which architecture should the data engineer implement?"
  options={[
    "A. Keep a 20-node standard VM cluster running continuously 24/7 with a cron job on the master node.",
    "B. Use Cloud Composer to spin up an ephemeral Dataproc cluster consisting of 2 standard primary worker nodes and 18 Spot VM secondary workers, execute the Spark job reading/writing from Cloud Storage, and automatically delete the cluster upon completion.",
    "C. Provision a 20-node cluster composed entirely of Spot VMs, including the master node.",
    "D. Run the Spark job on a single Compute Engine instance with 128 vCPUs."
  ]}
  correctAnswer="B"
  explanation="Ephemeral clusters eliminate 23 hours of idle compute billing daily. Combining standard primary workers (to hold HDFS NameNode/YARN metadata safely) with Spot VM secondary workers reduces compute spend by up to 70% while ensuring preemption never causes cluster failure, and decoupling storage in GCS preserves data independently of cluster lifecycle."
  distractors={{
    A: "Keeping a 20-node cluster running 24/7 wastes 96% of daily compute spend on idle infrastructure.",
    C: "Master and primary worker nodes should never use Spot VMs, because preemption of the master node aborts the entire Spark job immediately.",
    D: "Running distributed Spark transformations on a single standalone Compute Engine VM creates a single point of failure and lacks managed autoscaling or Dataproc orchestration."
  }}
/>

<Quiz
  id="m5-l1-q2"
  domain="Domain 5: Operations & Reliability"
  question="A data platform team runs daily batch ETL jobs writing intermediate staging tables to a BigQuery dataset `analytics_scratch`. Over two years, the dataset has grown to 400 TB of forgotten temporary tables that analysts no longer query, driving up storage bills. You need an automated zero-code mechanism so future staging tables are automatically deleted 7 days after creation. What should you configure?"
  options={[
    "A. Set the default table expiration (`--default_table_expiration`) on the `analytics_scratch` dataset to 7 days (604,800 seconds).",
    "B. Enable BigQuery Time Travel for 2 days on the dataset.",
    "C. Create a Cloud Scheduler job that triggers a Compute Engine VM running `bq ls` and `bq rm`.",
    "D. Transition the BigQuery dataset to Cloud Storage Archive class."
  ]}
  correctAnswer="A"
  explanation="Setting the default table expiration on a BigQuery dataset automatically sets a TTL on every newly created table in that dataset (unless overridden), purging temporary scratch tables after 7 days with zero ongoing maintenance or scripts."
  distractors={{
    B: "Time Travel controls how long deleted/mutated historical states remain recoverable after table deletion or modification—it does not delete active tables.",
    C: "Building custom cron/VM deletion scripts introduces unnecessary infrastructure when BigQuery has native dataset and partition expiration settings.",
    D: "BigQuery manages its own storage tiers (Active vs Long-Term automatic discount after 90 days) and does not transition datasets to GCS Archive class."
  }}
/>

<Quiz
  id="m5-l1-q3"
  domain="Domain 5: Operations & Reliability"
  question="An analyst organization executes ad-hoc PySpark scripts once a day via Cloud Composer. Managing Dataproc cluster sizing, initialization actions, and GCS bucket permissions for worker VMs has become an operational burden. They want pure per-second billing for Spark execution with zero VM cluster creation or deletion tasks. Which service should they adopt?"
  options={[
    "A. Dataproc Serverless (Batch Spark workloads via `DataprocCreateBatchOperator`).",
    "B. Always-on Dataproc cluster with Enhanced Flexibility Mode (EFM) disabled.",
    "C. Cloud Run with 16 GiB RAM executing Spark local mode.",
    "D. Apache Hadoop on GKE Autopilot managed manually with Helm charts."
  ]}
  correctAnswer="A"
  explanation="Dataproc Serverless executes Spark batch workloads without provisioning, configuring, or tearing down persistent GCE clusters. Google manages executor autoscaling automatically and bills strictly per second of vCPU, memory, and shuffle storage used during execution."
  distractors={{
    B: "Always-on Dataproc clusters still require cluster sizing and incur idle VM costs when jobs are not running.",
    C: "Cloud Run is built for stateless HTTP/event microservices with strict execution timeouts and cannot orchestrate multi-node distributed Spark executors.",
    D: "Self-managing Hadoop/Spark on Kubernetes via Helm charts increases operational overhead rather than eliminating infrastructure management."
  }}
/>
