---
id: visualization-and-bi
title: "4.1 Preparación de Datos para Visualización y Optimización de Consultas"
sidebar_label: "4.1 Visualización y Optimización de Consultas"
---

# 4.1 Preparación de Datos para Visualización y Optimización de Consultas

Conectar dashboards de business intelligence (Looker, Looker Studio, Tableau) a BigQuery requiere estrategias para evitar la lentitud de los dashboards, reducir el agotamiento de slots y aplicar control de acceso detallado.

---

## 🏎️ BigQuery BI Engine y Materialized Views

```mermaid
graph TD
    Dashboards[BI Dashboards: Looker / Looker Studio] --> QueryEngine{How is query resolved?}
    
    QueryEngine -->|1. BI Engine In-Memory Cache| Ram[Sub-second In-Memory Execution<br/>0 slot contention]
    QueryEngine -->|2. Materialized View Smart Tuning| MV[Precomputed Incremental View<br/>Zero recalculation of raw data]
    QueryEngine -->|3. Standard Query Execution| FullScan[BigQuery Slots Scanning Table Data]
```

### 1. BigQuery BI Engine
- **Qué es**: Un servicio de análisis rápido en memoria integrado directamente en BigQuery.
- **Cómo funciona**: Almacena en caché columnas de tablas y segmentos de particiones a los que se accede con frecuencia en RAM de alta velocidad.
- **Ventaja clave**: Ofrece **tiempos de respuesta inferiores a un segundo** para dashboards interactivos sin requerir modificaciones de ETL ni la extracción de datos a cubos de memoria de BI externos.
- **Asignación**: Se configura por proyecto y región (por ejemplo, asigna 50 GB de capacidad de BI Engine en `us-central1`).

### 2. Materialized Views (MVs)
Las Materialized Views precalculan y almacenan en caché los resultados de una consulta para lograr un rendimiento extremadamente rápido.

#### Superpoderes de las Materialized Views de BigQuery:
1. **Actualización incremental**: Cuando se agregan nuevos datos a la tabla base, BigQuery solo procesa el delta y actualiza la vista automáticamente sin volver a leer toda la tabla.
2. **Smart Tuning (reescritura transparente de consultas)**: Si un analista escribe una consulta contra la **tabla base**, el optimizador de consultas de BigQuery redirige automáticamente la consulta para leer desde la Materialized View si resulta más económico y rápido. ¡El usuario ni siquiera necesita hacer referencia al nombre de la MV en su SQL!
3. **Alineación de particiones**: Las MVs heredan y se alinean con el particionamiento de la tabla base.

```sql
-- Creating an auto-refreshing Materialized View
CREATE MATERIALIZED VIEW `analytics.mv_daily_sales_by_category`
PARTITION BY order_date
CLUSTER BY category_id
OPTIONS (enable_refresh = true, refresh_interval_minutes = 30)
AS
SELECT
  DATE(order_timestamp) AS order_date,
  category_id,
  COUNT(order_id) AS total_orders,
  SUM(order_total) AS total_revenue
FROM
  `analytics.orders`
GROUP BY
  order_date, category_id;
```

---

## 🔬 Solución de Problemas en Consultas de BigQuery con Bajo Rendimiento

Cuando las consultas se ejecutan lentamente o consumen capacidad de slots inesperada, usa el **BigQuery Execution Graph** e `INFORMATION_SCHEMA` para identificar los cuellos de botella de rendimiento.

```mermaid
graph LR
    Input[Input Phase: Reading blocks] --> Compute[Compute Phase: CPU transformations]
    Compute --> Shuffle[Shuffle Phase: Cross-network data exchange]
    Shuffle --> Output[Output Phase: Writing results]
```

### Identificación de Cuellos de Botella en el Plan de Ejecución:

