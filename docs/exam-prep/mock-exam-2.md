---
id: mock-exam-2
title: "PDE Full-Length Mock Exam 2: Advanced Architecture & Edge Cases"
sidebar_label: "📝 Mock Exam 2 (50 Qs)"
---

# PDE Full-Length Mock Exam 2: Advanced Architecture & Edge Cases

Welcome to **Mock Exam 2**. This advanced exam contains **50 scenario-based questions** designed to test complex architectural troubleshooting, multi-service integrations, subtle distractor traps, and modern Google Cloud data capabilities.

### Domain Distribution:
- **Domain 1**: Designing Data Processing Systems (Questions 1–11, ~22%)
- **Domain 2**: Ingesting & Processing Data (Questions 12–24, ~25%)
- **Domain 3**: Storing the Data (Questions 25–34, ~20%)
- **Domain 4**: Preparing & Using Data for Analysis (Questions 35–41, ~15%)
- **Domain 5**: Maintaining & Automating Workloads (Questions 42–50, ~18%)

---

## 🏛️ Domain 1: Designing Data Processing Systems (Qs 1–11)

<Quiz
  id="m2-q1"
  domain="Domain 1: Security & Compliance"
  question="An international banking conglomerate wants to allow analysts in the United States, Singapore, and the European Union to query unified transaction history. European data protection laws forbid exporting EU citizen names or card numbers to foreign jurisdictions. Which architecture achieves global analysis with zero raw data egress from the EU?"
  options={[
    "A. Configure BigQuery Omni on an EU multi-region dataset, tokenize sensitive PII in place using Cloud DLP with crypto-deterministic keys before query exposure, and grant foreign analysts access to query only aggregate metrics in the EU dataset.",
    "B. Export EU tables to an unencrypted CSV bucket in us-central1 every night.",
    "C. Create a Compute Engine VM in Germany running an SFTP server accessible by US analysts over public internet.",
    "D. Grant all foreign analysts the primitive Editor role on the EU project."
  ]}
  correctAnswer="A"
  explanation="BigQuery Omni and regional dataset constraints allow data to remain physically resident within Europe. Tokenizing sensitive identifiers via Cloud DLP ensures that even internal queries do not expose raw PII, while querying the EU dataset in place guarantees that raw sequence records never leave European physical borders."
  distractors={{
    B: "Exporting raw tables to a US bucket physically transfers customer data overseas, violating European data sovereignty laws.",
    C: "SFTP file transfers over public internet violate security standards and break residency mandates.",
    D: "Granting primitive Editor role violates least privilege and allows foreign analysts to extract or delete raw records."
  }}
/>

<Quiz
  id="m2-q2"
  domain="Domain 1: Security & Compliance"
  question="A security compliance officer requires that all customer analytics data stored in BigQuery be encrypted with keys where the customer retains full lifecycle control. Furthermore, the compliance officer requires an automated, non-disruptive key rotation every 90 days. Which key configuration satisfies this requirement?"
  options={[
    "A. Cloud KMS symmetric CryptoKey configured with an automated 90-day rotation schedule assigned as a Customer-Managed Encryption Key (CMEK) on the BigQuery dataset.",
    "B. Customer-Supplied Encryption Keys (CSEK) supplied via API header on every query.",
    "C. Google-managed default encryption.",
    "D. Asymmetric RSA 4096-bit signing keys stored on developer laptops."
  ]}
  correctAnswer="A"
  explanation="Customer-Managed Encryption Keys (CMEK) via Cloud KMS allow configuring an automated rotation period (e.g. 90 days). When rotated, new data is encrypted with the newest key version while historical data remains accessible via older versions without requiring manual table re-encryption."
  distractors={{
    B: "CSEK is not supported on BigQuery datasets or tables (only supported on Cloud Storage and Compute Engine persistent disks).",
    C: "Google-managed default encryption does not provide customer ownership or customizable rotation policies.",
    D: "Asymmetric signing keys cannot be used for symmetric block storage encryption in BigQuery."
  }}
/>

<Quiz
  id="m2-q3"
  domain="Domain 1: Security & Compliance"
  question="A healthcare enterprise runs a real-time clinical stream through Cloud Dataflow into BigQuery. Patient Social Security Numbers (SSN) must be de-identified before entering storage, but researchers need to join patient vitals across different clinical visits without revealing the SSN. Which Cloud DLP transformation must be used?"
  options={[
    "A. Crypto-deterministic tokenization using format-preserving encryption (FPE).",
    "B. Truncation of the first 5 digits.",
    "C. Redaction of all digits with asterisks.",
    "D. Character masking with random salt per record."
  ]}
  correctAnswer="A"
  explanation="Crypto-deterministic tokenization generates a consistent, deterministic surrogate pseudonym for any given plaintext SSN. Because the same input produces the same output token, research queries can join tables across clinical visits without ever exposing the real SSN."
  distractors={{
    B: "Truncating 5 digits creates duplicate partial numbers and destroys patient uniqueness.",
    C: "Redacting all digits completely removes the identifier, making cross-table joins impossible.",
    D: "Using a random salt per record causes identical SSNs to produce different tokens, breaking referential integrity."
  }}
/>

<Quiz
  id="m2-q4"
  domain="Domain 1: Reliability & Fidelity"
  question="A data pipeline ingests financial ledgers from an external partner via Cloud Storage. The upstream partner periodically re-transmits batches containing duplicate transactions due to network timeouts. What pipeline pattern guarantees that duplicate input files do not create double entries in BigQuery?"
  options={[
    "A. Use BigQuery write disposition WRITE_TRUNCATE scoped to the target daily partition, or use a SQL MERGE statement matching on transaction_id.",
    "B. Set BigQuery write disposition to WRITE_APPEND.",
    "C. Configure Cloud Storage bucket versioning.",
    "D. Rely on Pub/Sub duplicate delivery."
  ]}
  correctAnswer="A"
  explanation="Designing an idempotent pipeline requires that duplicate executions yield the same state. Using WRITE_TRUNCATE on daily partitions or executing a SQL MERGE with transaction_id as the match condition ensures that existing records are updated or replaced rather than duplicated."
  distractors={{
    B: "WRITE_APPEND inserts all records repeatedly, directly causing duplicate entries.",
    C: "Bucket versioning retains past file versions in GCS but does not prevent duplicate rows from being ingested into BigQuery.",
    D: "Pub/Sub provides at-least-once delivery, which can introduce duplicates rather than eliminate them."
  }}
/>

