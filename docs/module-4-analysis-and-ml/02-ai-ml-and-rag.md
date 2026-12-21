---
id: ai-ml-and-rag
title: 4.2 Preparing Data for AI, Machine Learning, and RAG
sidebar_label: 4.2 AI, BigQuery ML & RAG
---

# 4.2 Preparing Data for AI, Machine Learning, and RAG

Modern data engineers must bridge the gap between enterprise data platforms and artificial intelligence. The Professional Data Engineer exam rigorously tests your ability to train models using BigQuery ML and prepare unstructured datasets for Vector Search and Retrieval-Augmented Generation (RAG).

---

## 🧠 Machine Learning Inside the Warehouse: BigQuery ML (BQML)

BigQuery ML democratizes machine learning by allowing SQL engineers to train, evaluate, and serve ML models directly within BigQuery without exporting data to Python notebooks or external servers.

```mermaid
flowchart LR
    Data[("BigQuery Warehouse Table")] -->|"CREATE MODEL with TRANSFORM()"| Train["BQML Model Training"]
    Train -->|ML.EVALUATE| Eval["Evaluation Metrics: ROC_AUC, RMSE, F1"]
    Eval -->|ML.PREDICT| Inference["Real-Time or Batch Predictions"]
```

### Supported Model Types & Common Exam Triggers

| Model Type | Algorithm in BQML | Exam Keyword / Problem Statement |
| :--- | :--- | :--- |
| **Linear Regression** | `MODEL_TYPE='LINEAR_REG'` | Predicting continuous numerical values (e.g. predicting home sale price, future revenue). |
| **Binary / Multi-class Classification** | `MODEL_TYPE='LOGISTIC_REG'` or `'BOOSTED_TREE_CLASSIFIER'` | Predicting categorical outcomes (e.g. churn yes/no, fraud detection, customer conversion). |
| **Time-Series Forecasting** | `MODEL_TYPE='ARIMA_PLUS'` | Multi-time-series demand forecasting with automatic holiday modeling, seasonality, and trend decomposition. |
| **Customer Segmentation** | `MODEL_TYPE='KMEANS'` | Unsupervised clustering of customers or transactions based on behavioral similarities. |
| **Recommendation Systems** | `MODEL_TYPE='MATRIX_FACTORIZATION'` | Collaborative filtering for recommending products, movies, or articles based on user-item interaction matrices. |
| **AutoML Tables** | `MODEL_TYPE='AUTOML_CLASSIFIER'` | Automated neural architecture search and hyperparameter tuning for highest tabular model accuracy. |

### End-to-End BQML Code Example:
```sql
-- 1. Train a churn classification model with embedded feature preprocessing
CREATE OR REPLACE MODEL `ml_dataset.customer_churn_model`
TRANSFORM(
  ML.STANDARD_SCALER(tenure_months) OVER() AS scaled_tenure,
  ML.QUANTILE_BUCKETIZE(total_spend, 5) OVER() AS spend_bucket,
  country,
  churned
)
OPTIONS(
  model_type = 'BOOSTED_TREE_CLASSIFIER',
  input_label_cols = ['churned'],
  max_iterations = 20,
  auto_class_weights = TRUE
) AS
SELECT
  tenure_months,
  total_spend,
  country,
  churned
FROM
  `ml_dataset.historical_subscribers`;

-- 2. Evaluate model performance
SELECT * FROM ML.EVALUATE(MODEL `ml_dataset.customer_churn_model`);

-- 3. Run batch prediction on new users
SELECT
  user_id,
  predicted_churned,
  predicted_churned_probs
FROM
  ML.PREDICT(
    MODEL `ml_dataset.customer_churn_model`,
    TABLE `ml_dataset.active_subscribers`
  );
```

---

## ⚡ Unstructured Data, Vector Search, and RAG Architectures

Retrieval-Augmented Generation (RAG) grounds Large Language Models (LLMs) with private enterprise knowledge bases. Google Cloud integrates this pipeline natively using BigLake Object Tables, Vertex AI embeddings, and BigQuery Vector Search.