| Síntoma en el Execution Graph | Causa Raíz | Solución de Optimización |
| :--- | :--- | :--- |
| **Alto `Wait Ms`** | **Contención de slots**: La consulta está en cola esperando slots de cómputo disponibles. | Aumenta los slots de línea base de la reserva o compra slots de escalado automático; programa las consultas batch no críticas fuera de las horas pico usando la prioridad `BATCH`. |
| **Sesgo de datos (retraso del worker final)** | Un worker procesa millones de filas más que otros workers paralelos debido a claves `JOIN` o `GROUP BY` desequilibradas (por ejemplo, millones de registros con `NULL` o con la clave predeterminada `0`). | Filtra las claves `NULL` antes de unir, o aplica salting a las claves de join sesgadas. |
| **Derrame a disco (Shuffle Spill)** | Desbordamiento de memoria intermedia durante `JOIN` u `ORDER BY` intensivos. El worker se quedó sin RAM y tuvo que paginar datos a disco persistente. | Filtra temprano; evita `CROSS JOIN` cartesianos entre múltiples tablas sin filtros; aplica los filtros `WHERE` antes de los joins. |
| **Bytes escaneados masivos** | Tabla no particionada o consulta sin filtro de partición (por ejemplo, usar `WHERE DATE(timestamp_col) = ...` en lugar de filtrar directamente por la columna de timestamp particionada). | Particiona y aplica clustering a la tabla; asegúrate de que la cláusula `WHERE` haga referencia a la columna particionada exacta sin funciones que la envuelvan. |

---

## 🛡️ Seguridad a Nivel de Columna y Enmascaramiento Dinámico de Datos

La gobernanza de datos con frecuencia exige que los analistas junior o el personal regional puedan ver agregados analíticos sin ver atributos sensibles (como SSNs, salarios o correos electrónicos).

```mermaid
flowchart TD
    Taxonomy[Dataplex Taxonomy: PII_Classification]
    Tag[Policy Tag: High_Confidentiality]
    Taxonomy --> Tag

    Tag --> Col1[BigQuery Column: customer_ssn]
    Tag --> Col2[BigQuery Column: salary]

    User[User Executes Query] --> Check{Has Masked Reader or Fine-Grained Reader?}
    Check -->|Fine-Grained Reader| Plaintext[Views Plaintext: 123-45-6789]
    Check -->|Masked Reader| Masked[Views Masked: XXX-XX-6789 or NULL]
    Check -->|Neither| Denied[Access Denied Error]
```

### Pasos de Implementación:
1. **Crea la taxonomía y los policy tags**: En Dataplex / Data Catalog, crea una taxonomía (por ejemplo, `Security_Tier`) con policy tags (`PII_High`, `Confidential`).
2. **Asigna policy tags al schema de BigQuery**:
   ```sql
   ALTER TABLE `customer_data.profiles`
   ALTER COLUMN ssn
   SET DATA POLICY `projects/my-proj/locations/us/dataPolicies/ssn_mask_policy`;
   ```
3. **Configura las reglas de enmascaramiento dinámico de datos**:
   - **Enmascaramiento predeterminado**: Devuelve el valor predeterminado (`""`, `0`, `1970-01-01`).
   - **Hash (SHA-256)**: Devuelve un hash criptográfico irreversible.
   - **Enmascaramiento parcial**: Muestra los primeros/últimos caracteres (por ejemplo, `***-**-6789`).
   - **Nullify**: Reemplaza con `NULL`.

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m4-l1-q1"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Un dashboard ejecutivo de comercio minorista en Looker Studio se conecta directamente a una tabla BigQuery no particionada de 20 TB con tres años de pedidos. Durante las sesiones matutinas de dirección, más de 50 gerentes abren el dashboard simultáneamente, causando tiempos de carga de 45 segundos, contención de slots y altos costos On-Demand. Los pedidos se actualizan cada hora. ¿Qué solución arquitectónica resuelve la latencia, contención y costo con mínima gestión continua?"
  options={[
    "A. Fragmentar la tabla de pedidos en 1,000 tablas separadas por ID de tienda.",
    "B. Particionar la tabla base por fecha, aplicar clustering por tienda y categoría de producto, y asignar capacidad de BigQuery BI Engine para el proyecto de analítica.",
    "C. Escribir un script en Python para exportar la tabla a archivos CSV en discos de Compute Engine cada mañana.",
    "D. Migrar toda la tabla de 20 TB a Cloud Memorystore for Redis."
  ]}
  correctAnswer="B"
  explanation="Particionar por fecha y aplicar clustering por tienda y producto reduce drásticamente los bytes escaneados por consulta. Asignar BigQuery BI Engine reserva caché en memoria RAM que acelera las consultas repetitivas del dashboard a latencia inferior al segundo mientras reduce la contención de slots en BigQuery."
  distractors={{
    A: "Fragmentar tablas por ID de tienda es un anti-patrón heredado que degrada la planificación de metadatos y no iguala al particionamiento nativo + BI Engine.",
    C: "Las exportaciones diarias a CSV en Compute Engine son frágiles, quedan obsoletas y carecen de concurrencia SQL de BigQuery.",
    D: "Cloud Memorystore for Redis no puede ejecutar agregaciones SQL analíticas multicolumna sobre 20 TB de datos de eventos de forma rentable."
  }}