<Quiz
  id="m2-q5"
  domain="Domain 1: Reliability & Fidelity"
  question="An enterprise requires a global transactional database that provides multi-region synchronous write replication, external consistency using atomic clocks, zero maintenance downtime, and an availability SLA of 99.999%. Which database should be provisioned?"
  options={[
    "A. Cloud Spanner in a multi-region configuration",
    "B. Cloud SQL for PostgreSQL High Availability",
    "C. Cloud Bigtable with 2 nodes",
    "D. Cloud Firestore in Datastore mode"
  ]}
  correctAnswer="A"
  explanation="Cloud Spanner is the only Google Cloud relational database providing multi-region synchronous replication with external consistency (TrueTime) and a 99.999% SLA. It eliminates regional failover lag and prevents split-brain anomalies."
  distractors={{
    B: "Cloud SQL HA is regional (not multi-region synchronous) and requires 60–120 seconds of failover time.",
    C: "Bigtable is a NoSQL key-value store with single-row atomicity; it does not offer multi-row relational ACID transactions.",
    D: "Firestore does not provide multi-region relational SQL analytics or 99.999% continental transactional consensus."
  }}
/>

<Quiz
  id="m2-q6"
  domain="Domain 1: Data Migrations"
  question="An enterprise needs to migrate an existing 8 TB operational Oracle database to Cloud SQL for PostgreSQL with minimal downtime (< 5 minutes). Which migration tool and strategy should be used?"
  options={[
    "A. Database Migration Service (DMS) for continuous initial dump and ongoing CDC replication, followed by a cutover.",
    "B. Take an offline cold backup with RMAN, ship physical disks, and restore.",
    "C. Export data to CSV files and load using BigQuery DTS.",
    "D. Re-type all records manually."
  ]}
  correctAnswer="A"
  explanation="Database Migration Service (DMS) provides automated, serverless database migration. It handles initial schema and data loading followed by continuous CDC replication from the source database, enabling near-zero downtime cutover in minutes."
  distractors={{
    B: "Cold backups require hours of application downtime during transfer and hydration.",
    C: "BigQuery DTS loads analytical tables into BigQuery, not operational databases into Cloud SQL.",
    D: "Manual entry is unfeasible for an 8 TB enterprise database."
  }}
/>

<Quiz
  id="m2-q7"
  domain="Domain 1: Security & Compliance"
  question="An engineer needs to prevent unauthorized users from exfiltrating sensitive analytics data to an external Google Cloud project using stolen service account keys. Which security architecture enforces this perimeter?"
  options={[
    "A. VPC Service Controls (VPC-SC) perimeter enclosing the BigQuery and Cloud Storage projects.",
    "B. Cloud Armor security policy.",
    "C. IAM custom roles.",
    "D. Cloud NAT gateway."
  ]}
  correctAnswer="A"
  explanation="VPC Service Controls forms a secure perimeter around Google Cloud APIs. Even if an attacker obtains valid credentials, any API request attempting to move data across the perimeter to an unauthorized destination is denied."
  distractors={{
    B: "Cloud Armor filters HTTP requests at the load balancer; it does not secure storage APIs.",
    C: "IAM roles govern permissions within a project, but cannot prevent an authorized credential from exporting data to an external project unless constrained by VPC-SC.",
    D: "Cloud NAT provides outbound routing for private VMs; it does not enforce data perimeter boundaries."
  }}
/>

<Quiz
  id="m2-q8"
  domain="Domain 1: Flexibility & Portability"
  question="A data engineering team wants to manage their data warehouse transformation pipelines in BigQuery using declarative SQL files, version control in Git, automated unit assertions, and dependency trees. Which Google Cloud service natively provides this?"
  options={[
    "A. Dataform",
    "B. Cloud Data Fusion",
    "C. Cloud Dataproc",
    "D. Cloud Workflows"
  ]}
  correctAnswer="A"
  explanation="Dataform allows data teams to develop, version control, and orchestrate complex SQL workflows in BigQuery using SQLX, built-in dependency management with ref(), and data quality assertions."
  distractors={{
    B: "Cloud Data Fusion is a visual drag-and-drop ETL tool built on CDAP.",
    C: "Dataproc runs Spark/Hadoop clusters, which require cluster management and programming in Scala/Python/Java.",
    D: "Cloud Workflows orchestrates serverless microservices via YAML, not native SQL dependency graphs."
  }}
/>

<Quiz
  id="m2-q9"
  domain="Domain 1: Security & Compliance"
  question="A regulatory requirement states that data engineers must not be able to view sensitive credit card numbers in a BigQuery table, but application backend services must be able to view the full unmasked digits. How should this be implemented?"
  options={[
    "A. Create Policy Tags in Dataplex, attach a Data Masking rule (e.g. hash or nullify) to the column, and grant only the application service account the 'Fine-Grained Reader' role.",
    "B. Create two separate tables and copy data daily.",
    "C. Grant engineers roles/bigquery.admin.",
    "D. Use Cloud KMS to encrypt the entire disk partition manually."
  ]}
  correctAnswer="A"
  explanation="Policy Tags enable column-level dynamic data masking. Users without the Fine-Grained Reader role see masked or nullified values, while authorized service accounts granted the role see the raw plaintext values."
  distractors={{
    B: "Duplicate tables create synchronization drift and increase storage expenses.",
    C: "Granting admin roles bypasses security and reveals all unmasked data to engineers.",
    D: "Manual disk encryption does not provide granular column-level masking in SQL."
  }}
/>

<Quiz
  id="m2-q10"
  domain="Domain 1: Reliability & Fidelity"
  question="An organization must ensure business continuity with an RPO of 0 and an RTO under 2 minutes for its operational MySQL database in the event of a zonal data center outage. What configuration meets these parameters?"
  options={[
    "A. Cloud SQL High Availability (HA) with automatic cross-zone failover.",
    "B. Standalone Cloud SQL instance with daily automated backups.",
    "C. Compute Engine VM running MySQL with local SSD disks.",
    "D. Cloud Storage bucket with standard storage class."
  ]}
  correctAnswer="A"
  explanation="Cloud SQL HA synchronously replicates data blocks to a standby instance in a secondary zone. If the primary zone fails, failover occurs automatically in 60–120 seconds (RTO < 2 min) with zero data loss (RPO = 0)."
  distractors={{
    B: "Restoring from daily backups can take hours (RTO > 2 hours) and loses up to 24 hours of data (RPO = 24 hours).",
    C: "Single-node VMs on local SSD lose all data on machine failure and lack automated failover.",
    D: "Cloud Storage is an object store, not a relational transactional database."
  }}
/>

