---
id: genai-rag-knowledge-base
title: "Caso de Estudio 4: Centro de Conocimiento de GenAI Empresarial con BigQuery RAG"
sidebar_label: "4. GenAI y BigQuery RAG"
---

# Caso de Estudio 4: Centro de Conocimiento de GenAI Empresarial con BigQuery RAG

La generación aumentada por recuperación (Retrieval-Augmented Generation o RAG) fundamenta los modelos de lenguaje extenso (LLMs) con bases de conocimiento privadas corporativas. Este caso de estudio demuestra cómo un pipeline moderno de ingeniería de datos integra documentos no estructurados en Cloud Storage con **BigLake Object Tables**, **BigQuery Vector Search** y modelos **Gemini de Vertex AI**.

---

## 🏢 Escenario Empresarial y Acuerdos de Nivel de Servicio (SLAs)

**Lexicon Insurance** gestiona más de **500,000 pólizas legales, anexos de seguros e informes de siniestros no estructurados** almacenados como archivos PDF y TIFF en Google Cloud Storage. Los peritos de siniestros pasan actualmente horas buscando manualmente en contratos de 80 páginas para comprobar exclusiones de cobertura.

### Requisitos y Restricciones Arquitectónicas Fundamentales:
1. **Procesamiento de Archivos No Estructurados sin ETL Externo**: La solución debe procesar, indexar y exponer metadatos (tamaño, URIs, autor, marca de tiempo) de medio millón de documentos PDF directamente mediante SQL sin aprovisionar máquinas Compute Engine ni scripts de descarga.
2. **Recuperación Semántica en Menos de 1 Segundo**: Los peritos deben buscar con lenguaje natural (p. ej., *"¿Cuál es el deducible por corrosión de tuberías subterráneas en almacenes comerciales?"*) y recuperar los 5 párrafos más relevantes semánticamente en menos de **500 milisegundos**.
3. **Fundamentación Empresarial con LLMs**: El sistema debe sintetizar un dictamen de cobertura fundamentado mediante **Gemini Pro**, basado estrictamente en las cláusulas recuperadas, citando la URI exacta del archivo y el número de página para evitar alucinaciones.
4. **Control de Acceso Granular**: Los suscriptores de pólizas solo deben ver contratos de su segmento de negocio; el personal no autorizado nunca debe acceder a cifras confidenciales de indemnización.

---

## 🏗️ Plano de Arquitectura de Extremo a Extremo

```mermaid
flowchart TD
    subgraph Storage_Tier ["Capa de Datos No Estructurados (Cloud Storage)"]
        PDFs[("Bucket GCS: `gs://lexicon-contracts/*.pdf`<br/>500,000 Pólizas Legales")]
    end

    subgraph BigLake_Tier ["Capa de Tablas de Objetos BigLake"]
        ObjTable["Tabla de Objetos BigLake: `contracts_vault`<br/>Expone URLs Firmadas, Tipo MIME, Metadatos"]
        Conn["Conexión de Recurso en la Nube con Vertex AI"]
    end

    subgraph Embedding_Tier ["Generación de Vectores Semánticos"]
        EmbedGen["`ML.GENERATE_EMBEDDING()`<br/>Modelo: `text-embedding-005`<br/>Vectores densos de 768 dimensiones"]
        VectorTable[("Tabla BigQuery: `contract_embeddings`<br/>Columnas: chunk_id, uri, content, embedding")]
        VecIndex["Índice Vectorial: IVF (Inverted File)<br/>Métrica de Distancia: COSINE"]
    end

    subgraph Inference_RAG ["Consulta RAG y Síntesis con Gemini"]
        UserQ["Consulta del Perito<br/>'¿Cubre el seguro granizo en techos de almacén?'"]
        QEmbed["Generar Vector de la Consulta"]
        VecSearch["`VECTOR_SEARCH()` en BigQuery<br/>Top-K = 5 fragmentos más cercanos (< 500ms)"]
        GeminiSynth["`ML.GENERATE_TEXT()` con Gemini Pro<br/>Prompt con Fundamentación + Cláusulas"]
        Response["Determinación de Cobertura Sintetizada<br/>con Citas Exactas de Documentos"]
    end

    PDFs --> ObjTable
    Conn -. Delegación IAM .-> ObjTable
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