```mermaid
flowchart TD
    GCS_Docs[("GCS Bucket: PDFs, Docs, Audio")] --> ObjectTable["BigLake Object Table: Exposes metadata & URIs"]
    ObjectTable --> Embeddings["ML.GENERATE_EMBEDDING: Generates 768-dim vectors"]
    Embeddings --> VectorIdx["Vector Index: IVF with Cosine Distance"]
    
    UserQuery["User Prompt: What is our return policy?"] --> QueryEmbed["Generate Query Embedding"]
    QueryEmbed --> Search["VECTOR_SEARCH() inside BigQuery"]
    VectorIdx --> Search
    Search --> TopChunks["Top-K Relevant Document Chunks"]
    TopChunks --> LLM["Gemini Pro: Synthesizes Final Answer"]
```

### 1. BigLake Object Tables
Object tables expose unstructured files stored in Cloud Storage (PDFs, images, audio files) as BigQuery tables containing file metadata (size, content type, generation time) and secure signed URLs.
```sql
CREATE EXTERNAL TABLE `rag_dataset.legal_contracts_objects`
WITH CONNECTION `us-central1.vertex_ai_conn`
OPTIONS (
  object_metadata = 'SIMPLE',
  uris = ['gs://enterprise-contracts/*.pdf']
);
```

### 2. Generating Text Embeddings with SQL
Using a Cloud AI Connection to Vertex AI, BigQuery can convert text into high-dimensional vector representations directly in SQL:
```sql
CREATE OR REPLACE TABLE `rag_dataset.contract_embeddings` AS
SELECT
  doc_id,
  content,
  ml_generate_embedding_result AS text_embedding
FROM
  ML.GENERATE_EMBEDDING(
    MODEL `rag_dataset.text_embedding_model`,
    TABLE `rag_dataset.contract_chunks`,
    STRUCT(TRUE AS flatten_json_output)
  );
```

### 3. Creating a Vector Index for High-Speed Similarity Search
When performing nearest-neighbor lookups over millions of vector embeddings, a vector index accelerates search from minutes to milliseconds:
```sql
CREATE VECTOR INDEX contract_vec_idx
ON `rag_dataset.contract_embeddings`(text_embedding)
OPTIONS(
  index_type = 'IVF',
  distance_type = 'COSINE'
);
```

### 4. Running Vector Search
```sql
SELECT
  base.doc_id,
  base.content,
  distance
FROM
  VECTOR_SEARCH(
    TABLE `rag_dataset.contract_embeddings`,
    'text_embedding',
    (SELECT ml_generate_embedding_result FROM ML.GENERATE_EMBEDDING(
       MODEL `rag_dataset.text_embedding_model`,
       (SELECT 'What are the liability caps for data breach?' AS content)
     )),
    top_k => 5,
    distance_type => 'COSINE'
  );
```

---

## 🎯 Exam Practice Scenario Checkpoints

<Quiz
  id="m4-l2-q1"
  domain="Domain 4: Analyzing & Modeling Data"
  question="A large healthcare network stores 2,000,000 PDF medical research documents in Google Cloud Storage. Clinical researchers want to ask natural language questions in an internal web portal and receive answers citing the exact passages from the research papers. The data engineering team must design a scalable, serverless pipeline to index the documents and retrieve the most semantically relevant paragraphs for an LLM prompt. Which architecture provides the most efficient, scalable Google Cloud implementation?"
  options={[
    "A. Write a Python script on Compute Engine to download all PDFs, extract text, and write raw text into Cloud Memorystore for Redis.",
    "B. Create a BigLake Object Table over the Cloud Storage PDFs, parse the text chunks, generate embeddings using BigQuery ML.GENERATE_EMBEDDING connected to Vertex AI, build a BigQuery Vector Index with Cosine distance, and retrieve matching passages using VECTOR_SEARCH().",
    "C. Train a custom TensorFlow neural network on Dataproc to classify each PDF into 10 static categories.",
    "D. Load the PDF binary blobs into Cloud Spanner and perform regex full-text searches."
  ]}
  correctAnswer="B"
  explanation="BigLake Object Tables allow BigQuery to read and reference unstructured documents in GCS. Generating vector embeddings with ML.GENERATE_EMBEDDING and querying via BigQuery's native VECTOR_SEARCH() backed by an IVF Vector Index delivers a fully serverless, petabyte-scale semantic retrieval layer for production RAG."
  distractors={{
    A: "Downloading 2M PDFs onto a single Compute Engine VM and storing raw text in Redis lacks semantic vector similarity and creates RAM/scaling bottlenecks.",
    C: "Static 10-category classification cannot retrieve specific relevant paragraphs answering open-ended natural language questions.",
    D: "Regex searches on PDF binary blobs in Spanner are prohibitively expensive and cannot capture semantic meaning."
  }}