<Quiz
  id="m2-q11"
  domain="Domain 1: Data Migrations"
  question="A company has 200 TB of log files on an on-premises network storage array. The available network connection to Google Cloud is a 1 Gbps dedicated link. How long would a continuous transfer take over the network, and is Transfer Appliance recommended?"
  options={[
    "A. Network transfer takes ~18.5 days; Transfer Appliance is recommended if migration must complete in under 5 days.",
    "B. Network transfer takes 20 seconds; Transfer Appliance is never needed.",
    "C. Network transfer takes 10 years.",
    "D. Network transfer is impossible over 1 Gbps."
  ]}
  correctAnswer="A"
  explanation="200 TB over a saturated 1 Gbps connection takes mathematically: `(200 * 10^12 * 8) / (10^9) = 1,600,000 seconds ≈ 18.5 days`. If the migration deadline is tighter than 18 days, Google Cloud Transfer Appliance provides a physical high-speed alternative."
  distractors={{
    B: "20 seconds is mathematically impossible over a 1 Gbps link for 200 TB.",
    C: "10 years assumes an extremely slow connection like 2 Mbps, not 1 Gbps.",
    D: "Network transfer is completely possible over 1 Gbps, but takes ~18.5 days under ideal conditions."
  }}
/>

---

## 🌊 Domain 2: Ingesting & Processing Data (Qs 12–24)

<Quiz
  id="m2-q12"
  domain="Domain 2: Ingesting & Processing"
  question="A pipeline running on Cloud Dataflow processes mobile telemetry. Sensor records occasionally arrive 20 minutes late due to intermittent connectivity. The business dashboard requires rolling 5-minute averages updated every 1 minute. Which windowing strategy ensures that delayed sensor data updates previously emitted metrics?"
  options={[
    "A. Sliding windows (5-minute size, 1-minute slide) with event-time watermarking, allowed lateness of at least 25 minutes, and Accumulation mode.",
    "B. Tumbling windows of 5 minutes with processing-time trigger and 0 allowed lateness.",
    "C. Session windows with 5-minute gap.",
    "D. Global window with after-each-element trigger."
  ]}
  correctAnswer="A"
  explanation="Sliding windows with 5-minute duration and 1-minute slide satisfy the rolling calculation. Event-time watermarks track event occurrence, allowed lateness of >= 25 minutes prevents dropping 20-minute-late data, and Accumulation mode re-emits updated aggregates for closed windows."
  distractors={{
    B: "Tumbling windows do not provide rolling 1-minute slide metrics, and 0 allowed lateness drops all delayed mobile records.",
    C: "Session windows require gaps of inactivity and do not produce regular 1-minute sliding metrics.",
    D: "Global windows without temporal bounds fail to calculate 5-minute rolling averages."
  }}
/>

<Quiz
  id="m2-q13"
  domain="Domain 2: Ingesting & Processing"
  question="An Apache Beam streaming pipeline crashes whenever it receives an unexpected JSON schema format from third-party webhook partners. What pattern isolates corrupt elements without stopping pipeline execution?"
  options={[
    "A. Dead Letter Queue (DLQ) pattern routing invalid records to a secondary TaggedOutput sink.",
    "B. Increasing worker VM RAM size.",
    "C. Restarting the pipeline hourly with a cron job.",
    "D. Dropping all records silently."
  ]}
  correctAnswer="A"
  explanation="Using a Dead Letter Queue via Beam's TaggedOutput isolates malformed payloads to a quarantine destination (such as GCS or a separate Pub/Sub topic) while allowing the main pipeline to continue processing valid records without failure."
  distractors={{
    B: "Increasing RAM does not prevent schema validation exceptions in user code.",
    C: "Restarting pipelines hourly introduces downtime and fails to fix corrupt records.",
    D: "Silently dropping records causes undetectable data loss and violates regulatory auditing rules."
  }}
/>

<Quiz
  id="m2-q14"
  domain="Domain 2: Ingesting & Processing"
  question="An IoT architecture requires in-order message delivery for each individual machine sensor, but requires horizontal auto-scaling across 100,000 distinct machines. How should Pub/Sub be configured?"
  options={[
    "A. Enable message ordering and assign the machine ID as the Ordering Key for every message.",
    "B. Create 100,000 separate topics.",
    "C. Set Pub/Sub subscription acknowledgment deadline to 1 second.",
    "D. Use a single pull subscriber thread."
  ]}
  correctAnswer="A"
  explanation="Pub/Sub Ordering Keys guarantee that messages published with the same key (machine ID) are delivered in strict chronological order to subscribers, while messages with different keys are processed in parallel across workers."
  distractors={{
    B: "Managing 100,000 topics creates massive management overhead and exhausts project quotas.",
    C: "Shortening ack deadlines causes premature message redeliveries and worsens ordering issues.",
    D: "A single subscriber thread eliminates horizontal parallelism and creates massive backlog."
  }}
/>

<Quiz
  id="m2-q15"
  domain="Domain 2: Ingesting & Processing"
  question="A streaming pipeline must join real-time sensor measurements with a slow-changing table of asset calibration metadata stored in Cloud Storage. What Apache Beam construct is designed for this?"
  options={[
    "A. Side Input (PCollectionView as a Dict or Map)",
    "B. External JDBC query inside process() for each element",
    "C. Hardcoded values in Python code",
    "D. Writing data to worker local disks"
  ]}
  correctAnswer="A"
  explanation="Beam Side Inputs allow a main PCollection to be joined with secondary or slow-changing datasets. The side input data is broadcast and cached across workers, eliminating per-element external database calls."
  distractors={{
    B: "Querying an external database for every streaming element causes high latency and database connection exhaustion.",
    C: "Hardcoded values require redeploying the pipeline whenever calibration metadata changes.",
    D: "Local disks are ephemeral and not shared across distributed worker instances."
  }}
/>

<Quiz
  id="m2-q16"
  domain="Domain 2: Ingesting & Processing"
  question="A team needs to stream events from Pub/Sub into BigQuery with zero transformation logic. What is the most cost-effective and operationally simple ingestion method?"
  options={[
    "A. BigQuery Subscription directly on the Pub/Sub topic",
    "B. Cloud Dataflow pipeline with custom Beam Java code",
    "C. Spark Structured Streaming on Dataproc",
    "D. Cloud Run service reading and executing SQL INSERT queries"
  ]}
  correctAnswer="A"
  explanation="Pub/Sub BigQuery Subscriptions stream messages directly from Pub/Sub into BigQuery tables without provisioning compute instances or maintaining Dataflow pipelines, minimizing cost and maintenance."
  distractors={{
    B: "A Dataflow pipeline adds compute worker costs when no custom transformation is required.",
    C: "Dataproc clusters require VM management and continuous idle compute costs.",
    D: "Cloud Run with individual SQL INSERT queries hits rate limits and incurs higher compute overhead."
  }}
/>