## 🧭 Justificación de Decisiones Tecnológicas: ¿Por Qué Estos Servicios?

| Etapa del Pipeline | Tecnología Elegida | Alternativa Rechazada | Justificación Arquitectónica de la Decisión |
| :--- | :--- | :--- | :--- |
| **Ingestión No Estructurada** | **Tablas de Objetos BigLake** | Cloud Functions descargando PDFs a Compute Engine | Las tablas de objetos exponen archivos no estructurados de Cloud Storage como filas tabulares en BigQuery. Suprimen la necesidad de rastreadores personalizados, generan automáticamente URLs firmadas y se integran nativamente con las políticas de seguridad e IAM de BigQuery. |
| **Almacenamiento e Indexación Vectorial** | **BigQuery Vector Search (Índice IVF)** | Base de datos vectorial externa (Pinecone / Milvus) | Las bases vectoriales externas exigen pipelines continuos de sincronización, modelos de permisos separados y gastos de transferencia de red. BigQuery Vector Search almacena embeddings y columnas relacionales juntos en la misma tabla, permitiendo filtros híbridos estructurados (p. ej., `policy_state = 'TX' AND year = 2026`) con búsqueda semántica vectorial. |
| **Métrica de Distancia** | **Distancia Coseno (Cosine Distance)** | Distancia Euclidiana ($L_2$) | La distancia coseno mide el ángulo entre orientaciones de vectores normalizados en lugar de su magnitud. Para la similitud semántica en textos de longitud variable, la distancia coseno proporciona mayor precisión y robustez. |
| **Síntesis con LLM** | **BigQuery ML con Modelo Remoto Gemini Pro** | Microservicio en Python llamando al SDK de Vertex AI | El uso de `ML.GENERATE_TEXT` en BQML permite ejecutar inferencias masivas por lotes sobre millones de registros utilizando SQL estándar, aprovechando la asignación paralela de slots de BigQuery sin gestionar servidores web ni cuotas de APIs manuales. |

---

## 🛠️ Planos de Implementación SQL y Búsqueda Vectorial

### 1. Crear Tabla de Objetos BigLake Externa:
```sql
CREATE EXTERNAL TABLE `lexicon_legal.contracts_objects`
WITH CONNECTION `us-central1.vertex-ai-conn`
OPTIONS (
  object_metadata = 'SIMPLE',
  uris = ['gs://lexicon-contracts/*.pdf']
);
```

### 2. Generar Embeddings Vectoriales usando BigQuery ML:
```sql
-- Generar embeddings de 768 dimensiones para todos los fragmentos de texto de las pólizas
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

### 3. Crear Índice Vectorial IVF para Recuperación Sub-Segundo:
```sql
-- Crear un índice Inverted File (IVF) optimizado para similitud semántica por Coseno
CREATE VECTOR INDEX contract_vector_idx
ON `lexicon_legal.contract_embeddings`(embedding)
OPTIONS(
  index_type = 'IVF',
  distance_type = 'COSINE',
  ivf_options = '{"num_lists": 1000}'
);
```

### 4. Consulta RAG de Extremo a Extremo: Búsqueda Semántica + Síntesis Gemini Pro:
```sql
-- Recuperar los 5 fragmentos más afines y sintetizar el dictamen de cobertura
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

## 🎯 Escenarios de Examen del Caso de Estudio

