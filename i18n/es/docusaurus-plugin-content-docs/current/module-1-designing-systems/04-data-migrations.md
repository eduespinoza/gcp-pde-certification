---
id: data-migrations
title: 1.4 Diseño de Migraciones de Datos
sidebar_label: 1.4 Migraciones de Datos
---

# 1.4 Diseño de Migraciones de Datos

Migrar data warehouses on-premises, bases de datos operacionales y data lakes de datos no estructurados hacia Google Cloud requiere seleccionar la herramienta de migración adecuada según el volumen de datos, el ancho de banda de red, el tiempo de inactividad permitido y la velocidad de cambio.

---

## 🧭 Matriz de Decisión de Herramientas de Migración de Google Cloud

```mermaid
graph TD
    Start[Data Migration Scenario] --> Type{What type of data?}
    
    Type -->|Unstructured Files / Object Data / S3| Files{Volume & Bandwidth?}
    Files -->|< 20 TB or Good Bandwidth| STS[Storage Transfer Service / gsutil]
    Files -->|> 20-50 TB & Limited Bandwidth| TA[Transfer Appliance: Physical device]

    Type -->|Relational Database: MySQL / Postgres / Oracle| RDBMS{Real-time CDC or Homogeneous?}
    RDBMS -->|Zero-downtime Homogeneous to Cloud SQL| DMS[Database Migration Service]
    RDBMS -->|Heterogeneous CDC to BigQuery / GCS / Spanner| DS[Datastream: Serverless CDC]

    Type -->|SaaS / External Warehouses: Teradata, Redshift, S3| BQDTS[BigQuery Data Transfer Service]
```

### Comparación Completa de Herramientas de Migración

| Herramienta de Migración | Sistemas de Origen | Sistemas de Destino | Modo de Transferencia | Casos de Uso Clave |
| :--- | :--- | :--- | :--- | :--- |
| **Storage Transfer Service (STS)** | AWS S3, Azure Blob, endpoints HTTP, sistemas de archivos POSIX on-premises | Cloud Storage (GCS) | Transferencia de red administrada en la nube | Migración de archivos a gran escala, sincronización recurrente multi-cloud, movimientos automatizados de ciclo de vida |
| **Transfer Appliance** | Centros de datos on-premises, almacenamiento conectado a red (NAS) | Cloud Storage | Dispositivo de almacenamiento físico robusto de alta capacidad enviado por Google | Datasets de más de 20 TB a petabytes cuando el ancho de banda de red es limitado o los costos son prohibitivos |
| **Database Migration Service (DMS)** | MySQL, PostgreSQL, SQL Server, Oracle (on-premises, EC2, RDS) | Cloud SQL, AlloyDB | Replicación continua por red usando logs nativos del motor (por ejemplo, binlog, WAL) | Migración lift-and-shift con tiempo de inactividad mínimo de bases de datos transaccionales operacionales |
| **Datastream** | Oracle, PostgreSQL, MySQL, SQL Server | BigQuery, Cloud Storage, Spanner | Change Data Capture (CDC) serverless en tiempo real mediante minería de logs | Streaming continuo de mutaciones de base de datos (inserts, updates, deletes) hacia data lakes analíticos en BigQuery |
| **BigQuery Data Transfer Service (DTS)** | AWS S3, Teradata, Redshift, Snowflake, Google Ads, Campaign Manager, YouTube | Tablas de BigQuery | Extracción y carga por lotes programados | Migración de data warehouses empresariales heredados a BigQuery; automatización de cargas de datos de Google Marketing |

---

## 🔌 Redes Híbridas: Cloud VPN vs. Cloud Interconnect

Al transferir grandes volúmenes de datos empresariales por la red, elegir la opción de conectividad correcta es crítico para cumplir con los plazos de migración.

```mermaid
graph LR
    subgraph On_Premises ["On-Premises"]
        OnPrem[Enterprise Datacenter]
    end

    subgraph Connectivity_Options ["Connectivity Options"]
        VPN[Cloud HA VPN: Encrypted over Public Internet<br/>Up to 3 Gbps per tunnel]
        Interconnect[Dedicated / Partner Interconnect<br/>10 Gbps / 100 Gbps private SLA connection]
    end

    subgraph Google_Cloud ["Google Cloud"]
        VPC[VPC Network / Private Google Access]
    end

    OnPrem -->|Budget-friendly / Moderate volume| VPN --> VPC
    OnPrem -->|Massive volume / Critical SLA / Low latency| Interconnect --> VPC
```

### Regla General de Dimensionamiento de Red para Preguntas del Examen:
- Si el volumen de datos es de **múltiples petabytes** y el tiempo de migración es limitado (por ejemplo, 1 mes) con una conexión lenta → **Transfer Appliance**.
- Si la migración requiere una conexión permanente de alto ancho de banda (&gt; 10 Gbps) con SLA empresarial directo → **Dedicated Interconnect**.
- Si la conexión requiere menor tiempo de configuración y ancho de banda moderado (&le; 3 Gbps) → **Cloud HA VPN** (combina múltiples túneles para ancho de banda agregado).

---

## ⚡ Change Data Capture (CDC) en Tiempo Real con Datastream

Las migraciones de datos modernas frecuentemente no pueden tolerar horas de tiempo de inactividad transaccional. Datastream proporciona CDC serverless basado en logs sin impactar el rendimiento de la base de datos transaccional.

