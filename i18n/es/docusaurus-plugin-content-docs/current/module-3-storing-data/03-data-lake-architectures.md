---
id: data-lake-architectures
title: 3.3 Arquitecturas de Data Lake y BigLake
sidebar_label: 3.3 Data Lake y BigLake
---

# 3.3 Arquitecturas de Data Lake y BigLake

Un data lake en Google Cloud proporciona almacenamiento duradero y rentable para datos estructurados, semi-estructurados y no estructurados a escala de exabytes utilizando Cloud Storage (GCS) y BigLake.

---

## 🌊 Cloud Storage (GCS) como Base del Data Lake Empresarial

Cloud Storage actúa como el repositorio principal del data lake en Google Cloud gracias a su durabilidad anual de 99.999999999% (11 nueves), escala virtualmente ilimitada y control de acceso granular.

```mermaid
graph TD
    Raw[Raw Ingestion Tier: gs://datalake-bronze<br/>Immutable raw JSON, CSV, logs] -->|Dataproc Serverless Spark Cleaning| Clean[Standardized Tier: gs://datalake-silver<br/>Cleaned, validated Apache Parquet / Iceberg]
    Clean -->|Dataform / BigLake Modeling| Curated[Curated Tier: gs://datalake-gold / BigQuery<br/>Aggregated business marts & feature tables]
```

### Convenciones de Particionamiento por Directorios (Hive Partitioning)
Al almacenar archivos Parquet u ORC en GCS, estructurar los directorios con pares clave-valor permite que los motores de consulta (BigQuery, Spark, Presto) realicen automáticamente la poda de particiones:
```
gs://my-datalake/events/dt=2026-11-01/region=US/part-0001.parquet
gs://my-datalake/events/dt=2026-11-01/region=EU/part-0002.parquet
gs://my-datalake/events/dt=2026-11-02/region=US/part-0003.parquet
```

---

## 💎 BigLake: Motor de Almacenamiento Unificado con Gobernanza Granular

Históricamente, los ingenieros de datos enfrentaban un dilema:
- **Almacenamiento Nativo de BigQuery**: Proporciona seguridad granular (a nivel de columna, a nivel de fila, enmascaramiento de datos), pero requiere copiar los archivos al almacenamiento propietario de BigQuery.
- **Tablas Externas de GCS**: Formatos de archivo abiertos (Parquet, ORC, Iceberg), pero el acceso era binario (permisos de todo o nada a nivel de bucket en GCS) y el rendimiento de las consultas se veía afectado.

**BigLake resuelve este dilema** desacoplando el cómputo y la gobernanza del formato de almacenamiento.

```mermaid
graph TD
    subgraph QueryEngines ["Multi-Compute Query Engines"]
        BQ[BigQuery Studio]
        Spark[Dataproc Spark / PySpark]
        Trino[Trino / Presto]
        TensorFlow[Vertex AI / TensorFlow]
    end

    subgraph SecurityLayer ["BigLake Metastore & Security Layer"]
        BigLake["BigLake Engine & Policy Enforcement<br/>Row-Level Security • Column-Level Tags • Dynamic Data Masking"]
    end

    subgraph StorageLayers ["Open Storage Layers"]
        GCS[("Google Cloud Storage: Parquet, Iceberg, ORC")]
        S3[("Amazon S3")]
        Azure[("Azure Data Lake Storage Gen2")]
    end

    BQ --> BigLake
    Spark --> BigLake
    Trino --> BigLake
    TensorFlow --> BigLake
    BigLake --> GCS
    BigLake --> S3
    BigLake --> Azure
```

### Superpoderes Arquitectónicos de BigLake:
1. **Delegación de Acceso mediante Service Connections**:
   - Los usuarios finales y analistas no necesitan permisos de lectura sobre los buckets subyacentes de GCS.
   - Las consultas se conectan a través de un **BigQuery Connection Resource**, que utiliza una cuenta de servicio dedicada para acceder a los archivos de forma segura.
