---
id: modern-data-platform-dataplex
title: 3.4 Plataforma de Datos Moderna con Dataplex y Data Mesh
sidebar_label: 3.4 Dataplex y Data Mesh
---

# 3.4 Plataforma de Datos Moderna con Dataplex y Data Mesh

Las organizaciones empresariales con cientos de equipos y petabytes de datos enfrentan un problema común: los data lakes monolíticos centralizados se convierten en cuellos de botella operativos. Google Cloud implementa el patrón **Data Mesh** de forma nativa a través de **Dataplex**.

---

## 🕸️ El Paradigma Data Mesh en Google Cloud

Data Mesh transforma la arquitectura de datos, pasando de equipos de ingeniería centralizados a una propiedad descentralizada orientada por dominios:

```mermaid
graph TD
    subgraph Data_Mesh_Pillars ["Data Mesh Pillars"]
        P1[1. Domain Ownership<br/>Domain teams own their data end-to-end]
        P2[2. Data as a Product<br/>Data assets treated with high quality SLAs & docs]
        P3[3. Self-Serve Data Platform<br/>Automated infrastructure provisioning]
        P4[4. Federated Computational Governance<br/>Central security, compliance & discovery policies]
    end
```

### Mapeo de Data Mesh a Servicios de Google Cloud:
- **Dominios**: Proyectos individuales de GCP pertenecientes a unidades de negocio funcionales (por ejemplo, `finance-domain`, `supply-chain-domain`).
- **Productos de Datos**: Tablas de BigQuery, vistas, tablas de BigLake y buckets de GCS curados para consumidores.
- **Gobernanza Central y Catálogo**: **Dataplex** y **Dataplex Catalog**.
- **Compartición de Datos**: **Analytics Hub**.

---

## 🏛️ Jerarquía Estructural de Dataplex

Dataplex administra datos distribuidos sin requerir el movimiento físico de datos a un solo proyecto central.

```mermaid
graph TD
    DP[Dataplex Mesh / Organization]
    LakeSales[Dataplex Lake: Sales Domain]
    LakeSupply[Dataplex Lake: Supply Chain Domain]

    DP --> LakeSales
    DP --> LakeSupply

    subgraph Lake_Sales_Domain ["Lake: Sales Domain"]
        ZoneRaw[Raw Zone: Data in landing state]
        ZoneCurated[Curated Zone: Standardized & Clean]
    end

    LakeSales --> ZoneRaw
    LakeSales --> ZoneCurated

    ZoneRaw --> Asset1[Asset: GCS Ingestion Bucket]
    ZoneCurated --> Asset2[Asset: BigQuery Sales Dataset]
    ZoneCurated --> Asset3[Asset: Curated Parquet Bucket]
```

### Componentes:
1. **Dataplex Lake**: Un contenedor lógico que representa un dominio de negocio o un límite regulatorio.
2. **Dataplex Zone**: Una categoría dentro de un Lake:
   - **Raw Zone**: Contiene datos en estado crudo y sin curar. Requisitos de formato flexibles.
   - **Curated Zone**: Contiene datos limpios y curados listos para consumo en producción. Requiere formatos estructurados/columnares (Parquet, ORC, Avro, tablas nativas de BigQuery).
3. **Dataplex Asset**: Apunta a buckets físicos de Cloud Storage o datasets de BigQuery. ¡El almacenamiento subyacente permanece físicamente en su proyecto original de GCP!

---

## 🔍 Dataplex Catalog y Descubrimiento Automatizado de Datos

- **Rastreo Automático de Metadatos**: Dataplex escanea automáticamente los buckets de Cloud Storage, extrae schemas (JSON, CSV, Avro, Parquet), los registra como tablas externas en BigQuery y los indexa en Dataplex Catalog.
- **Perfilado de Datos**: Dataplex ejecuta jobs de perfilado automatizados que calculan estadísticas de columnas (mínimo, máximo, porcentajes de nulos, conteos de valores distintos, distribuciones de cuartiles) sin exponer PII sin procesar.
- **Tareas de Calidad de Datos**: Define reglas declarativas en YAML (o aserciones en Cloud Storage / BigQuery) que se ejecutan de forma programada:
  ```yaml
  rules:
    - column: customer_id
      ruleType: NOT_NULL
    - column: order_total
      ruleType: VALUE_RANGE
      threshold: 1.0
      params:
        minValue: 0
    - column: email
      ruleType: REGEX_MATCH
      params:
        regex: "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
  ```
