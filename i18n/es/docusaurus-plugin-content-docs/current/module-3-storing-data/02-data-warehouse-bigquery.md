---
id: data-warehouse-bigquery
title: 3.2 Data Warehousing con BigQuery
sidebar_label: 3.2 Data Warehouse y BigQuery
---

# 3.2 Data Warehousing con BigQuery

BigQuery es el data warehouse analítico serverless, completamente administrado y a escala de petabytes de Google Cloud. Dominar el modelado de datos, particionamiento, clustering y la mecánica de almacenamiento de BigQuery es esencial para el examen PDE.

---

## 🏛️ Modelado de Datos: Normalización vs. Desnormalización (Campos Anidados y Repetidos)

Los data warehouses tradicionales on-premises dependen de schemas altamente normalizados (3NF) o schemas tipo Star / Snowflake con claves foráneas estrictas para conservar espacio en disco.

En BigQuery, **el cómputo y el almacenamiento están físicamente desacoplados**. El espacio en disco en Colossus es económico, pero el shuffle de datos a través de la red durante operaciones `JOIN` de tablas grandes consume costoso tiempo de slots. Por lo tanto, el principio de diseño óptimo en BigQuery es la **desnormalización usando campos Anidados y Repetidos**.

```mermaid
graph LR
    subgraph Traditional_Relational_3NF_Star ["Traditional Relational 3NF / Star"]
        Orders[Orders Table] -->|Foreign Key JOIN| OrderItems[Order_Items Table]
        OrderItems -->|Foreign Key JOIN| Products[Products Table]
    end

    subgraph BigQuery_Denormalized_Schema ["BigQuery Denormalized Schema"]
        UnifiedOrder["Single Denormalized Orders Table<br/>order_id: STRING<br/>customer: RECORD (STRUCT)<br/>items: ARRAY<STRUCT> (Repeated)"]
    end
```

### Por qué los Campos Anidados y Repetidos Son Superiores en BigQuery:
1. **Preserva las Relaciones Internamente**: BigQuery almacena los datos en formato columnar Capacitor. Un registro anidado (`STRUCT`) y un campo repetido (`ARRAY`) mantienen los elementos hijos co-localizados en los mismos bloques físicos de disco junto con su fila padre.
2. **Joins sin Shuffle**: Elimina los costosos shuffles distribuidos y las operaciones `JOIN` entre nodos del cluster.
3. **Integridad de Datos**: Elimina las anomalías de producto cartesiano al unir tablas hijas de múltiples niveles con relaciones uno-a-muchos.

### Ejemplo de DDL SQL: Structs y Arrays
```sql
CREATE TABLE `ecommerce.orders`
(
  order_id STRING NOT NULL,
  order_timestamp TIMESTAMP NOT NULL,
  customer STRUCT<
    id STRING,
    name STRING,
    email STRING
  >,
  items ARRAY<STRUCT<
    product_id STRING,
    sku STRING,
    quantity INT64,
    price NUMERIC
  >>,
  shipping_address STRUCT<
    city STRING,
    state STRING,
    postal_code STRING
  >
)
PARTITION BY DATE(order_timestamp)
CLUSTER BY customer.id, shipping_address.state;
```

### Consultas de Registros Anidados y Repetidos con `UNNEST`:
```sql
-- Flatten the items array to calculate product-level sales
SELECT
  o.order_id,
  o.customer.name,
  item.product_id,
  item.quantity * item.price AS line_total
FROM
  `ecommerce.orders` AS o,
  UNNEST(o.items) AS item
WHERE
  DATE(o.order_timestamp) = '2026-11-01';
```

---

## ✂️ Estrategias de Particionamiento y Clustering

Optimizar los patrones de acceso a datos reduce drásticamente el tiempo de ejecución de consultas y el costo financiero (con precios bajo demanda, BigQuery cobra por byte escaneado).

```mermaid
graph TD
    Table[BigQuery Table Data] -->|1. Partitioning: Coarse Granularity| Partitions["Partitions (e.g. by Day/Month/Year)<br/>Prunes entire partition directories from disk scan"]
    Partitions -->|2. Clustering: Fine Granularity| Clusters["Clustering (up to 4 columns: e.g. CustomerID, Status)<br/>Sorts and collocates data blocks within partitions"]
```