<Quiz
  id="m2-q17"
  domain="Domain 2: Ingesting & Processing"
  question="An analytics department runs complex Apache Spark jobs nightly against Cloud Storage. The team wants serverless execution without managing cluster configurations or resizing VMs. Which Google Cloud service meets this requirement?"
  options={[
    "A. Dataproc Serverless for Spark",
    "B. Cloud Dataflow",
    "C. Compute Engine VM running Spark",
    "D. Cloud Bigtable"
  ]}
  correctAnswer="A"
  explanation="Dataproc Serverless runs native PySpark, Spark SQL, and Spark Scala batch workloads without requiring cluster provisioning or sizing, autoscaling compute dynamically per job."
  distractors={{
    B: "Cloud Dataflow executes Apache Beam pipelines, requiring rewriting Spark code.",
    C: "Compute Engine VMs require manual OS maintenance, scaling, and cluster coordination.",
    D: "Cloud Bigtable is a NoSQL storage database, not a distributed compute processing framework."
  }}
/>

<Quiz
  id="m2-q18"
  domain="Domain 2: Ingesting & Processing"
  question="How should a data engineer update the transformation code of an active production streaming Dataflow pipeline without dropping in-flight messages or losing windowed state?"
  options={[
    "A. Submit the new pipeline job using the '--update' option with the same job name and matching transform names.",
    "B. Cancel the active pipeline and launch a new job.",
    "C. Delete the Pub/Sub topic.",
    "D. Stop the worker VMs manually."
  ]}
  correctAnswer="A"
  explanation="Dataflow supports in-place pipeline updates (`--update`). It checks DAG compatibility and transfers buffered in-flight messages and window state to the new job without data loss."
  distractors={{
    B: "Canceling a streaming pipeline terminates buffered state and causes message loss.",
    C: "Deleting the topic deletes all messages.",
    D: "Stopping worker VMs triggers Dataflow autoscaling to spin up replacement VMs, interrupting processing."
  }}
/>

<Quiz
  id="m2-q19"
  domain="Domain 2: Ingesting & Processing"
  question="What Pub/Sub configuration parameter controls the maximum time a subscriber has to acknowledge a message before redelivery is triggered?"
  options={[
    "A. Acknowledgment deadline",
    "B. Message retention duration",
    "C. Maximum delivery attempts",
    "D. Expiration period"
  ]}
  correctAnswer="A"
  explanation="The acknowledgment deadline (between 10 and 600 seconds) defines how long a subscriber has to acknowledge message receipt before Pub/Sub attempts redelivery."
  distractors={{
    B: "Message retention duration dictates how long unacknowledged messages remain in storage before expiration.",
    C: "Maximum delivery attempts governs the dead-letter threshold.",
    D: "Expiration period dictates when an idle subscription is automatically deleted."
  }}
/>

<Quiz
  id="m2-q20"
  domain="Domain 2: Ingesting & Processing"
  question="A streaming Dataflow job shows high system lag, but worker CPU utilization is hovering below 12%. What is the most probable cause?"
  options={[
    "A. Worker CPU is saturated.",
    "B. The pipeline is bottlenecked by a slow external API call or severe key skew concentrating work on a single thread.",
    "C. Cloud Storage is unavailable.",
    "D. The pipeline is running in batch mode."
  ]}
  correctAnswer="B"
  explanation="When system lag grows but overall CPU is low, workers are typically waiting on synchronous external I/O (like slow HTTP requests) or suffering from key skew where one worker is overloaded while the rest sit idle."
  distractors={{
    A: "Low CPU (< 12%) indicates workers are idle, not saturated.",
    C: "Storage unavailability would throw continuous I/O exceptions rather than silent lag growth.",
    D: "Batch pipelines do not report streaming system lag metrics."
  }}
/>

<Quiz
  id="m2-q21"
  domain="Domain 2: Ingesting & Processing"
  question="A company wants to migrate an existing on-premises Hadoop MapReduce and Hive cluster to Google Cloud with the least operational friction and code change. Which service should they choose?"
  options={[
    "A. Cloud Dataproc",
    "B. Cloud Dataflow",
    "C. BigQuery Dataform",
    "D. Cloud Spanner"
  ]}
  correctAnswer="A"
  explanation="Cloud Dataproc provides managed Apache Hadoop and Hive environments, enabling quick lift-and-shift migration of legacy Big Data scripts without rewriting code."
  distractors={{
    B: "Dataflow requires refactoring code into the Apache Beam model.",
    C: "Dataform is for BigQuery SQL pipelines, not Hadoop MapReduce jobs.",
    D: "Cloud Spanner is an operational OLTP database."
  }}
/>

<Quiz
  id="m2-q22"
  domain="Domain 2: Ingesting & Processing"
  question="When is Pub/Sub Lite the recommended choice over standard Pub/Sub?"
  options={[
    "A. When lowest cost is the primary factor, traffic volume is high and predictable, and users are willing to pre-allocate zonal throughput and storage capacity.",
    "B. When global multi-region replication is required.",
    "C. When dynamic serverless autoscaling without capacity management is required.",
    "D. When message retention must exceed 10 years."
  ]}
  correctAnswer="A"
  explanation="Pub/Sub Lite offers significant cost savings (up to 80%) for high-throughput, predictable streaming workloads where teams can manage pre-provisioned zonal partition capacity."
  distractors={{
    B: "Pub/Sub Lite is zonal/regional, not global multi-region.",
    C: "Standard Pub/Sub provides dynamic serverless autoscaling without capacity management.",
    D: "Pub/Sub Lite supports a maximum retention of 30 days."
  }}
/>

<Quiz
  id="m2-q23"
  domain="Domain 2: Ingesting & Processing"
  question="In Apache Beam, what is the best practice for aggregating values associated with a single skewed key to avoid memory exhaustion on a single worker?"
  options={[
    "A. Use Combine.PerKey with an associative and commutative CombineFn, or apply key salting.",
    "B. Use GroupByKey and iterate over the iterable on one worker.",
    "C. Switch all workers to e2-micro instances.",
    "D. Store all values in a global static list in memory."
  ]}
  correctAnswer="A"
  explanation="Combine.PerKey with an associative/commutative function allows workers to perform partial combinings locally before shuffling, drastically reducing network and memory pressure. Key salting distributes skewed keys across multiple workers."
  distractors={{
    B: "GroupByKey pulls all values for a key onto a single worker, causing out-of-memory crashes on skewed keys.",
    C: "e2-micro instances have minimal RAM and crash immediately.",
    D: "Static in-memory lists are not shared across distributed workers and cause memory leaks."
  }}
/>

<Quiz
  id="m2-q24"
  domain="Domain 2: Ingesting & Processing"
  question="Which pipeline pattern ensures exactly-once processing guarantees when writing from Cloud Dataflow into BigQuery?"
  options={[
    "A. BigQueryIO with WRITE_APPEND and deterministic message record IDs, or using BigQuery Storage Write API in EXACTLY_ONCE mode.",
    "B. Custom single-row INSERT queries in Python without transaction IDs.",
    "C. Writing to CSV in Cloud Storage with no deduplication.",
    "D. Disabling checkpointing in Dataflow."
  ]}
  correctAnswer="A"
  explanation="Dataflow integrates natively with BigQuery using record deduplication and the BigQuery Storage Write API's EXACTLY_ONCE stream mode, guaranteeing that duplicate network deliveries do not produce duplicate rows."
  distractors={{
    B: "Manual SQL INSERT queries are prone to duplicate insertions upon network retries.",
    C: "Writing CSVs without deduplication produces duplicate records.",
    D: "Disabling checkpointing breaks fault-tolerance and streaming consistency."
  }}
