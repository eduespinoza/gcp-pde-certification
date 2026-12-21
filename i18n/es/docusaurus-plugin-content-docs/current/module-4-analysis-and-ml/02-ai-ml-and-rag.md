---
id: ai-ml-and-rag
title: "4.2 Preparación de Datos para IA, Machine Learning y RAG"
sidebar_label: "4.2 IA, BigQuery ML y RAG"
---

# 4.2 Preparación de Datos para IA, Machine Learning y RAG

Los ingenieros de datos modernos deben cerrar la brecha entre las plataformas de datos empresariales y la inteligencia artificial. El examen Professional Data Engineer evalúa rigurosamente tu capacidad para entrenar modelos con BigQuery ML y preparar conjuntos de datos no estructurados para Vector Search y Retrieval-Augmented Generation (RAG).

---

## 🧠 Machine Learning Dentro del Warehouse: BigQuery ML (BQML)

BigQuery ML democratiza el machine learning al permitir que los ingenieros de SQL entrenen, evalúen y sirvan modelos de ML directamente dentro de BigQuery sin exportar datos a notebooks de Python ni a servidores externos.

```mermaid
flowchart LR
    Data[("BigQuery Warehouse Table")] -->|"CREATE MODEL with TRANSFORM()"| Train["BQML Model Training"]
    Train -->|ML.EVALUATE| Eval["Evaluation Metrics: ROC_AUC, RMSE, F1"]
    Eval -->|ML.PREDICT| Inference["Real-Time or Batch Predictions"]
```

### Tipos de Modelos Soportados y Disparadores Comunes del Examen

| Tipo de Modelo | Algoritmo en BQML | Palabra Clave del Examen / Enunciado del Problema |
| :--- | :--- | :--- |
| **Regresión Lineal** | `MODEL_TYPE='LINEAR_REG'` | Predicción de valores numéricos continuos (por ejemplo, predecir el precio de venta de una vivienda o los ingresos futuros). |
| **Clasificación Binaria / Multiclase** | `MODEL_TYPE='LOGISTIC_REG'` o `'BOOSTED_TREE_CLASSIFIER'` | Predicción de resultados categóricos (por ejemplo, churn sí/no, detección de fraude, conversión de clientes). |
| **Pronóstico de Series Temporales** | `MODEL_TYPE='ARIMA_PLUS'` | Pronóstico de demanda de múltiples series temporales con modelado automático de días festivos, estacionalidad y descomposición de tendencias. |
| **Segmentación de Clientes** | `MODEL_TYPE='KMEANS'` | Clustering no supervisado de clientes o transacciones basado en similitudes de comportamiento. |
| **Sistemas de Recomendación** | `MODEL_TYPE='MATRIX_FACTORIZATION'` | Filtrado colaborativo para recomendar productos, películas o artículos basado en matrices de interacción usuario-artículo. |
| **AutoML Tables** | `MODEL_TYPE='AUTOML_CLASSIFIER'` | Búsqueda automatizada de arquitectura neuronal y ajuste de hiperparámetros para obtener la máxima precisión en modelos tabulares. |

### Ejemplo de Código BQML de Extremo a Extremo:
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

## ⚡ Datos No Estructurados, Vector Search y Arquitecturas RAG

Retrieval-Augmented Generation (RAG) fundamenta los Large Language Models (LLMs) con bases de conocimiento privadas de la empresa. Google Cloud integra este pipeline de forma nativa usando BigLake Object Tables, embeddings de Vertex AI y BigQuery Vector Search.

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
Las object tables exponen archivos no estructurados almacenados en Cloud Storage (PDFs, imágenes, archivos de audio) como tablas de BigQuery que contienen metadatos de archivos (tamaño, tipo de contenido, tiempo de generación) y URLs firmadas seguras.
```sql
CREATE EXTERNAL TABLE `rag_dataset.legal_contracts_objects`
WITH CONNECTION `us-central1.vertex_ai_conn`
OPTIONS (
  object_metadata = 'SIMPLE',
  uris = ['gs://enterprise-contracts/*.pdf']
);
```

### 2. Generación de Embeddings de Texto con SQL
Usando una Cloud AI Connection con Vertex AI, BigQuery puede convertir texto en representaciones vectoriales de alta dimensionalidad directamente en SQL:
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

### 3. Creación de un Vector Index para Búsqueda de Similitud de Alta Velocidad
Cuando realizas búsquedas de vecinos más cercanos sobre millones de embeddings vectoriales, un vector index acelera la búsqueda de minutos a milisegundos:
```sql
CREATE VECTOR INDEX contract_vec_idx
ON `rag_dataset.contract_embeddings`(text_embedding)
OPTIONS(
  index_type = 'IVF',
  distance_type = 'COSINE'
);
```