### 1. Particionamiento de Tablas
El particionamiento divide una tabla grande en segmentos físicos distintos. Cuando una consulta contiene un filtro de partición (por ejemplo, `WHERE order_date >= '2026-01-01'`), BigQuery **poda** todas las demás particiones, escaneando cero bytes para las fechas no seleccionadas.

#### Tipos de Particionamiento:
- **Particionamiento por unidad de tiempo**: Particionado por columna de tipo `DATE`, `DATETIME` o `TIMESTAMP` (por ejemplo, diario, mensual o anual).
- **Particionamiento por tiempo de ingesta**: Particionado automáticamente por la pseudo-columna `_PARTITIONDATE` o `_PARTITIONTIME` cuando se cargan los registros.
- **Particionamiento por rango de enteros**: Particionado por una columna de enteros con parámetros definidos de `start`, `end` e `interval` (por ejemplo, rangos de cuentas de clientes `1-10000`, `10001-20000`).

> ⚠️ **Alerta de Cuota del Examen**: Una tabla de BigQuery soporta un máximo de **10,000 particiones**. Si particionas diariamente, tu tabla puede almacenar más de 27 años de datos. Particionar por hora permite aproximadamente 1.1 años.

### 2. Clustering de Tablas
El clustering ordena automáticamente los datos según los valores de una a cuatro columnas especificadas. Agrupa los datos relacionados en los mismos bloques de almacenamiento.

#### Comparación entre Particionamiento y Clustering

| Característica | Particionamiento | Clustering |
| :--- | :--- | :--- |
| **Cantidad de Columnas** | Exactamente **una** columna | **Una a cuatro** columnas (¡el orden importa!) |
| **Previsibilidad de Costos** | Conocido de antemano antes de ejecutar la consulta (mostrado en el validador de consultas) | Desconocido de antemano; la reducción de costos se materializa en tiempo de ejecución |
| **Cardinalidad** | Cardinalidad baja a moderada (máximo 10,000 valores distintos) | Columnas de alta cardinalidad (por ejemplo, `user_id`, `device_id`, `uuid`) |
| **Mantenimiento** | Ninguno | El re-clustering automático se ejecuta en segundo plano sin costo |

### Mejor Práctica: ¡Combina Ambos!
```sql
CREATE TABLE `analytics.transactions`
(
  tx_id STRING,
  user_id STRING,
  country_code STRING,
  amount NUMERIC,
  created_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY user_id, country_code;
```

---

## 🔍 Índices de Búsqueda en BigQuery

Para consultas de logs no estructurados o semi-estructurados con alta cardinalidad (por ejemplo, buscar una dirección IP específica o un mensaje de error en logs de texto/JSON), los escaneos completos son costosos.
- Crea un **Search Index**:
  ```sql
  CREATE SEARCH INDEX log_text_idx ON `monitoring.system_logs`(ALL COLUMNS);
  ```
- Usa la función `SEARCH()` en las consultas:
  ```sql
  SELECT * FROM `monitoring.system_logs`
  WHERE SEARCH(log_message, '`Out of Memory`');
  ```
  ¡BigQuery utiliza el índice invertido para omitir completamente los bloques que no coinciden!

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m3-l2-q1"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una plataforma de streaming de medios registra heartbeats de reproducción de video en BigQuery a una tasa de 100 millones de filas por día. Los analistas de datos ejecutan rutinariamente dos tipos de consultas: 1) Dashboards agregados diarios filtrados por fecha (WHERE event_timestamp BETWEEN '2026-10-01' AND '2026-10-07'), y 2) Investigaciones forenses profundas filtradas por fecha Y un usuario específico (WHERE user_id = 'usr_98124'). Actualmente, la tabla no está particionada y las consultas escanean múltiples terabytes. ¿Cómo debería el ingeniero de datos rediseñar la tabla para optimizar el rendimiento y minimizar los costos?"
  options={[
    "A. Particionar la tabla por user_id y aplicar clustering por event_timestamp.",
    "B. Particionar la tabla por DATE(event_timestamp) y aplicar clustering por user_id.",
    "C. Fragmentar la tabla en tablas diarias individuales (heartbeats_20261001, heartbeats_20261002) y consultar con comodines de tabla.",
    "D. Crear una Materialized View para cada usuario en la plataforma."
  ]}
  correctAnswer="B"
  explanation="Particionar por DATE(event_timestamp) poda todos los días innecesarios para ambos tipos de consulta, reduciendo drásticamente los bytes escaneados. Aplicar clustering por user_id dentro de esas particiones de fecha asegura que las consultas forenses dirigidas a un usuario específico de alta cardinalidad solo lean los bloques de almacenamiento específicos que contienen los datos de ese usuario."
  distractors={{
    A: "No se puede particionar directamente por un string de alta cardinalidad como user_id, y BigQuery impone un límite estricto de 10,000 particiones por tabla.",
    C: "La fragmentación diaria de tablas es un anti-patrón heredado que degrada el rendimiento de metadatos e impide optimizaciones unificadas de particionamiento y clustering.",
    D: "Crear millones de materialized views por usuario viola los límites de tablas por dataset e incurre en una sobrecarga de mantenimiento prohibitiva."
  }}
