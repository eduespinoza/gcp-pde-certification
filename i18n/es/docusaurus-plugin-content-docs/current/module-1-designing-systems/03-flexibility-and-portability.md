---
id: flexibility-and-portability
title: 1.3 Diseño para Flexibilidad y Portabilidad
sidebar_label: 1.3 Flexibilidad y Portabilidad
---

# 1.3 Diseño para Flexibilidad y Portabilidad

Las arquitecturas empresariales modernas deben evolucionar sin migraciones costosas ni dependencia de un solo proveedor (vendor lock-in). Google Cloud enfatiza los estándares de código abierto, las capacidades analíticas multi-cloud y la gobernanza centralizada de datos.

---

## ☁️ Analítica Multi-Cloud con BigQuery Omni

Las organizaciones empresariales frecuentemente mantienen grandes data lakes operacionales en múltiples proveedores de nube (como Amazon AWS S3 y Microsoft Azure Blob Storage). Mover petabytes de datos a través de los límites de la nube genera costos masivos de egreso y crea riesgos de gobernanza.

```mermaid
graph TD
    subgraph Google_Cloud_Control_Plane ["Google Cloud Control Plane"]
        BQ_UI[BigQuery Studio / API Console]
        BQ_Meta[Unified Metadata & Security Layer]
    end

    subgraph AWS_Cloud ["AWS Cloud"]
        S3[("AWS S3 Buckets: Parquet / ORC")]
        Anthos_AWS[BigQuery Omni Query Engine<br/>Local Compute Cluster]
    end

    subgraph Azure_Cloud ["Azure Cloud"]
        Blob[("Azure Blob Storage")]
        Anthos_Azure[BigQuery Omni Query Engine<br/>Local Compute Cluster]
    end

    BQ_UI -->|Query Request| Anthos_AWS
    BQ_UI -->|Query Request| Anthos_Azure
    Anthos_AWS -->|Local Compute Query| S3
    Anthos_Azure -->|Local Compute Query| Blob
    Anthos_AWS -->|Aggregated Results Only| BQ_UI
    Anthos_Azure -->|Aggregated Results Only| BQ_UI
```

### Cómo Funciona BigQuery Omni
1. **Ejecución de Cómputo Local**: BigQuery Omni ejecuta el motor de consultas serverless de BigQuery dentro de clusters administrados en AWS o Azure usando la tecnología Google Anthos.
2. **Los Datos Nunca se Mueven Entre Nubes para el Procesamiento**: El cómputo se lleva a los datos. Los cargos de egreso se eliminan porque los datos sin procesar permanecen en AWS S3 o Azure Blob Storage.
3. **Transferencia Cross-Cloud**: Puedes exportar agregados analíticos directamente desde AWS/Azure al almacenamiento nativo de BigQuery usando la sentencia SQL `EXPORT DATA`:

```sql
-- Querying AWS S3 from BigQuery without data egress
SELECT
  customer_region,
  COUNT(order_id) AS total_orders,
  SUM(order_value) AS revenue
FROM
  `aws-us-east-1.sales_omni_dataset.orders_s3_external`
WHERE
  order_date >= '2026-01-01'
GROUP BY
  customer_region;
```

---

## 🔄 Portabilidad de Aplicaciones y Estándares Abiertos

Para prevenir el vendor lock-in, las arquitecturas de Google Cloud aprovechan APIs y frameworks de código abierto:

### 1. Apache Beam para Portabilidad de Pipelines
- **Escribe Una Vez, Ejecuta en Cualquier Lugar**: Los pipelines escritos en Apache Beam (Python, Java, Go) definen un modelo unificado de procesamiento de datos tanto para batch como para streaming.
- **Runners**: El mismo código Beam puede ejecutarse en **Google Cloud Dataflow**, **Apache Flink**, **Apache Spark** o localmente mediante el DirectRunner.
- **Framework de Portabilidad**: Usa protocol buffers (Fn API, Runner API) que permiten que pasos de pipeline escritos en Python se ejecuten en un runner de Java, o viceversa.

