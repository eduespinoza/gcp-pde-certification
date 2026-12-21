---
id: genai-rag-knowledge-base
title: "Case Study 4: Enterprise Generative AI Knowledge Hub with BigQuery RAG"
sidebar_label: "4. GenAI Knowledge Hub & RAG"
---

# Case Study 4: Enterprise Generative AI Knowledge Hub with BigQuery RAG

Retrieval-Augmented Generation (RAG) grounds Large Language Models with private enterprise knowledge bases. This case study demonstrates how a modern data engineering pipeline integrates unstructured documents in Cloud Storage with **BigLake Object Tables**, **BigQuery Vector Search**, and **Vertex AI Gemini** models.

---

## 🏢 Business Scenario & SLAs

**Lexicon Insurance** manages over **500,000 unstructured legal policies, policy endorsements, and claim adjustment reports** stored as PDF and TIFF files in Google Cloud Storage. Claims examiners currently spend hours manually searching through 80-page policy contracts to verify coverage exclusions.

### Core Architectural Requirements & Constraints:
1. **Unstructured File Processing Without External ETL**: The solution must parse, index, and expose metadata (file size, URIs, author, generation timestamp) for half a million PDF documents directly in SQL without provisioning Compute Engine VMs or manual download scripts.
2. **Sub-Second Semantic Retrieval**: Claims examiners must search using natural language (e.g., *"What is the deductible for subterranean pipe corrosion in commercial warehouses?"*) and retrieve the top-5 most semantically relevant clauses in under **500 milliseconds**.
3. **Enterprise Grounding with LLMs**: The system must synthesize an authoritative claim decision response using **Gemini Pro**, strictly grounded in the retrieved contract clauses, citing the exact document URI and page number to prevent hallucination.
4. **Fine-Grained Access Control**: Underwriters must only see contracts belonging to their commercial tier; unauthorized employees must never view confidential settlement figures.

---

## 🏗️ End-to-End Architecture Blueprint

```mermaid
flowchart TD
    subgraph Storage_Tier ["Unstructured Data Tier (Cloud Storage)"]
        PDFs[("GCS Bucket: `gs://lexicon-contracts/*.pdf`<br/>500,000 Legal Policies")]
    end

    subgraph BigLake_Tier ["BigLake Object Table Layer"]
        ObjTable["BigLake Object Table: `contracts_vault`<br/>Exposes Signed URLs, MIME type, Metadata"]
        Conn["Vertex AI Cloud Resource Connection"]
    end

    subgraph Embedding_Tier ["Semantic Vector Generation"]
        EmbedGen["`ML.GENERATE_EMBEDDING()`<br/>Model: `text-embedding-005`<br/>768-dimensional dense vectors"]
        VectorTable[("BigQuery Table: `contract_embeddings`<br/>Columns: chunk_id, uri, content, embedding")]
        VecIndex["Vector Index: IVF (Inverted File)<br/>Distance Metric: COSINE"]
    end

    subgraph Inference_RAG ["RAG Query & Gemini Synthesis"]
        UserQ["Claims Examiner Query<br/>'Is warehouse roof hail damage covered?'"]
        QEmbed["Generate Query Vector"]
        VecSearch["`VECTOR_SEARCH()` in BigQuery<br/>Top-K = 5 nearest chunks (< 500ms)"]
        GeminiSynth["`ML.GENERATE_TEXT()` with Gemini Pro<br/>Grounding Prompt + Retrieved Chunks"]
        Response["Synthesized Coverage Determination<br/>with exact Document Citations"]
    end

    PDFs --> ObjTable
    Conn -. IAM Delegation .-> ObjTable
    ObjTable --> EmbedGen
    EmbedGen --> VectorTable
    VectorTable --> VecIndex
    UserQ --> QEmbed
    QEmbed --> VecSearch
    VecIndex --> VecSearch
    VecSearch --> GeminiSynth
    GeminiSynth --> Response
