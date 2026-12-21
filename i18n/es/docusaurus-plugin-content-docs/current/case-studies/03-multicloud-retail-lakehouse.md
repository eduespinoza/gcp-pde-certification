---
id: multicloud-retail-lakehouse
title: "Caso de Estudio 3: Lakehouse Multicloud de Retail y Compartición de Datos"
sidebar_label: "3. Lakehouse Multicloud Retail"
---

# Caso de Estudio 3: Lakehouse Multicloud de Retail y Compartición de Datos

Las adquisiciones corporativas y las arquitecturas multicloud generan silos de datos fragmentados. Este caso de estudio muestra cómo diseñar un data lakehouse multicloud moderno combinando **BigQuery Omni**, **BigLake con Apache Iceberg**, gobernanza **Data Mesh con Dataplex** y compartición de datos sin copia (**zero-copy**) mediante **Analytics Hub**.

---

## 🏢 Escenario Empresarial y Acuerdos de Nivel de Servicio (SLAs)

**Meridian Commerce** es un conglomerado internacional de comercio minorista que adquirió recientemente una plataforma de comercio electrónico cuyos registros históricos de pedidos y telemetría de inventario residen en **Amazon AWS S3** en formato Apache Iceberg (**2.5 Petabytes**). Los equipos centrales de Business Intelligence, finanzas y marketing de Meridian operan íntegramente en **Google Cloud (BigQuery)**.

### Requisitos y Restricciones Arquitectónicas Fundamentales:
1. **Cero Salida de Datos Crudos (Zero Egress)**: Mover 2.5 PB de telemetría sin procesar desde AWS S3 hacia Google Cloud Storage implicaría decenas de miles de dólares en tarifas de transferencia de salida de red y meses de migración. Las consultas analíticas de SQL deben analizar los datos de S3 **directamente en su ubicación original sin migrar archivos**.
2. **Semántica Unificada de Data Lakehouse**: La plataforma analítica debe admitir transacciones ACID, viajes en el tiempo (time travel) y evolución de esquema tanto en GCS como en S3 mediante formatos de tabla abiertos (Apache Iceberg).
3. **Gobernanza Data Mesh Descentralizada**: Los equipos de dominio (Logística, Comercialización, Marketing Digital) deben ser dueños de sus respectivos productos de datos cumpliendo con directivas centralizadas de clasificación de seguridad, descubrimiento automatizado de esquemas y auditorías automáticas de calidad.
4. **Distribución a Socios Externos sin Duplicación**: Meridian debe compartir métricas agregadas diarias de ventas y tendencias de categorías con **más de 800 proveedores comerciales independientes**. La solución no debe depender de exportar archivos CSV a servidores SFTP, debe proteger los márgenes de beneficio confidenciales y debe facturar el cómputo de slots a los proveedores consumidores en lugar de a Meridian.

---

## 🏗️ Plano de Arquitectura de Extremo a Extremo

```mermaid
graph TD
    subgraph AWS_Cloud ["Infraestructura Amazon AWS (Data Lake Crudo)"]
        S3[("Buckets AWS S3<br/>2.5 PB Tablas Apache Iceberg<br/>Formato Parquet")]
        IAM_Role[Rol AWS IAM<br/>Relación de Confianza con Cuenta de Servicio GCP]
    end

    subgraph GCP_Control_Plane ["Google Cloud Platform (BigQuery Omni)"]
        OmniConn[Conexión AWS BigQuery Omni<br/>Ejecución Directa de Consultas en `aws-us-east-1`]
        BigLake[Tablas Externas BigLake<br/>Integración de Manifiestos Iceberg]
    end

    subgraph Governance_Mesh ["Gobernanza Data Mesh con Dataplex"]
        DataplexLake[Lake Empresarial Dataplex<br/>Zonas: Raw, Curated, Reporting]
        DQ[Escaneos Auto Data Quality<br/>Reglas de Integridad y Frescura en YAML]
        Lineage[Linaje de Datos Automatizado]
    end

    subgraph Analytics_Hub_Exchange ["Analytics Hub: Compartición Zero-Copy"]
        Exchange[Intercambio Comercial Meridian]
        Listing1[Listado: Tendencias de Categoría para Proveedores]
        Listing2[Listado: Demanda Agregada de Productos]
    end

    subgraph Consumers ["800+ Proveedores y Socios Externos"]
        Supplier1[Proveedor A (Proyecto BigQuery)]
        Supplier2[Proveedor B (Proyecto BigQuery)]
    end

    IAM_Role -. Federación Segura de Identidad .-> OmniConn
    S3 --> BigLake
    OmniConn --> BigLake
    BigLake --> DataplexLake
    DataplexLake --> DQ
    DataplexLake --> Lineage
    BigLake --> Exchange
    Exchange --> Listing1
    Exchange --> Listing2
    Listing1 -->|Dataset Enlazado Zero-Copy| Supplier1
    Listing2 -->|Dataset Enlazado Zero-Copy| Supplier2
```