### 2. Formatos de Almacenamiento Abiertos vs. Formatos Propietarios
Para data lakes en Cloud Storage (GCS), diseña siempre usando formatos columnares de estándar abierto:
- **Apache Parquet**: Almacenamiento columnar optimizado para consultas analíticas con alta compresión y codificación por diccionario. Ideal para Spark, Dataproc y tablas externas de BigQuery.
- **Apache ORC**: Formato columnar altamente optimizado utilizado principalmente en cargas de trabajo de Hive y Presto.
- **Apache Avro**: Formato binario basado en filas con definición de schema embebida. Altamente optimizado para serialización e ingesta en streaming (por ejemplo, payloads de Kafka y Pub/Sub).
- **Apache Iceberg / Delta Lake**: Formatos de tabla abiertos que proporcionan transacciones ACID, time travel y evolución de schema sobre almacenamiento de objetos. BigQuery soporta consultas nativas a través de **BigLake**.

---

## 📚 Gobernanza de Datos, Descubrimiento y Catalogación (Dataplex)

A medida que las plataformas de datos se expanden, mantener la calidad, visibilidad y controles de acceso de los datos a través de miles de tablas y archivos requiere una gobernanza unificada.

```mermaid
graph TD
    DP[Dataplex Enterprise Mesh]
    Lake1[Lake: E-Commerce Domain]
    Lake2[Lake: Marketing Domain]

    DP --> Lake1
    DP --> Lake2

    ZoneRaw[Raw Zone: GCS Buckets]
    ZoneCurated[Curated Zone: BigQuery Datasets]

    Lake1 --> ZoneRaw
    Lake1 --> ZoneCurated

    ZoneRaw --> Asset1[Asset: Raw Events Bucket]
    ZoneCurated --> Asset2[Asset: Cleaned Sales Dataset]

    Catalog[Dataplex Catalog / Data Catalog] -->|Auto-Discovery & Tagging| DP
```

### Conceptos Arquitectónicos Fundamentales en Dataplex:
1. **Lakes**: Contenedores lógicos de alto nivel que representan un dominio de negocio específico (por ejemplo, Ventas, Logística, Reportes Financieros).
2. **Zones**: Subdivisiones dentro de un Lake que agrupan datos por nivel de preparación o propósito:
   - **Raw Zone**: Almacena datos no validados y recién llegados (por ejemplo, archivos JSON/CSV sin procesar en GCS).
   - **Curated Zone**: Almacena datos validados, limpios y particionados listos para analítica (por ejemplo, tablas de BigQuery, archivos Parquet optimizados).
