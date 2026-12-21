---
id: banking-fraud-sovereignty
title: "Case Study 2: Banking Fraud Detection & Global Sovereignty"
sidebar_label: "2. Banking Fraud & Sovereignty"
---

# Case Study 2: Banking Fraud Detection & Global Sovereignty

Financial institutions operate under strict regulatory frameworks (PCI-DSS, GDPR, GLBA, and Basel III). This case study analyzes a mission-critical global banking architecture that balances synchronous multi-region transaction processing with real-time fraud machine learning and strict data sovereignty.

---

## 🏢 Business Scenario & SLAs

**Novus Bank** is a digital bank operating across the European Union and the United States, managing **12 million customer accounts**. The bank processes credit card authorization requests, peer-to-peer transfers, and ATM withdrawals around the clock.

### Core Architectural Requirements & Constraints:
1. **Global ACID Consistency & High Availability**: Account balances and authorization requests require strict serializable transactions with zero risk of double-spending. The database SLA must guarantee **99.999% availability** with instant transparent regional failover (`RTO = 0, RPO = 0`).
2. **Zero Overhead Operational CDC**: Fraud analytics must ingest transactional mutations in near real-time (`< 15 seconds` lag) without executing polling queries (`SELECT * WHERE updated_at > ...`) against the operational OLTP database.
3. **Data Sovereignty & Privacy Mandates**: European customer identities and Primary Account Numbers (PAN) must physically reside within EU borders (`in:eu-locations`). Raw 16-digit cardholder PANs must **never** appear in plaintext in the analytics warehouse.
4. **Referential Integrity for Fraud Modeling**: Fraud algorithms must be able to join cardholder transactions across multiple days and merchant tables without decrypting or exposing the underlying cardholder identity.
5. **Customer-Managed Key Lifecycle (CMEK)**: Compliance mandates that all stored datasets be encrypted using keys owned and rotated by the bank's internal security team every 30 days, with the capability to immediately revoke key access to halt data access in an emergency.

---

## 🏗️ End-to-End Architecture Blueprint

```mermaid
graph TD
    subgraph Global_OLTP ["Global Core Banking Tier (OLTP)"]
        Spanner["Cloud Spanner (Multi-Region Configuration)<br/>TrueTime Atomic Consensus<br/>99.999% Availability SLA"]
    end

    subgraph CDC_Layer ["Serverless CDC Tier"]
        DS[Datastream<br/>Log-based Change Data Capture<br/>Reads Spanner Change Streams / WAL]
        GCS_Stage[("Cloud Storage Staging Bucket<br/>Regional EU Bucket (CMEK Encrypted)")]
    end

    subgraph Deidentification_Layer ["Sensitive Data Protection (Cloud DLP)"]
        DLP[Cloud DLP Inspection & Transform<br/>Crypto-Deterministic Tokenization<br/>Transient in Dataflow worker memory]
    end

    subgraph Analytics_Warehouse ["Analytical Lakehouse (EU Sovereign)"]
        KMS["Cloud KMS: Key Ring `europe-west3`<br/>CMEK 30-Day Auto-Rotation"]
        BQ_Raw[("BigQuery Staging Dataset<br/>Location: `eu`<br/>Protected by CMEK")]
        BQ_Marts[("BigQuery Fraud Data Mart<br/>Tokenized Account ID & Anonymized Features")]
        BQML["BigQuery ML Engine<br/>Model: BOOSTED_TREE_CLASSIFIER<br/>In-database Scoring"]
    end

    Spanner -->|Change Streams| DS
    DS -->|Continuous Avro Stream| GCS_Stage
    GCS_Stage --> DLP
    DLP -->|Tokenized records| BQ_Raw
    KMS -. Key Encryption (CMEK) .-> BQ_Raw
    KMS -. Key Encryption (CMEK) .-> BQ_Marts
    BQ_Raw --> BQ_Marts
    BQ_Marts --> BQML
```

---

## 🧭 Technology Decision Rationale: Why These Services?