/>

---

## 🗄️ Domain 3: Storing the Data (Qs 25–34)

<Quiz
  id="m2-q25"
  domain="Domain 3: Storing Data"
  question="An AdTech bidding platform requires a database capable of serving 400,000 read queries per second with a latency SLA of under 10 milliseconds. Which service is designed for this workload?"
  options={[
    "A. Cloud Bigtable",
    "B. BigQuery",
    "C. Cloud Storage",
    "D. Cloud SQL"
  ]}
  correctAnswer="A"
  explanation="Cloud Bigtable is Google Cloud's low-latency NoSQL wide-column database built for massive analytical and operational workloads requiring sub-10ms read/write response times at hundreds of thousands of QPS."
  distractors={{
    B: "BigQuery is an OLAP warehouse with multi-second latency; it cannot serve sub-10ms high-QPS bidding requests.",
    C: "Cloud Storage has 50–100ms latency and is an object store, not a low-latency key-value engine.",
    D: "Cloud SQL is a single-instance relational database that cannot scale to 400,000 QPS without complex manual sharding."
  }}
/>

<Quiz
  id="m2-q26"
  domain="Domain 3: Storing Data"
  question="A data warehouse team maintains a 20 TB orders table in BigQuery. Daily queries filter by 'order_date' and group by 'merchant_id' and 'country_code'. What schema design optimizes performance and minimizes query costs?"
  options={[
    "A. Partition by order_date and cluster by merchant_id, country_code.",
    "B. Cluster by order_date and partition by country_code.",
    "C. Store data in unpartitioned tables.",
    "D. Export data to external JSON files in GCS."
  ]}
  correctAnswer="A"
  explanation="Partitioning by order_date prunes unneeded daily partitions during query execution, reducing scanned bytes. Clustering by merchant_id and country_code sorts data within each partition, colocation-optimizing aggregations and joins."
  distractors={{
    B: "BigQuery cannot partition by arbitrary string values like country_code; partitioning is supported only on time units or integer ranges.",
    C: "Unpartitioned tables require full scans for every query, resulting in maximum cost and latency.",
    D: "External JSON files scan significantly slower than BigQuery's native Capacitor format and do not support clustering."
  }}
/>

<Quiz
  id="m2-q27"
  domain="Domain 3: Storing Data"
  question="An administrator accidentally executes 'DELETE FROM production.users WHERE status = \\'inactive\\'' and realizes that the WHERE clause had an error that deleted active accounts. How can the deleted records be recovered in minutes without paying for full-table re-imports?"
  options={[
    "A. Use BigQuery Time Travel via 'FOR SYSTEM_TIME AS OF' to restore the records from a point in time before the DELETE statement ran.",
    "B. Open a support ticket with Google Cloud.",
    "C. Replay all user registrations from the beginning of time.",
    "D. Restore an on-premises backup."
  ]}
  correctAnswer="A"
  explanation="BigQuery Time Travel preserves historical data state for 7 days. Running a query with 'FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 MINUTE)' allows querying and restoring deleted rows instantly."
  distractors={{
    B: "Google Cloud support will advise the customer to use native BigQuery Time Travel.",
    C: "Replaying years of registrations is time-consuming and introduces inconsistencies.",
    D: "On-premises backups are stale and require extensive network hydration."
  }}
/>

<Quiz
  id="m2-q28"
  domain="Domain 3: Storing Data"
  question="An enterprise wants to establish a decentralized Data Mesh architecture across multiple business domains with automated metadata cataloging, data quality profiling, and policy governance across Cloud Storage and BigQuery. Which service is built for this?"
  options={[
    "A. Dataplex",
    "B. Cloud Composer",
    "C. Cloud Armor",
    "D. Compute Engine with Apache Atlas"
  ]}
  correctAnswer="A"
  explanation="Dataplex enables Data Mesh on Google Cloud. It organizes data logically into lakes and zones across projects, providing automated schema discovery, data lineage, and Auto Data Quality scans without moving data."
  distractors={{
    B: "Cloud Composer orchestrates pipelines (Airflow), but does not act as a governance or metadata discovery fabric.",
    C: "Cloud Armor is a web application firewall service.",
    D: "Self-managing Apache Atlas on Compute Engine incurs high administrative and infrastructure overhead."
  }}
/>

<Quiz
  id="m2-q29"
  domain="Domain 3: Storing Data"
  question="What is the hard quota limit on the number of partitions that can exist in a single partitioned BigQuery table?"
  options={[
    "A. 1,000",
    "B. 4,000",
    "C. 10,000",
    "D. 100,000"
  ]}
  correctAnswer="C"
  explanation="BigQuery enforces a maximum limit of 10,000 partitions per table. Partitioning daily accommodates over 27 years of data. Partitioning hourly allows ~1.1 years before partition expiration or rollups are required."
  distractors={{
    A: "1,000 is well below the actual quota.",
    B: "4,000 is an incorrect limit; the quota is 10,000.",
    D: "100,000 exceeds the architectural limit."
  }}
/>

<Quiz
  id="m2-q30"
  domain="Domain 3: Storing Data"
  question="A data platform stores Parquet and Apache Iceberg files in Cloud Storage. The data engineering team wants to allow business analysts to query these files via BigQuery with fine-grained column-level and row-level access control without copying the files. Which feature should they use?"
  options={[
    "A. BigLake tables",
    "B. Standard external CSV tables",
    "C. Cloud SQL federated queries",
    "D. Cloud Memorystore"
  ]}
  correctAnswer="A"
  explanation="BigLake enables BigQuery governance (column-level security, row-level access, and data masking) on open file formats (Parquet, Iceberg, ORC) directly in object stores (GCS, AWS S3) with zero data movement."
  distractors={{
    B: "Standard external CSV tables do not enforce fine-grained access control policies and lack Parquet/Iceberg optimizations.",
    C: "Cloud SQL federated queries connect to relational databases, not Parquet data lakes.",
    D: "Cloud Memorystore is an in-memory cache, not an analytical lakehouse interface."
  }}
/>