2. **Seguridad Granular a Nivel de Columna y Fila sobre Formatos Abiertos**:
   - Puedes aplicar policy tags de BigQuery y seguridad a nivel de fila directamente a tablas Parquet o Iceberg que residen en GCS ¡sin mover los archivos!
3. **Aceleración del Rendimiento de Almacenamiento**:
   - Almacena en caché los metadatos externos y aprovecha BigQuery BI Engine para acelerar las consultas sobre archivos en GCS.

### Creación de una Tabla BigLake sobre Parquet en GCS:
```sql
CREATE EXTERNAL TABLE `enterprise_lake.sales_biglake`
WITH CONNECTION `us-central1.gcs_lake_connection`
OPTIONS (
  format = 'PARQUET',
  uris = ['gs://enterprise-datalake/sales/*.parquet'],
  hive_partition_uri_prefix = 'gs://enterprise-datalake/sales/'
);
```

---

## ⚡ Procesamiento de Datos del Lake con Dataproc Serverless

Los data lakes legacy requieren aprovisionar, dimensionar y administrar clusters permanentes de VMs con Hadoop/Spark. **Dataproc Serverless** elimina la gestión de clusters por completo.

```mermaid
flowchart LR
    Job[Submit PySpark / Spark Job] --> DP_Serverless[Dataproc Serverless Runtime]
    DP_Serverless -->|Dynamically spins up Spark executors| Compute[Executors: Auto-scaled]
    Compute -->|Read Parquet| GCS_In[("Raw GCS Bucket")]
    Compute -->|Transform & Cleanse| GCS_Out[("Curated GCS Bucket")]
    Compute -->|Job Finished| Teardown[Instant Teardown & 0 cost when idle]
```

### Comando CLI para Enviar un Job Spark con Dataproc Serverless:
```bash
gcloud dataproc batches submit pyspark gs://my-scripts/cleanse_lake.py \
    --project=my-data-project \
    --region=us-central1 \
    --deps-bucket=gs://my-lake-staging \
    --subnet=default
```
- No es necesario crear ni eliminar clusters.
- La facturación se cobra estrictamente por segundo de CPU y memoria utilizados por el driver y los executors de Spark.

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m3-l3-q1"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una organización de ciencia de datos almacena 3 PB de datos crudos y curados en formato Apache Parquet en Google Cloud Storage. El Director de Cumplimiento exige que: 1) Los analistas solo puedan consultar registros relevantes para sus territorios geográficos (seguridad a nivel de fila), 2) Los números de tarjetas de crédito estén enmascarados para usuarios fuera de finanzas (enmascaramiento a nivel de columna), y 3) Los científicos de datos puedan seguir ejecutando Spark y BigQuery sin duplicar datos en almacenamiento propietario. ¿Qué arquitectura cumple todos los requisitos?"
  options={[
    "A. Ingestar todos los archivos Parquet en tablas administradas estándar de BigQuery y eliminar los archivos de GCS.",
    "B. Implementar tablas BigLake sobre los archivos Parquet en GCS, definir políticas de acceso a nivel de fila en BigQuery y aplicar policy tags de taxonomía de Dataplex para el enmascaramiento a nivel de columna.",
    "C. Crear buckets de GCS separados para cada territorio geográfico y duplicar los archivos filtrados usando Cloud Functions.",
    "D. Depender de permisos de archivo POSIX en Cloud Storage para restringir el acceso a directorios."
  ]}
  correctAnswer="B"
  explanation="BigLake extiende la gobernanza empresarial de BigQuery—incluyendo Seguridad a Nivel de Fila (RLS), Seguridad a Nivel de Columna (CLS) y enmascaramiento dinámico de datos—directamente a formatos de tablas abiertas (Parquet, ORC, Iceberg) en Cloud Storage sin copiar los datos, permitiendo que Spark y BigQuery compartan una vista gobernada."
  distractors={{
    A: "Mover los datos únicamente a tablas administradas de BigQuery y eliminar Parquet en GCS viola el requisito de consultar archivos abiertos en GCS con Spark sin duplicación.",
    C: "Dividir buckets manualmente y duplicar copias filtradas con Cloud Functions genera enorme redundancia de almacenamiento, errores de consistencia y no puede enmascarar columnas dinámicamente.",
    D: "Cloud Storage es un almacenamiento de objetos sin permisos de directorio POSIX ni evaluación a nivel de fila o columna."
  }}