/>

<Quiz
  id="m3-l2-q2"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un equipo de analítica de comercio electrónico almacena pedidos con un arreglo de artículos utilizando campos anidados y repetidos (STRUCT y ARRAY). Al consultar para calcular los ingresos totales por categoría de producto en todos los artículos sin duplicar los metadatos del pedido padre en el almacenamiento, ¿qué cláusula SQL debe usar el analista?"
  options={[
    "A. Hacer SELF JOIN de la tabla de pedidos consigo misma usando order_id.",
    "B. Usar CROSS JOIN UNNEST(line_items) AS item en la cláusula FROM.",
    "C. Aplanar la tabla permanentemente usando un job diario de Dataflow antes de consultar.",
    "D. Envolver la columna de arreglo dentro de JSON_EXTRACT_ARRAY()."
  ]}
  correctAnswer="B"
  explanation="El motor columnar Capacitor de BigQuery almacena campos anidados y repetidos de forma nativa sin duplicar filas padre, evitando costosos joins con shuffle. Para filtrar o agregar sobre elementos de un campo repetido (ARRAY), UNNEST() aplana el arreglo en memoria en tiempo de ejecución."
  distractors={{
    A: "Un self join por order_id no puede aplanar ni iterar sobre los elementos internos de una columna ARRAY.",
    C: "Materializar una tabla permanentemente aplanada duplica las columnas del pedido padre en cada fila de artículo, aumentando el almacenamiento y eliminando los beneficios del esquema anidado.",
    D: "JSON_EXTRACT_ARRAY() es para cargas JSON en formato string, no para columnas nativas fuertemente tipadas ARRAY<STRUCT> de BigQuery."
  }}
/>

<Quiz
  id="m3-l2-q3"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un líder de ingeniería de datos nota que una carga de trabajo de BigQuery ejecuta consultas de reporte constantes 24/7 consumiendo ~200 slots, pero tiene picos de hasta 1,200 slots durante las actualizaciones de dashboards ejecutivos los lunes por la mañana. Desean un control de costos predecible con cero capacidad ociosa desperdiciada en horas valle mientras acceden a funciones empresariales de gobernanza. ¿Qué configuración de facturación de BigQuery deben adoptar?"
  options={[
    "A. Permanecer en precios puros On-Demand por TiB para todos los proyectos.",
    "B. Adquirir BigQuery Enterprise Edition con una reserva base (baseline) de 200 slots (p. ej., compromiso a 1 año) y configurar autoscaling hasta un máximo de 1,200 slots.",
    "C. Comprar 1,200 slots flat-rate con un compromiso de 3 años para que los picos nunca hagan cola.",
    "D. Convertir todas las consultas SQL en jobs de Spark en Dataproc ejecutándose sobre Preemptible VMs."
  ]}
  correctAnswer="B"
  explanation="BigQuery Enterprise (y Enterprise Plus) Editions soportan autoscaling de slots con compromisos base opcionales de 1 o 3 años. Establecer una base de 200 slots captura descuentos de compromiso para el uso constante 24/7, mientras que el autoscaling escala dinámicamente hasta 1,200 slots en incrementos durante los picos del lunes y reduce la escala inmediatamente al quedar inactivo."
  distractors={{
    A: "Los precios On-Demand cobran por TiB escaneado y carecen de acceso a funciones de Enterprise Edition como autoscaling de slots o controles avanzados de gobernanza.",
    C: "Comprometerse con 1,200 slots de forma continua desperdicia dinero pagando por 1,000 slots sin usar el 95% de la semana.",
    D: "Reescribir cargas analíticas en Spark aumenta la complejidad operativa y pierde las optimizaciones serverless del warehouse de BigQuery."
  }}
/>