<Quiz
  id="m2-q31"
  domain="Domain 3: Storing Data"
  question="A company maintains 100 TB of compliance documents in Cloud Storage. Documents are accessed frequently for the first 30 days, accessed once a quarter between days 31 and 365, and accessed less than once a year after year 1. What lifecycle transitions minimize costs?"
  options={[
    "A. Standard → Nearline at 30 days → Coldline at 90 days → Archive at 365 days.",
    "B. Keep everything in Standard storage.",
    "C. Immediately write everything to Archive storage.",
    "D. Delete all objects after 30 days."
  ]}
  correctAnswer="A"
  explanation="Object Lifecycle Management transitions objects to cooler classes as they age: Standard (frequent) → Nearline (30-day min) → Coldline (90-day min) → Archive (365-day min), significantly reducing storage expenses."
  distractors={{
    B: "Standard storage is the most expensive class for long-term data archiving.",
    C: "Archive storage incurs high retrieval fees and minimum 365-day storage fees, making it unsuitable for first-month active access.",
    D: "Deleting documents violates compliance retention policies."
  }}
/>

<Quiz
  id="m2-q32"
  domain="Domain 3: Storing Data"
  question="How many columns can be specified in the 'CLUSTER BY' clause of a BigQuery table?"
  options={[
    "A. Up to 4 columns",
    "B. Up to 10 columns",
    "C. Up to 16 columns",
    "D. Exactly 1 column"
  ]}
  correctAnswer="A"
  explanation="BigQuery allows specifying up to 4 clustering columns. The order of columns determines the hierarchical sort order of data blocks within each partition."
  distractors={{
    B: "10 exceeds the maximum limit.",
    C: "16 exceeds the maximum limit.",
    D: "BigQuery supports up to 4 columns, not just 1."
  }}
/>