### 4. Ejecución de Vector Search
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

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m4-l2-q1"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Una gran red de salud tiene 2,000,000 de documentos PDF de investigación médica almacenados en Google Cloud Storage. Los investigadores clínicos desean hacer preguntas en lenguaje natural en un portal interno y recibir respuestas citando los pasajes exactos. El equipo debe diseñar un pipeline serverless y escalable para indexar y recuperar los párrafos más relevantes semánticamente para el prompt de un LLM. ¿Qué arquitectura ofrece la implementación más eficiente?"
  options={[
    "A. Escribir un script en Python en Compute Engine para descargar todos los PDFs, extraer el texto y guardarlo sin procesar en Cloud Memorystore for Redis.",
    "B. Crear una BigLake Object Table sobre los PDFs en GCS, extraer fragmentos de texto, generar embeddings usando BigQuery ML.GENERATE_EMBEDDING conectado a Vertex AI, construir un Vector Index con distancia Cosine y recuperar pasajes mediante VECTOR_SEARCH().",
    "C. Entrenar una red neuronal personalizada en Dataproc para clasificar cada PDF en 10 categorías estáticas.",
    "D. Cargar los blobs binarios de los PDFs en Cloud Spanner y realizar búsquedas de texto completo con regex."
  ]}
  correctAnswer="B"
  explanation="Las BigLake Object Tables permiten a BigQuery leer y referenciar documentos no estructurados en GCS. Generar embeddings vectoriales con ML.GENERATE_EMBEDDING y consultar con VECTOR_SEARCH() nativo respaldado por un Vector Index IVF proporciona una capa de recuperación semántica totalmente serverless a escala de petabytes para sistemas RAG."
  distractors={{
    A: "Descargar 2M de PDFs a una VM y guardar texto plano en Redis carece de similitud vectorial semántica y genera cuellos de botella de RAM.",
    C: "Una clasificación estática de 10 categorías no puede recuperar párrafos específicos relevantes para preguntas abiertas en lenguaje natural.",
    D: "Las búsquedas regex sobre blobs binarios de PDF en Spanner son extremadamente costosas y no capturan significado semántico."
  }}
/>

<Quiz
  id="m4-l2-q2"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Los analistas SQL de una empresa de telecomunicaciones desean predecir la pérdida de clientes (churn) utilizando 50 millones de filas históricas que ya residen en BigQuery. Quieren entrenar un modelo de árboles de decisión con gradient boosting rápidamente sin exportar datos a GCS, aprovisionar VMs de PyTorch ni escribir Python. ¿Qué sintaxis de BigQuery ML deben ejecutar?"
  options={[
    "A. CREATE MODEL `proj.ds.churn_model` OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER', input_label_cols=['churned']) AS SELECT ...",
    "B. CREATE MODEL `proj.ds.churn_model` OPTIONS(model_type='KMEANS', input_label_cols=['churned']) AS SELECT ...",
    "C. Exportar la tabla a CSV y usar Cloud Vision AutoML.",
    "D. Usar ML.GENERATE_TEXT directamente sobre métricas tabulares numéricas sin entrenar un modelo supervisado."
  ]}
  correctAnswer="A"
  explanation="BigQuery ML (BQML) permite a los analistas SQL construir, evaluar y hacer inferencia con modelos ML directamente dentro de BigQuery sin mover datos. Dado que predecir churn es clasificación supervisada binaria sobre datos tabulares y se solicita gradient boosted tree, model_type='BOOSTED_TREE_CLASSIFIER' con input_label_cols=['churned'] es la opción exacta."
  distractors={{
    B: "KMEANS es un algoritmo de clustering no supervisado y no acepta input_label_cols para clasificación supervisada.",
    C: "Cloud Vision es para reconocimiento de imágenes, y exportar datos fuera de BigQuery viola la restricción de trabajar solo en SQL sin exportación.",
    D: "ML.GENERATE_TEXT invoca LLMs fundacionales remotos para generación de texto no estructurado en lugar de entrenar clasificadores tabulares."
  }}
/>

<Quiz
  id="m4-l2-q3"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Una empresa usa ML.GENERATE_TEXT en BigQuery mediante una Cloud Resource Connection hacia Vertex AI Gemini Pro para resumir transcripciones de soporte almacenadas en BigQuery. Al procesar un lote de 100,000 filas, la consulta falla con Permission Denied cuando BigQuery llama al endpoint de Vertex AI. ¿Cuál es la configuración IAM faltante más probable?"
  options={[
    "A. Al usuario que ejecuta la consulta le falta roles/compute.admin.",
    "B. A la Service Account de la Cloud Resource Connection no se le otorgó el rol roles/aiplatform.user en el proyecto.",
    "C. Está habilitada la prevención de acceso público de Cloud Storage en el bucket.",
    "D. El dataset de BigQuery no está registrado en Analytics Hub."
  ]}
  correctAnswer="B"
  explanation="Cuando BigQuery invoca modelos fundacionales o de embeddings remotos de Vertex AI mediante una Cloud Resource Connection, BigQuery se autentica ante Vertex AI usando la Service Account autogenerada de la conexión, no la identidad personal del usuario final. Debes otorgarle a esa Service Account el rol Vertex AI User (roles/aiplatform.user)."
  distractors={{
    A: "Los permisos de administrador de Compute Engine son irrelevantes para invocaciones serverless de BigQuery a Vertex AI.",
    C: "La prevención de acceso público restringe descargas anónimas desde internet en GCS y no bloquea conexiones internas hacia modelos remotos de Vertex AI.",
    D: "Analytics Hub se usa para compartir datasets entre organizaciones, no para llamadas remotas internas de ML."
  }}
/>