| Pipeline Stage | Selected Technology | Alternative Rejected | Architectural Decision Rationale |
| :--- | :--- | :--- | :--- |
| **Operational OLTP Database** | **Cloud Spanner (Multi-Region)** | Cloud SQL (PostgreSQL HA) / AlloyDB | Cloud SQL HA is restricted to a single region and relies on primary-standby failover taking 60–120 seconds (RTO > 0). Spanner provides synchronous multi-region Paxos consensus backed by TrueTime atomic clocks, delivering external consistency and 99.999% SLA without failover lag. |
| **Change Data Capture** | **Datastream (Log-Based CDC)** | Scheduled batch SQL extracts | Batch polling queries (`WHERE updated_at > NOW() - 5m`) introduce high database CPU load, table lock contention, and fail to capture hard deletes. Datastream reads change streams directly at the storage engine level with zero transactional impact. |
| **PII Tokenization** | **Cloud DLP (Crypto-Deterministic Tokenization)** | Irreversible SHA-256 Hashing / Masking | Masking (e.g. `4111-XXXX-XXXX-1234`) destroys cardholder uniqueness. Bare SHA-256 without a secret key is vulnerable to rainbow table attacks. Crypto-deterministic tokenization generates format-preserving surrogate pseudonyms using a secret AES encryption key, allowing fraud models to join records across tables while strictly preventing raw PII leakage. |
| **ML Engine** | **BigQuery ML (BQML)** | Exporting to Vertex AI Custom Python Container | Exporting billions of financial records to external training VMs incurs unnecessary data movement, storage egress costs, and security audit complexity. BQML trains classification models (`BOOSTED_TREE_CLASSIFIER`) in parallel using BigQuery's internal slot architecture directly on encrypted tables. |
| **Encryption Keys** | **Customer-Managed Encryption Keys (CMEK)** | Google-Managed Default Encryption | Google-managed encryption automatically rotates keys, but the customer cannot revoke access or control key lifecycles. Regulatory compliance (PCI-DSS & GDPR) mandates customer ownership of key deletion and immediate cryptographic erasure. |

---

## 🔐 Cryptographic Tokenization & Sovereign DDL Patterns

### 1. Cloud DLP Crypto-Deterministic De-Identification Concept
Crypto-deterministic tokenization replaces the sensitive 16-digit credit card number with a surrogate token that is identical every time the same input PAN is encountered, provided the same Cloud KMS cryptographic key is used:

```text
Token = DLP_TOKENIZE(PAN, Key="projects/novus/locations/eu/keyRings/bank/cryptoKeys/dlp-key")
```

### 2. BigQuery Dataset Creation with CMEK Encryption:
```bash
# Create BigQuery Dataset enforced with Customer-Managed Encryption Key (CMEK) in EU
bq --location=EU mk \
  --dataset \
  --default_kms_key=projects/novus-bank-prod/locations/europe-west3/keyRings/fraud-ring/cryptoKeys/bq-cmek-key \
  novus_bank_prod:fraud_analytics
```

### 3. In-Database Fraud Classification Model with BigQuery ML:
```sql
-- Train a Gradient Boosted Tree model directly inside the CMEK-encrypted EU dataset
CREATE OR REPLACE MODEL `fraud_analytics.transaction_fraud_detector`
TRANSFORM(
  ML.STANDARD_SCALER(transaction_amount) OVER() AS scaled_amount,
  ML.BUCKETIZE(distance_from_home_km, [5, 20, 50, 100, 500]) AS distance_bracket,
  merchant_category_code,
  is_foreign_transaction,
  cardholder_token,
  is_fraud
)
OPTIONS(
  model_type = 'BOOSTED_TREE_CLASSIFIER',
  input_label_cols = ['is_fraud'],
  max_iterations = 30,
  learn_rate = 0.1,
  auto_class_weights = TRUE,
  early_stop = TRUE
) AS
SELECT
  transaction_amount,
  distance_from_home_km,
  merchant_category_code,
  is_foreign_transaction,
  cardholder_token,
  is_fraud
FROM
  `fraud_analytics.curated_training_transactions`
WHERE
  transaction_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 90 DAY);
```