- **Alertas Automatizadas**: Publica las fallas en métricas de calidad de datos directamente en Cloud Monitoring y Cloud Logging.

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m3-l4-q1"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un conglomerado global opera 15 unidades de negocio distintas en múltiples continentes, cada una con sus propios proyectos de Google Cloud, presupuestos y equipos de ingeniería independientes. El Director de Datos (CDO) desea que cada unidad mantenga autonomía sobre sus pipelines y almacenamiento mientras permite a los analistas buscar todos los datasets desde un único portal y aplicar escaneos centralizados de calidad y etiquetas de seguridad a nivel de columna. ¿Qué enfoque cumple estos requisitos?"
  options={[
    "A. Obligar a las 15 unidades de negocio a replicar sus datos diariamente en un único dataset centralizado de BigQuery en un proyecto raíz corporativo.",
    "B. Implementar una arquitectura Data Mesh usando Dataplex, registrando los buckets de GCS y los datasets de BigQuery de cada unidad de negocio como Assets de Dataplex organizados en Lakes por dominio, con metadatos centralizados indexados en Dataplex Catalog.",
    "C. Usar gsutil rsync para copiar todos los archivos a un cluster Hadoop on-premises para indexación de metadatos.",
    "D. Escribir scripts personalizados en Python para consultar las tablas de metadatos de BigQuery cada hora y almacenar resultados en Cloud SQL."
  ]}
  correctAnswer="B"
  explanation="Dataplex es la plataforma nativa de Google Cloud para implementar un Data Mesh federado. Las unidades de negocio retienen la propiedad física y el aislamiento presupuestario en sus propios proyectos mientras Dataplex descubre, perfila, valida y gobierna activos de forma centralizada mediante Lakes por dominio, Zones y Dataplex Catalog."
  distractors={{
    A: "Forzar la consolidación física en un único proyecto rompe la autonomía de los dominios, duplica costos de almacenamiento y crea cuellos de botella administrativos.",
    C: "Copiar activos cloud a un cluster on-premises derrota la gobernanza cloud administrada e incrementa latencia y costos de egress.",
    D: "Scripts personalizados en Cloud SQL no pueden aplicar policy tags de IAM a nivel de columna, linaje automático ni escaneos de calidad serverless."
  }}
/>

<Quiz
  id="m3-l4-q2"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una empresa de salud necesita verificaciones automatizadas en tablas de facturación de BigQuery recién cargadas para comprobar que patient_id nunca sea nulo, charge_amount sea >= 0 y los correos coincidan con una expresión regular. Los fallos deben disparar alertas en Cloud Monitoring sin escribir código personalizado en Apache Beam o Spark. ¿Qué debe configurar el ingeniero de datos?"
  options={[
    "A. Escaneos de Dataplex Auto Data Quality (AutoDQ) adjuntos a las tablas de BigQuery.",
    "B. Reglas WAF de Cloud Armor en los buckets de Cloud Storage.",
    "C. Triggers en Cloud SQL revisando cada fila insertada.",
    "D. Scheduled Queries de BigQuery que fallen silenciosamente si existen filas inválidas."
  ]}
  correctAnswer="A"
  explanation="Dataplex Auto Data Quality (AutoDQ) permite definir reglas declarativas de calidad en YAML/UI (no nulo, rangos, regex, unicidad o aserciones SQL) directamente sobre tablas BigQuery o BigLake. Los escaneos se ejecutan serverless, exportan resultados a BigQuery y emiten métricas directamente a Cloud Monitoring para alertas."
  distractors={{
    B: "Cloud Armor protege balanceadores HTTP/S contra ataques web y DDoS; no puede inspeccionar esquemas ni valores de columnas en BigQuery.",
    C: "Los triggers de Cloud SQL solo operan dentro de bases relacionales Cloud SQL, no en BigQuery.",
    D: "Aunque las Scheduled Queries pueden correr SQL personalizado, AutoDQ es el servicio serverless declarativo diseñado para perfilado automático, recomendación de reglas, umbrales e integración con Cloud Monitoring."
  }}
/>

<Quiz
  id="m3-l4-q3"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Durante una auditoría, un oficial de cumplimiento pregunta cómo se derivó una columna métrica financiera específica en una tabla ejecutiva de BigQuery—específicamente qué pipelines de Dataflow aguas arriba, transformaciones SQL de BigQuery y DAGs de Cloud Composer la produjeron durante el último mes. ¿Qué característica de GCP provee este grafo de procedencia de extremo a extremo automáticamente?"
  options={[
    "A. Cloud Audit Logs filtrando únicamente actualizaciones de políticas IAM.",
    "B. Dataplex Data Lineage integrado con BigQuery, Dataflow y Cloud Composer.",
    "C. Registros de Cloud Storage Object Lifecycle Management.",
    "D. Habilitar VPC Flow Logs en la subred de analítica."
  ]}
  correctAnswer="B"
  explanation="Dataplex Data Lineage rastrea automáticamente cómo se mueven y transforman los datos en los sistemas de Google Cloud—capturando eventos nativamente de jobs de BigQuery (CTAS, INSERT, MERGE), Dataflow, Dataproc y Cloud Composer—y visualiza el grafo interactivo directamente en Dataplex y en la UI de BigQuery."
  distractors={{
    A: "Los registros de auditoría de IAM rastrean cambios de permisos y llamadas a APIs, no la procedencia de transformaciones entre tablas o pipelines.",
    C: "Los registros de Lifecycle Management solo registran transiciones de clase de almacenamiento y eliminaciones de objetos en GCS.",
    D: "VPC Flow Logs registran metadatos de paquetes IP/puerto de red, no el historial de transformaciones de datasets o columnas."
  }}
/>