/>

<Quiz
  id="m3-l3-q2"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un lakehouse financiero almacena archivos Parquet con particionamiento Hive en Cloud Storage siguiendo gs://lake-bucket/transactions/year=2026/month=11/day=20/*.parquet. Al consultar un solo día de transacciones mediante tablas externas BigLake en BigQuery, las consultas escanean todo el bucket de 500 TB en lugar de solo los archivos de ese día. ¿Qué cambio de configuración corrige esto?"
  options={[
    "A. Renombrar las carpetas para eliminar la sintaxis clave=valor de Hive.",
    "B. Especificar hive_partition_uri_prefix y configurar hive_partitioning_mode en la definición de la tabla externa BigLake.",
    "C. Mover todos los archivos a la clase Cloud Storage Archive para que el escaneo de metadatos sea más rápido.",
    "D. Habilitar BigQuery BI Engine sin cambiar la definición de la tabla externa."
  ]}
  correctAnswer="B"
  explanation="Al definir una tabla BigLake o externa sobre directorios particionados en formato Hive, debes especificar hive_partitioning_mode (AUTO o CUSTOM) junto con hive_partition_uri_prefix (la ruta raíz antes de los segmentos clave=valor). Esto registra year, month y day como columnas virtuales de partición para que BigQuery pode prefijos no coincidentes en GCS antes de leer archivos Parquet."
  distractors={{
    A: "Eliminar la sintaxis clave=valor rompe por completo la detección de particionamiento Hive.",
    C: "La clase de almacenamiento (Standard vs Archive) no realiza poda de rutas y Archive añade tarifas de recuperación.",
    D: "BI Engine acelera consultas en tablas/subconsultas cacheadas pero no corrige la falta de metadatos de poda de particiones en escaneos externos de GCS."
  }}
/>

<Quiz
  id="m3-l3-q3"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una empresa minorista mantiene un data lake abierto en Cloud Storage y desea transacciones ACID, evolución de esquemas y reversiones de time-travel sobre archivos en GCS, mientras permite que BigQuery, Spark y Trino lean y escriban las mismas tablas indistintamente sin bloqueo de proveedor. ¿En qué formato de tabla y capacidad de GCP deben estandarizarse?"
  options={[
    "A. Archivos CSV crudos almacenados con Cloud Storage Object Versioning habilitado.",
    "B. Tablas BigLake para Apache Iceberg almacenadas en Cloud Storage.",
    "C. Archivos JSON lines sin comprimir consultados mediante vistas federadas estándar de BigQuery.",
    "D. Snapshots de Cloud Bigtable exportados diariamente a Avro."
  ]}
  correctAnswer="B"
  explanation="Apache Iceberg es un formato de tabla abierto que proporciona transacciones ACID, evolución de particiones, evolución de esquemas y time travel sobre almacenamiento de objetos. BigQuery soporta tablas BigLake para Apache Iceberg, permitiendo a BigQuery, Spark y otros motores abiertos leer y escribir archivos Parquet abiertos en GCS con semántica de data warehouse."
  distractors={{
    A: "CSV con Object Versioning en GCS no provee transacciones ACID a nivel de tabla, evolución de esquemas ni snapshots de metadatos multi-motor.",
    C: "Los archivos JSON lines carecen de compresión columnar, consistencia transaccional ACID y aislamiento de snapshots.",
    D: "Las exportaciones diarias a Avro desde Bigtable son instantáneas estáticas y no ofrecen capacidades transaccionales de lectura/escritura en lakehouse abierto."
  }}
/>