3. **Assets**: Punteros a los recursos de almacenamiento físico (buckets de GCS o datasets de BigQuery) ubicados dentro de los proyectos.
4. **Descubrimiento Automático y Registro de Schemas**: Dataplex rastrea automáticamente los archivos en GCS, infiere schemas, registra tablas en metastores de BigQuery e indexa metadatos.
5. **Tareas de Calidad de Datos**: Reglas de validación automatizadas programadas de forma nativa para probar restricciones (no nulos, patrones regex, integridad referencial).

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m1-l3-q1-es"
  domain="Dominio 1: Flexibilidad y Portabilidad"
  question="Una empresa multinacional tiene 500 TB de datos históricos de telemetría almacenados en Amazon S3 en formato Apache Parquet. El equipo de BI en Google Cloud desea ejecutar consultas analíticas combinando estos datos con información reciente en BigQuery en us-central1. Requisitos: (1) Ningún dato sin procesar puede copiarse permanentemente ni transferirse por salida de red hacia Google Cloud; (2) Los analistas deben usar SQL estándar y la interfaz de BigQuery sin gestionar clusters de máquinas virtuales. ¿Cuál es la arquitectura recomendada?"
  options={[
    "A. Crear un pipeline de Dataflow para leer objetos de S3 y cargarlos en BigQuery.",
    "B. Configurar BigQuery Omni en AWS, crear un dataset externo que haga referencia al bucket de S3 y ejecutar las consultas localmente dentro de AWS usando la consola de BigQuery.",
    "C. Desplegar un cluster de Dataproc en Compute Engine con el conector Spark-S3 para leer los datos y escribir en BigQuery.",
    "D. Usar Storage Transfer Service para sincronizar todos los archivos Parquet a un bucket multirregional de GCS cada mañana."
  ]}
  correctAnswer="B"
  explanation="BigQuery Omni ejecuta consultas directamente contra los datos en Amazon S3 corriendo nodos de cómputo Dremel dentro de AWS. Los datos sin procesar permanecen en S3, evitando costos de salida de red y cumpliendo con las políticas de seguridad, mientras los analistas usan SQL estándar en BigQuery."
  distractors={{
    A: "Mover 500 TB entre nubes genera gastos enormes de salida de red ($0.09/GB) y duplica el almacenamiento.",
    C: "Dataproc requiere administración de máquinas virtuales y sigue transfiriendo los datos por internet.",
    D: "Sincronizar 500 TB diariamente a GCS resulta prohibitivo en tiempo y costo de egreso."
  }}
/>

<Quiz
  id="m1-l3-q2-es"
  domain="Dominio 1: Flexibilidad y Portabilidad"
  question="Un equipo de ingeniería de datos desea gestionar sus pipelines de transformación en BigQuery mediante archivos SQL declarativos, control de versiones en Git, aserciones automáticas de calidad y árboles de dependencias. ¿Qué servicio nativo de Google Cloud ofrece esto?"
  options={[
    "A. Dataform",
    "B. Cloud Data Fusion",
    "C. Cloud Dataproc",
    "D. Cloud Workflows"
  ]}
  correctAnswer="A"
  explanation="Dataform permite desarrollar, versionar y orquestar pipelines SQL en BigQuery utilizando SQLX, gestión de dependencias integrada mediante ref() y aserciones de calidad de datos."
  distractors={{
    B: "Cloud Data Fusion es una herramienta visual basada en CDAP.",
    C: "Dataproc gestiona clusters de Spark/Hadoop y requiere desarrollo en Scala/Python/Java.",
    D: "Cloud Workflows orquesta microservicios mediante YAML, no árboles de dependencias SQL."
  }}
/>

<Quiz
  id="m1-l3-q3-es"
  domain="Dominio 1: Flexibilidad y Portabilidad"
  question="Una corporación adopta una arquitectura Data Mesh. Diez equipos de dominio de negocio poseen datasets almacenados en decenas de buckets de Cloud Storage y datasets de BigQuery en múltiples proyectos de GCP. El equipo central de gobernanza exige directivas de seguridad unificadas, descubrimiento automático de esquemas y monitorización de calidad sin trasladar los archivos físicos a un almacén centralizado. ¿Qué servicio satisface estos requisitos?"
  options={[
    "A. Dataplex",
    "B. Cloud Storage Transfer Service",
    "C. BigQuery Data Transfer Service",
    "D. Cloud Memorystore"
  ]}
  correctAnswer="A"
  explanation="Dataplex está diseñado específicamente para la gobernanza de Data Mesh. Agrupa activos distribuidos de almacenamiento en lagos y zonas lógicas a través de múltiples proyectos sin mover datos, automatizando el catálogo de metadatos, el linaje y las auditorías de calidad (Auto DQ)."
  distractors={{
    B: "Storage Transfer Service copia archivos entre buckets, vulnerando el requisito de no mover datos.",
    C: "BigQuery DTS importa datos desde plataformas externas hacia BigQuery, no gestiona mallas de datos distribuidas.",
    D: "Cloud Memorystore es un servicio de memoria caché en memoria."
  }}
/>