```

---

## 🧭 Technology Decision Rationale: Why These Services?

| Pipeline Stage | Selected Technology | Alternative Rejected | Architectural Decision Rationale |
| :--- | :--- | :--- | :--- |
| **Unstructured Ingestion** | **BigLake Object Tables** | Cloud Functions downloading PDFs to Compute Engine | Object tables expose unstructured files stored in Cloud Storage directly within BigQuery as tabular records. Eliminates custom file crawler code, automatically manages signed URLs, and integrates natively with BigQuery IAM and security perimeters. |
| **Vector Storage & Indexing** | **BigQuery Vector Search (IVF Index)** | External Vector Database (Pinecone / Milvus) | External vector databases require continuous ETL synchronization, separate access control models, and network egress costs. BigQuery Vector Search stores embeddings and relational metadata side-by-side in standard tables, enabling hybrid queries that filter by structured attributes (e.g. `policy_state = 'TX' AND year = 2026`) while performing semantic vector search. |
| **Distance Metric** | **Cosine Distance** | Euclidean ($L_2$) Distance | Cosine distance measures the angle between normalized vector orientations rather than magnitude. For natural language semantic similarity across sentences of varying lengths, cosine distance provides superior accuracy and robustness. |
| **LLM Synthesis** | **BigQuery ML with Gemini Pro Remote Model** | Python microservice calling Vertex AI SDK | Using BQML's `ML.GENERATE_TEXT` with a remote model allows analysts to run batch inferences and automated compliance scoring on millions of documents directly using SQL queries, leveraging BigQuery's massive parallelism without maintaining web servers or API rate-limit handlers. |

---

## 🛠️ Complete SQL & Vector Search Blueprints

### 1. Create External BigLake Object Table:
```sql
CREATE EXTERNAL TABLE `lexicon_legal.contracts_objects`
WITH CONNECTION `us-central1.vertex-ai-conn`
OPTIONS (
  object_metadata = 'SIMPLE',
  uris = ['gs://lexicon-contracts/*.pdf']
);
```

### 2. Generate Dense Vector Embeddings using BigQuery ML:
```sql
-- Generate 768-dimensional embeddings for all policy text chunks
CREATE OR REPLACE TABLE `lexicon_legal.contract_embeddings` AS
SELECT
  uri,
  chunk_id,
  content,
  ml_generate_embedding_result AS embedding
FROM
  ML.GENERATE_EMBEDDING(
    MODEL `lexicon_legal.embedding_model`,
    (
      SELECT
        uri,
        chunk_id,
        text_content AS content
      FROM
        `lexicon_legal.chunked_policy_texts`
    )
  );
```

### 3. Build IVF Vector Index for Sub-Second Retrieval:
```sql
-- Create an Inverted File (IVF) index optimized for Cosine semantic similarity
CREATE VECTOR INDEX contract_vector_idx
ON `lexicon_legal.contract_embeddings`(embedding)
OPTIONS(
  index_type = 'IVF',
  distance_type = 'COSINE',
  ivf_options = '{"num_lists": 1000}'
);
```

### 4. End-to-End RAG Query: Semantic Search + Gemini Pro Synthesis:
```sql
-- Retrieve Top-5 semantic chunks and synthesize final claim determination
WITH user_query AS (
  SELECT 'What is the commercial deductible for hurricane water damage in Florida?' AS query_text
),
query_embedding AS (
  SELECT ml_generate_embedding_result AS query_vector
  FROM ML.GENERATE_EMBEDDING(
    MODEL `lexicon_legal.embedding_model`,
    (SELECT query_text AS content FROM user_query)
  )
),
top_chunks AS (
  SELECT
    base.uri,
    base.content,
    distance
  FROM
    VECTOR_SEARCH(
      TABLE `lexicon_legal.contract_embeddings`,
      'embedding',
      (SELECT query_vector FROM query_embedding),
      top_k => 5,
      distance_type => 'COSINE'
    )
),
rag_prompt AS (
  SELECT
    CONCAT(
      'You are a senior claims legal officer. Using only the following contract clauses:\n\n',
      STRING_AGG(CONCAT('Document: ', uri, '\nClause: ', content), '\n---\n'),
      '\n\nAnswer the user inquiry accurately and cite the document URI: ',
      (SELECT query_text FROM user_query)
    ) AS prompt
  FROM
    top_chunks
)
SELECT
  ml_generate_text_result['candidates'][0]['content']['parts'][0]['text'] AS claim_determination