---

## 🧭 Justificación de Decisiones Tecnológicas: ¿Por Qué Estos Servicios?

| Etapa del Pipeline | Tecnología Elegida | Alternativa Rechazada | Justificación Arquitectónica de la Decisión |
| :--- | :--- | :--- | :--- |
| **Consultas Multicloud** | **BigQuery Omni** | Replicación Continua (Storage Transfer Service) | Replicar 2.5 PB desde AWS S3 hacia Google Cloud Storage genera costes astronómicos de salida de red ($0.09/GB ≈ $225,000) y un mantenimiento continuo de sincronización. BigQuery Omni ejecuta el motor de consultas Dremel gestionado por Anthos físicamente dentro de AWS, enviando únicamente los resultados agregados finales a la consola de GCP. |
| **Motor de Almacenamiento de Tablas** | **BigLake con Apache Iceberg** | Tablas Gestionadas Estándar de BigQuery | Los formatos de tabla abiertos (Apache Iceberg) evitan el bloqueo de proveedor, permitiendo que motores de cómputo en AWS (EMR, Athena) y en GCP (BigQuery, Dataproc) consulten exactamente los mismos archivos con soporte transaccional ACID completo y evolución de particiones sin duplicar datos. |
| **Gobernanza y Calidad** | **Dataplex** | Catálogos manuales de metadatos / Scripts a medida | Dataplex implementa de forma nativa la arquitectura Data Mesh. Rastrea automáticamente activos de almacenamiento en múltiples proyectos y buckets, los organiza en lagos y zonas lógicas de negocio, registra el linaje automático de datos y ejecuta escaneos automatizados de calidad (Auto DQ). |
| **Compartición de Datos** | **BigQuery Analytics Hub** | Exportar archivos CSV a SFTP / URLs firmadas de GCS | Las exportaciones a SFTP o GCS generan datos desactualizados, riesgos de filtración de información y alta duplicación de almacenamiento. Analytics Hub crea un "dataset enlazado" sin copia en el proyecto del consumidor; las tablas de Meridian permanecen protegidas y el consumo de cómputo se factura a los slots o proyecto del cliente consumidor. |

---

## 🛠️ Planos de Implementación y Código

### 1. Tabla Externa Apache Iceberg en AWS S3 mediante BigQuery Omni:
```sql
-- 1. Crear tabla externa que apunta directamente a los datos Iceberg en AWS S3
CREATE EXTERNAL TABLE `meridian_dw.aws_orders_iceberg`
WITH CONNECTION `aws-us-east-1.s3-omni-conn`
OPTIONS (
  format = 'ICEBERG',
  uris = ['s3://meridian-us-east-1-datalake/orders/metadata/*.metadata.json']
);

-- 2. Consultar los datos directamente en AWS y proyectar los ingresos agregados a GCP
SELECT
  o.category_id,
  DATE(o.order_timestamp) AS order_date,
  COUNT(DISTINCT o.order_id) AS total_orders,
  SUM(o.net_sales_amount) AS category_revenue
FROM
  `meridian_dw.aws_orders_iceberg` AS o
WHERE
  DATE(o.order_timestamp) >= '2026-11-01'
GROUP BY
  1, 2;
```

### 2. Definición de Reglas de Calidad Automatizadas en Dataplex (YAML):
```yaml
# Especificación de Calidad de Datos en Dataplex para el Producto de Datos de Pedidos
rules:
  - column: order_id
    dimension: Completeness
    ruleType: NOT_NULL
  - column: order_id
    dimension: Uniqueness
    ruleType: UNIQUE
  - column: net_sales_amount
    dimension: Validity
    ruleType: MIN
    params:
      min_value: 0.01
  - column: order_timestamp
    dimension: Freshness
    ruleType: FRESHNESS
    params:
      max_staleness: 24h
```

---

## 🎯 Escenarios de Examen del Caso de Estudio