/>

<Quiz
  id="m4-l2-q2"
  domain="Domain 4: Analyzing & Modeling Data"
  question="A telecom company's SQL data analysts want to predict customer churn using 50 million historical subscriber rows already residing in BigQuery. They want to train a gradient boosted decision tree model quickly without exporting data to GCS, provisioning PyTorch VMs, or writing Python code. Which BigQuery ML syntax should they execute?"
  options={[
    "A. CREATE MODEL `proj.ds.churn_model` OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER', input_label_cols=['churned']) AS SELECT ...",
    "B. CREATE MODEL `proj.ds.churn_model` OPTIONS(model_type='KMEANS', input_label_cols=['churned']) AS SELECT ...",
    "C. Export the table to CSV and use Cloud Vision AutoML.",
    "D. Use ML.GENERATE_TEXT directly on numeric tabular metrics without training a supervised model."
  ]}
  correctAnswer="A"
  explanation="BigQuery ML (BQML) lets SQL analysts build, evaluate, and run inference on ML models directly inside BigQuery without data movement. Because churn prediction is a binary supervised classification problem over tabular data and a boosted tree is requested, model_type='BOOSTED_TREE_CLASSIFIER' with input_label_cols=['churned'] is the exact option."
  distractors={{
    B: "KMEANS is an unsupervised clustering algorithm and does not accept input_label_cols for supervised churn classification.",
    C: "Cloud Vision is for image recognition, and exporting data out of BigQuery violates the zero-export SQL-only constraint.",
    D: "ML.GENERATE_TEXT invokes remote foundation LLMs for unstructured text generation rather than training structured tabular classifiers."
  }}
/>

<Quiz
  id="m4-l2-q3"
  domain="Domain 4: Analyzing & Modeling Data"
  question="An enterprise uses ML.GENERATE_TEXT in BigQuery via a Cloud Resource Connection to Vertex AI Gemini Pro to summarize customer support transcripts stored in BigQuery. During batch processing of 100,000 rows, the query fails with Permission Denied when BigQuery calls the Vertex AI endpoint. What is the most likely missing IAM configuration?"
  options={[
    "A. The user running the query lacks roles/compute.admin.",
    "B. The BigLake / Vertex AI Cloud Resource Connection's Service Account was not granted roles/aiplatform.user on the project.",
    "C. Cloud Storage public access prevention is enabled on the workspace bucket.",
    "D. The BigQuery dataset is not registered in Analytics Hub."
  ]}
  correctAnswer="B"
  explanation="When BigQuery invokes remote Vertex AI foundation or embedding models via a Cloud Resource Connection, BigQuery authenticates to Vertex AI using the Connection's auto-generated Service Account—not the end user's personal identity. You must grant that connection service account the Vertex AI User role (roles/aiplatform.user)."
  distractors={{
    A: "Compute Engine admin permissions are irrelevant to serverless BigQuery -> Vertex AI API invocations.",
    C: "Public access prevention restricts anonymous internet downloads from GCS buckets and does not block internal Vertex AI remote model connections.",
    D: "Analytics Hub registration is used for external cross-org dataset sharing, not internal Vertex AI remote ML calls."
  }}
/>