<Quiz
  id="m2-q33"
  domain="Domain 3: Storing Data"
  question="An application requires an in-memory caching tier delivering sub-millisecond read times with automatic cross-zone failover. Which service should be used?"
  options={[
    "A. Cloud Memorystore for Redis (Standard HA tier)",
    "B. Cloud Bigtable",
    "C. Cloud Spanner",
    "D. Local SSD on Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Cloud Memorystore for Redis Standard tier provides an in-memory caching layer with sub-millisecond latency and automatic cross-zone failover in ~30 seconds."
  distractors={{
    B: "Cloud Bigtable delivers sub-10ms latency, which is slower than in-memory RAM caching.",
    C: "Cloud Spanner is an operational relational database, not an in-memory cache.",
    D: "Local SSDs lack automated cross-zone replication and lose data on VM termination."
  }}
/>

<Quiz
  id="m2-q34"
  domain="Domain 3: Storing Data"
  question="Why is using sequential timestamps (e.g. `YYYY-MM-DD-HH-MM-SS`) as the row key prefix in Cloud Bigtable considered an anti-pattern?"
  options={[
    "A. It causes hotspotting by routing all write operations to a single tablet server, leaving the rest of the cluster idle.",
    "B. Bigtable cannot sort string timestamps.",
    "C. It exceeds Bigtable's row key length limit.",
    "D. It prevents the cluster from storing more than 1 GB of data."
  ]}
  correctAnswer="A"
  explanation="Bigtable stores row keys in lexicographical order. Sequential timestamps write adjacently, causing all incoming writes to hit the single tablet hosting that key range (hotspotting), bottlenecking cluster throughput."
  distractors={{
    B: "Bigtable sorts string timestamps lexicographically without issue.",
    C: "Timestamps are well within the 4 KB row key length limit.",
    D: "Key design does not restrict total storage capacity; it restricts write throughput distribution."
  }}
/>

---

## 📈 Domain 4: Preparing & Using Data for Analysis (Qs 35–41)

<Quiz
  id="m2-q35"
  domain="Domain 4: Analysis & Machine Learning"
  question="An executive dashboard in Looker Studio connects to a 10 TB BigQuery table. Dashboard filters experience 5-second delays, frustrating business users. How can queries be accelerated to sub-second speeds without modifying queries or schemas?"
  options={[
    "A. BigQuery BI Engine",
    "B. Provisioning a 50-node Dataproc cluster",
    "C. Exporting BigQuery tables to Cloud SQL",
    "D. Running queries using BATCH priority"
  ]}
  correctAnswer="A"
  explanation="BigQuery BI Engine is a built-in in-memory analysis service that caches frequently queried table columns in RAM, transparently accelerating Looker Studio dashboards to sub-second response times without query rewrites."
  distractors={{
    B: "Dataproc clusters add massive unnecessary cost and cannot act as a transparent SQL dashboard cache.",
    C: "Cloud SQL is not designed for multi-terabyte analytical dashboard queries.",
    D: "BATCH priority queries are queued and increase dashboard wait times."
  }}
/>

<Quiz
  id="m2-q36"
  domain="Domain 4: Analysis & Machine Learning"
  question="A data team needs to train a machine learning model to classify fraudulent transactions directly inside BigQuery using standard SQL. Which BQML statement trains a Gradient Boosted Tree model?"
  options={[
    "A. CREATE OR REPLACE MODEL `ds.model` OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER', input_label_cols=['is_fraud']) AS SELECT ...",
    "B. CREATE PREDICTION `ds.model` ON TABLE ...",
    "C. RUN SPARK MLlib ON BQ TABLE ...",
    "D. EXPORT MODEL TO PYTHON NOTEBOOK"
  ]}
  correctAnswer="A"
  explanation="BigQuery ML trains Gradient Boosted Decision Trees using `CREATE OR REPLACE MODEL ... OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER')`, allowing SQL analysts to train robust tabular classification models in-place."
  distractors={{
    B: "CREATE PREDICTION is invalid SQL syntax in BigQuery.",
    C: "RUN SPARK MLlib is invalid syntax in BigQuery SQL.",
    D: "Exporting to Python notebooks defeats the requirement to train models directly inside BigQuery using SQL."
  }}
/>

<Quiz
  id="m2-q37"
  domain="Domain 4: Analysis & Machine Learning"
  question="An analytics team needs to precompute aggregations over a frequently updated BigQuery table. Queries must automatically use the precomputed aggregations when available, and the system must incrementally refresh without full table re-scans. What should they create?"
  options={[
    "A. BigQuery Materialized View",
    "B. Standard SQL View",
    "C. External table on Cloud Storage",
    "D. Scheduled query creating a physical table"
  ]}
  correctAnswer="A"
  explanation="BigQuery Materialized Views precompute and cache query results, support smart automatic query rewriting, and perform incremental refreshes as underlying base tables receive new data."
  distractors={{
    B: "Standard SQL views do not store precomputed data; they run the full underlying query on every execution.",
    C: "External tables lack precomputed caching and smart query rewrites.",
    D: "Scheduled queries require custom orchestration, do not rewrite queries transparently, and risk data staleness."
  }}
/>

<Quiz
  id="m2-q38"
  domain="Domain 4: Analysis & Machine Learning"
  question="How does BigQuery Vector Search enable semantic retrieval for Retrieval-Augmented Generation (RAG) pipelines?"
  options={[
    "A. By storing vector embeddings in standard tables and executing 'VECTOR_SEARCH()' queries accelerated by IVF or HNSW indexes.",
    "B. By converting text to base64 strings and matching via SQL LIKE.",
    "C. By exporting data to an external Elasticsearch cluster.",
    "D. By using Cloud Translation API."
  ]}
  correctAnswer="A"
  explanation="BigQuery Vector Search stores high-dimensional embeddings directly in tables and executes `VECTOR_SEARCH()` using approximate nearest neighbor algorithms (IVF or HNSW) to deliver sub-second semantic retrieval."
  distractors={{
    B: "Base64 matching is exact substring search, not semantic vector similarity.",
    C: "External Elasticsearch clusters require ETL pipelines and separate infrastructure management.",
    D: "Cloud Translation translates languages; it does not perform semantic vector retrieval."
  }}
/>

<Quiz
  id="m2-q39"
  domain="Domain 4: Analysis & Machine Learning"
  question="A publisher wants to share a live analytical dataset with 50 external companies. The data must be queried using SQL, must remain single-copy without duplicating storage, and queries executed by the partners must be billed to the partners' own accounts. Which service meets all requirements?"
  options={[
    "A. BigQuery Analytics Hub",
    "B. Cloud Storage signed URLs",
    "C. Granting external users roles/bigquery.admin on the publisher project",
    "D. SFTP server running on Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Analytics Hub enables multi-tenant, zero-copy data exchange. Subscribers mount linked datasets in their own projects and execute queries billed to their own compute reservations or on-demand accounts."
  distractors={{
    B: "Signed URLs provide file downloads that duplicate storage and require external database loading.",
    C: "Granting admin roles causes severe security liabilities and bills queries to the publisher.",
    D: "SFTP introduces high infrastructure maintenance and creates stale file copies."
  }}
/>

<Quiz
  id="m2-q40"
  domain="Domain 4: Analysis & Machine Learning"
  question="A data scientist wants to build a demand forecasting model for 500 retail stores in BigQuery that automatically models holiday calendars, seasonal patterns, and trend shifts. Which BQML model type should be chosen?"
  options={[
    "A. ARIMA_PLUS",
    "B. LINEAR_REG",
    "C. KMEANS",
    "D. MATRIX_FACTORIZATION"
  ]}
  correctAnswer="A"
  explanation="The `ARIMA_PLUS` model in BigQuery ML is designed for multi-time-series demand forecasting, automatically decomposing trends, seasonalities, and holiday effects across hundreds of time series in parallel."
  distractors={{
    B: "Linear regression does not automatically model complex cyclical seasonalities or holiday calendar variations.",
    C: "K-Means is an unsupervised clustering algorithm, not a time-series forecasting model.",
    D: "Matrix Factorization is used for recommendation systems, not chronological time-series demand forecasting."
  }}
/>

<Quiz
  id="m2-q41"
  domain="Domain 4: Analysis & Machine Learning"
  question="How can a cloud administrator prevent rogue queries from running indefinitely and generating massive bills in BigQuery?"
  options={[
    "A. Set daily custom quotas (maximum bytes billed per day) at the user or project level, and enforce the '--maximum_bytes_billed' flag on query jobs.",
    "B. Delete the dataset.",
    "C. Disable BigQuery API across the organization.",
    "D. Switch all tables to CSV format."
  ]}
  correctAnswer="A"
  explanation="Setting custom quotas in the Google Cloud Console caps maximum daily bytes billed per user or project. Setting the `--maximum_bytes_billed` flag prevents individual queries from executing if their estimated bytes scanned exceeds the limit."
  distractors={{
    B: "Deleting datasets disrupts legitimate business operations.",
    C: "Disabling the API halts all analytical workloads.",
    D: "CSV format increases scanned bytes and query costs."
  }}
/>

---

## 🛠️ Domain 5: Maintaining & Automating Data Workloads (Qs 42–50)

<Quiz
  id="m2-q42"
  domain="Domain 5: Operations & Reliability"
  question="An enterprise runs a nightly Spark job on Cloud Dataproc for 45 minutes. The cluster sits idle for the remaining 23 hours of the day. How should the architecture be optimized to minimize compute costs?"
  options={[
    "A. Create an ephemeral Dataproc cluster using 2 standard primary workers and 18 Spot VM secondary workers, execute the job reading/writing from Cloud Storage, and delete the cluster immediately upon completion.",
    "B. Keep a 20-node standard VM cluster running continuously 24/7.",
    "C. Configure all nodes, including the master node, as Spot VMs.",
    "D. Switch to local SSD disks on all nodes."
  ]}
  correctAnswer="A"
  explanation="Ephemeral clusters eliminate 23 hours of idle compute costs. Secondary workers configured as Spot VMs save 60–80% on compute, while standard primary workers preserve HDFS stability. Decoupling storage to GCS ('gs://') ensures data persists after cluster deletion."
  distractors={{
    B: "A 24/7 persistent cluster wastes 23 hours of compute expenses every day.",
    C: "Master nodes must NEVER be Spot VMs; losing the master node terminates the cluster and fails the job.",
    D: "Local SSDs increase costs and do not persist data after cluster deletion."
  }}
/>

<Quiz
  id="m2-q43"
  domain="Domain 5: Operations & Reliability"
  question="In Cloud Composer (managed Apache Airflow), an engineer observes worker task starvation because several FileSensor tasks are waiting for upstream partner files that arrive hours late. What configuration resolves this issue?"
  options={[
    "A. Set the sensor mode to 'reschedule'.",
    "B. Set the sensor mode to 'poke' with a 1-second interval.",
    "C. Increase the number of webservers in Cloud Composer.",
    "D. Delete the DAG."
  ]}
  correctAnswer="A"
  explanation="Configuring an Airflow sensor with `mode='reschedule'` releases the worker execution slot while waiting, re-scheduling the task only when the poke interval elapses, preventing worker starvation."
  distractors={{
    B: "mode='poke' holds worker slots continuously, exhausting worker capacity.",
    C: "Airflow webservers render the UI; they do not execute DAG tasks or manage worker slot capacity.",
    D: "Deleting the DAG removes the business workflow."
  }}
/>

<Quiz
  id="m2-q44"
  domain="Domain 5: Operations & Reliability"
  question="An organization needs to guarantee that critical financial reporting queries in BigQuery are never impacted by slot contention caused by ad-hoc marketing analysts. How should compute capacity be isolated?"
  options={[
    "A. Create BigQuery Reservations, allocating dedicated slot pools to separate projects and workloads.",
    "B. Grant marketing analysts roles/bigquery.admin.",
    "C. Run all queries using legacy SQL.",
    "D. Convert tables to CSV format."
  ]}
  correctAnswer="A"
  explanation="BigQuery Reservations allow administrators to allocate dedicated slot pools to distinct workloads or projects, eliminating noisy-neighbor resource contention."
  distractors={{
    B: "Granting admin roles worsens slot contention and introduces security vulnerabilities.",
    C: "Legacy SQL lacks modern optimization features and has no impact on slot isolation.",
    D: "CSV format increases scanned bytes and query runtimes significantly."
  }}
/>

<Quiz
  id="m2-q45"
  domain="Domain 5: Operations & Reliability"
  question="Which BigQuery administrative view provides telemetry on total bytes billed, execution duration, and slot usage for all executed jobs in a project?"
  options={[
    "A. `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT",
    "B. Cloud Logging agent logs",
    "C. Cloud Monitoring uptime checks",
    "D. Data Catalog tag templates"
  ]}
  correctAnswer="A"
  explanation="BigQuery `INFORMATION_SCHEMA.JOBS_BY_PROJECT` exposes real-time and historical metadata for all executed jobs, including `total_bytes_billed`, `job_id`, `user_email`, and execution duration."
  distractors={{
    B: "Cloud Logging records API audit logs but requires complex filtering and lacks direct relational SQL query analysis.",
    C: "Uptime checks monitor web service availability, not query performance telemetry.",
    D: "Data Catalog tags store business metadata, not query execution telemetry."
  }}
/>

<Quiz
  id="m2-q46"
  domain="Domain 5: Operations & Reliability"
  question="A production MySQL database on Cloud SQL experiences a sudden hardware zone failure in 'us-central1-a'. The database is configured in High Availability (HA). What is the expected failover behavior?"
  options={[
    "A. Cloud SQL automatically fails over to the standby instance in zone 'us-central1-b' within 60 to 120 seconds with zero data loss (RPO = 0).",
    "B. Data is permanently lost.",
    "C. Administrators must manually re-create the database from a backup tape.",
    "D. The application must change its connection IP address manually."
  ]}
  correctAnswer="A"
  explanation="Cloud SQL HA synchronously replicates data blocks to a standby instance in a secondary zone. If the primary zone fails, failover occurs automatically in 60–120 seconds ($RPO = 0$) preserving the same database connection IP."
  distractors={{
    B: "Synchronous disk replication prevents data loss across zone failures.",
    C: "Failover is completely automated and does not require tape or manual backup restores.",
    D: "The primary and standby instances share the exact same network endpoint; no IP reconfiguration is required."
  }}
/>

<Quiz
  id="m2-q47"
  domain="Domain 5: Operations & Reliability"
  question="Why is executing heavy database queries or external API calls as top-level code in an Apache Airflow DAG file considered an anti-pattern?"
  options={[
    "A. The Airflow scheduler continuously parses DAG files every few seconds, executing top-level code on every parse cycle and overloading external systems.",
    "B. The DAG file will be permanently deleted from Cloud Storage.",
    "C. Cloud Composer worker pods will downgrade to Airflow 1.",
    "D. Airflow tasks will run 10x faster."
  ]}
  correctAnswer="A"
  explanation="The Airflow scheduler continuously parses DAG files (typically every 30 seconds). Any top-level code outside of operators or functions executes during every parse cycle, causing connection leaks, scheduler CPU spikes, and severe DAG parsing delays."
  distractors={{
    B: "Top-level code does not cause file deletion.",
    C: "Composer does not downgrade software versions automatically based on DAG code.",
    D: "Top-level execution degrades performance severely rather than accelerating tasks."
  }}
/>

<Quiz
  id="m2-q48"
  domain="Domain 5: Operations & Reliability"
  question="How does BigQuery charge for Table Snapshots?"
  options={[
    "A. You only pay storage fees for data blocks that have been modified or deleted in the base table since the snapshot was created (zero-copy delta storage).",
    "B. BigQuery charges for the entire duplicated table size immediately upon creation.",
    "C. Table snapshots are free indefinitely regardless of size.",
    "D. Snapshots are billed under Compute slot pricing."
  ]}
  correctAnswer="A"
  explanation="BigQuery Table Snapshots utilize zero-copy reference storage. When created, a snapshot references existing base table storage blocks. You only incur incremental storage charges for data delta rows that are subsequently modified or deleted in the base table."
  distractors={{
    B: "Table snapshots do not duplicate storage upon creation.",
    C: "Snapshots incur storage charges once underlying base table data blocks diverge or are deleted.",
    D: "Snapshots are storage artifacts, not compute slot reservations."
  }}
/>

<Quiz
  id="m2-q49"
  domain="Domain 5: Operations & Reliability"
  question="A data engineer notices that an Apache Beam streaming pipeline's watermark lag is increasing rapidly, but worker CPU utilization is below 15%. What is the most likely root cause?"
  options={[
    "A. The pipeline is bottlenecked by a slow external service lookup or an unhandled key skew / hotspot preventing parallel processing.",
    "B. Worker CPU capacity is exhausted.",
    "C. Cloud Pub/Sub has dropped all messages.",
    "D. The streaming engine is running in batch mode."
  ]}
  correctAnswer="A"
  explanation="Low CPU utilization coupled with rising watermark lag is the classic signature of pipeline backpressure caused by external synchronous I/O blocking (e.g. slow REST API lookups) or hot key skew where a single thread is bottlenecked while other worker cores remain idle."
  distractors={{
    B: "Low CPU utilization (< 15%) directly contradicts CPU exhaustion.",
    C: "If Pub/Sub dropped messages, system lag would drop to zero rather than climb.",
    D: "Watermark lag is a streaming-specific metric."
  }}
/>

<Quiz
  id="m2-q50"
  domain="Domain 5: Operations & Reliability"
  question="An enterprise expects a 10x traffic surge during an annual product launch. What proactive action should the team take to prevent pipeline failures in Google Cloud?"
  options={[
    "A. Request proactive quota increases for Compute Engine vCPUs (for Dataflow workers), Pub/Sub throughput, and BigQuery slot reservations in advance of the event.",
    "B. Disable all Cloud Monitoring alerting policies to conserve CPU.",
    "C. Turn off Cloud KMS encryption.",
    "D. Switch all pipelines to Cloud Functions."
  ]}
  correctAnswer="A"
  explanation="Google Cloud enforces default organizational quotas on regional compute vCPUs, Pub/Sub throughput, and BigQuery slots. For predictable flash events, requesting quota increases weeks in advance prevents jobs from failing due to quota exhaustion."
  distractors={{
    B: "Disabling alerts removes operational visibility during the most critical revenue period.",
    C: "Turning off encryption violates compliance mandates and has no bearing on scaling quotas.",
    D: "Cloud Functions cannot scale to replace petabyte distributed streaming pipelines."
  }}
/>