FROM
  ML.GENERATE_TEXT(
    MODEL `lexicon_legal.gemini_pro_remote_model`,
    TABLE rag_prompt,
    STRUCT(0.2 AS temperature, 1024 AS max_output_tokens)
  );
```

---

## 🎯 Case Study Exam Scenarios

<Quiz
  id="cs4-q1"
  domain="Domain 4: Preparing and Using Data for Analysis"
  question="Lexicon Insurance needs to perform semantic vector search across 5 million embedded policy paragraphs in BigQuery. The operational SLA mandates that semantic search queries must complete in under 400 milliseconds. When the data team tests `VECTOR_SEARCH()` without an index, the query performs an exhaustive flat scan taking over 8 seconds. How should the team optimize this query performance?"
  options={[
    "A. Increase BigQuery slot reservation by purchasing 2,000 dedicated flat-rate slots.",
    "B. Build a vector index on the embedding column using `CREATE VECTOR INDEX ... OPTIONS(index_type='IVF', distance_type='COSINE')`.",
    "C. Export all embeddings into a Cloud SQL instance and run sequential SQL `LIKE '%clause%'` pattern matching.",
    "D. Convert the 768-dimensional float arrays into base64 strings and partition the table by string length."
  ]}
  correctAnswer="B"
  explanation="Without a vector index, `VECTOR_SEARCH` executes an exhaustive (brute-force) nearest neighbor search across every row in the table, resulting in multi-second query times on large datasets. Creating an Inverted File (IVF) vector index groups vectors into Voronoi cells, allowing BigQuery to prune the search space and evaluate only candidate centroids, achieving sub-second (< 400ms) approximate nearest neighbor (ANN) retrieval."
  distractors={{
    A: "Adding more slots reduces execution time marginally for flat scans, but cannot match the orders-of-magnitude speedup provided by indexed approximate nearest neighbor algorithms.",
    C: "SQL `LIKE` regex matching does not perform semantic vector search and Cloud SQL cannot scale to 5 million high-dimensional vector calculations.",
    D: "Converting vectors to base64 strings destroys the mathematical properties of vector embeddings and prevents distance calculations."
  }}
/>

<Quiz
  id="cs4-q2"
  domain="Domain 3: Storing Data"
  question="Lexicon Insurance stores half a million PDF contract agreements in Cloud Storage. The legal analytics team wants to query contract metadata (size, upload timestamp, and signed object URIs) using standard SQL, join this metadata with relational database tables in BigQuery, and pass the documents to Vertex AI models without downloading the files or duplicating storage. Which Google Cloud capability fulfills this requirement?"
  options={[
    "A. BigLake Object Tables.",
    "B. BigQuery Cloud Storage external CSV tables.",
    "C. Dataproc persistent Hadoop cluster with HDFS.",
    "D. Cloud Memorystore for Redis."
  ]}
  correctAnswer="A"
  explanation="BigLake Object Tables are specifically designed to bridge unstructured data stored in Cloud Storage (PDFs, images, audio) with BigQuery. They expose file system metadata and secure signed URLs as standard BigQuery columns, allowing SQL queries and Vertex AI model integrations to access unstructured files in place with zero data movement or storage duplication."
  distractors={{
    A: "BigQuery external CSV tables require structured tabular text and fail when pointed to binary PDF objects.",
    C: "A persistent Dataproc cluster requires maintaining Hadoop VMs and duplicating PDF files onto local HDFS disks, violating cost and serverless architecture principles.",
    D: "Cloud Memorystore is an in-memory key-value cache with a 300 GB memory limit; it cannot serve as an analytical metadata layer over exabytes of unstructured files."
  }}
/>
