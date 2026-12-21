/**
 * Full Mock Exam 1 — Part B (Domains 3, 4 & 5: Questions 25–50)
 * Google Cloud Professional Data Engineer (GCP PDE) Exam Simulator
 */

export const mockExam1BQuestions = [
  // =========================================================================
  // DOMAIN 3: STORING THE DATA (exam1-25 to exam1-34 — 10 Questions)
  // =========================================================================
  {
    id: 'exam1-25',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Firestore', 'NoSQL', 'Mobile Sync', 'Database Selection'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/firestore/docs/firestore-or-datastore',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A mobile gaming studio is launching a multiplayer RPG expected to scale to 5 million active iOS and Android players worldwide. Each player profile contains rapidly evolving nested JSON structures (inventory slots, skill trees, quest states) that must synchronize in real time across devices and continue functioning smoothly when players lose cellular connectivity on subways, automatically reconciling updates once reconnected. Which Google Cloud database service should you choose?',
      options: [
        {
          label: 'A',
          text: 'Cloud Firestore in Datastore mode with a regional multi-zone configuration and a custom REST API layer',
        },
        {
          label: 'B',
          text: 'Cloud Firestore in Native mode using the mobile client SDKs with real-time listeners and offline persistence enabled',
        },
        {
          label: 'C',
          text: 'Cloud Bigtable with a JSON payload column family and a Cloud Run synchronization gateway',
        },
        {
          label: 'D',
          text: 'Cloud Spanner using JSON data type columns and a multi-region instance configuration',
        },
      ],
      explanation:
        'Cloud Firestore in Native mode is Google Cloud\'s serverless NoSQL document database purpose-built for web and mobile applications. It natively supports flexible, nested JSON documents organized in collections, real-time snapshot listeners that push state changes directly to millions of connected clients, and built-in offline persistence in iOS/Android SDKs that caches reads/writes locally and synchronizes automatically upon reconnection.',
      examTip:
        'Whenever an exam scenario mentions mobile/web clients, real-time state sync, offline mode/reconnection, and flexible JSON document schemas, choose Cloud Firestore in Native mode immediately.',
      distractors: {
        A: 'Firestore in Datastore mode is designed for server-side backend workloads and lacks Native mode\'s mobile client SDKs, real-time listeners, and built-in offline synchronization.',
        C: 'Cloud Bigtable is a wide-column HBase-compatible database optimized for high-throughput time-series/IoT analytical workloads; it offers no native mobile offline sync, real-time listeners, or rich nested document querying.',
        D: 'Cloud Spanner is a globally distributed relational SQL database; although it supports JSON columns, it provides no native mobile SDKs for real-time listeners or offline state caching and is unnecessarily costly for schemaless mobile document sync.',
      },
    },
    es: {
      question:
        'Un estudio de videojuegos móviles va a lanzar un RPG multijugador que escalará hasta 5 millones de jugadores activos en iOS y Android a nivel mundial. Cada perfil de jugador contiene estructuras JSON anidadas que evolucionan rápidamente (ranuras de inventario, árboles de habilidades, estados de misiones) y deben sincronizarse en tiempo real entre dispositivos, manteniendo la experiencia cuando el jugador pierde conexión móvil en el metro y reconciliando los cambios al reconectarse. ¿Qué servicio de base de datos de Google Cloud debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Cloud Firestore in Datastore mode con una configuración regional multizona y una capa personalizada de API REST',
        },
        {
          label: 'B',
          text: 'Cloud Firestore in Native mode utilizando los SDKs de clientes móviles con listeners en tiempo real y persistencia offline habilitada',
        },
        {
          label: 'C',
          text: 'Cloud Bigtable con una familia de columnas de carga útil JSON y un gateway de sincronización en Cloud Run',
        },
        {
          label: 'D',
          text: 'Cloud Spanner utilizando columnas de tipo JSON y una configuración de instancia multirregional',
        },
      ],
      explanation:
        'Cloud Firestore in Native mode es la base de datos documental NoSQL serverless de Google Cloud diseñada específicamente para aplicaciones móviles y web. Soporta de forma nativa documentos JSON anidados flexibles, listeners en tiempo real que envían cambios de estado a millones de clientes y persistencia offline integrada en los SDKs de iOS/Android que guarda lecturas/escrituras en local y sincroniza automáticamente al recuperar conexión.',
      examTip:
        'Cuando un escenario de examen mencione clientes móviles/web, sincronización en tiempo real, soporte offline y documentos JSON flexibles, la respuesta directa es Cloud Firestore in Native mode.',
      distractors: {
        A: 'Firestore in Datastore mode está orientado a cargas de backend del lado del servidor y carece de los SDKs móviles, listeners en tiempo real y sincronización offline nativa de Native mode.',
        C: 'Cloud Bigtable es una base de datos wide-column optimizada para alto rendimiento en series temporales/IoT; no ofrece sincronización offline móvil, listeners en tiempo real ni consultas ricas sobre documentos anidados.',
        D: 'Cloud Spanner es una base de datos relacional SQL distribuida globalmente; aunque soporta columnas JSON, no incluye SDKs móviles para listeners en tiempo real ni caché offline y resulta innecesariamente costosa para sincronización documental.',
      },
    },
  },
  {
    id: 'exam1-26',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Memorystore', 'Redis', 'Caching', 'High Availability'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/memorystore/docs/redis/redis-tiers',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'An e-commerce platform uses Cloud SQL for MySQL as its system of record for product inventory and pricing. During flash sales, product catalog lookups spike to 90,000 QPS, overwhelming MySQL CPU and pushing p99 read latencies above 400 ms. You must add a managed caching layer that delivers sub-millisecond read latency for hot catalog keys and survives a single-zone outage via automatic cross-zone failover with minimal operational overhead. What should you deploy?',
      options: [
        {
          label: 'A',
          text: 'Five Cloud SQL for MySQL cross-zone read replicas behind an internal TCP load balancer',
        },
        {
          label: 'B',
          text: 'Memorystore for Redis Basic Tier sized to hold the entire hot product catalog in RAM',
        },
        {
          label: 'C',
          text: 'Memorystore for Memcached deployed across multiple zones with automatic replication enabled',
        },
        {
          label: 'D',
          text: 'Memorystore for Redis Standard Tier with cross-zone replication and automatic failover in front of Cloud SQL',
        },
      ],
      explanation:
        'Memorystore for Redis Standard Tier provides a fully managed in-memory key-value store with sub-millisecond latency capable of handling 90,000+ QPS while maintaining a replicated standby instance in another zone. If the primary zone fails, Standard Tier performs automatic failover (backed by a 99.9% availability SLA) without manual intervention, offloading read spikes from Cloud SQL.',
      examTip:
        'Memorize the Memorystore tier matrix: Redis Basic = single-node ephemeral cache (no HA/failover); Redis Standard = cross-zone replication + automatic failover (99.9% SLA); Memcached = multi-threaded sharded cache with NO replication or failover.',
      distractors: {
        A: 'Cloud SQL read replicas still execute relational SQL queries over disk/buffer pools with multi-millisecond latency and require significantly more compute and connection pooling to sustain 90,000 QPS than an in-memory cache.',
        B: 'Memorystore for Redis Basic Tier runs a single standalone node with no replication and no automatic failover; a single-zone outage causes complete cache loss and a thundering herd directly onto Cloud SQL.',
        C: 'Memorystore for Memcached distributes keys across nodes in multiple zones, but Memcached does not support data replication or automatic failover—losing a zone drops that shard\'s cached keys immediately.',
      },
    },
    es: {
      question:
        'Una plataforma de comercio electrónico utiliza Cloud SQL for MySQL como sistema transaccional de inventario y precios. Durante ventas relámpago, las consultas al catálogo escalan a 90,000 QPS, saturando la CPU de MySQL y elevando la latencia p99 por encima de 400 ms. Debes añadir una capa de caché gestionada que entregue latencia de lectura inferior a un milisegundo para claves calientes y sobreviva a la caída de una zona mediante failover automático entre zonas con mínima carga operativa. ¿Qué debes desplegar?',
      options: [
        {
          label: 'A',
          text: 'Cinco réplicas de lectura multizona de Cloud SQL for MySQL detrás de un balanceador de carga TCP interno',
        },
        {
          label: 'B',
          text: 'Memorystore for Redis Basic Tier dimensionado para almacenar todo el catálogo caliente en memoria RAM',
        },
        {
          label: 'C',
          text: 'Memorystore for Memcached desplegado en varias zonas con replicación automática habilitada',
        },
        {
          label: 'D',
          text: 'Memorystore for Redis Standard Tier con replicación entre zonas y failover automático delante de Cloud SQL',
        },
      ],
      explanation:
        'Memorystore for Redis Standard Tier proporciona un almacén clave-valor en memoria totalmente gestionado con latencia submilisegundo capaz de atender más de 90,000 QPS, manteniendo una réplica en espera en otra zona. Ante una caída de zona, Standard Tier ejecuta failover automático (con SLA de disponibilidad del 99.9%) sin intervención manual, protegiendo a Cloud SQL frente a picos de lectura.',
      examTip:
        'Recuerda la tabla de Memorystore: Redis Basic = nodo único sin HA/failover; Redis Standard = replicación entre zonas + failover automático (99.9% SLA); Memcached = caché particionada multihilo SIN replicación ni failover.',
      distractors: {
        A: 'Las réplicas de lectura de Cloud SQL siguen ejecutando consultas relacionales SQL con latencia de varios milisegundos y requieren mucha más computación y gestión de conexiones para sostener 90,000 QPS que una caché en memoria.',
        B: 'Memorystore for Redis Basic Tier despliega un único nodo sin replicación ni failover automático; la caída de una zona provoca la pérdida total de la caché y una avalancha de tráfico contra Cloud SQL.',
        C: 'Memorystore for Memcached distribuye claves en nodos de varias zonas, pero Memcached no soporta replicación de datos ni failover automático; si cae una zona, las claves cacheadas en ese nodo se pierden.',
      },
    },
  },
  {
    id: 'exam1-27',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['AlloyDB', 'PostgreSQL', 'HTAP', 'OLTP'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/alloydb/docs/overview',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A logistics enterprise is migrating a mission-critical on-premises PostgreSQL 15 application that relies heavily on PostgreSQL extensions, stored procedures, and complex transactional writes. In addition to requiring more than 4x higher OLTP throughput than standard PostgreSQL and a 99.99% availability SLA including maintenance, business operations teams need to execute real-time analytical aggregations directly against live operational tables without maintaining a separate ETL pipeline. Which managed database service best meets all requirements?',
      options: [
        {
          label: 'A',
          text: 'AlloyDB for PostgreSQL with read pools and the integrated columnar engine enabled',
        },
        {
          label: 'B',
          text: 'Cloud SQL for PostgreSQL Enterprise edition with a high-availability standby and two read replicas',
        },
        {
          label: 'C',
          text: 'Cloud Spanner configured with the PostgreSQL interface and a multi-region topology',
        },
        {
          label: 'D',
          text: 'Cloud SQL for PostgreSQL paired with Datastream CDC replicating tables continuously into BigQuery',
        },
      ],
      explanation:
        'AlloyDB for PostgreSQL is a fully PostgreSQL-compatible database built on a Google-managed, storage-disaggregated architecture that delivers >4x faster transactional performance than standard PostgreSQL, a 99.99% availability SLA inclusive of maintenance, and an integrated in-memory columnar engine that accelerates analytical (HTAP) queries up to 100x directly on live operational data without requiring separate ETL pipelines.',
      examTip:
        'Key exam triggers for AlloyDB for PostgreSQL: 100% PostgreSQL compatibility (extensions/procedures), >4x OLTP speed, 99.99% SLA including maintenance, and real-time HTAP analytics via its built-in columnar engine.',
      distractors: {
        B: 'Standard Cloud SQL for PostgreSQL Enterprise edition runs standard PostgreSQL storage/engine internals (lacking AlloyDB\'s >4x OLTP throughput and built-in columnar engine for up to 100x faster HTAP analytics) and offers a 99.95% HA SLA.',
        C: 'Cloud Spanner\'s PostgreSQL interface is a dialect compatibility layer rather than full PostgreSQL compatibility—it does not support arbitrary PostgreSQL extensions, PL/pgSQL stored procedures, or an in-memory HTAP columnar engine.',
        D: 'Adding Datastream CDC to BigQuery introduces replication lag, separate ETL management, and a dual-database architecture, violating the requirement to run real-time analytics directly against live operational tables without a separate ETL pipeline.',
      },
    },
    es: {
      question:
        'Una empresa de logística migra una aplicación crítica on-premises sobre PostgreSQL 15 que depende intensamente de extensiones de PostgreSQL, procedimientos almacenados y escrituras transaccionales complejas. Además de exigir un rendimiento OLTP superior en más de 4x al de PostgreSQL estándar y un SLA de disponibilidad del 99.99% incluyendo mantenimiento, los equipos de operaciones necesitan ejecutar agregaciones analíticas en tiempo real directamente sobre las tablas operacionales vivas sin mantener un pipeline ETL separado. ¿Qué servicio gestionado cumple mejor todos los requisitos?',
      options: [
        {
          label: 'A',
          text: 'AlloyDB for PostgreSQL con read pools y el motor columnar integrado (columnar engine) habilitado',
        },
        {
          label: 'B',
          text: 'Cloud SQL for PostgreSQL Enterprise edition con réplica standby de alta disponibilidad y dos réplicas de lectura',
        },
        {
          label: 'C',
          text: 'Cloud Spanner configurado con la interfaz PostgreSQL y una topología multirregional',
        },
        {
          label: 'D',
          text: 'Cloud SQL for PostgreSQL combinado con Datastream CDC replicando tablas continuamente hacia BigQuery',
        },
      ],
      explanation:
        'AlloyDB for PostgreSQL ofrece compatibilidad total con PostgreSQL sobre una arquitectura distribuida de almacenamiento desacoplado gestionada por Google, logrando más de 4x el rendimiento transaccional de PostgreSQL estándar, un SLA del 99.99% incluyendo mantenimiento y un motor columnar integrado en memoria que acelera consultas analíticas (HTAP) hasta 100x directamente sobre datos operacionales vivos sin pipelines ETL separados.',
      examTip:
        'Señales clave para AlloyDB for PostgreSQL en el examen: compatibilidad 100% con PostgreSQL (extensiones/procedimientos), >4x velocidad OLTP, SLA del 99.99% con mantenimiento incluido y analítica HTAP en tiempo real con su columnar engine.',
      distractors: {
        B: 'Cloud SQL for PostgreSQL Enterprise edition utiliza el motor estándar de PostgreSQL (sin el rendimiento OLTP >4x ni el motor columnar HTAP de AlloyDB) y ofrece un SLA de HA del 99.95%.',
        C: 'La interfaz PostgreSQL de Cloud Spanner es un dialecto parcial, no compatibilidad completa con PostgreSQL: no soporta extensiones arbitrarias ni procedimientos almacenados PL/pgSQL ni motor columnar HTAP integrado.',
        D: 'Combinar Datastream CDC con BigQuery introduce latencia de replicación y mantenimiento de un pipeline ETL adicional, incumpliendo el requisito de ejecutar analítica directamente sobre las tablas operacionales sin ETL separado.',
      },
    },
  },
  {
    id: 'exam1-28',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery', 'Denormalization', 'Nested and Repeated', 'Physical Storage'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/nested-repeated',
    codeSnippet: `-- Current normalized schema (120 TB logical storage, ~6:1 compression ratio)
-- Dataset billing model: LOGICAL (default)
SELECT o.order_id, o.customer_id, SUM(li.unit_price * li.qty) AS revenue
FROM retail.orders o                  -- 18 TB, partitioned by order_date
JOIN retail.order_line_items li       -- 102 TB, partitioned by order_date
  ON o.order_id = li.order_id
WHERE o.order_date BETWEEN '2023-01-01' AND '2025-12-31'
GROUP BY 1, 2;`,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'A retailer stores 120 TB of highly compressible historical e-commerce data in BigQuery using two normalized tables (`orders` and `order_line_items`, 1-to-many relationship) partitioned by `order_date`. Over 80% of partitions are older than 90 days and remain immutable, yet monthly storage bills and query shuffle times on order-level analytics are excessive. Which TWO optimizations should you apply to reduce both query execution cost/latency and total storage spend? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Create a non-incremental Materialized View that joins `orders` and `order_line_items` on `order_id` and leave both source tables untouched',
        },
        {
          label: 'B',
          text: 'Denormalize the schema by embedding `order_line_items` as a repeated `ARRAY<STRUCT<...>>` column inside the `orders` table to eliminate shuffle joins',
        },
        {
          label: 'C',
          text: 'Export partitions older than 90 days to Cloud Storage Archive class as CSV files and query them via standard BigQuery external tables',
        },
        {
          label: 'D',
          text: 'Add `CLUSTER BY order_id` to both normalized tables while keeping the default Logical storage billing model',
        },
        {
          label: 'E',
          text: 'Switch the dataset storage billing model from Logical to Physical storage so compressed physical bytes are billed and unmodified partitions older than 90 days automatically receive long-term physical storage pricing',
        },
      ],
      explanation:
        'In BigQuery, denormalizing 1-to-many parent-child relationships using nested and repeated fields (`ARRAY<STRUCT<...>>`) co-locates line items with their parent order in Capacitor storage, completely eliminating expensive distributed shuffle joins while still allowing efficient columnar pruning via `UNNEST()`. Additionally, because the dataset achieves a ~6:1 compression ratio and 80% of partitions are immutable (>90 days old), switching the dataset to the Physical storage billing model dramatically cuts storage costs (paying for compressed bytes instead of uncompressed logical bytes) while automatically applying BigQuery\'s 50% long-term storage discount to partitions untouched for 90+ consecutive days.',
      examTip:
        'BigQuery schema golden rule: denormalize 1-to-many relationships into `ARRAY<STRUCT<...>>` to kill join shuffles. BigQuery storage cost rule: switch datasets with high compression ratios (>2:1) and low time-travel churn to `PHYSICAL` storage billing (check `INFORMATION_SCHEMA.TABLE_STORAGE` first).',
      distractors: {
        A: 'BigQuery Materialized Views support restricted join patterns and duplicating 120 TB into an additional joined view increases total storage cost rather than fixing the underlying normalized layout and logical billing model.',
        C: 'Exporting to GCS Archive CSV introduces high retrieval fees on every historical query, loses BigQuery\'s native Capacitor columnar pruning and caching, and degrades query latency severely.',
        D: 'Clustering by `order_id` can help selective lookups, but it does not eliminate the distributed join shuffle between two multi-terabyte tables and leaves the dataset overpaying on uncompressed Logical storage.',
      },
    },
    es: {
      question:
        'Un minorista almacena 120 TB de datos históricos altamente comprimibles en BigQuery mediante dos tablas normalizadas (`orders` y `order_line_items`, relación 1 a muchos) particionadas por `order_date`. Más del 80% de las particiones tienen más de 90 días y son inmutables, pero la factura mensual de almacenamiento y los tiempos de shuffle en analítica por pedido son excesivos. ¿Qué DOS optimizaciones debes aplicar para reducir tanto el coste/latencia de las consultas como el gasto total de almacenamiento? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Crear una Materialized View no incremental que haga JOIN entre `orders` y `order_line_items` por `order_id` manteniendo intactas ambas tablas originales',
        },
        {
          label: 'B',
          text: 'Desnormalizar el esquema incrustando `order_line_items` como una columna repetida `ARRAY<STRUCT<...>>` dentro de la tabla `orders` para eliminar los joins con shuffle',
        },
        {
          label: 'C',
          text: 'Exportar las particiones con más de 90 días a Cloud Storage en clase Archive como archivos CSV y consultarlas mediante tablas externas estándar de BigQuery',
        },
        {
          label: 'D',
          text: 'Añadir `CLUSTER BY order_id` a ambas tablas normalizadas manteniendo el modelo de facturación Logical storage por defecto',
        },
        {
          label: 'E',
          text: 'Cambiar el modelo de facturación de almacenamiento del dataset de Logical a Physical storage para pagar por bytes físicos comprimidos y recibir automáticamente la tarifa long-term en particiones sin cambios durante más de 90 días',
        },
      ],
      explanation:
        'En BigQuery, desnormalizar relaciones padre-hijo 1 a muchos mediante campos anidados y repetidos (`ARRAY<STRUCT<...>>`) almacena las líneas junto a su pedido en Capacitor, eliminando por completo los costosos shuffles distribuidos del JOIN y manteniendo la poda columnar con `UNNEST()`. Además, con una compresión ~6:1 y 80% de particiones inmutables (>90 días), cambiar el dataset a Physical storage reduce drásticamente la factura (se facturan bytes comprimidos en lugar de bytes lógicos sin comprimir) y aplica automáticamente el 50% de descuento de long-term storage tras 90 días sin modificaciones.',
      examTip:
        'Regla de oro de modelado en BigQuery: desnormaliza relaciones 1:N con `ARRAY<STRUCT<...>>` para eliminar shuffles de JOIN. Regla de coste de almacenamiento: cambia a facturación `PHYSICAL` datasets con alta compresión (>2:1) y bajo churn de time-travel.',
      distractors: {
        A: 'Las Materialized Views tienen restricciones con joins complejos y duplicar 120 TB en una vista adicional incrementa el coste de almacenamiento sin resolver el esquema normalizado ni la facturación lógica.',
        C: 'Exportar a GCS Archive en CSV incurre en altos costes de recuperación en cada lectura histórica, pierde la poda columnar de Capacitor y degrada severamente la latencia de consulta.',
        D: 'El clustering por `order_id` ayuda en búsquedas selectivas, pero no elimina el shuffle distribuido del JOIN entre dos tablas de decenas de TB ni corrige el sobrecoste del almacenamiento lógico sin comprimir.',
      },
    },
  },
  {
    id: 'exam1-29',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Partitioning', 'Clustering', 'Quotas and Limits'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/partitioned-tables#partition_limits',
    codeSnippet: `CREATE TABLE telemetry.sensor_events (
  event_ts TIMESTAMP,
  device_id STRING,
  region STRING,
  payload JSON
)
PARTITION BY TIMESTAMP_TRUNC(event_ts, HOUR);
-- Error after ~14 months of continuous ingestion:
-- "Too many partitions produced by query/load. Maximum allowed per table: 10000"`,
    correctAnswers: ['C'],
    en: {
      question:
        'An IoT telemetry pipeline streams sensor readings into a BigQuery table partitioned by `HOUR` on `event_ts` (see snippet). After roughly 416 days of continuous operation, ingestion jobs suddenly fail with an error stating the table has exceeded the maximum of 10,000 partitions. Analysts frequently filter by 1-to-6-hour windows and `device_id`, and the company must retain 5 years of online queryable data in a single table. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Recreate the table using ingestion-time hourly partitioning (`_PARTITIONTIME` with `HOUR` granularity) instead of column-based partitioning',
        },
        {
          label: 'B',
          text: 'Open a Google Cloud Support case to raise the per-table partition quota from 10,000 to 50,000 partitions',
        },
        {
          label: 'C',
          text: 'Recreate the table partitioned by `DAY` (`DATE(event_ts)`) and clustered by `event_ts, device_id`, then backfill historical data',
        },
        {
          label: 'D',
          text: 'Replace the partitioned table with separate date-sharded tables named `sensor_events_YYYYMMDDHH` and query them using wildcard tables',
        },
      ],
      explanation:
        'BigQuery enforces a hard limit of 10,000 partitions per partitioned table. Hourly partitioning hits 10,000 partitions in just ~416 days (10,000 / 24 ≈ 416.6 days), making it unsuitable for 5-year retention (~43,800 hours). Switching to daily partitioning (`DATE(event_ts)`) uses only ~1,825 partitions over 5 years (well below 10,000, supporting >27 years), and clustering on `event_ts, device_id` maintains sub-day block pruning for 1-to-6-hour analytical queries.',
      examTip:
        'Know BigQuery\'s hard partition ceiling: 10,000 partitions per table (raised from the legacy 4,000 limit). Hourly partitioning maxes out at ~416 days; daily partitioning lasts ~27.4 years. Always coarsen partition granularity (HOUR -> DAY or DAY -> MONTH) and add CLUSTERING to retain fine-grained pruning.',
      distractors: {
        A: 'Ingestion-time partitioning (`_PARTITIONTIME`) enforces the exact same 10,000-partition hard limit per table as time-unit column partitioning, so hourly granularity still fails after ~416 days.',
        B: 'The 10,000 partitions-per-table cap is a fixed architectural limit in BigQuery and cannot be raised via a support quota increase request.',
        D: 'Date-sharding into 43,800 separate hourly tables is a BigQuery anti-pattern that degrades wildcard query planning, complicates schema/IAM management, and hits metadata overhead limits.',
      },
    },
    es: {
      question:
        'Un pipeline de telemetría IoT ingiere lecturas de sensores en una tabla de BigQuery particionada por `HOUR` sobre `event_ts` (ver fragmento). Tras aproximadamente 416 días de operación continua, los trabajos de ingesta fallan repentinamente indicando que la tabla superó el límite máximo de 10,000 particiones. Los analistas filtran frecuentemente por ventanas de 1 a 6 horas y `device_id`, y la empresa debe retener 5 años de datos consultables en una sola tabla. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Recrear la tabla usando particionado por tiempo de ingesta horario (`_PARTITIONTIME` con granularidad `HOUR`) en lugar de particionado por columna',
        },
        {
          label: 'B',
          text: 'Abrir un ticket con Google Cloud Support para aumentar la cuota de particiones por tabla de 10,000 a 50,000',
        },
        {
          label: 'C',
          text: 'Recrear la tabla particionada por `DAY` (`DATE(event_ts)`) y con clustering por `event_ts, device_id`, y realizar backfill del histórico',
        },
        {
          label: 'D',
          text: 'Reemplazar la tabla particionada por tablas fragmentadas por hora llamadas `sensor_events_YYYYMMDDHH` y consultarlas mediante wildcard tables',
        },
      ],
      explanation:
        'BigQuery impone un límite estricto de 10,000 particiones por tabla particionada. El particionado por hora alcanza 10,000 particiones en apenas ~416 días (10,000 / 24 ≈ 416.6 días), por lo que no soporta 5 años de retención (~43,800 horas). Cambiar a particionado diario (`DATE(event_ts)`) consume solo ~1,825 particiones en 5 años (muy por debajo de 10,000, soportando >27 años), y añadir `CLUSTER BY event_ts, device_id` preserva la poda de bloques dentro del día para consultas de 1 a 6 horas.',
      examTip:
        'Domina el límite duro de BigQuery: 10,000 particiones por tabla (ampliado desde el antiguo límite de 4,000). Particionar por hora dura ~416 días; por día dura ~27.4 años. Reduce la granularidad de partición (HOUR -> DAY o DAY -> MONTH) y usa CLUSTERING para mantener la poda fina.',
      distractors: {
        A: 'El particionado por tiempo de ingesta (`_PARTITIONTIME`) tiene exactamente el mismo límite estricto de 10,000 particiones por tabla, por lo que seguirá fallando a los ~416 días.',
        B: 'El techo de 10,000 particiones por tabla es un límite arquitectónico fijo en BigQuery y no puede incrementarse mediante solicitud de cuota.',
        D: 'Fragmentar en 43,800 tablas horarias (table sharding) es un antipatrón en BigQuery que degrada la planificación de consultas wildcard y complica el gobierno de esquemas e IAM.',
      },
    },
  },
  {
    id: 'exam1-30',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Storage', 'Autoclass', 'Lifecycle Management', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage/docs/autoclass',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A media research company stores 500 million audio and video feature files (totaling 1.2 PB) in a Cloud Storage data lake. Access patterns are highly unpredictable: most files go cold after a few weeks, but data scientists frequently re-scan arbitrary multi-year-old subsets intensively for weeks during new model retraining cycles. You want to automatically minimize storage costs without incurring surprise retrieval fees or early-deletion penalties when older objects become hot again. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Enable Cloud Storage Autoclass on the bucket so GCS automatically transitions objects across Standard, Nearline, Coldline, and Archive based on per-object access patterns',
        },
        {
          label: 'B',
          text: 'Configure Object Lifecycle Management rules to move objects to Nearline at 30 days, Coldline at 90 days, and Archive at 365 days',
        },
        {
          label: 'C',
          text: 'Store all 500 million objects in Standard storage class in a Dual-Region bucket with Turbo Replication enabled',
        },
        {
          label: 'D',
          text: 'Keep all files in Coldline storage permanently so retrieval costs are balanced against low monthly storage rates',
        },
      ],
      explanation:
        'Cloud Storage Autoclass is specifically designed for data lakes with unknown or unpredictable access patterns. It automatically transitions cold objects down to Nearline, Coldline, and Archive over time, and—critically—automatically promotes objects back to Standard when accessed, waiving retrieval fees, early-deletion fees, and class-transition operation charges in exchange for a small predictable management fee per 1,000 objects.',
      examTip:
        'Decision rule for GCS cost tiering: deterministic/predictable age-based access (e.g., strict 30d/90d/365d compliance archival never re-read) -> Object Lifecycle Management. Unpredictable or bursty re-reads of old files -> Cloud Storage Autoclass.',
      distractors: {
        B: 'Deterministic Object Lifecycle Management only downgrades storage classes by age—it never promotes files back to Standard. When ML teams intensively re-scan 2-year-old Archive files for weeks, you get hit with steep per-GB Archive retrieval fees on every read.',
        C: 'Keeping 1.2 PB of mostly cold files in Dual-Region Standard with Turbo Replication maximizes storage expense; Turbo Replication addresses cross-region RPO (15 minutes), not storage cost tiering.',
        D: 'Placing newly ingested active files directly into Coldline triggers 90-day minimum storage duration (early-deletion) penalties on overwrites/deletions plus retrieval fees on every single read during initial hot processing.',
      },
    },
    es: {
      question:
        'Una empresa de investigación multimedia almacena 500 millones de archivos de características de audio y vídeo (1.2 PB en total) en un data lake sobre Cloud Storage. Los patrones de acceso son altamente impredecibles: la mayoría de los archivos se enfrían tras unas semanas, pero los científicos de datos reescanean con frecuencia subconjuntos arbitrarios de varios años de antigüedad de forma intensiva durante ciclos de reentrenamiento. Quieres minimizar automáticamente los costes de almacenamiento sin sufrir cargos inesperados de recuperación ni penalizaciones por borrado temprano cuando objetos antiguos vuelvan a ser calientes. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Cloud Storage Autoclass en el bucket para que GCS mueva automáticamente cada objeto entre Standard, Nearline, Coldline y Archive según su patrón real de acceso',
        },
        {
          label: 'B',
          text: 'Configurar reglas de Object Lifecycle Management para mover objetos a Nearline a los 30 días, Coldline a los 90 días y Archive a los 365 días',
        },
        {
          label: 'C',
          text: 'Mantener los 500 millones de objetos en clase Standard en un bucket Dual-Region con Turbo Replication habilitado',
        },
        {
          label: 'D',
          text: 'Almacenar todos los archivos permanentemente en clase Coldline para equilibrar los costes de lectura frente a tarifas bajas de almacenamiento',
        },
      ],
      explanation:
        'Cloud Storage Autoclass está diseñado específicamente para data lakes con patrones de acceso desconocidos o impredecibles. Degrada automáticamente objetos inactivos hacia Nearline, Coldline y Archive, y además vuelve a promover objetos a Standard cuando se leen, eliminando cargos por recuperación de datos, penalizaciones por borrado temprano y costes de transición a cambio de una tarifa predecible por cada 1,000 objetos.',
      examTip:
        'Regla de decisión en GCS: acceso predecible por antigüedad (archivos regulatorios que casi nunca se releen) -> Object Lifecycle Management. Patrones impredecibles o relecturas intensivas de archivos antiguos -> Cloud Storage Autoclass.',
      distractors: {
        B: 'Object Lifecycle Management solo degrada clases por edad y nunca promueve objetos de vuelta a Standard; cuando ML reescanea intensivamente archivos en Archive, se acumulan elevados cargos de recuperación por GB en cada lectura.',
        C: 'Mantener 1.2 PB mayoritariamente fríos en Dual-Region Standard con Turbo Replication maximiza el gasto; Turbo Replication optimiza RPO entre regiones (15 min), no la optimización de costes por clase de acceso.',
        D: 'Almacenar archivos recién creados en Coldline dispara penalizaciones por duración mínima de 90 días al sobrescribir/borrar y cobra tarifas de recuperación en cada lectura inicial.',
      },
    },
  },
  {
    id: 'exam1-31',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigLake', 'Cloud Storage', 'Parquet', 'Fine-Grained Security'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/biglake-intro',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A financial analytics team maintains 250 TB of open-format Apache Parquet files in Cloud Storage. Both BigQuery SQL analysts and Dataproc Serverless Spark jobs must query this dataset directly without duplicating the data into native BigQuery tables. Security compliance mandates that analysts have zero direct IAM access to the underlying Cloud Storage bucket, and that BigQuery column-level policy tags and row-level access policies be enforced consistently across both BigQuery and Spark queries. What architecture should you implement?',
      options: [
        {
          label: 'A',
          text: 'Create standard BigQuery External Tables pointing to the Parquet bucket and apply column-level policy tags on the external table schema',
        },
        {
          label: 'B',
          text: 'Load the Parquet files into native BigQuery tables and grant Dataproc Spark jobs read access via GCS exports',
        },
        {
          label: 'C',
          text: 'Grant analysts `roles/storage.objectViewer` with IAM Conditions restricting object prefixes and query via Dataproc Hive Metastore',
        },
        {
          label: 'D',
          text: 'Create BigLake tables over the Cloud Storage Parquet files using a Cloud Resource Connection, granting the connection service account GCS read access and enforcing BigQuery row- and column-level security',
        },
      ],
      explanation:
        'BigLake tables decouple storage access from end-user permissions via a Cloud Resource Connection (access delegation). Only the connection\'s service account needs `roles/storage.objectViewer` on the GCS bucket—end users never receive direct GCS permissions. BigLake then enforces BigQuery column-level security, dynamic data masking, and row-level access policies uniformly whether data is queried from BigQuery SQL or open-source engines like Apache Spark (via the BigQuery Storage Read API connector).',
      examTip:
        'Any time you see "open format (Parquet/ORC/Avro/Iceberg) in GCS" + "no data duplication" + "column/row-level security or access delegation" + "BigQuery AND Spark/Trino", the answer is BigLake tables with a Cloud Resource Connection.',
      distractors: {
        A: 'Standard (non-BigLake) BigQuery external tables do NOT support access delegation or row-level/column-level security—users must be granted direct GCS bucket read permissions, allowing them to bypass BigQuery governance completely.',
        B: 'Loading 250 TB into native BigQuery tables duplicates the data and breaks the open-format lakehouse requirement.',
        C: 'Cloud Storage IAM Conditions operate only at the bucket or object-name level; they cannot enforce column-level masking or row-level filtering inside Parquet files.',
      },
    },
    es: {
      question:
        'Un equipo de analítica financiera mantiene 250 TB de archivos Apache Parquet de formato abierto en Cloud Storage. Tanto los analistas SQL en BigQuery como los trabajos de Dataproc Serverless Spark deben consultar este dataset directamente sin duplicar los datos en tablas nativas de BigQuery. El equipo de cumplimiento exige que los analistas no tengan acceso IAM directo al bucket de Cloud Storage y que las etiquetas de política por columna y políticas de acceso por fila de BigQuery se apliquen de forma consistente tanto en BigQuery como en Spark. ¿Qué arquitectura debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Crear BigQuery External Tables estándar apuntando al bucket Parquet y aplicar etiquetas de política por columna sobre el esquema de la tabla externa',
        },
        {
          label: 'B',
          text: 'Cargar los archivos Parquet en tablas nativas de BigQuery y dar acceso de lectura a Dataproc Spark mediante exportaciones a GCS',
        },
        {
          label: 'C',
          text: 'Conceder a los analistas `roles/storage.objectViewer` con IAM Conditions por prefijo de objeto y consultar mediante Dataproc Hive Metastore',
        },
        {
          label: 'D',
          text: 'Crear tablas BigLake sobre los archivos Parquet en Cloud Storage usando una Cloud Resource Connection, otorgando acceso de lectura en GCS únicamente a la cuenta de servicio de la conexión y aplicando seguridad por fila y columna de BigQuery',
        },
      ],
      explanation:
        'Las tablas BigLake desacoplan el acceso al almacenamiento de los permisos del usuario final mediante delegación de acceso con una Cloud Resource Connection. Solo la cuenta de servicio de la conexión necesita `roles/storage.objectViewer` sobre GCS; los usuarios nunca reciben permisos directos en el bucket. BigLake aplica seguridad por columna, enmascaramiento dinámico y políticas por fila de manera uniforme tanto en BigQuery SQL como en motores open-source como Apache Spark (a través del conector de BigQuery Storage Read API).',
      examTip:
        'Siempre que veas "formato abierto (Parquet/ORC/Avro/Iceberg) en GCS" + "sin duplicación" + "seguridad por fila/columna o delegación de acceso" + "BigQuery Y Spark", la respuesta es tablas BigLake con Cloud Resource Connection.',
      distractors: {
        A: 'Las tablas externas estándar (no BigLake) de BigQuery NO soportan delegación de acceso ni seguridad por fila/columna; obligan a conceder permisos directos en GCS al usuario, permitiéndole evadir la gobernanza de BigQuery.',
        B: 'Cargar 250 TB en tablas nativas duplica los datos e incumple el requisito de arquitectura lakehouse sin duplicación.',
        C: 'Las IAM Conditions de Cloud Storage solo operan a nivel de bucket o prefijo de objeto y no pueden aplicar filtrado por fila ni enmascaramiento por columna dentro de archivos Parquet.',
      },
    },
  },
  {
    id: 'exam1-32',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataplex', 'Data Mesh', 'Data Governance', 'Data Quality'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataplex/docs/introduction',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A multinational conglomerate operates 15 autonomous business units, each managing its own BigQuery datasets and Cloud Storage data lakes inside separate Google Cloud projects. Leadership wants to adopt a decentralized Data Mesh governance model: business units must retain physical ownership of their data in place, while enterprise users gain unified metadata discovery, shared business glossaries, consistent security policies, and automated data quality scoring across all 15 projects. Which service should you use?',
      options: [
        {
          label: 'A',
          text: 'Consolidate all 15 projects\' datasets into a single centralized BigQuery project using BigQuery Data Transfer Service',
        },
        {
          label: 'B',
          text: 'Deploy Dataplex Universal Catalog to logically organize distributed data assets across projects with unified metadata search, business glossaries, aspects, and automated data quality scans',
        },
        {
          label: 'C',
          text: 'Publish every dataset through BigQuery Analytics Hub and rely on Analytics Hub listings for data quality validation and GCS metadata discovery',
        },
        {
          label: 'D',
          text: 'Run Cloud DLP (Sensitive Data Protection) inspection templates across all projects to catalog schemas and enforce completeness quality rules',
        },
      ],
      explanation:
        'Dataplex Universal Catalog is Google Cloud\'s unified intelligent data fabric built specifically for decentralized Data Mesh architectures. It logically organizes BigQuery datasets and Cloud Storage buckets across multiple projects without moving or duplicating data, delivering federated metadata discovery, custom metadata Aspects, enterprise Business Glossaries, centralized governance policies, and serverless Auto Data Quality scans.',
      examTip:
        'Data Mesh + decentralized projects + unified metadata catalog + business glossaries + automated data quality scans (without moving data) = Dataplex Universal Catalog.',
      distractors: {
        A: 'Centralizing all data into one project duplicates petabytes of storage and directly contradicts the decentralized Data Mesh principle of domain-level physical data ownership.',
        C: 'BigQuery Analytics Hub excels at secure data exchanges and subscriptions for BigQuery datasets, but it does not catalog Cloud Storage lakes, maintain enterprise business glossaries, or run automated data quality rule scans.',
        D: 'Sensitive Data Protection (Cloud DLP) detects, classifies, and de-identifies PII/sensitive infoTypes; it is not a business glossary, Data Mesh catalog, or general data quality validation engine (e.g., referential integrity, uniqueness, freshness checks).',
      },
    },
    es: {
      question:
        'Un conglomerado multinacional opera 15 unidades de negocio autónomas, cada una gestionando sus propios datasets de BigQuery y data lakes en Cloud Storage dentro de proyectos independientes de Google Cloud. La dirección quiere adoptar un modelo descentralizado de gobernanza Data Mesh: las unidades deben conservar la propiedad física de sus datos en su ubicación original, mientras los usuarios corporativos obtienen descubrimiento unificado de metadatos, glosarios de negocio compartidos, políticas de seguridad coherentes y puntuación automática de calidad de datos en los 15 proyectos. ¿Qué servicio debes utilizar?',
      options: [
        {
          label: 'A',
          text: 'Consolidar los datasets de los 15 proyectos en un único proyecto centralizado de BigQuery mediante BigQuery Data Transfer Service',
        },
        {
          label: 'B',
          text: 'Desplegar Dataplex Universal Catalog para organizar lógicamente los activos de datos distribuidos entre proyectos con búsqueda unificada de metadatos, glosarios de negocio, aspects y escaneos automáticos de calidad de datos',
        },
        {
          label: 'C',
          text: 'Publicar cada dataset mediante BigQuery Analytics Hub y apoyarse en sus listados para la validación de calidad de datos y el descubrimiento de metadatos en GCS',
        },
        {
          label: 'D',
          text: 'Ejecutar plantillas de inspección de Cloud DLP (Sensitive Data Protection) en todos los proyectos para catalogar esquemas y aplicar reglas de completitud de datos',
        },
      ],
      explanation:
        'Dataplex Universal Catalog es el tejido inteligente de gobernanza de datos de Google Cloud diseñado específicamente para arquitecturas Data Mesh descentralizadas. Organiza lógicamente datasets de BigQuery y buckets de Cloud Storage repartidos en múltiples proyectos sin mover ni duplicar los datos, proporcionando descubrimiento federado de metadatos, Aspects personalizados, Business Glossaries corporativos, políticas centralizadas y escaneos serverless de Auto Data Quality.',
      examTip:
        'Data Mesh + proyectos descentralizados + catálogo unificado de metadatos + glosarios de negocio + calidad automática de datos (sin mover los datos) = Dataplex Universal Catalog.',
      distractors: {
        A: 'Centralizar todos los datos en un solo proyecto duplica almacenamiento y contradice directamente el principio Data Mesh de mantener la propiedad física de los datos en cada dominio.',
        C: 'BigQuery Analytics Hub destaca para compartir suscripciones de datasets de BigQuery entre organizaciones, pero no cataloga data lakes en GCS, no gestiona glosarios de negocio ni ejecuta reglas de calidad de datos.',
        D: 'Sensitive Data Protection (Cloud DLP) inspecciona, clasifica y desidentifica PII/infoTypes sensibles; no es un glosario de negocio, catálogo Data Mesh ni motor general de reglas de calidad de datos.',
      },
    },
  },
  {
    id: 'exam1-33',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'SSD vs HDD', 'Performance', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/choosing-ssd-hdd',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'Your team manages two distinct Cloud Bigtable workloads in `us-central1`: Workload A serves 140,000 real-time random point lookups per second for a fraud-scoring microservice over 3.5 TB of hot customer features with a strict <10 ms p99 latency SLA. Workload B stores 85 TB of historical network telemetry that is never read individually—only scanned sequentially once per night by a latency-tolerant Dataflow batch job. How should you configure Bigtable storage to optimize both performance and cost?',
      options: [
        {
          label: 'A',
          text: 'Create a single Cloud Bigtable instance using HDD storage for both workloads to maximize cost savings across the combined 88.5 TB',
        },
        {
          label: 'B',
          text: 'Create a single Cloud Bigtable instance containing one SSD cluster for Workload A and one HDD cluster for Workload B',
        },
        {
          label: 'C',
          text: 'Create two separate Cloud Bigtable instances: an SSD-backed instance for Workload A and an HDD-backed instance for Workload B',
        },
        {
          label: 'D',
          text: 'Create a single Cloud Bigtable instance using SSD storage for both workloads so nightly batch scans complete as quickly as possible',
        },
      ],
      explanation:
        'In Cloud Bigtable, SSD storage is required for low-latency random point reads (<10 ms p99) and high QPS serving, whereas HDD storage is significantly more cost-effective (~6x lower storage cost) for datasets exceeding 10 TB that are accessed primarily via large sequential batch scans without strict latency constraints. Crucially, all clusters within a single Bigtable instance must use the same storage type (either all SSD or all HDD), so you must deploy two separate instances.',
      examTip:
        'Bigtable storage rules: (1) Real-time / random reads / <10 ms latency / <10 TB -> SSD. (2) >10 TB + latency-insensitive sequential batch scans -> HDD. (3) You CANNOT mix SSD and HDD clusters inside the same Bigtable instance.',
      distractors: {
        A: 'HDD storage suffers from ~100–200+ ms random read latency and low random IOPS per node, completely failing Workload A\'s <10 ms p99 latency SLA at 140,000 QPS.',
        B: 'Cloud Bigtable does not allow mixing SSD and HDD clusters inside the same instance; storage type is locked uniformly across every cluster in an instance.',
        D: 'Putting 85 TB of latency-tolerant archival sequential scan data on SSD wastes substantial monthly storage spend when HDD achieves strong sequential scan throughput at a fraction of the cost.',
      },
    },
    es: {
      question:
        'Tu equipo gestiona dos cargas de trabajo distintas en Cloud Bigtable en `us-central1`: la Carga A atiende 140,000 lecturas puntuales aleatorias por segundo en tiempo real para un microservicio antifraude sobre 3.5 TB de características calientes con un SLA estricto de latencia p99 <10 ms. La Carga B almacena 85 TB de telemetría histórica de red que nunca se lee por clave individual, solo mediante escaneos secuenciales nocturnos desde un job batch de Dataflow tolerante a la latencia. ¿Cómo debes configurar el almacenamiento de Bigtable para optimizar rendimiento y coste?',
      options: [
        {
          label: 'A',
          text: 'Crear una única instancia de Cloud Bigtable con almacenamiento HDD para ambas cargas con el fin de maximizar el ahorro sobre los 88.5 TB totales',
        },
        {
          label: 'B',
          text: 'Crear una única instancia de Cloud Bigtable con un clúster SSD para la Carga A y un clúster HDD para la Carga B',
        },
        {
          label: 'C',
          text: 'Crear dos instancias separadas de Cloud Bigtable: una instancia con almacenamiento SSD para la Carga A y otra con almacenamiento HDD para la Carga B',
        },
        {
          label: 'D',
          text: 'Crear una única instancia de Cloud Bigtable con almacenamiento SSD para ambas cargas para acelerar los escaneos nocturnos',
        },
      ],
      explanation:
        'En Cloud Bigtable, el almacenamiento SSD es obligatorio para lecturas aleatorias de baja latencia (<10 ms p99) y altos QPS, mientras que HDD ofrece un coste de almacenamiento ~6x menor y resulta ideal para volúmenes superiores a 10 TB consultados mediante grandes escaneos secuenciales batch tolerantes a la latencia. Además, todos los clústeres de una misma instancia Bigtable deben compartir el mismo tipo de disco (todos SSD o todos HDD), por lo que se requieren dos instancias independientes.',
      examTip:
        'Reglas de almacenamiento en Bigtable: (1) Tiempo real / lecturas aleatorias / <10 ms / <10 TB -> SSD. (2) >10 TB + escaneos secuenciales batch tolerantes a latencia -> HDD. (3) NO se pueden mezclar clústeres SSD y HDD en la misma instancia.',
      distractors: {
        A: 'El almacenamiento HDD presenta latencias de lectura aleatoria superiores a 100–200 ms y pocos IOPS aleatorios por nodo, incumpliendo gravemente el SLA de <10 ms p99 de la Carga A.',
        B: 'Cloud Bigtable no permite combinar clústeres SSD y HDD dentro de una misma instancia; el tipo de almacenamiento es único para toda la instancia.',
        D: 'Almacenar 85 TB de telemetría histórica tolerante a latencia en SSD dispara innecesariamente el coste mensual cuando HDD entrega excelente throughput en escaneos secuenciales a una fracción del precio.',
      },
    },
  },
  {
    id: 'exam1-34',
    examId: 'mock-1',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Storage Read API', 'Spark', 'Apache Arrow', 'High Throughput'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/storage',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A machine learning engineering team runs distributed PySpark feature-engineering jobs on Dataproc Serverless that must ingest 14 specific columns (out of 190 total columns) filtered to the last 60 days from a 45 TB BigQuery table. Currently, the team exports the filtered results to Cloud Storage as Parquet files before starting Spark, adding 35 minutes of staging overhead, extra GCS storage charges, and fragile cleanup logic. How should you redesign the read path for maximum throughput and minimal operational complexity?',
      options: [
        {
          label: 'A',
          text: 'Use the Spark BigQuery Connector backed by the BigQuery Storage Read API to stream parallel Apache Arrow/Avro partitions directly from BigQuery storage with column projection and row filter pushdown',
        },
        {
          label: 'B',
          text: 'Connect Spark to BigQuery using the standard BigQuery REST `tabledata.list` pagination endpoint over HTTPS',
        },
        {
          label: 'C',
          text: 'Create a temporary BigQuery table via `CREATE TABLE AS SELECT` and run `bq extract` to compressed Avro files in a regional GCS bucket with a 1-day lifecycle rule',
        },
        {
          label: 'D',
          text: 'Replicate the 45 TB BigQuery table continuously into Cloud Bigtable and have Spark scan Bigtable via the HBase connector',
        },
      ],
      explanation:
        'The BigQuery Storage Read API provides high-throughput, parallel gRPC streaming access directly against BigQuery\'s Capacitor storage layer in Apache Arrow or Avro wire formats. It supports server-side column projection (reading only the 14 required columns out of 190) and row filter pushdown (filtering the last 60 days before transfer), eliminating intermediate GCS exports, staging latency, and cleanup pipelines.',
      examTip:
        'Whenever external distributed compute (Dataproc Spark, Dataflow, Vertex AI Python/TensorFlow) needs high-throughput parallel reads of selected columns/rows from BigQuery, always pick the BigQuery Storage Read API (gRPC + Arrow/Avro + predicate/column pushdown).',
      distractors: {
        B: 'The legacy REST `tabledata.list` API reads sequentially page-by-page in JSON format, creating a severe single-stream throughput bottleneck that is completely unsuitable for multi-terabyte Spark workloads.',
        C: 'Staging through `CREATE TABLE AS SELECT` plus `bq extract` merely recreates the exact GCS staging latency, duplicate I/O, and operational complexity the team wants to eliminate.',
        D: 'Duplicating 45 TB of analytical data into Cloud Bigtable introduces massive storage/compute cost and replication maintenance solely to feed a Spark read job that BigQuery Storage Read API handles directly.',
      },
    },
    es: {
      question:
        'Un equipo de ingeniería de ML ejecuta trabajos distribuidos de PySpark en Dataproc Serverless que deben leer 14 columnas específicas (de un total de 190) filtradas a los últimos 60 días desde una tabla de BigQuery de 45 TB. Actualmente exportan el resultado filtrado a Cloud Storage en Parquet antes de lanzar Spark, añadiendo 35 minutos de latencia de staging, costes extra en GCS y lógica frágil de limpieza. ¿Cómo debes rediseñar la lectura para maximizar el throughput y minimizar la complejidad operativa?',
      options: [
        {
          label: 'A',
          text: 'Utilizar el Spark BigQuery Connector respaldado por la BigQuery Storage Read API para leer en paralelo flujos Apache Arrow/Avro directamente desde el almacenamiento de BigQuery con proyección de columnas y pushdown de filtros de filas',
        },
        {
          label: 'B',
          text: 'Conectar Spark a BigQuery usando el endpoint REST estándar `tabledata.list` con paginación sobre HTTPS',
        },
        {
          label: 'C',
          text: 'Crear una tabla temporal en BigQuery mediante `CREATE TABLE AS SELECT` y ejecutar `bq extract` hacia archivos Avro comprimidos en un bucket regional de GCS con regla lifecycle de 1 día',
        },
        {
          label: 'D',
          text: 'Replicar continuamente la tabla de 45 TB de BigQuery hacia Cloud Bigtable y hacer que Spark escanee Bigtable mediante el conector HBase',
        },
      ],
      explanation:
        'La BigQuery Storage Read API ofrece lecturas paralelas en streaming de alto rendimiento vía gRPC directamente contra la capa de almacenamiento Capacitor de BigQuery en formato Apache Arrow o Avro. Aplica proyección de columnas en servidor (leyendo solo 14 de 190 columnas) y pushdown de filtros de filas (últimos 60 días antes de transferir), eliminando exportaciones intermedias a GCS, latencias de staging y tareas de limpieza.',
      examTip:
        'Siempre que un motor distribuido externo (Dataproc Spark, Dataflow, Vertex AI Python/TensorFlow) necesite lecturas paralelas de alto rendimiento de un subconjunto de columnas/filas desde BigQuery, elige BigQuery Storage Read API.',
      distractors: {
        B: 'La API REST tradicional `tabledata.list` lee página a página de forma secuencial en JSON, generando un cuello de botella grave incompatible con cargas Spark de varios terabytes.',
        C: 'Pasar por una tabla temporal y `bq extract` reproduce exactamente la misma latencia de staging en GCS, doble I/O y complejidad operativa que se busca eliminar.',
        D: 'Duplicar 45 TB analíticos en Cloud Bigtable añade costes enormes de almacenamiento, cómputo y replicación para un problema que BigQuery Storage Read API resuelve de forma nativa.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 4: PREPARING AND USING DATA FOR ANALYSIS (exam1-35 to exam1-41 — 7 Questions)
  // =========================================================================
  {
    id: 'exam1-35',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Authorized Views', 'Authorized Datasets', 'IAM'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/authorized-views',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A fintech company stores raw payment transactions containing sensitive PII (`ssn`, `cardholder_name`, `email`) in a BigQuery dataset named `finance_raw`. Eighty regional business analysts need real-time access to daily aggregated revenue KPIs derived from `finance_raw`, but security policy strictly forbids granting analysts `roles/bigquery.dataViewer` on `finance_raw` or duplicating raw transaction data into extra physical tables. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Grant analysts `roles/bigquery.dataViewer` on `finance_raw` and hide the PII columns inside a Looker Studio report data source',
        },
        {
          label: 'B',
          text: 'Configure a BigQuery Scheduled Query every hour to materialize aggregated KPIs into a new physical table in `finance_reporting`',
        },
        {
          label: 'C',
          text: 'Create an aggregation view inside a separate `finance_reporting` dataset, grant analysts `roles/bigquery.dataViewer` on `finance_reporting` (and `roles/bigquery.jobUser` on their project), and register it as an Authorized View (or Authorized Dataset) on `finance_raw`',
        },
        {
          label: 'D',
          text: 'Create Row-Level Access Policies on `finance_raw` restricting rows to aggregated groups and grant analysts `roles/bigquery.dataViewer` on `finance_raw`',
        },
      ],
      explanation:
        'BigQuery Authorized Views (or Authorized Datasets when scaling across many views) let you share curated or aggregated query results from a source dataset without granting end users read permissions on the underlying source tables. Analysts receive `roles/bigquery.dataViewer` only on `finance_reporting` (plus `roles/bigquery.jobUser` to run queries), while `finance_raw` authorizes the view/dataset itself to read its tables—delivering real-time results with zero data duplication.',
      examTip:
        'Remember the exact 3-step IAM recipe for BigQuery Authorized Views: (1) Separate source & shared datasets, (2) Grant users `dataViewer` on the shared dataset + `jobUser` on their billing project, (3) Authorize the view/dataset inside the source dataset\'s ACL.',
      distractors: {
        A: 'Granting `roles/bigquery.dataViewer` on `finance_raw` violates the security mandate—analysts can immediately bypass Looker Studio and query `ssn` and `email` directly via BigQuery Studio or `bq` CLI.',
        B: 'Hourly scheduled materialization fails the real-time requirement (up to 60 minutes stale) and unnecessarily creates/maintains duplicate physical tables.',
        D: 'Row-Level Access Policies filter which rows are returned rather than producing aggregated projections or hiding PII columns, and granting `dataViewer` on `finance_raw` directly violates policy.',
      },
    },
    es: {
      question:
        'Una fintech almacena transacciones de pago crudas con PII sensible (`ssn`, `cardholder_name`, `email`) en un dataset de BigQuery llamado `finance_raw`. Ochenta analistas de negocio regionales necesitan acceso en tiempo real a KPIs diarios agregados de ingresos calculados a partir de `finance_raw`, pero la política de seguridad prohíbe estrictamente concederles `roles/bigquery.dataViewer` sobre `finance_raw` o duplicar datos en tablas físicas adicionales. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Conceder a los analistas `roles/bigquery.dataViewer` sobre `finance_raw` y ocultar las columnas PII dentro de la fuente de datos de un informe de Looker Studio',
        },
        {
          label: 'B',
          text: 'Configurar una BigQuery Scheduled Query cada hora para materializar los KPIs agregados en una nueva tabla física en `finance_reporting`',
        },
        {
          label: 'C',
          text: 'Crear una vista agregada en un dataset separado `finance_reporting`, conceder a los analistas `roles/bigquery.dataViewer` en `finance_reporting` (y `roles/bigquery.jobUser` en su proyecto) y registrarla como Authorized View (o Authorized Dataset) en `finance_raw`',
        },
        {
          label: 'D',
          text: 'Crear Row-Level Access Policies sobre `finance_raw` restringiendo filas y conceder `roles/bigquery.dataViewer` sobre `finance_raw` a los analistas',
        },
      ],
      explanation:
        'Las Authorized Views (o Authorized Datasets cuando existen muchas vistas) de BigQuery permiten compartir resultados curados o agregados de un dataset origen sin conceder a los usuarios finales permisos de lectura sobre las tablas subyacentes. Los analistas reciben `roles/bigquery.dataViewer` solo en `finance_reporting` (además de `roles/bigquery.jobUser` para ejecutar consultas), mientras `finance_raw` autoriza a la vista/dataset a leer sus tablas, ofreciendo datos en tiempo real sin duplicación.',
      examTip:
        'Memoriza la receta de 3 pasos para Authorized Views en BigQuery: (1) Datasets separados para origen y vista, (2) Dar a usuarios `dataViewer` en el dataset de la vista + `jobUser` en su proyecto, (3) Autorizar la vista/dataset en los permisos del dataset origen.',
      distractors: {
        A: 'Otorgar `roles/bigquery.dataViewer` sobre `finance_raw` incumple directamente la política de seguridad: los analistas podrían ignorar Looker Studio y consultar `ssn` y `email` desde BigQuery Studio o la CLI `bq`.',
        B: 'Una consulta programada cada hora incumple el acceso en tiempo real (hasta 60 minutos de desfase) y crea tablas físicas duplicadas innecesarias.',
        D: 'Las Row-Level Access Policies filtran filas pero no crean agregaciones ni ocultan columnas PII, y conceder `dataViewer` sobre `finance_raw` viola la restricción.',
      },
    },
  },
  {
    id: 'exam1-36',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Row-Level Security', 'IAM', 'SQL Governance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/row-level-security-intro',
    codeSnippet: `-- Table: sales.global_orders (order_id, region, customer_id, net_revenue)
CREATE OR REPLACE ROW ACCESS POLICY emea_region_filter
ON sales.global_orders
GRANT TO ('group:managers-emea@company.com')
FILTER USING (region = 'EMEA');

CREATE OR REPLACE ROW ACCESS POLICY apac_region_filter
ON sales.global_orders
GRANT TO ('group:managers-apac@company.com')
FILTER USING (region = 'APAC');

CREATE OR REPLACE ROW ACCESS POLICY global_exec_access
ON sales.global_orders
GRANT TO ('group:global-analytics-admins@company.com')
FILTER USING (TRUE);`,
    correctAnswers: ['B'],
    en: {
      question:
        'A global retailer consolidates all orders into a single BigQuery table `sales.global_orders` with a `region` column (`EMEA`, `APAC`, `AMER`). Regional managers belong to Google Groups (`managers-emea@company.com`, `managers-apac@company.com`) and run ad-hoc SQL queries directly against `sales.global_orders`. You must ensure each manager sees only rows for their assigned region with zero table duplication, while global analytics administrators continue seeing all rows. Which approach correctly enforces this requirement?',
      options: [
        {
          label: 'A',
          text: 'Create separate physical tables per region (`orders_emea`, `orders_apac`, `orders_amer`) and control access using dataset-level IAM roles',
        },
        {
          label: 'B',
          text: 'Define BigQuery Row-Level Access Policies (`CREATE ROW ACCESS POLICY`) per regional Google Group filtering on `region`, plus a `FILTER USING (TRUE)` policy for the global admin group (as shown in the snippet)',
        },
        {
          label: 'C',
          text: 'Attach a Dataplex Policy Tag with Dynamic Data Masking (`Default masking value`) to the `region` column for regional manager groups',
        },
        {
          label: 'D',
          text: 'Create only the `emea_region_filter` and `apac_region_filter` row access policies, relying on `roles/bigquery.admin` to let global administrators bypass row-level filters automatically',
        },
      ],
      explanation:
        'BigQuery Row-Level Access Policies (`CREATE ROW ACCESS POLICY`) enforce fine-grained row filtering natively at query time on a single table without duplicating data. A critical BigQuery security behavior: the moment ANY row-level access policy is created on a table, BigQuery switches to default-deny for all principals not matched by an explicit policy—even users with `roles/bigquery.dataViewer` or `roles/bigquery.admin`! Therefore, you must also include a `FILTER USING (TRUE)` policy for global administrators so they are not locked out of reading rows.',
      examTip:
        'Classic GCP PDE trap: once you add a single `ROW ACCESS POLICY` to a BigQuery table, ALL other users (including admins!) see 0 rows unless explicitly granted a `FILTER USING (TRUE)` policy.',
      distractors: {
        A: 'Splitting data into separate physical tables violates the zero-duplication requirement and breaks unified global reporting.',
        C: 'Column-level Policy Tags and Dynamic Data Masking obscure the value of the `region` column (e.g., replacing it with `NULL` or a hash), but still return all rows from other regions, leaking `net_revenue` numbers.',
        D: 'Even `roles/bigquery.admin` does NOT automatically bypass Row-Level Access Policies for query results—without an explicit `FILTER USING (TRUE)` policy, global administrators will see zero rows when querying `sales.global_orders`.',
      },
    },
    es: {
      question:
        'Un minorista global consolida todos sus pedidos en una única tabla de BigQuery `sales.global_orders` con una columna `region` (`EMEA`, `APAC`, `AMER`). Los gerentes regionales pertenecen a Google Groups (`managers-emea@company.com`, `managers-apac@company.com`) y ejecutan consultas SQL ad-hoc directamente sobre `sales.global_orders`. Debes garantizar que cada gerente vea únicamente las filas de su región sin duplicar tablas, mientras los administradores globales siguen viendo todas las filas. ¿Qué enfoque aplica correctamente este requisito?',
      options: [
        {
          label: 'A',
          text: 'Crear tablas físicas separadas por región (`orders_emea`, `orders_apac`, `orders_amer`) y controlar el acceso mediante roles IAM a nivel de dataset',
        },
        {
          label: 'B',
          text: 'Definir BigQuery Row-Level Access Policies (`CREATE ROW ACCESS POLICY`) por cada Google Group regional filtrando por `region`, además de una política `FILTER USING (TRUE)` para el grupo de administradores globales (como en el fragmento)',
        },
        {
          label: 'C',
          text: 'Adjuntar una Policy Tag de Dataplex con Dynamic Data Masking (`Default masking value`) en la columna `region` para los grupos de gerentes regionales',
        },
        {
          label: 'D',
          text: 'Crear únicamente las políticas `emea_region_filter` y `apac_region_filter`, confiando en que `roles/bigquery.admin` permite a los administradores globales omitir automáticamente los filtros por fila',
        },
      ],
      explanation:
        'Las BigQuery Row-Level Access Policies (`CREATE ROW ACCESS POLICY`) aplican filtrado fino de filas de forma nativa en tiempo de consulta sobre una sola tabla sin duplicar datos. Un detalle crucial de seguridad en BigQuery: en cuanto existe CUALQUIER política de acceso por fila en una tabla, se aplica denegación por defecto a todo usuario no cubierto por una política explícita—incluso a quienes tienen `roles/bigquery.dataViewer` o `roles/bigquery.admin`. Por ello es imprescindible añadir la política `FILTER USING (TRUE)` para los administradores globales.',
      examTip:
        'Trampa clásica del examen GCP PDE: al añadir una sola `ROW ACCESS POLICY` en BigQuery, el resto de usuarios (incluidos administradores) verán 0 filas salvo que cuenten explícitamente con una política `FILTER USING (TRUE)`.',
      distractors: {
        A: 'Separar los datos en múltiples tablas físicas incumple el requisito de cero duplicación y complica los informes globales unificados.',
        C: 'Las Policy Tags con Dynamic Data Masking enmascaran el valor de la columna `region`, pero siguen devolviendo todas las filas de las demás regiones, exponiendo la columna `net_revenue`.',
        D: 'Incluso `roles/bigquery.admin` NO omite automáticamente las Row-Level Access Policies al consultar datos; sin una política `FILTER USING (TRUE)`, los administradores globales recibirían cero filas.',
      },
    },
  },
  {
    id: 'exam1-37',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Looker', 'LookML', 'PDTs', 'Datagroups'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/looker/docs/derived-tables',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'An enterprise runs 200 Looker executive and operational dashboards backed by BigQuery (on-demand pricing). Most dashboards aggregate metrics from a complex 5-way join across 15 TB of fact and dimension tables. Underlying BigQuery tables are refreshed exactly once daily at 04:00 UTC by a Cloud Composer pipeline, yet every morning hundreds of users trigger identical full table scans across BigQuery, inflating query costs by $25,000/month. How should you optimize this in Looker?',
      options: [
        {
          label: 'A',
          text: 'Rely solely on BigQuery\'s default 24-hour query results cache without modifying the LookML project',
        },
        {
          label: 'B',
          text: 'Refactor the 5-way join into LookML Ephemeral Derived Tables so Looker optimizes the SQL CTE execution plan',
        },
        {
          label: 'C',
          text: 'Disable Looker query caching and raise the maximum concurrent connections on the BigQuery database connection',
        },
        {
          label: 'D',
          text: 'Define LookML Persistent Derived Tables (PDTs) for the expensive pre-joined aggregations, synchronized to the 04:00 UTC load via a LookML `datagroup` (`sql_trigger`) and applied with `persist_with` across Explores',
        },
      ],
      explanation:
        'LookML Persistent Derived Tables (PDTs) materialize complex multi-table joins and aggregations into scratch tables inside BigQuery so all 200 dashboards query the compact pre-computed result instead of re-scanning 15 TB repeatedly. Pairing PDTs and Explore caching (`persist_with`) with a `datagroup` using a `sql_trigger` (e.g., querying `MAX(load_timestamp)` from an ETL metadata table) ensures PDTs rebuild and caches invalidate precisely once after the 04:00 UTC pipeline finishes.',
      examTip:
        'Looker + BigQuery cost optimization pattern: Persistent Derived Tables (PDTs) + `datagroup` (`sql_trigger` + `max_cache_age`) + `persist_with` on Explores. Ephemeral Derived Tables are NOT persisted (they run live CTEs every time).',
      distractors: {
        A: 'BigQuery\'s default query cache is strictly per-user and requires byte-for-byte identical SQL text; different dashboard filters, Looker user attributes, or row-level contexts miss BigQuery\'s cache and trigger fresh 15 TB scans.',
        B: 'Ephemeral Derived Tables are not written to BigQuery—Looker compiles them as temporary CTEs/subqueries executed from scratch against the 15 TB source tables on every uncached dashboard request.',
        C: 'Disabling Looker caching and raising concurrency increases the number of redundant BigQuery full scans and drives monthly on-demand costs even higher.',
      },
    },
    es: {
      question:
        'Una empresa opera 200 dashboards ejecutivos y operacionales en Looker respaldados por BigQuery (tarifa on-demand). La mayoría de los dashboards agregan métricas a partir de un JOIN complejo de 5 tablas sobre 15 TB de hechos y dimensiones. Las tablas en BigQuery se actualizan exactamente una vez al día a las 04:00 UTC mediante un pipeline en Cloud Composer, pero cada mañana cientos de usuarios disparan escaneos completos redundantes que inflan la factura en $25,000/mes. ¿Cómo debes optimizarlo en Looker?',
      options: [
        {
          label: 'A',
          text: 'Confiar únicamente en la caché de resultados de 24 horas por defecto de BigQuery sin modificar el proyecto LookML',
        },
        {
          label: 'B',
          text: 'Refactorizar el JOIN de 5 tablas en Ephemeral Derived Tables de LookML para que Looker optimice el plan CTE de SQL',
        },
        {
          label: 'C',
          text: 'Deshabilitar la caché de consultas de Looker y aumentar el límite máximo de conexiones concurrentes hacia BigQuery',
        },
        {
          label: 'D',
          text: 'Definir Persistent Derived Tables (PDTs) en LookML para las agregaciones pre-unidas costosas, sincronizadas con la carga de las 04:00 UTC mediante un `datagroup` (`sql_trigger`) y aplicadas con `persist_with` en los Explores',
        },
      ],
      explanation:
        'Las Persistent Derived Tables (PDTs) de LookML materializan joins y agregaciones complejas en tablas temporales persistidas dentro de BigQuery, permitiendo que los 200 dashboards consulten resultados compactos en lugar de escanear 15 TB repetidamente. Vincular las PDTs y la caché de los Explores (`persist_with`) a un `datagroup` con `sql_trigger` (por ejemplo, consultando `MAX(load_timestamp)` de una tabla de control ETL) garantiza que se reconstruyan e invaliden exactamente tras finalizar la carga de las 04:00 UTC.',
      examTip:
        'Patrón de ahorro Looker + BigQuery: Persistent Derived Tables (PDTs) + `datagroup` (`sql_trigger` + `max_cache_age`) + `persist_with` en Explores. Las Ephemeral Derived Tables NO se persisten (ejecutan CTEs en vivo cada vez).',
      distractors: {
        A: 'La caché por defecto de BigQuery es por usuario y exige SQL idéntico carácter a carácter; distintos filtros de dashboard o atributos de usuario en Looker fallan la caché y disparan nuevos escaneos de 15 TB.',
        B: 'Las Ephemeral Derived Tables no se materializan en BigQuery: Looker las compila como CTEs/subconsultas ejecutadas en vivo contra los 15 TB en cada solicitud sin caché.',
        C: 'Deshabilitar la caché de Looker y aumentar la concurrencia multiplica el número de escaneos redundantes en BigQuery y dispara aún más el gasto mensual.',
      },
    },
  },
  {
    id: 'exam1-38',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery ML', 'ARIMA_PLUS', 'Time Series Forecasting', 'SQL'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-time-series',
    codeSnippet: `-- Historical daily sales table: retail.store_daily_sales
-- Columns: store_id (STRING), sale_date (DATE), daily_units (FLOAT64)
-- 500 distinct stores across the United States, 3 years of daily history`,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'A national retail chain wants to forecast daily unit demand for the next 30 days across all 500 U.S. stores directly inside BigQuery using SQL. The forecasting pipeline must automatically model per-store weekly and yearly seasonality, trend shifts, and U.S. public holiday spikes without exporting data or managing external ML infrastructure. Which TWO actions should you perform? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Create a single BigQuery ML `ARIMA_PLUS` model specifying `time_series_id_col = \'store_id\'`, `time_series_timestamp_col = \'sale_date\'`, `time_series_data_col = \'daily_units\'`, and `holiday_region = \'US\'`',
        },
        {
          label: 'B',
          text: 'Train a BigQuery ML `LINEAR_REG` model using `store_id` and `sale_date` as input features and `daily_units` as the label',
        },
        {
          label: 'C',
          text: 'Generate the 30-day predictions by calling `ML.PREDICT` and passing a table of future `(store_id, sale_date)` rows',
        },
        {
          label: 'D',
          text: 'Generate the 30-day multi-store demand forecast and prediction intervals by invoking `ML.FORECAST(MODEL retail.demand_model, STRUCT(30 AS horizon, 0.9 AS confidence_level))`',
        },
        {
          label: 'E',
          text: 'Use Cloud Composer to loop through all 500 stores and train 500 separate single-series `ARIMA_PLUS` models sequentially',
        },
      ],
      explanation:
        'BigQuery ML `ARIMA_PLUS` is Google Cloud\'s automated time-series forecasting pipeline that natively handles trend, multiple seasonalities, anomaly cleaning, and holiday effects (`holiday_region = \'US\'`). By setting `time_series_id_col = \'store_id\'`, a single `CREATE MODEL` statement trains independent models for all 500 stores in parallel (supporting up to 1,000,000 series in one model). Predictions for `ARIMA_PLUS` are then generated using `ML.FORECAST` with the desired `horizon` and `confidence_level`.',
      examTip:
        'BigQuery ML time-series checklist: `MODEL_TYPE = \'ARIMA_PLUS\'` + `time_series_id_col` (multi-series in ONE model) + `holiday_region` + evaluate with `ML.ARIMA_EVALUATE` / `ML.EVALUATE` + infer with `ML.FORECAST` (NOT `ML.PREDICT`!).',
      distractors: {
        B: '`LINEAR_REG` is a standard tabular regression model and lacks built-in autoregressive lag modeling, seasonal decomposition, and holiday calendar effects.',
        C: 'BigQuery ML time-series models (`ARIMA_PLUS`) do NOT use `ML.PREDICT` to project future values; you must call `ML.FORECAST` (or `ML.EXPLAIN_FORECAST`).',
        E: 'Orchestrating 500 separate `CREATE MODEL` jobs via Cloud Composer is unnecessary operational overhead because `ARIMA_PLUS` natively scales to hundreds of thousands of time series inside a single model via `time_series_id_col`.',
      },
    },
    es: {
      question:
        'Una cadena minorista nacional quiere pronosticar la demanda diaria de unidades para los próximos 30 días en sus 500 tiendas de Estados Unidos directamente en BigQuery usando SQL. El pipeline de pronóstico debe modelar automáticamente la estacionalidad semanal y anual por tienda, cambios de tendencia y picos en festivos de EE. UU. sin exportar datos ni gestionar infraestructura externa de ML. ¿Qué DOS acciones debes realizar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Crear un único modelo `ARIMA_PLUS` en BigQuery ML especificando `time_series_id_col = \'store_id\'`, `time_series_timestamp_col = \'sale_date\'`, `time_series_data_col = \'daily_units\'` y `holiday_region = \'US\'`',
        },
        {
          label: 'B',
          text: 'Entrenar un modelo `LINEAR_REG` de BigQuery ML utilizando `store_id` y `sale_date` como features de entrada y `daily_units` como etiqueta',
        },
        {
          label: 'C',
          text: 'Generar las predicciones de 30 días llamando a `ML.PREDICT` y pasando una tabla con filas futuras de `(store_id, sale_date)`',
        },
        {
          label: 'D',
          text: 'Generar el pronóstico de 30 días para todas las tiendas junto con sus intervalos de confianza invocando `ML.FORECAST(MODEL retail.demand_model, STRUCT(30 AS horizon, 0.9 AS confidence_level))`',
        },
        {
          label: 'E',
          text: 'Usar Cloud Composer para iterar por las 500 tiendas y entrenar 500 modelos `ARIMA_PLUS` individuales de forma secuencial',
        },
      ],
      explanation:
        'BigQuery ML `ARIMA_PLUS` es un pipeline automatizado de series temporales que modela de forma nativa tendencias, múltiples estacionalidades, anomalías y efectos de días festivos (`holiday_region = \'US\'`). Al configurar `time_series_id_col = \'store_id\'`, una sola sentencia `CREATE MODEL` entrena en paralelo las 500 series (soporta hasta 1,000,000 series por modelo). Las predicciones de `ARIMA_PLUS` se obtienen con `ML.FORECAST` indicando `horizon` y `confidence_level`.',
      examTip:
        'Checklist de series temporales en BigQuery ML: `MODEL_TYPE = \'ARIMA_PLUS\'` + `time_series_id_col` (múltiples series en UN modelo) + `holiday_region` + inferencia con `ML.FORECAST` (¡NO `ML.PREDICT`!).',
      distractors: {
        B: '`LINEAR_REG` es un modelo de regresión tabular estándar y carece de modelado autorregresivo, descomposición estacional automática y calendarios de festivos.',
        C: 'Los modelos de series temporales (`ARIMA_PLUS`) en BigQuery ML NO utilizan `ML.PREDICT` para proyectar el futuro; deben invocarse mediante `ML.FORECAST` (o `ML.EXPLAIN_FORECAST`).',
        E: 'Orquestar 500 trabajos separados de `CREATE MODEL` en Cloud Composer añade complejidad operativa innecesaria porque `ARIMA_PLUS` escala de forma nativa a cientos de miles de series en un único modelo mediante `time_series_id_col`.',
      },
    },
  },
  {
    id: 'exam1-39',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Remote Models', 'Vertex AI', 'ML.PREDICT'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-remote-model-https',
    codeSnippet: `CREATE OR REPLACE MODEL risk.pytorch_fraud_remote
  INPUT (tx_amount FLOAT64, merchant_cat STRING, velocity_1h INT64)
  OUTPUT (fraud_score FLOAT64)
REMOTE WITH CONNECTION \`prod-proj.us.vertex-ai-conn\`
OPTIONS (
  ENDPOINT = 'https://us-central1-aiplatform.googleapis.com/v1/projects/prod-proj/locations/us-central1/endpoints/8274910234'
);`,
    correctAnswers: ['C'],
    en: {
      question:
        'A bank\'s ML team trained a custom PyTorch graph-neural-network fraud model and deployed it to a Vertex AI Endpoint. Risk analysts now want to score millions of newly settled payment records directly inside their BigQuery SQL pipelines without exporting tables to Cloud Storage, rewriting the model in SQL, or building custom Python orchestration jobs. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Import the raw PyTorch `.pt` model checkpoint directly into BigQuery ML using `OPTIONS(MODEL_TYPE = \'TENSORFLOW\')`',
        },
        {
          label: 'B',
          text: 'Write a BigQuery JavaScript UDF that sends HTTPS POST JSON requests to the Vertex AI Endpoint for each transaction row',
        },
        {
          label: 'C',
          text: 'Register a BigQuery ML Remote Model pointing to the Vertex AI Endpoint via a Cloud Resource Connection (`REMOTE WITH CONNECTION`) and score transactions directly with `ML.PREDICT` in SQL',
        },
        {
          label: 'D',
          text: 'Export daily BigQuery partitions to GCS as JSONL, trigger a Dataflow pipeline to call the Vertex AI Endpoint, and reload scored records back into BigQuery',
        },
      ],
      explanation:
        'BigQuery ML Remote Models (`CREATE MODEL ... REMOTE WITH CONNECTION ... OPTIONS(ENDPOINT = ...)`) allow analysts to invoke custom models hosted on Vertex AI Endpoints (including PyTorch, custom containers, or GPU-accelerated models) directly from BigQuery SQL using `ML.PREDICT`. BigQuery automatically handles batching, retries, and authenticated calls through the Cloud Resource Connection service account without exporting data to GCS.',
      examTip:
        'Custom model already deployed on Vertex AI Endpoint + invoke directly from BigQuery SQL = BigQuery ML Remote Model (`REMOTE WITH CONNECTION` + `ENDPOINT`) + `ML.PREDICT`. (Remember: BigQuery JS/SQL UDFs cannot make external HTTP calls!)',
      distractors: {
        A: 'BigQuery ML natively imports TensorFlow SavedModel, ONNX, and XGBoost formats—not raw PyTorch `.pt` checkpoints via `MODEL_TYPE = \'TENSORFLOW\'`—and duplicating the model bypasses the managed Vertex AI serving infrastructure already in place.',
        B: 'BigQuery JavaScript UDFs run inside a strictly isolated sandbox with no external network or HTTP access; to call external HTTPS endpoints from BigQuery you must use Remote Functions or BigQuery ML Remote Models.',
        D: 'Exporting to GCS, maintaining a custom Dataflow job, and reloading into BigQuery violates the requirement to score directly inside SQL pipelines without data exports or custom orchestration.',
      },
    },
    es: {
      question:
        'El equipo de ML de un banco entrenó un modelo antifraude personalizado en PyTorch (red neuronal de grafos) y lo desplegó en un Vertex AI Endpoint. Los analistas de riesgo ahora necesitan puntuar millones de registros de pagos recién liquidados directamente dentro de sus pipelines SQL de BigQuery sin exportar tablas a Cloud Storage, reescribir el modelo en SQL ni construir orquestación personalizada en Python. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Importar el checkpoint `.pt` de PyTorch directamente en BigQuery ML usando `OPTIONS(MODEL_TYPE = \'TENSORFLOW\')`',
        },
        {
          label: 'B',
          text: 'Escribir una UDF en JavaScript de BigQuery que envíe peticiones HTTPS POST JSON al Vertex AI Endpoint por cada fila de transacción',
        },
        {
          label: 'C',
          text: 'Registrar un BigQuery ML Remote Model apuntando al Vertex AI Endpoint mediante una Cloud Resource Connection (`REMOTE WITH CONNECTION`) y puntuar transacciones directamente con `ML.PREDICT` en SQL',
        },
        {
          label: 'D',
          text: 'Exportar particiones diarias de BigQuery a GCS en formato JSONL, lanzar un pipeline de Dataflow que llame al Vertex AI Endpoint y recargar los resultados en BigQuery',
        },
      ],
      explanation:
        'Los BigQuery ML Remote Models (`CREATE MODEL ... REMOTE WITH CONNECTION ... OPTIONS(ENDPOINT = ...)`) permiten invocar modelos personalizados alojados en Vertex AI Endpoints (incluyendo PyTorch, contenedores personalizados o modelos sobre GPU) directamente desde BigQuery SQL mediante `ML.PREDICT`. BigQuery gestiona automáticamente el batching, reintentos y autenticación a través de la cuenta de servicio de la conexión sin exportar datos a GCS.',
      examTip:
        'Modelo personalizado desplegado en Vertex AI Endpoint + invocación directa desde BigQuery SQL = BigQuery ML Remote Model (`REMOTE WITH CONNECTION` + `ENDPOINT`) + `ML.PREDICT`. (Recuerda: las UDFs de JS en BigQuery no tienen acceso a red/HTTP.)',
      distractors: {
        A: 'BigQuery ML importa de forma nativa modelos TensorFlow SavedModel, ONNX y XGBoost, no checkpoints crudos `.pt` de PyTorch mediante `MODEL_TYPE = \'TENSORFLOW\'`.',
        B: 'Las UDFs en JavaScript de BigQuery se ejecutan en un sandbox aislado sin acceso a red externa ni llamadas HTTP; para invocar endpoints externos se requieren Remote Functions o BigQuery ML Remote Models.',
        D: 'Exportar a GCS, mantener un pipeline en Dataflow y volver a cargar en BigQuery incumple el requisito de puntuar directamente desde SQL sin exportaciones ni orquestación personalizada.',
      },
    },
  },
  {
    id: 'exam1-40',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Vector Search', 'Object Tables', 'RAG', 'ML.GENERATE_EMBEDDING'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/vector-search-intro',
    codeSnippet: `-- 1. Generate dense embeddings with a Vertex AI remote embedding model
CREATE TABLE legal.doc_embeddings AS
SELECT uri, content, ml_generate_embedding_result AS embedding
FROM ML.GENERATE_EMBEDDING(
  MODEL legal.vertex_text_embedding,
  TABLE legal.contract_chunks
);

-- 2. Build ANN vector index for scalable semantic retrieval
CREATE VECTOR INDEX contract_vec_idx
ON legal.doc_embeddings(embedding)
OPTIONS(index_type = 'IVF', distance_type = 'COSINE');`,
    correctAnswers: ['A'],
    en: {
      question:
        'A legal-tech enterprise stores 2 million unstructured PDF contracts in Cloud Storage alongside structured client metadata in BigQuery. They want to build a SQL-native semantic search and Retrieval-Augmented Generation (RAG) pipeline entirely within BigQuery that retrieves the top-10 semantically similar contract clauses in low latency without performing brute-force scans over all 2 million vectors on every query. Which BigQuery architecture should you implement?',
      options: [
        {
          label: 'A',
          text: 'Reference the GCS files using BigQuery Object Tables (with chunked text extraction), generate vector embeddings via `ML.GENERATE_EMBEDDING` using a Vertex AI remote embedding model, build a `CREATE VECTOR INDEX`, and query using `VECTOR_SEARCH`',
        },
        {
          label: 'B',
          text: 'Load the raw PDF binaries into a BigQuery `BYTES` column and execute `REGEXP_CONTAINS` queries with a BigQuery Search Index',
        },
        {
          label: 'C',
          text: 'Store vector embeddings as `ARRAY<FLOAT64>` in BigQuery and run exact `ML.DISTANCE(..., \'COSINE\')` ordered by distance on every query without creating an index',
        },
        {
          label: 'D',
          text: 'Replicate the embeddings and metadata into Cloud Spanner and use Spanner Full-Text Search tokens to match contract similarity',
        },
      ],
      explanation:
        'BigQuery natively supports end-to-end multimodal RAG and semantic search: Object Tables bring unstructured GCS objects (such as PDFs) into BigQuery governance, `ML.GENERATE_EMBEDDING` invokes Vertex AI embedding models (`text-embedding-*` or multimodal embeddings) in SQL, `CREATE VECTOR INDEX` (using `IVF` or `TreeAH`) builds an approximate nearest-neighbor (ANN) index, and `VECTOR_SEARCH` leverages that index for fast, scalable top-K semantic retrieval joined with structured BigQuery metadata.',
      examTip:
        'Modern GCP PDE GenAI/RAG stack in BigQuery: Unstructured GCS files -> BigQuery Object Tables -> `ML.GENERATE_EMBEDDING` (Vertex AI remote model) -> `CREATE VECTOR INDEX` -> `VECTOR_SEARCH` -> optional `ML.GENERATE_TEXT` (Gemini remote model).',
      distractors: {
        B: 'Storing raw PDF binary blobs in `BYTES` and running `REGEXP_CONTAINS` / Search Indexes only performs exact keyword/substring matching on text—not semantic vector similarity—and hits BigQuery row-size constraints.',
        C: 'Computing `ML.DISTANCE` across all 2 million embeddings on every query performs an exhaustive brute-force scan rather than indexed ANN retrieval, failing the scalability and low-latency requirements.',
        D: 'Full-Text Search matches lexical tokens/keywords rather than semantic vector embeddings, and replicating everything into Spanner violates the SQL-native BigQuery architecture requirement.',
      },
    },
    es: {
      question:
        'Una empresa legal-tech almacena 2 millones de contratos PDF no estructurados en Cloud Storage junto con metadatos estructurados de clientes en BigQuery. Desean construir un pipeline nativo en SQL de búsqueda semántica y RAG (Retrieval-Augmented Generation) íntegramente en BigQuery que recupere las 10 cláusulas más similares semánticamente con baja latencia, sin ejecutar escaneos de fuerza bruta sobre los 2 millones de vectores en cada consulta. ¿Qué arquitectura en BigQuery debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Referenciar los archivos de GCS con BigQuery Object Tables (con extracción de texto en fragmentos), generar embeddings vectoriales con `ML.GENERATE_EMBEDDING` usando un modelo remoto de Vertex AI, crear un `CREATE VECTOR INDEX` y consultar con `VECTOR_SEARCH`',
        },
        {
          label: 'B',
          text: 'Cargar los binarios PDF en una columna `BYTES` de BigQuery y ejecutar consultas `REGEXP_CONTAINS` apoyadas en un Search Index de BigQuery',
        },
        {
          label: 'C',
          text: 'Almacenar los embeddings como `ARRAY<FLOAT64>` en BigQuery y ejecutar `ML.DISTANCE(..., \'COSINE\')` exacto ordenado por distancia en cada consulta sin crear ningún índice',
        },
        {
          label: 'D',
          text: 'Replicar los embeddings y metadatos en Cloud Spanner y utilizar tokens de Full-Text Search de Spanner para encontrar contratos similares',
        },
      ],
      explanation:
        'BigQuery soporta de forma nativa pipelines completos de búsqueda semántica y RAG multimodal: las Object Tables incorporan archivos no estructurados de GCS bajo la gobernanza de BigQuery, `ML.GENERATE_EMBEDDING` invoca modelos de embeddings de Vertex AI desde SQL, `CREATE VECTOR INDEX` (`IVF` o `TreeAH`) construye un índice de vecinos más cercanos aproximados (ANN), y `VECTOR_SEARCH` aprovecha dicho índice para recuperaciones top-K rápidas y escalables unidas a metadatos estructurados.',
      examTip:
        'Stack moderno de GenAI/RAG en BigQuery para el examen PDE: archivos no estructurados en GCS -> BigQuery Object Tables -> `ML.GENERATE_EMBEDDING` -> `CREATE VECTOR INDEX` -> `VECTOR_SEARCH` -> (opcional) `ML.GENERATE_TEXT` con Gemini.',
      distractors: {
        B: 'Cargar binarios PDF en `BYTES` y usar `REGEXP_CONTAINS` o Search Index realiza búsquedas léxicas de palabras clave, no similitud semántica vectorial, y tropieza con límites de tamaño de fila.',
        C: 'Calcular `ML.DISTANCE` sobre los 2 millones de vectores en cada consulta ejecuta un escaneo exhaustivo de fuerza bruta que incumple el requisito de evitar escaneos completos y mantener baja latencia.',
        D: 'Full-Text Search busca coincidencias léxicas de tokens y no vectores semánticos densos, además de duplicar la arquitectura fuera de BigQuery.',
      },
    },
  },
  {
    id: 'exam1-41',
    examId: 'mock-1',
    domain: 4,
    subdomain: '4.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Omni', 'Multi-Cloud', 'AWS S3', 'Egress Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/omni-introduction',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A multinational retailer recently acquired a subsidiary that stores 80 TB of historical Parquet clickstream logs in Amazon S3 (`us-east-1`). Analysts using BigQuery on Google Cloud need to run exploratory SQL aggregations over the 80 TB S3 archive and combine only the small daily summary tables (~50 MB) with GCP BigQuery datasets. Finance strictly prohibits paying AWS cross-cloud egress fees to transfer the 80 TB of raw logs or maintaining duplicate raw copies in Cloud Storage. What should you recommend?',
      options: [
        {
          label: 'A',
          text: 'Use Storage Transfer Service to copy the 80 TB of Parquet files from Amazon S3 into a Cloud Storage bucket in `us-east4` and load them into BigQuery',
        },
        {
          label: 'B',
          text: 'Use BigQuery Omni in the `aws-us-east-1` location with an AWS connection and BigLake external tables to process the 80 TB in place on AWS, transferring only the small aggregated summary results to GCP',
        },
        {
          label: 'C',
          text: 'Create a standard BigQuery external table in the GCP `US` multi-region pointing directly to the `s3://` bucket URIs via IAM federation',
        },
        {
          label: 'D',
          text: 'Deploy a Cloud VPN tunnel to AWS and stream all 80 TB through a Dataflow pipeline into BigQuery before running aggregations',
        },
      ],
      explanation:
        'BigQuery Omni is a flexible, fully managed multi-cloud analytics solution powered by Anthos/GKE clusters running directly inside AWS and Azure regions. By creating BigLake external tables in the `aws-us-east-1` BigQuery Omni location, SQL compute runs locally next to the 80 TB S3 bucket—eliminating raw data movement and AWS egress charges—and only small aggregated results (~50 MB) can be transferred to GCP (e.g., via cross-cloud `CREATE TABLE AS SELECT` or export) for joining with GCP datasets.',
      examTip:
        'Query data stored in AWS S3 or Azure Blob Storage using BigQuery SQL WITHOUT paying raw cloud egress fees or copying raw data to GCP = BigQuery Omni (deployed in the matching `aws-*` or `azure-*` region).',
      distractors: {
        A: 'Copying 80 TB out of Amazon S3 with Storage Transfer Service incurs massive AWS data egress charges and duplicates raw storage in GCS, violating both constraints.',
        C: 'Standard GCP-region BigQuery datasets cannot directly query `s3://` URIs; querying S3 natively requires BigQuery Omni in the corresponding `aws-*` region.',
        D: 'Pulling 80 TB over Cloud VPN into Dataflow still incurs full AWS egress fees plus unnecessary streaming pipeline development and operational overhead.',
      },
    },
    es: {
      question:
        'Un minorista multinacional adquirió recientemente una filial que almacena 80 TB de logs históricos de clickstream en formato Parquet dentro de Amazon S3 (`us-east-1`). Los analistas que trabajan en BigQuery sobre Google Cloud necesitan ejecutar agregaciones SQL exploratorias sobre esos 80 TB en S3 y combinar únicamente tablas resumen diarias pequeñas (~50 MB) con datasets de BigQuery en GCP. Finanzas prohíbe pagar tarifas de salida (egress) de AWS por transferir los 80 TB crudos o duplicarlos en Cloud Storage. ¿Qué debes recomendar?',
      options: [
        {
          label: 'A',
          text: 'Usar Storage Transfer Service para copiar los 80 TB de archivos Parquet desde Amazon S3 a un bucket de Cloud Storage en `us-east4` y cargarlos en BigQuery',
        },
        {
          label: 'B',
          text: 'Usar BigQuery Omni en la ubicación `aws-us-east-1` con una conexión AWS y tablas externas BigLake para procesar los 80 TB in situ en AWS, transfiriendo a GCP únicamente los pequeños resúmenes agregados',
        },
        {
          label: 'C',
          text: 'Crear una tabla externa estándar de BigQuery en la multirregión `US` de GCP apuntando directamente a las URIs `s3://` mediante federación IAM',
        },
        {
          label: 'D',
          text: 'Desplegar un túnel Cloud VPN hacia AWS y transferir los 80 TB mediante un pipeline de Dataflow hacia BigQuery antes de ejecutar agregaciones',
        },
      ],
      explanation:
        'BigQuery Omni es una solución gestionada de analítica multicloud que ejecuta el motor de cómputo de BigQuery directamente dentro de regiones de AWS y Azure. Al crear tablas externas BigLake en la ubicación `aws-us-east-1` de BigQuery Omni, el procesamiento SQL ocurre junto al bucket S3 sin mover ni pagar egress por los 80 TB crudos; solo los pequeños resultados agregados (~50 MB) se transfieren a GCP para cruzarse con los datasets locales.',
      examTip:
        'Consultar datos en AWS S3 o Azure Blob Storage con SQL de BigQuery SIN pagar egress por los datos crudos ni replicarlos a GCP = BigQuery Omni en la ubicación `aws-*` o `azure-*` correspondiente.',
      distractors: {
        A: 'Copiar 80 TB desde Amazon S3 con Storage Transfer Service genera elevados cargos de egress de AWS y duplica el almacenamiento crudo en GCS, incumpliendo ambas restricciones.',
        C: 'Las regiones estándar de BigQuery en GCP no pueden consultar directamente URIs `s3://`; se requiere obligatoriamente BigQuery Omni en la región AWS correspondiente.',
        D: 'Extraer 80 TB por Cloud VPN hacia Dataflow sigue pagando egress de AWS y añade complejidad operativa innecesaria de pipelines.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 5: MAINTAINING AND AUTOMATING DATA WORKLOADS (exam1-42 to exam1-50 — 9 Questions)
  // =========================================================================
  {
    id: 'exam1-42',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Editions', 'Enterprise Plus', 'Autoscaling Slots', 'CMEK'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/editions-intro',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A healthcare enterprise runs continuous BI reporting in BigQuery that steadily consumes 400 slots every day, plus unpredictable quarter-end regulatory reporting spikes that temporarily surge up to 1,600 slots for 48 hours. Compliance policies strictly require Customer-Managed Encryption Keys (CMEK), HIPAA/FedRAMP-grade controls, and Managed Disaster Recovery (automated cross-region failover). You want predictable baseline cost savings without overprovisioning 1,600 static slots year-round. Which BigQuery pricing model should you choose?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Standard Edition with an autoscaling reservation configured up to 1,600 max slots',
        },
        {
          label: 'B',
          text: 'BigQuery Enterprise Edition with a 1-year commitment of 400 baseline slots and autoscaling up to 1,600 max slots',
        },
        {
          label: 'C',
          text: 'BigQuery On-Demand (per-TiB) pricing exclusively across all reporting and regulatory projects',
        },
        {
          label: 'D',
          text: 'BigQuery Enterprise Plus Edition with a 1-year or 3-year commitment for 400 baseline slots and reservation autoscaling configured up to 1,600 max slots',
        },
      ],
      explanation:
        'BigQuery Editions separate compute features into three tiers: Standard, Enterprise, and Enterprise Plus. Only Enterprise Plus Edition includes Managed Disaster Recovery (managed cross-region dataset replication and failover) alongside CMEK and advanced compliance controls (FedRAMP/ITAR/HIPAA). Purchasing a 1-year or 3-year commitment for the steady 400 baseline slots locks in discounted pricing (20% or 40% off), while reservation autoscaling dynamically adds up to 1,200 burst slots (total 1,600) only during the 48-hour quarter-end spikes.',
      examTip:
        'Memorize BigQuery Editions differentiators: Standard = basic autoscaling (max 1,600 slots, NO commitments, NO CMEK, NO BI Engine, NO row/column security). Enterprise = commitments + CMEK + BI Engine + row/column security + BQML. Enterprise Plus = everything in Enterprise + CMEK + Managed Disaster Recovery + FedRAMP/highest compliance.',
      distractors: {
        A: 'BigQuery Standard Edition does NOT support CMEK, Managed Disaster Recovery, or 1/3-year baseline slot commitments.',
        B: 'BigQuery Enterprise Edition supports CMEK and baseline commitments, but Managed Disaster Recovery (automated cross-region DR) is exclusive to Enterprise Plus Edition.',
        C: 'On-Demand pricing does not provide dedicated baseline capacity reservations or Enterprise Plus Managed Disaster Recovery capabilities.',
      },
    },
    es: {
      question:
        'Una empresa del sector salud ejecuta informes BI continuos en BigQuery que consumen de forma estable 400 slots diarios, además de picos impredecibles al cierre trimestral regulatorio que escalan hasta 1,600 slots durante 48 horas. Las políticas de cumplimiento exigen estrictamente Customer-Managed Encryption Keys (CMEK), controles de nivel HIPAA/FedRAMP y Managed Disaster Recovery (failover multirregional gestionado). Deseas ahorrar en la capacidad base sin aprovisionar 1,600 slots fijos todo el año. ¿Qué modelo de precios de BigQuery debes elegir?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Standard Edition con una reserva de autoscaling configurada hasta un máximo de 1,600 slots',
        },
        {
          label: 'B',
          text: 'BigQuery Enterprise Edition con un compromiso de 1 año de 400 slots base y autoscaling hasta 1,600 slots máximos',
        },
        {
          label: 'C',
          text: 'Precios On-Demand (por TiB procesado) de BigQuery exclusivamente en todos los proyectos de reporting y cumplimiento',
        },
        {
          label: 'D',
          text: 'BigQuery Enterprise Plus Edition con un compromiso de 1 o 3 años para los 400 slots base y autoscaling de reserva configurado hasta 1,600 slots máximos',
        },
      ],
      explanation:
        'Las BigQuery Editions dividen sus capacidades en tres niveles: Standard, Enterprise y Enterprise Plus. Únicamente Enterprise Plus incluye Managed Disaster Recovery (replicación y failover gestionado entre regiones) junto con CMEK y los niveles más altos de cumplimiento regulatorio. Contratar un compromiso de 1 o 3 años para los 400 slots base garantiza descuentos (20% o 40%), mientras el autoscaling añade dinámicamente hasta 1,200 slots adicionales (1,600 totales) solo durante las 48 horas de pico trimestral.',
      examTip:
        'Diferenciadores clave de BigQuery Editions: Standard = autoscaling básico (máx. 1,600 slots, SIN compromisos, SIN CMEK, SIN seguridad por fila/columna). Enterprise = compromisos + CMEK + BI Engine + seguridad fila/columna + BQML. Enterprise Plus = todo lo anterior + Managed Disaster Recovery + máximo cumplimiento (FedRAMP).',
      distractors: {
        A: 'BigQuery Standard Edition NO soporta CMEK, ni Managed Disaster Recovery ni compromisos de 1 o 3 años para slots base.',
        B: 'BigQuery Enterprise Edition soporta CMEK y compromisos, pero Managed Disaster Recovery es exclusivo de Enterprise Plus Edition.',
        C: 'El modelo On-Demand no ofrece reservas garantizadas de capacidad base ni las capacidades de Managed Disaster Recovery de Enterprise Plus.',
      },
    },
  },
  {
    id: 'exam1-43',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'INFORMATION_SCHEMA', 'Cost Attribution', 'FinOps'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/information-schema-jobs',
    codeSnippet: `SELECT
  user_email,
  COUNT(*) AS query_count,
  ROUND(SUM(total_bytes_billed) / POW(1024, 4), 2) AS total_tib_billed,
  SUM(total_slot_ms) AS total_slot_ms
FROM \`region-us\`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
  AND job_type = 'QUERY'
  AND state = 'DONE'
GROUP BY user_email
ORDER BY total_tib_billed DESC
LIMIT 10;`,
    correctAnswers: ['B'],
    en: {
      question:
        'Your analytics project\'s BigQuery on-demand bill in the `us` multi-region doubled over the last 30 days. You need to immediately identify the top 10 users responsible for the highest `total_bytes_billed` and `total_slot_ms` across all queries in that project using a single SQL query—without having previously configured any external log sinks. Which view should you query?',
      options: [
        {
          label: 'A',
          text: 'Query `region-us.INFORMATION_SCHEMA.JOBS_BY_USER` grouped by `user_email` over the last 30 days',
        },
        {
          label: 'B',
          text: 'Query `region-us.INFORMATION_SCHEMA.JOBS_BY_PROJECT` filtered by `creation_time` (last 30 days) and `job_type = \'QUERY\'`, aggregating `SUM(total_bytes_billed)` and `SUM(total_slot_ms)` by `user_email` (as shown in the snippet)',
        },
        {
          label: 'C',
          text: 'Query `region-us.INFORMATION_SCHEMA.TABLE_STORAGE` ordered by `active_logical_bytes` to find the most expensive user queries',
        },
        {
          label: 'D',
          text: 'Query the Cloud Billing Export table in BigQuery and group by `user_email` and `total_slot_ms`',
        },
      ],
      explanation:
        'BigQuery\'s `INFORMATION_SCHEMA.JOBS_BY_PROJECT` view retains 180 days of near-real-time job execution metadata automatically—requiring zero pre-configured log sinks. Qualifying the view with the region (`region-us`), filtering on `creation_time` (partitioned column) and `job_type = \'QUERY\'`, and aggregating `total_bytes_billed` and `total_slot_ms` by `user_email` immediately pinpoints the top 10 costliest users and queries.',
      examTip:
        'Know the `INFORMATION_SCHEMA.JOBS_*` scope hierarchy: `JOBS_BY_USER` (only YOUR jobs) < `JOBS_BY_PROJECT` (all users in ONE project) < `JOBS_BY_FOLDER` / `JOBS_BY_ORGANIZATION` (all projects across a folder/org). Always specify the region qualifier (`region-us`, `region-eu`, etc.)!',
      distractors: {
        A: '`INFORMATION_SCHEMA.JOBS_BY_USER` only returns jobs submitted by the currently authenticated caller, so it cannot identify or rank other users across the project.',
        C: '`INFORMATION_SCHEMA.TABLE_STORAGE` exposes storage footprint metrics (logical/physical bytes, time-travel bytes) per table—it contains no query execution costs, `total_slot_ms`, or `user_email` attribution.',
        D: 'Cloud Billing Export provides SKU-level financial cost by project and resource labels, not per-user SQL execution telemetry such as `user_email`, `total_bytes_billed` per query, or `total_slot_ms`.',
      },
    },
    es: {
      question:
        'La factura on-demand de BigQuery de tu proyecto analítico en la multirregión `us` se duplicó en los últimos 30 días. Necesitas identificar de inmediato a los 10 usuarios responsables del mayor `total_bytes_billed` y `total_slot_ms` en todas las consultas del proyecto mediante una única consulta SQL, sin haber configurado previamente ningún sink externo de logs. ¿Qué vista debes consultar?',
      options: [
        {
          label: 'A',
          text: 'Consultar `region-us.INFORMATION_SCHEMA.JOBS_BY_USER` agrupando por `user_email` durante los últimos 30 días',
        },
        {
          label: 'B',
          text: 'Consultar `region-us.INFORMATION_SCHEMA.JOBS_BY_PROJECT` filtrando por `creation_time` (últimos 30 días) y `job_type = \'QUERY\'`, agregando `SUM(total_bytes_billed)` y `SUM(total_slot_ms)` por `user_email` (como en el fragmento)',
        },
        {
          label: 'C',
          text: 'Consultar `region-us.INFORMATION_SCHEMA.TABLE_STORAGE` ordenando por `active_logical_bytes` para identificar las consultas más costosas por usuario',
        },
        {
          label: 'D',
          text: 'Consultar la tabla de Cloud Billing Export en BigQuery agrupando por `user_email` y `total_slot_ms`',
        },
      ],
      explanation:
        'La vista `INFORMATION_SCHEMA.JOBS_BY_PROJECT` de BigQuery conserva automáticamente 180 días de metadatos de ejecución de trabajos en tiempo casi real sin requerir sinks previos de logs. Calificar la vista con la región (`region-us`), filtrar por `creation_time` y `job_type = \'QUERY\'`, y agregar `total_bytes_billed` y `total_slot_ms` por `user_email` identifica al instante a los 10 usuarios más costosos.',
      examTip:
        'Domina la jerarquía de `INFORMATION_SCHEMA.JOBS_*`: `JOBS_BY_USER` (solo TUS trabajos) < `JOBS_BY_PROJECT` (todos los usuarios de UN proyecto) < `JOBS_BY_FOLDER` / `JOBS_BY_ORGANIZATION` (toda una carpeta u organización). Incluye siempre el calificador regional (`region-us`, `region-eu`, etc.).',
      distractors: {
        A: '`INFORMATION_SCHEMA.JOBS_BY_USER` solo devuelve los trabajos ejecutados por el usuario que lanza la consulta, por lo que no puede auditar ni clasificar al resto de usuarios del proyecto.',
        C: '`INFORMATION_SCHEMA.TABLE_STORAGE` muestra métricas de volumen almacenado por tabla (bytes lógicos/físicos y time-travel), pero no contiene costes de consulta, `total_slot_ms` ni atribución por `user_email`.',
        D: 'Cloud Billing Export registra costes financieros por SKU, proyecto y etiquetas, no telemetría SQL individual por `user_email` ni `total_slot_ms` por consulta.',
      },
    },
  },
  {
    id: 'exam1-44',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Composer', 'Apache Airflow', 'Deferrable Operators', 'DAG Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/composer/docs/composer-2/optimize-environment-performance',
    codeSnippet: `# Problematic Airflow DAG currently deployed to Cloud Composer 2
from airflow import DAG
from google.cloud import bigquery
from airflow.providers.google.cloud.sensors.gcs import GCSObjectExistenceSensor

# Top-level API call executed on EVERY scheduler parse cycle!
client = bigquery.Client()
partners = [row.id for row in client.query("SELECT id FROM cfg.active_partners")]

with DAG("partner_ingest", schedule="@hourly", ...) as dag:
    for p in partners:
        wait = GCSObjectExistenceSensor(
            task_id=f"wait_{p}", bucket="partner-drop",
            object=f"{p}/daily.parquet", mode="poke", timeout=21600
        )`,
    correctAnswers: ['A'],
    en: {
      question:
        'Your Cloud Composer 2 environment suffers from constant Airflow Scheduler CPU spikes, frequent `DagBag import timeout` errors, and worker pool exhaustion that starves downstream ETL tasks. Inspecting the DAG codebase reveals the pattern in the snippet: top-level Python code queries BigQuery to dynamically generate tasks for 40 partners, and each partner\'s `GCSObjectExistenceSensor` runs in default `mode="poke"` for up to 6 hours waiting for files. What is the best remediation?',
      options: [
        {
          label: 'A',
          text: 'Eliminate top-level BigQuery API calls from DAG parsing (move dynamic lookup into task execution / dynamic task mapping or a periodically refreshed Airflow Variable/JSON file) and convert the sensors to `deferrable=True` (or `mode="reschedule"`) so worker slots are released while waiting',
        },
        {
          label: 'B',
          text: 'Keep the DAG code unchanged, raise `dag_file_processor_timeout` to 300 seconds, and triple the number of Airflow Scheduler replicas',
        },
        {
          label: 'C',
          text: 'Reduce `poke_interval` on all 40 sensors to 5 seconds so files are detected faster, and increase Celery worker concurrency',
        },
        {
          label: 'D',
          text: 'Replace `bigquery.Client()` with `BigQueryHook().get_records()` at the top level of the DAG file so Airflow reuses its internal connection pool during parsing',
        },
      ],
      explanation:
        'Airflow\'s DAG processor parses every Python file in the `dags/` bucket every ~30 seconds. Running external BigQuery API calls at the module top level blocks parsing, overloads the Scheduler CPU, and triggers `DagBag import timeout` failures. Moving lookups into runtime tasks (using Dynamic Task Mapping `.expand()`) or reading a lightweight cached config file keeps DAG parsing sub-second. Simultaneously, switching long-running sensors from `mode="poke"` (which occupies a Celery worker slot continuously for 6 hours) to `deferrable=True` (offloading async waiting to the lightweight Triggerer) or `mode="reschedule"` frees all 40 worker slots immediately.',
      examTip:
        'Cloud Composer / Airflow Golden Rules: (1) NEVER make network/DB/BigQuery/GCS API calls in top-level DAG code; (2) NEVER use `mode="poke"` for long-waiting sensors—use `deferrable=True` (Triggerer) or `mode="reschedule"`.',
      distractors: {
        B: 'Raising timeouts and adding schedulers masks the symptom at high cost while still hammering BigQuery every 30 seconds during DAG parsing and keeping 40 worker slots locked by `poke` sensors.',
        C: 'Lowering `poke_interval` increases GCS API polling load and does nothing to free occupied worker slots because `mode="poke"` holds the worker slot for the entire wait duration.',
        D: 'Calling `BigQueryHook().get_records()` at module top level is still a blocking external API call during every DAG parse cycle and causes the exact same scheduler overload and timeouts.',
      },
    },
    es: {
      question:
        'Tu entorno de Cloud Composer 2 sufre picos constantes de CPU en el Scheduler de Airflow, errores frecuentes `DagBag import timeout` y agotamiento de slots de workers que bloquean tareas ETL posteriores. Al inspeccionar el código DAG se detecta el patrón del fragmento: código Python de nivel superior consulta BigQuery para generar tareas dinámicamente para 40 socios, y cada `GCSObjectExistenceSensor` corre en `mode="poke"` por defecto hasta 6 horas esperando archivos. ¿Cuál es la mejor remediación?',
      options: [
        {
          label: 'A',
          text: 'Eliminar las llamadas API a BigQuery del código de nivel superior del DAG (mover la consulta a tiempo de ejecución / dynamic task mapping o a un archivo JSON/Variable de Airflow actualizado periódicamente) y cambiar los sensores a `deferrable=True` (o `mode="reschedule"`) para liberar los slots de workers durante la espera',
        },
        {
          label: 'B',
          text: 'Mantener el código DAG sin cambios, aumentar `dag_file_processor_timeout` a 300 segundos y triplicar el número de réplicas del Scheduler de Airflow',
        },
        {
          label: 'C',
          text: 'Reducir `poke_interval` en los 40 sensores a 5 segundos para detectar archivos antes y aumentar la concurrencia de workers Celery',
        },
        {
          label: 'D',
          text: 'Reemplazar `bigquery.Client()` por `BigQueryHook().get_records()` en el nivel superior del archivo DAG para reutilizar el pool interno de conexiones de Airflow durante el parseo',
        },
      ],
      explanation:
        'El procesador de DAGs de Airflow parsea cada archivo Python en `dags/` cada ~30 segundos. Ejecutar consultas externas a BigQuery en el nivel superior bloquea el parseo, satura la CPU del Scheduler y provoca `DagBag import timeout`. Mover la lectura a tareas en tiempo de ejecución (con Dynamic Task Mapping) o leer una configuración cacheada mantiene el parseo en milisegundos. Además, cambiar los sensores largos de `mode="poke"` (que retiene un slot de worker ocupado durante 6 horas) a `deferrable=True` (delegando la espera asíncrona al Triggerer) o `mode="reschedule"` libera inmediatamente los 40 slots de workers.',
      examTip:
        'Reglas de oro de Cloud Composer / Airflow: (1) NUNCA hagas llamadas de red/BD/BigQuery/GCS en código top-level del DAG; (2) NUNCA uses `mode="poke"` en sensores de espera larga—usa `deferrable=True` (Triggerer) o `mode="reschedule"`.',
      distractors: {
        B: 'Aumentar timeouts y añadir schedulers solo enmascara el síntoma a mayor coste mientras sigue bombardeando BigQuery cada 30 segundos y dejando 40 slots de workers bloqueados por `poke`.',
        C: 'Reducir `poke_interval` incrementa el tráfico API contra GCS y no libera ningún slot de worker porque `mode="poke"` mantiene el slot ocupado durante toda la espera.',
        D: 'Llamar a `BigQueryHook().get_records()` en el nivel superior del DAG sigue siendo una llamada externa bloqueante en cada ciclo de parseo y produce exactamente el mismo colapso del Scheduler.',
      },
    },
  },
  {
    id: 'exam1-45',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Reservations', 'Workload Isolation', 'Slots'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reservations-workload-management',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'Your company currently runs both mission-critical executive BI dashboards (requiring <5 second latency) and exploratory data science ad-hoc SQL queries inside a single 1,000-slot BigQuery Enterprise reservation. Whenever data scientists launch massive unoptimized cross-joins, executive dashboards queue for over 90 seconds and breach their SLA. You must guarantee dedicated compute capacity for BI dashboards while capping ad-hoc workloads so they can never starve BI queries. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Keep the single 1,000-slot reservation and configure a low `maximum_bytes_billed` limit on all queries across the organization',
        },
        {
          label: 'B',
          text: 'Keep the single 1,000-slot reservation and rely on BigQuery\'s built-in Fair Scheduling algorithm to balance BI and ad-hoc slots automatically',
        },
        {
          label: 'C',
          text: 'Create separate BigQuery Reservations: assign BI projects to a dedicated `bi-prod` reservation with guaranteed baseline slots (and autoscaling), and assign data science projects to a separate `ds-adhoc` reservation with a capped max slot ceiling (and optional idle slot sharing only when BI is idle)',
        },
        {
          label: 'D',
          text: 'Instruct data scientists to submit all exploratory queries using `BATCH` priority inside the same 1,000-slot reservation',
        },
      ],
      explanation:
        'BigQuery Reservations are the primary mechanism for workload isolation. By separating executive BI projects into a dedicated `bi-prod` reservation (with guaranteed baseline slots) and assigning data science projects to a capped `ds-adhoc` reservation, BI dashboards always have immediate access to their baseline slots. Even if idle slot sharing is enabled (`ignore_idle_slots = FALSE`), BigQuery immediately preempts borrowed idle slots back to `bi-prod` the instant BI queries arrive—preventing ad-hoc starvation.',
      examTip:
        'Workload isolation in BigQuery (protecting Prod BI / ETL from noisy Ad-Hoc queries) ALWAYS means separate BigQuery Reservations assigned at the project/folder level with distinct baseline/max-slot boundaries.',
      distractors: {
        A: '`maximum_bytes_billed` fails queries that scan too many bytes rather than isolating CPU slots; CPU-intensive queries (e.g., cross-joins or heavy regex on small tables) consume hundreds of slots while scanning few bytes and still starve BI.',
        B: 'BigQuery already uses fair scheduling within a reservation—it divides slots equally among concurrent jobs, which still cuts executive BI slot capacity dramatically during heavy ad-hoc bursts and causes SLA misses.',
        D: '`BATCH` priority queues queries during idle periods, which gives data scientists unpredictable wait times when they need interactive exploration, and still fails to enforce clean slot governance boundaries across teams.',
      },
    },
    es: {
      question:
        'Tu empresa ejecuta actualmente tanto dashboards BI ejecutivos críticos (con SLA <5 segundos) como consultas SQL ad-hoc exploratorias de ciencia de datos dentro de una única reserva BigQuery Enterprise de 1,000 slots. Cada vez que los científicos de datos lanzan cross-joins masivos sin optimizar, los dashboards ejecutivos se encolan más de 90 segundos e incumplen su SLA. Debes garantizar capacidad de cómputo dedicada para BI y limitar las cargas ad-hoc para que nunca ahoguen a BI. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Mantener la reserva única de 1,000 slots y configurar un límite bajo de `maximum_bytes_billed` para todas las consultas de la organización',
        },
        {
          label: 'B',
          text: 'Mantener la reserva única de 1,000 slots y confiar en el algoritmo integrado de Fair Scheduling de BigQuery para equilibrar automáticamente BI y ad-hoc',
        },
        {
          label: 'C',
          text: 'Crear BigQuery Reservations separadas: asignar los proyectos BI a una reserva dedicada `bi-prod` con slots base garantizados (y autoscaling), y asignar los proyectos de ciencia de datos a una reserva separada `ds-adhoc` con un techo máximo de slots (y compartición de slots inactivos controlada)',
        },
        {
          label: 'D',
          text: 'Pedir a los científicos de datos que envíen todas sus consultas exploratorias con prioridad `BATCH` dentro de la misma reserva de 1,000 slots',
        },
      ],
      explanation:
        'Las BigQuery Reservations son el mecanismo principal de aislamiento de cargas de trabajo. Al separar los proyectos de BI en una reserva `bi-prod` con slots base garantizados y los proyectos de ciencia de datos en una reserva `ds-adhoc` con tope máximo, los dashboards BI siempre disponen inmediatamente de su capacidad. Incluso si se habilita la compartición de slots inactivos (`ignore_idle_slots = FALSE`), BigQuery recupera instantáneamente los slots prestados en cuanto llegan consultas de `bi-prod`.',
      examTip:
        'Aislamiento de cargas en BigQuery (proteger BI/ETL de producción frente a consultas ad-hoc ruidosas) = SIEMPRE crear BigQuery Reservations separadas asignadas por proyecto/carpeta con límites independientes de slots base y máximos.',
      distractors: {
        A: '`maximum_bytes_billed` cancela consultas por bytes escaneados, no aísla slots de CPU; un cross-join o regex complejo sobre tablas pequeñas consume cientos de slots escaneando pocos bytes y sigue degradando BI.',
        B: 'BigQuery ya aplica fair scheduling dentro de una reserva, repartiendo slots entre trabajos concurrentes, lo que sigue reduciendo drásticamente los slots de BI durante ráfagas ad-hoc e incumple el SLA de 5 segundos.',
        D: 'La prioridad `BATCH` pospone consultas hasta que haya recursos libres sin establecer límites claros de gobernanza ni garantizar interactividad acotada para los científicos de datos.',
      },
    },
  },
  {
    id: 'exam1-46',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Autoscaling', 'CPU Ceiling', 'Storage Utilization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/autoscaling',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'An AdTech real-time bidding engine runs on a single-cluster SSD Cloud Bigtable instance storing 12 TB of user bidding profiles. Traffic swings by 5x between peak weekday business hours and quiet weekends. You want to automatically reduce weekend compute costs while keeping p99 read latency under 10 ms and strictly respecting Google Cloud\'s recommended CPU and per-node storage utilization limits. How should you configure scaling?',
      options: [
        {
          label: 'A',
          text: 'Enable Cloud Bigtable Autoscaling with a CPU utilization target of 90% to maximize node packing and minimize node count',
        },
        {
          label: 'B',
          text: 'Deploy a Cloud Scheduler job every Friday night to manually scale the cluster down to 1 node and scale back up on Monday morning',
        },
        {
          label: 'C',
          text: 'Add two additional replicated clusters with fixed peak node counts and enable multi-cluster routing',
        },
        {
          label: 'D',
          text: 'Enable Cloud Bigtable Autoscaling with a CPU utilization target <= 70% (e.g., 60% for burst headroom), a storage utilization target (e.g., 2,560 GiB/node for SSD), and appropriate `min_nodes` / `max_nodes` bounds',
        },
      ],
      explanation:
        'Cloud Bigtable Autoscaling dynamically adds and removes nodes based on both CPU utilization and storage utilization targets. For a single-cluster instance, Google recommends keeping CPU utilization at or below 70% (setting an autoscaling target around 60%–65% provides headroom while new nodes spin up during traffic spikes). Crucially, configuring the storage utilization target (default 2,560 GiB/node on SSD) prevents Bigtable from scaling down below the minimum nodes required to hold the 12 TB dataset (~5+ nodes) without degrading SSD read performance.',
      examTip:
        'Know Cloud Bigtable recommended CPU thresholds: Single-cluster routing <= 70% CPU; Multi-cluster routing (for failover headroom) <= 50%–60% (never >70% average). Always respect per-node SSD storage limits (2.5 TB recommended target, 5 TB hard max)!',
      distractors: {
        A: 'A 90% CPU target exceeds Google\'s 70% recommended ceiling for single-cluster routing, leaving zero headroom for burst traffic or background compactions and causing severe p99 latency spikes.',
        B: 'Scaling a 12 TB SSD dataset down to 1 node is impossible/catastrophic—each SSD node has a hard maximum storage limit of 5 TB (and 2.5 TB recommended target), so 12 TB requires at least 5 nodes even with zero traffic.',
        C: 'Adding two more fixed peak-sized clusters triples compute and storage costs, completely defeating the goal of reducing weekend compute spend.',
      },
    },
    es: {
      question:
        'Un motor de pujas en tiempo real de AdTech funciona sobre una instancia Cloud Bigtable SSD de un solo clúster que almacena 12 TB de perfiles de usuario. El tráfico varía en un factor de 5x entre las horas pico laborales y los fines de semana tranquilos. Quieres reducir automáticamente el coste de cómputo en fines de semana manteniendo la latencia p99 por debajo de 10 ms y respetando estrictamente los límites recomendados de CPU y almacenamiento por nodo de Google Cloud. ¿Cómo debes configurar el escalado?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Cloud Bigtable Autoscaling con un objetivo de utilización de CPU del 90% para maximizar la densidad y minimizar nodos',
        },
        {
          label: 'B',
          text: 'Desplegar un job de Cloud Scheduler cada viernes por la noche para reducir manualmente el clúster a 1 nodo y volver a escalarlo el lunes por la mañana',
        },
        {
          label: 'C',
          text: 'Añadir dos clústeres replicados adicionales con conteo fijo de nodos de pico y habilitar enrutamiento multiclúster',
        },
        {
          label: 'D',
          text: 'Habilitar Cloud Bigtable Autoscaling con un objetivo de CPU <= 70% (p. ej., 60% para margen ante picos), un objetivo de utilización de almacenamiento (p. ej., 2,560 GiB/nodo para SSD) y límites adecuados de `min_nodes` y `max_nodes`',
        },
      ],
      explanation:
        'Cloud Bigtable Autoscaling ajusta automáticamente el número de nodos según objetivos de utilización de CPU y almacenamiento. Para un único clúster, Google recomienda no superar el 70% de CPU (fijar el objetivo en ~60%–65% deja margen mientras arrancan nuevos nodos ante ráfagas). Además, definir el objetivo de almacenamiento (por defecto 2,560 GiB/nodo en SSD) garantiza que al reducir nodos nunca se baje del mínimo necesario para alojar los 12 TB (~5+ nodos) sin degradar la latencia.',
      examTip:
        'Umbrales recomendados en Cloud Bigtable: CPU <= 70% en clúster único (menor en multiclúster para margen de failover). Y respeta siempre el límite de almacenamiento SSD por nodo (2.5 TB objetivo recomendado, 5 TB máximo estricto).',
      distractors: {
        A: 'Un objetivo de CPU del 90% supera el techo recomendado del 70%, dejando sin margen al clúster ante picos repentinos o compactaciones en segundo plano y disparando la latencia p99.',
        B: 'Reducir a 1 nodo un dataset SSD de 12 TB es inviable: el límite máximo estricto por nodo SSD es de 5 TB (2.5 TB recomendado), por lo que 12 TB requieren al menos 5 nodos incluso sin tráfico.',
        C: 'Añadir dos clústeres adicionales con tamaño fijo de pico triplica los costes de cómputo y almacenamiento, contradiciendo el objetivo de ahorro en fines de semana.',
      },
    },
  },
  {
    id: 'exam1-47',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Cloud Monitoring', 'Pub/Sub', 'Dataflow', 'Observability'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/using-cloud-monitoring',
    codeSnippet: null,
    correctAnswers: ['C', 'E'],
    en: {
      question:
        'A real-time e-commerce analytics platform ingests clickstream events through Pub/Sub -> Dataflow (Streaming Engine) -> BigQuery Storage Write API with a strict 2-minute end-to-end data freshness SLA. Last week, a silent parsing retry loop caused messages to pile up for 45 minutes while the Dataflow job stayed in `RUNNING` state, leaving executive dashboards stale. Which TWO Cloud Monitoring alerting policies should you configure to proactively detect backlog growth and streaming stalls before the 2-minute SLA is breached? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Alert when BigQuery `slots/allocated_for_project` drops below 50% of the reservation baseline',
        },
        {
          label: 'B',
          text: 'Alert when Pub/Sub `topic/send_request_count` remains above zero for 5 consecutive minutes',
        },
        {
          label: 'C',
          text: 'Alert when Pub/Sub `subscription/oldest_unacked_message_age` exceeds 60 seconds to detect growing unacknowledged ingestion backlogs',
        },
        {
          label: 'D',
          text: 'Alert exclusively on Dataflow `job/is_failed` transitioning to `1`',
        },
        {
          label: 'E',
          text: 'Alert when Dataflow `job/data_watermark_age` (and/or `job/system_lag`) exceeds 60 seconds to detect stalled event-time window advancement and internal pipeline processing lag',
        },
      ],
      explanation:
        'Effective end-to-end streaming observability requires monitoring both the ingestion buffer and the stream processor\'s progress. In Pub/Sub, `subscription/oldest_unacked_message_age` directly measures how long the oldest unprocessed message has been waiting in the subscription backlog. In Dataflow, `job/data_watermark_age` tracks how far behind real time event-time windows are advancing, and `job/system_lag` tracks the maximum time an item has been awaiting processing inside any pipeline stage—immediately exposing silent retry loops or downstream throttling even while the job reports `RUNNING`.',
      examTip:
        'Golden streaming observability metrics on GCP PDE: Pub/Sub = `oldest_unacked_message_age` + `num_undelivered_messages`; Dataflow = `data_watermark_age` + `system_lag` + `elapsed_time` (never rely only on `is_failed` for streaming jobs!).',
      distractors: {
        A: 'BigQuery slot allocation tracks analytical query compute usage, not Pub/Sub message backlogs or Dataflow streaming pipeline stalls.',
        B: '`topic/send_request_count` above zero simply indicates healthy publisher traffic; alerting on normal traffic creates constant false positives and does not detect subscriber backlog or stalls.',
        D: 'A streaming Dataflow job stuck in a poison-pill retry loop or throttled downstream remains in `RUNNING` state (`is_failed = 0`) indefinitely while violating freshness SLAs.',
      },
    },
    es: {
      question:
        'Una plataforma de analítica e-commerce en tiempo real ingiere eventos de clickstream mediante Pub/Sub -> Dataflow (Streaming Engine) -> BigQuery Storage Write API con un SLA estricto de frescura de datos de 2 minutos. La semana pasada, un bucle silencioso de reintentos de parseo acumuló mensajes durante 45 minutos mientras el job de Dataflow permanecía en estado `RUNNING`, dejando obsoletos los dashboards ejecutivos. ¿Qué DOS políticas de alerta en Cloud Monitoring debes configurar para detectar proactivamente el crecimiento del backlog y los bloqueos antes de incumplir el SLA de 2 minutos? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Alertar cuando `slots/allocated_for_project` de BigQuery caiga por debajo del 50% de la reserva base',
        },
        {
          label: 'B',
          text: 'Alertar cuando `topic/send_request_count` de Pub/Sub permanezca por encima de cero durante 5 minutos consecutivos',
        },
        {
          label: 'C',
          text: 'Alertar cuando `subscription/oldest_unacked_message_age` de Pub/Sub supere los 60 segundos para detectar acumulación de mensajes sin confirmar',
        },
        {
          label: 'D',
          text: 'Alertar exclusivamente cuando `job/is_failed` de Dataflow cambie a `1`',
        },
        {
          label: 'E',
          text: 'Alertar cuando `job/data_watermark_age` (y/o `job/system_lag`) de Dataflow supere los 60 segundos para detectar retrasos en el avance del watermark y latencia interna del pipeline',
        },
      ],
      explanation:
        'Una observabilidad streaming eficaz supervisa tanto el búfer de ingesta como el avance del procesador. En Pub/Sub, `subscription/oldest_unacked_message_age` mide exactamente cuánto tiempo lleva esperando el mensaje sin confirmar más antiguo. En Dataflow, `job/data_watermark_age` mide el retraso en el avance del tiempo de evento y `job/system_lag` mide el tiempo máximo que un elemento espera ser procesado en alguna etapa—detectando al instante bucles de reintentos o cuellos de botella incluso cuando el job figura en estado `RUNNING`.',
      examTip:
        'Métricas de oro de observabilidad streaming en GCP PDE: Pub/Sub = `oldest_unacked_message_age` + `num_undelivered_messages`; Dataflow = `data_watermark_age` + `system_lag` (nunca dependas solo de `is_failed` en streaming).',
      distractors: {
        A: 'La asignación de slots de BigQuery mide cómputo de consultas analíticas, no retrasos de mensajes en Pub/Sub ni atascos en Dataflow.',
        B: '`topic/send_request_count` por encima de cero simplemente refleja tráfico normal de publicación y no indica si el suscriptor está retrasado o bloqueado.',
        D: 'Un pipeline streaming de Dataflow atrapado en reintentos de mensajes corruptos o limitado por cuotas permanece en estado `RUNNING` (`is_failed = 0`) mientras incumple el SLA de frescura.',
      },
    },
  },
  {
    id: 'exam1-48',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataplex', 'Data Lineage', 'Auditability', 'OpenLineage'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataplex/docs/about-data-lineage',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A European bank subject to BCBS 239 regulatory audits must demonstrate complete, automated end-to-end data lineage showing how every regulatory risk report table in BigQuery is derived from upstream sources across Dataproc Spark ETL jobs, Cloud Composer DAGs, Dataform SQL workflows, and BigQuery queries—including column-level lineage in BigQuery—with minimal custom engineering effort. What should you enable?',
      options: [
        {
          label: 'A',
          text: 'Enable the Dataplex Data Lineage API across the projects to automatically capture and visualize table-level and BigQuery column-level lineage across BigQuery, Dataform, Cloud Composer, and Dataproc',
        },
        {
          label: 'B',
          text: 'Enable Cloud Audit Logs (Data Access logs) on BigQuery and build a custom Dataflow job to parse JSON log payloads into a lineage graph',
        },
        {
          label: 'C',
          text: 'Rely solely on Dataform\'s compiled dependency graph to document lineage across the entire data platform',
        },
        {
          label: 'D',
          text: 'Schedule daily SQL scripts over `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` to regex-parse `query` text and infer table-to-table dependencies',
        },
      ],
      explanation:
        'The Dataplex Data Lineage API automatically tracks data movement and transformations across Google Cloud data services—including native integrations for BigQuery (with both table-level and column-level lineage), Dataform, Cloud Composer (via OpenLineage), Dataproc Spark, and Vertex AI—and renders interactive lineage graphs directly inside the Dataplex Universal Catalog and BigQuery Studio UIs with virtually zero custom code.',
      examTip:
        'Automated table-level & column-level lineage across BigQuery, Dataform, Composer, and Dataproc for regulatory audits or impact analysis = Dataplex Data Lineage API.',
      distractors: {
        B: 'Cloud Audit Logs capture API access/security events ("who accessed what"), not structured transformation lineage graphs across Spark, Composer, and SQL columns; parsing JSON logs manually requires heavy brittle engineering.',
        C: 'Dataform\'s dependency graph only tracks SQL models defined inside that Dataform repository—it has zero visibility into upstream Dataproc Spark jobs, external Composer tasks, or ad-hoc BigQuery transformations.',
        D: 'Regex-parsing SQL strings from `INFORMATION_SCHEMA.JOBS` breaks on dynamic SQL, views, and CTEs, cannot reliably derive column-level lineage, and misses Dataproc Spark and Composer orchestration entirely.',
      },
    },
    es: {
      question:
        'Un banco europeo sujeto a auditorías regulatorias BCBS 239 debe demostrar linaje de datos automatizado de extremo a extremo mostrando cómo cada tabla de informes de riesgo en BigQuery se deriva desde fuentes aguas arriba a través de trabajos Spark en Dataproc, DAGs de Cloud Composer, flujos SQL de Dataform y consultas de BigQuery—incluyendo linaje a nivel de columna en BigQuery—con mínimo esfuerzo de desarrollo propio. ¿Qué debes habilitar?',
      options: [
        {
          label: 'A',
          text: 'Habilitar la Dataplex Data Lineage API en los proyectos para capturar y visualizar automáticamente el linaje a nivel de tabla y de columna de BigQuery en BigQuery, Dataform, Cloud Composer y Dataproc',
        },
        {
          label: 'B',
          text: 'Habilitar Cloud Audit Logs (Data Access logs) en BigQuery y construir un pipeline personalizado en Dataflow para parsear los JSON y construir un grafo de linaje',
        },
        {
          label: 'C',
          text: 'Apoyarse únicamente en el grafo compilado de dependencias de Dataform para documentar el linaje de toda la plataforma de datos',
        },
        {
          label: 'D',
          text: 'Programar scripts SQL diarios sobre `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` para extraer dependencias mediante expresiones regulares sobre el campo `query`',
        },
      ],
      explanation:
        'La Dataplex Data Lineage API registra automáticamente el movimiento y la transformación de datos en los servicios de Google Cloud—con integración nativa en BigQuery (linaje a nivel de tabla y columna), Dataform, Cloud Composer (vía OpenLineage), Dataproc Spark y Vertex AI—mostrando grafos interactivos directamente en Dataplex Universal Catalog y BigQuery Studio con mínimo esfuerzo operativo.',
      examTip:
        'Linaje automatizado a nivel de tabla y columna entre BigQuery, Dataform, Composer y Dataproc para auditorías regulatorias o análisis de impacto = Dataplex Data Lineage API.',
      distractors: {
        B: 'Cloud Audit Logs registra eventos de seguridad y acceso API ("quién accedió a qué"), no grafos estructurados de transformación por columna entre Spark, Composer y SQL; parsearlo manualmente es frágil y costoso.',
        C: 'El grafo de Dataform solo conoce los modelos SQL dentro de su propio repositorio y no tiene visibilidad sobre trabajos Spark en Dataproc, tareas externas de Composer ni consultas ad-hoc.',
        D: 'Parsear texto SQL con expresiones regulares desde `INFORMATION_SCHEMA.JOBS` falla ante SQL dinámico, vistas y CTEs, no produce linaje fiable por columna e ignora por completo Dataproc y Composer.',
      },
    },
  },
  {
    id: 'exam1-49',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Disaster Recovery', 'Cross-Region Replication', 'Enterprise Plus'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/data-replication',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A global insurance carrier maintains 120 TB of critical actuarial datasets in BigQuery located in `us-central1`. Business continuity standards mandate a warm Disaster Recovery architecture in `us-east4` with an RPO under 15 minutes, automated incremental replication of both table storage blocks and metadata, and a simple promotion workflow to make `us-east4` the writable primary during a regional outage. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Configure a nightly BigQuery Data Transfer Service cross-region dataset copy from `us-central1` to `us-east4`',
        },
        {
          label: 'B',
          text: 'Rely on BigQuery\'s built-in 7-day Time Travel window and 7-day Fail-Safe period in `us-central1`',
        },
        {
          label: 'C',
          text: 'Enable BigQuery Cross-Region Dataset Replication (Managed Disaster Recovery in Enterprise Plus Edition) from `us-central1` to `us-east4`',
        },
        {
          label: 'D',
          text: 'Export hourly BigQuery table snapshots to a Cloud Storage bucket in `us-east4` using Cloud Composer',
        },
      ],
      explanation:
        'BigQuery Cross-Region Dataset Replication (with Managed Disaster Recovery in Enterprise Plus Edition) continuously and asynchronously replicates incremental storage blocks and table metadata from a primary region (`us-central1`) to a designated secondary region (`us-east4`). It supports low RPO (typically minutes, meeting the <15-minute mandate with turbo/managed replication), serves read-only queries in the secondary region, and allows rapid promotion of `us-east4` to the writable primary during a regional outage.',
      examTip:
        'BigQuery regional Disaster Recovery with low RPO (<15 min) + automated incremental replication + region promotion = BigQuery Cross-Region Dataset Replication (Managed DR in Enterprise Plus). Time Travel/Fail-Safe only protect against accidental deletion/corruption in the SAME region!',
      distractors: {
        A: 'A nightly Data Transfer Service copy yields up to a 24-hour RPO—failing the <15-minute RPO mandate—and incurs heavy full-table copy overhead.',
        B: 'BigQuery Time Travel (up to 7 days) and Fail-Safe (7 days) protect against accidental deletes or bad updates within `us-central1`, but do not protect against a full `us-central1` regional outage.',
        D: 'Hourly exports via Cloud Composer yield an RPO > 60 minutes, require rebuilding tables during recovery (high RTO), and incur high orchestration and GCS export/load overhead on 120 TB.',
      },
    },
    es: {
      question:
        'Una aseguradora global mantiene 120 TB de datasets actuariales críticos en BigQuery ubicados en `us-central1`. Los estándares de continuidad de negocio exigen una arquitectura cálida de Disaster Recovery en `us-east4` con un RPO inferior a 15 minutos, replicación incremental automatizada tanto de bloques de almacenamiento como de metadatos, y una promoción sencilla para convertir `us-east4` en primario escribible ante una caída regional. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Configurar una copia nocturna interregional de dataset mediante BigQuery Data Transfer Service desde `us-central1` hacia `us-east4`',
        },
        {
          label: 'B',
          text: 'Confiar en la ventana integrada de 7 días de Time Travel y el periodo de 7 días de Fail-Safe de BigQuery en `us-central1`',
        },
        {
          label: 'C',
          text: 'Habilitar BigQuery Cross-Region Dataset Replication (Managed Disaster Recovery en Enterprise Plus Edition) desde `us-central1` hacia `us-east4`',
        },
        {
          label: 'D',
          text: 'Exportar snapshots horarios de las tablas de BigQuery hacia un bucket de Cloud Storage en `us-east4` mediante Cloud Composer',
        },
      ],
      explanation:
        'BigQuery Cross-Region Dataset Replication (con Managed Disaster Recovery en Enterprise Plus Edition) replica de forma continua y asíncrona bloques incrementales de almacenamiento y metadatos desde la región primaria (`us-central1`) hacia la secundaria (`us-east4`). Logra un RPO bajo (minutos, cumpliendo <15 min), permite lecturas en la región secundaria y ofrece promoción rápida de `us-east4` a primario escribible ante una caída regional.',
      examTip:
        'Disaster Recovery regional en BigQuery con RPO bajo (<15 min) + replicación incremental automática + promoción = BigQuery Cross-Region Dataset Replication (Managed DR en Enterprise Plus). Time Travel y Fail-Safe solo protegen contra borrados/corrupciones en la MISMA región.',
      distractors: {
        A: 'Una copia nocturna con Data Transfer Service implica un RPO de hasta 24 horas (incumpliendo <15 minutos) y alto coste operativo de copia.',
        B: 'Time Travel (hasta 7 días) y Fail-Safe (7 días) protegen frente a borrados accidentales o errores DML dentro de `us-central1`, pero no ante la caída completa de la región `us-central1`.',
        D: 'Exportaciones horarias con Cloud Composer producen un RPO superior a 60 minutos, exigen recargar 120 TB durante la recuperación (RTO alto) y añaden gran complejidad operativa.',
      },
    },
  },
  {
    id: 'exam1-50',
    examId: 'mock-1',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Spanner', 'Multi-Region', 'RPO=0', 'Disaster Recovery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/spanner/docs/replication',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A global interbank clearinghouse processes 40,000 financial ledger transactions per second requiring strict ACID serializability across distributed accounts. Regulatory continuity rules mandate automatic failover across entire Google Cloud regions and an absolute zero-data-loss guarantee (`RPO = 0`) even if an entire Google Cloud region experiences a sudden, unannounced outage. Which database architecture satisfies these requirements?',
      options: [
        {
          label: 'A',
          text: 'Cloud SQL for PostgreSQL with a regional High Availability standby and a Cross-Region Read Replica in another region',
        },
        {
          label: 'B',
          text: 'Cloud Spanner deployed with a Multi-Region instance configuration using synchronous Paxos quorum replication across regions',
        },
        {
          label: 'C',
          text: 'AlloyDB for PostgreSQL with Cross-Region Replication configured to a secondary cluster in another region',
        },
        {
          label: 'D',
          text: 'Cloud Bigtable deployed with Multi-Cluster Replication across two regions using multi-cluster routing',
        },
      ],
      explanation:
        'Cloud Spanner Multi-Region configurations (such as `nam3` or `nam-eur-asia1`) distribute read-write and witness replicas across multiple regions and use synchronous Paxos quorum replication paired with TrueTime to commit transactions. Because a write is not acknowledged until a multi-region quorum commits it, losing an entire Google Cloud region results in zero committed data loss (`RPO = 0`), automatic leader failover within seconds, external ACID consistency, and a 99.999% availability SLA.',
      examTip:
        'Exam shortcut: "Zero data loss (`RPO = 0`) across an ENTIRE region failure" + "automatic failover" + "strong ACID / financial ledger" = Cloud Spanner Multi-Region (Paxos synchronous quorum, 99.999% SLA). Cloud SQL, AlloyDB, and Bigtable cross-region replication are all ASYNCHRONOUS (`RPO > 0`).',
      distractors: {
        A: 'Cloud SQL Cross-Region Read Replicas replicate asynchronously, so an abrupt primary region outage causes nonzero data loss (`RPO > 0`) and requires manual replica promotion.',
        C: 'AlloyDB Cross-Region Replication is asynchronous (typical RPO measured in seconds, not guaranteed `RPO = 0` upon abrupt regional loss) and requires manual promotion to primary.',
        D: 'Cloud Bigtable Multi-Cluster Replication is asynchronous and eventually consistent (`RPO > 0`), and Bigtable only supports single-row atomicity—not multi-row ACID serializable ledger transactions.',
      },
    },
    es: {
      question:
        'Una cámara de compensación interbancaria global procesa 40,000 transacciones de libro mayor financiero por segundo exigiendo serializabilidad ACID estricta entre cuentas distribuidas. Las normas regulatorias de continuidad exigen failover automático entre regiones completas de Google Cloud y una garantía absoluta de cero pérdida de datos (`RPO = 0`) incluso si una región entera de Google Cloud sufre una caída súbita e inesperada. ¿Qué arquitectura de base de datos cumple estos requisitos?',
      options: [
        {
          label: 'A',
          text: 'Cloud SQL for PostgreSQL con instancia standby de Alta Disponibilidad regional y una Cross-Region Read Replica en otra región',
        },
        {
          label: 'B',
          text: 'Cloud Spanner desplegado con una configuración de instancia Multi-Region utilizando replicación síncrona por quórum Paxos entre regiones',
        },
        {
          label: 'C',
          text: 'AlloyDB for PostgreSQL con Cross-Region Replication configurado hacia un clúster secundario en otra región',
        },
        {
          label: 'D',
          text: 'Cloud Bigtable desplegado con Multi-Cluster Replication entre dos regiones usando enrutamiento multiclúster',
        },
      ],
      explanation:
        'Las configuraciones Multi-Region de Cloud Spanner (como `nam3` o `nam-eur-asia1`) distribuyen réplicas de lectura-escritura y réplicas testigo (witness) en múltiples regiones y confirman transacciones mediante quórum síncrono Paxos junto con TrueTime. Al no confirmarse ninguna escritura sin quórum multirregional, la pérdida total de una región implica cero pérdida de datos confirmados (`RPO = 0`), failover automático de líder en segundos, consistencia externa ACID y SLA del 99.999%.',
      examTip:
        'Atajo de examen: "Cero pérdida de datos (`RPO = 0`) ante caída de una REGIÓN completa" + "failover automático" + "ACID fuerte / libro mayor financiero" = Cloud Spanner Multi-Region (quórum síncrono Paxos, 99.999% SLA). La replicación interregional de Cloud SQL, AlloyDB y Bigtable es ASÍNCRONA (`RPO > 0`).',
      distractors: {
        A: 'Las Cross-Region Read Replicas de Cloud SQL replican de forma asíncrona, por lo que una caída súbita de la región primaria produce pérdida de datos (`RPO > 0`) y requiere promoción manual.',
        C: 'Cross-Region Replication en AlloyDB es asíncrona (RPO típico en segundos, no garantiza `RPO = 0` ante pérdida regional abrupta) y requiere promoción manual a primario.',
        D: 'Multi-Cluster Replication de Cloud Bigtable es asíncrona y eventualmente consistente (`RPO > 0`), además de soportar atomicidad solo a nivel de una única fila y no transacciones ACID multifila.',
      },
    },
  },
];