```mermaid
flowchart LR
    Oracle[("On-Prem Oracle / Postgres")] -->|Log-based CDC: Redo Logs / WAL| DS[Datastream Engine]
    DS -->|Continuous Event Stream: Avro / JSON| GCS[("Cloud Storage Staging")]
    GCS -->|Automated Trigger| DF[Dataflow CDC Pipeline]
    DF -->|UPSERT / Merge Operations| BQ[("BigQuery Real-Time Warehouse")]
```

### Ventajas Clave de Datastream:
- **Minería de Logs sin Impacto**: Lee los logs de escritura anticipada (WAL) o los logs de transacciones redo de la base de datos en lugar de ejecutar consultas de sondeo contra tablas operacionales.
- **Manejo Automático de Cambios de Schema**: Se adapta automáticamente cuando se agregan columnas a las tablas de origen.
- **Integración Nativa con BigQuery**: Ingesta por streaming directa con replicación automática mediante MERGE en BigQuery sin requerir código intermediario de Dataflow para casos de uso estándar de CDC.

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m1-l4-q1-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Una empresa minorista necesita migrar 120 TB de archivos de logs de transacciones almacenados en un NAS local hacia Google Cloud Storage en un plazo de dos semanas. Dispone de una conexión dedicada de 50 Mbps utilizada al 80% por las operaciones diarias. Contratar más ancho de banda tardaría tres meses. ¿Qué estrategia completa la migración a tiempo con mínimo costo e impacto en la red?"
  options={[
    "A. Ejecutar 'gcloud storage cp -m' en múltiples servidores locales durante las noches.",
    "B. Solicitar un Google Cloud Transfer Appliance, copiar los datos a través de la red local de 10 GbE, enviar el dispositivo a Google y cargarlo directamente en el bucket de Cloud Storage.",
    "C. Aprovisionar Cloud HA VPN y configurar Storage Transfer Service con agentes locales.",
    "D. Comprimir los archivos con gzip y transmitirlos vía Cloud Pub/Sub hacia Cloud Storage."
  ]}
  correctAnswer="B"
  explanation="Con un ancho de banda libre de 10 Mbps (50 Mbps al 80% de uso), transferir 120 TB tomaría matemáticamente más de 3 años (`(120 * 10^12 * 8) / 10^7 segundos ≈ 1,111 días`). El Transfer Appliance físico permite copiar los datos localmente a alta velocidad por 10 GbE y enviarlos físicamente a Google."
  distractors={{
    A: "A través de 10 Mbps disponibles, la copia nocturna tardaría años, incumpliendo el plazo de 2 semanas.",
    C: "Cloud HA VPN cifra el túnel pero no amplía la capacidad física de 10 Mbps del enlace.",
    D: "Pub/Sub está diseñado para mensajes ligeros en streaming, no para mover terabytes de archivos masivos."
  }}
/>

<Quiz
  id="m1-l4-q2-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Una entidad financiera debe replicar transacciones desde una base de datos Oracle local hacia BigQuery casi en tiempo real (< 30 segundos de latencia). El rendimiento transaccional en producción no debe degradarse y deben evitarse bloqueos de tablas. ¿Qué servicio satisface este criterio?"
  options={[
    "A. Datastream",
    "B. BigQuery Data Transfer Service (DTS)",
    "C. Storage Transfer Service",
    "D. Exportaciones periódicas con pg_dump"
  ]}
  correctAnswer="A"
  explanation="Datastream ofrece captura de datos modificados (CDC) serverless basada en logs. Al leer los redo logs de Oracle a nivel de motor de almacenamiento, captura inserciones, actualizaciones y borrados en segundos sin bloqueos ni consultas pesadas de sondeo."
  distractors={{
    B: "BigQuery DTS está diseñado para cargas programadas por lotes desde SaaS o almacenes heredados, no para CDC continuo transaccional.",
    C: "Storage Transfer Service transfiere objetos entre buckets de almacenamiento, no transacciones de bases de datos relacionales.",
    D: "Los volcados periódicos añaden horas de desfase y bloquean tablas durante su ejecución."
  }}
/>

<Quiz
  id="m1-l4-q3-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Una compañía necesita migrar una base de datos de producción MySQL de 5 TB en una instancia AWS EC2 hacia Cloud SQL para MySQL con un tiempo de inactividad mínimo (< 5 minutos). ¿Qué herramienta de migración debe seleccionarse?"
  options={[
    "A. Database Migration Service (DMS)",
    "B. Transfer Appliance",
    "C. Cloud Storage Transfer Service",
    "D. BigQuery Data Transfer Service"
  ]}
  correctAnswer="A"
  explanation="Database Migration Service (DMS) facilita migraciones con mínimo tiempo de inactividad hacia Cloud SQL. Realiza la carga inicial y sincroniza continuamente los binlogs de MySQL hasta el momento del cambio definitivo."
  distractors={{
    B: "Transfer Appliance es un dispositivo físico para archivos, no para replicación continua de bases de datos activas.",
    C: "Storage Transfer Service transfiere archivos y almacenamiento de objetos, no bases de datos MySQL en vivo.",
    D: "BigQuery DTS carga información en BigQuery, no en instancias de Cloud SQL."
  }}
/>