<Quiz
  id="cs3-q1-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Meridian Commerce necesita ejecutar un cruce analítico periódico entre una tabla de clientes de 500 TB alojada en Google Cloud BigQuery y una tabla histórica de inventario de 2 PB que reside en Amazon AWS S3. La solución debe minimizar las tarifas continuas de salida de red y evitar la creación de procesos continuos de sincronización. ¿Qué arquitectura debe implementar el ingeniero de datos?"
  options={[
    "A. Aprovisionar un trabajo continuo de sincronización con Storage Transfer Service para replicar diariamente los 2 PB de objetos de S3 en un bucket de Google Cloud Storage.",
    "B. Configurar BigQuery Omni estableciendo una conexión federada de confianza con AWS IAM; consultar la tabla de inventario directamente en AWS S3 y agregar los datos localmente antes de proyectar los resultados en BigQuery.",
    "C. Exportar la tabla de clientes de BigQuery a CSV en GCS, descargarla a una instancia de EC2 y realizar los cruces utilizando MySQL.",
    "D. Contratar una conexión Cloud Dedicated Interconnect entre AWS y GCP y transmitir todos los registros de S3 mediante Kafka."
  ]}
  correctAnswer="B"
  explanation="BigQuery Omni permite que BigQuery ejecute la lógica de procesamiento localmente dentro de la infraestructura de cómputo de AWS donde residen físicamente los datos de S3. Solo los pequeños conjuntos de resultados finales agregados cruzan la red hacia Google Cloud, evitando costos masivos de salida de datos (egress) y suprimiendo la necesidad de copiar 2 PB de información."
  distractors={{
    A: "Transferir 2 PB entre nubes genera un costo enorme de salida de red y exige mantener pipelines continuos de sincronización de datos.",
    C: "Exportar los datos a una máquina EC2 con MySQL crea un cuello de botella no escalable que no puede procesar un cruce analítico a escala de petabytes.",
    D: "Interconnect proporciona alta velocidad privada, pero sigue cobrando la salida de datos y requiere una infraestructura compleja y costosa frente a la solución serverless de BigQuery Omni."
  }}
/>

<Quiz
  id="cs3-q2-es"
  domain="Dominio 4: Preparación y Uso de Datos para Análisis"
  question="Meridian desea compartir métricas diarias de ventas por categoría con 800 proveedores minoristas. Los requisitos indican: (1) Los proveedores deben consultar los datos usando SQL en sus propios proyectos de BigQuery; (2) Los datos deben ser sin copia (zero-copy) y reflejar automáticamente las actualizaciones de Meridian; (3) Los proveedores deben pagar por su propio cómputo de slots en lugar de que Meridian asuma el costo de las consultas. ¿Cómo debe Meridian distribuir estos datos?"
  options={[
    "A. Exportar los datos agregados a archivos CSV en un bucket de GCS de lectura pública e indicar a los proveedores que descarguen los archivos.",
    "B. Publicar un listado compartido en BigQuery Analytics Hub; los proveedores se suscriben al listado, lo que genera un dataset enlazado de solo lectura dentro de sus propios proyectos de GCP donde las consultas se facturan a sus respectivos proyectos.",
    "C. Otorgar a cada uno de los 800 grupos de proveedores el rol `roles/bigquery.admin` sobre el proyecto central del almacén de datos de Meridian.",
    "D. Crear vistas autorizadas en el proyecto de Meridian y asignar a los proveedores el rol `roles/bigquery.user`."
  ]}
  correctAnswer="B"
  explanation="Analytics Hub está diseñado específicamente para el intercambio multitenant de datos sin copias. Cuando un consumidor se suscribe a un listado de Analytics Hub, se crea un dataset enlazado de solo lectura en su proyecto. El almacenamiento físico permanece único en el proyecto del publicador, pero las consultas ejecutadas por los proveedores consumen slots y recursos facturados a sus propias cuentas."
  distractors={{
    A: "Las exportaciones a GCS duplican el almacenamiento, provocan desfase de datos y no ofrecen una interfaz SQL administrada.",
    C: "Conceder permisos de administrador sobre el proyecto principal de Meridian representa un grave riesgo de seguridad y exposición de datos entre competidores.",
    D: "Crear vistas autorizadas dentro del proyecto de Meridian provoca que todo el consumo de cómputo de las consultas sea facturado a Meridian en vez de a los proveedores."
  }}
/>