/>

<Quiz
  id="m4-l1-q2"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Un equipo de analítica construye un dashboard de BI que ejecuta agregaciones complejas uniendo 5 mil millones de filas de eventos en una ventana de 30 días. La tabla origen recibe inserciones streaming continuas cada minuto. Deseas que los usuarios vean métricas estrictamente actualizadas consultando solo resultados pre-agregados sin mantener pipelines ETL ni reescribir el SQL de Looker dirigido a la tabla base. ¿Qué debes crear?"
  options={[
    "A. Una Standard View de BigQuery que no almacena caché.",
    "B. Una Materialized View de BigQuery con enable_refresh = true y reescritura automática de consultas (smart tuning).",
    "C. Un DAG nocturno de Cloud Composer ejecutando CREATE OR REPLACE TABLE.",
    "D. Una exportación a Parquet en Cloud Storage actualizada semanalmente."
  ]}
  correctAnswer="B"
  explanation="Las Materialized Views de BigQuery precomputan agregaciones de forma incremental en segundo plano (combinando resultados en caché con deltas recientes automáticamente) y soportan smart tuning / reescritura automática, logrando velocidad sub-segundo y frescura garantizada sin cambiar el SQL del dashboard."
  distractors={{
    A: "Las Standard Views no almacenan resultados precomputados y re-ejecutan toda la agregación de 5 mil millones de filas en cada carga.",
    C: "Las tablas batch nocturnas quedan desactualizadas entre ejecuciones y requieren reescribir consultas si no hay smart rewrite.",
    D: "Exportaciones semanales a GCS Parquet incumplen el requisito de métricas streaming actualizadas."
  }}
/>

<Quiz
  id="m4-l1-q3"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Analistas junior en un proyecto self-service de BigQuery olvidan con frecuencia incluir filtros de partición en tablas de múltiples petabytes, generando facturas On-Demand descontroladas. Deseas una barrera de seguridad inmediata en el cliente o llamada API que aborte automáticamente cualquier consulta estimada en escanear más de 50 GB antes de generar cargos. ¿Qué control de BigQuery debes aplicar?"
  options={[
    "A. Configurar maximum_bytes_billed (Máximo de Bytes Facturados) en 50 GB en los jobs del cliente o configuración de consulta.",
    "B. Habilitar require_partition_filter = false en todas las tablas.",
    "C. Cambiar a todos los analistas a Standard Views con SELECT *.",
    "D. Configurar limitación de tasa de Cloud Armor en la VPC de Looker Studio."
  ]}
  correctAnswer="A"
  explanation="Configurar maximum_bytes_billed (p. ej., --maximum_bytes_billed en CLI o configuración del job) hace que BigQuery estime los bytes antes de ejecutar y falle la consulta inmediatamente sin costo si la estimación supera el límite. Además, require_partition_filter = true en tablas exige predicados de partición."
  distractors={{
    B: "Establecer require_partition_filter = false desactiva la exigencia de filtros de partición, empeorando los escaneos completos accidentales.",
    C: "Las Standard Views ejecutan el SELECT subyacente y siguen facturando todos los bytes escaneados.",
    D: "Cloud Armor inspecciona tráfico HTTP en balanceadores de carga y desconoce las estimaciones de bytes en BigQuery."
  }}
/>