---

## 🎯 Case Study Exam Scenarios

<Quiz
  id="cs2-q1"
  domain="Domain 1: Designing Data Processing Systems"
  question="Novus Bank must comply with European data sovereignty regulations stating that cardholder PAN numbers and transaction records originating from EU citizens must physically reside within the European Union. However, risk data analysts based in the United States need to run predictive SQL queries joining transaction patterns across global datasets. How should the lead data engineer architect this solution?"
  options={[
    "A. Create an automated daily Cloud Storage Transfer Service job to copy the EU BigQuery tables into a us-central1 dataset, applying dynamic SQL masking to hide card digits.",
    "B. Set the organization policy constraint `constraints/gcp.resourceLocations` to `in:eu-locations` for all storage resources. Tokenize cardholder PANs in the EU using Cloud DLP with crypto-deterministic keys before loading into an EU BigQuery dataset. Allow authorized US analysts read-only access to query the EU dataset in place.",
    "C. Export all EU transactions to a customer-hosted FTP server in Chicago, allowing US analysts to load data locally into Cloud SQL.",
    "D. Store the data in a BigQuery multi-region `us` dataset and rely on Google-managed encryption to fulfill GDPR compliance."
  ]}
  correctAnswer="B"
  explanation="Setting `constraints/gcp.resourceLocations` to `in:eu-locations` physically prevents resources from being created outside Europe. Tokenizing the PAN with Cloud DLP in the EU strips raw PII while preserving join integrity. Querying the EU dataset in place over the network ensures the underlying raw data never relocates or copies to US disks, fully satisfying data sovereignty mandates."
  distractors={{
    A: "Replicating EU customer tables into a US-based dataset physically transfers the records to foreign soil, directly violating data residency laws regardless of whether masking is applied.",
    C: "Transferring records to an external FTP server in the United States violates data sovereignty and introduces unmanaged infrastructure vulnerabilities.",
    D: "Storing EU citizen records in a `us` multi-region dataset violates EU residency regulations."
  }}
/>

<Quiz
  id="cs2-q2"
  domain="Domain 1: Designing Data Processing Systems"
  question="The security compliance team at Novus Bank mandates that in the event of an active intrusion, the security operations center must have the capability to instantly revoke access to all stored fraud analytical tables within 10 seconds, rendering the data immediately unreadable even to users with administrative IAM roles. Which encryption strategy satisfies this requirement?"
  options={[
    "A. Google-managed default encryption at rest.",
    "B. Customer-Managed Encryption Keys (CMEK) provisioned via Cloud KMS; disable the primary CryptoKey version in Cloud KMS upon alert.",
    "C. Customer-Supplied Encryption Keys (CSEK) on the BigQuery dataset.",
    "D. Run a `DROP DATASET CASCADE` command from a Cloud Function."
  ]}
  correctAnswer="B"
  explanation="Customer-Managed Encryption Keys (CMEK) via Cloud KMS give the customer total cryptographic authority over their data. Disabling the CryptoKey in Cloud KMS cuts off BigQuery's ability to decrypt data blocks instantly (< 10 seconds), preventing all read queries across all users and service accounts. CSEK (Option C) is not supported for BigQuery tables (only GCS and Compute Engine disks). Dropping the dataset (Option D) does not solve regulatory compliance and risks accidental irreversible data destruction."
  distractors={{
    A: "Google-managed default encryption does not provide a customer-controlled kill switch; keys cannot be disabled or revoked by internal security operators.",
    C: "Customer-Supplied Encryption Keys (CSEK) are not supported on BigQuery datasets or tables; BigQuery only supports Google-managed and CMEK.",
    D: "Dropping datasets is slow, does not handle snapshot/time-travel retention, and causes permanent data loss rather than emergency cryptographic revocation."
  }}
/>