<Quiz
  id="cs4-q1-es"
  domain="Dominio 4: Preparación y Uso de Datos para Análisis"
  question="Lexicon Insurance necesita ejecutar búsquedas semánticas vectoriales sobre 5 millones de párrafos de pólizas en BigQuery. El SLA operativo estipula que las consultas de búsqueda semántica deben responder en menos de 400 milisegundos. Cuando el equipo prueba `VECTOR_SEARCH()` sin un índice creado, la consulta ejecuta un escaneo completo secuencial que tarda más de 8 segundos. ¿Cómo debe optimizar el equipo este rendimiento?"
  options={[
    "A. Aumentar la reserva de slots de BigQuery adquiriendo 2,000 slots dedicados con tarifa plana.",
    "B. Construir un índice vectorial sobre la columna de embeddings mediante `CREATE VECTOR INDEX ... OPTIONS(index_type='IVF', distance_type='COSINE')`.",
    "C. Exportar todos los embeddings a una instancia de Cloud SQL y ejecutar coincidencias de texto con `LIKE '%clausula%'`.",
    "D. Convertir los arreglos de números flotantes de 768 dimensiones en cadenas base64 y particionar la tabla por la longitud del texto."
  ]}
  correctAnswer="B"
  explanation="Sin un índice vectorial, `VECTOR_SEARCH` ejecuta una búsqueda de fuerza bruta sobre cada fila de la tabla, lo que requiere varios segundos en grandes volúmenes de datos. Crear un índice vectorial de archivo invertido (Inverted File o IVF) agrupa los vectores en celdas de Voronoi, permitiendo podar el espacio de búsqueda y consultar solo los centroides candidatos, logrando respuestas aproximadas (ANN) en menos de 400 milisegundos."
  distractors={{
    A: "Añadir más slots reduce ligeramente el tiempo de escaneo plano, pero no alcanza la aceleración radical que proporcionan los algoritmos de aproximación indexada.",
    C: "Las coincidencias por expresiones regulares de SQL no realizan búsqueda vectorial semántica y Cloud SQL no puede procesar 5 millones de cálculos vectoriales densos.",
    D: "Codificar vectores en base64 elimina sus propiedades matemáticas y hace imposible calcular distancias o similitudes espaciales."
  }}
/>

<Quiz
  id="cs4-q2-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Lexicon Insurance almacena medio millón de contratos en formato PDF en Cloud Storage. El equipo analítico legal desea consultar los metadatos de los contratos (tamaño, fecha de carga y URIs de objetos firmados) mediante SQL estándar, unir estos metadatos con tablas relacionales en BigQuery y proporcionar los documentos a modelos de Vertex AI sin descargar los archivos ni duplicar almacenamiento. ¿Qué funcionalidad de Google Cloud satisface este requisito?"
  options={[
    "A. Tablas de Objetos BigLake (BigLake Object Tables).",
    "B. Tablas externas CSV de BigQuery sobre Cloud Storage.",
    "C. Cluster persistente de Dataproc con HDFS.",
    "D. Cloud Memorystore para Redis."
  ]}
  correctAnswer="A"
  explanation="Las tablas de objetos BigLake están diseñadas específicamente para conectar datos no estructurados de Cloud Storage (PDFs, imágenes, audio) con BigQuery. Exponen metadatos y URLs firmadas seguras como columnas normales de BigQuery, permitiendo que consultas SQL y modelos de Vertex AI accedan a los archivos directamente en Cloud Storage con cero duplicación."
  distractors={{
    A: "Las tablas externas CSV requieren datos tabulares estructurados y fallan al procesar archivos binarios como PDFs.",
    C: "Un cluster persistente de Dataproc obliga a mantener máquinas virtuales de Hadoop y copiar los archivos PDF a discos HDFS locales, violando los principios de ahorro de costos y serverless.",
    D: "Cloud Memorystore es una memoria caché en memoria con un límite de 300 GB; no puede utilizarse como capa de metadatos analíticos sobre archivos no estructurados."
  }}
/>
