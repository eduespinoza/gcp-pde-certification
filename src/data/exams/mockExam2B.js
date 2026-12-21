/**
 * Full Mock Exam 2: Advanced Architecture & Migrations
 * Part B: Domains 3, 4 & 5 (Questions exam2-25 through exam2-50)
 *
 * Domain 3: Storing the Data (exam2-25 to exam2-34 — 10 questions)
 * Domain 4: Preparing and Using Data for Analysis (exam2-35 to exam2-41 — 7 questions)
 * Domain 5: Maintaining and Automating Data Workloads (exam2-42 to exam2-50 — 9 questions)
 *
 * Multi-select (Choose TWO): exam2-27, exam2-37, exam2-46
 */

export const mockExam2BQuestions = [
  // =========================================================================
  // DOMAIN 3: STORING THE DATA (exam2-25 to exam2-34)
  // =========================================================================
  {
    id: 'exam2-25',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Spanner', 'Schema Design', 'Interleaving', 'Hotspotting'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/spanner/docs/schema-design',
    codeSnippet: `-- Current Cloud Spanner DDL causing write bottlenecks at 50,000 inserts/sec
CREATE TABLE Orders (
  OrderId INT64 NOT NULL, -- populated sequentially (100001, 100002, ...)
  CustomerId STRING(36) NOT NULL,
  CreatedAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true),
  TotalAmount NUMERIC NOT NULL,
) PRIMARY KEY (OrderId);

CREATE TABLE OrderItems (
  OrderItemId INT64 NOT NULL,
  OrderId INT64 NOT NULL,
  Sku STRING(64) NOT NULL,
  Quantity INT64 NOT NULL,
  CONSTRAINT FK_Order FOREIGN KEY (OrderId) REFERENCES Orders (OrderId)
) PRIMARY KEY (OrderItemId);`,
    correctAnswers: ['C'],
    en: {
      question:
        'Your global e-commerce checkout service writes 50,000 new orders per second into Cloud Spanner using the DDL shown above. During peak flash sales, high-priority CPU utilization spikes to 95% on a single node while other nodes remain under 15%, and queries joining `Orders` with `OrderItems` for a given `OrderId` experience elevated p99 latency due to cross-split RPCs. You need to eliminate the write hotspot and physically co-locate each order with its line items. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Keep the sequential `OrderId` primary key, add a secondary index on `Orders(CreatedAt)` with `STORING (TotalAmount)`, and scale the Spanner instance from 6 to 24 nodes.',
        },
        {
          label: 'B',
          text: 'Keep the schema unchanged, enable Cloud Spanner Autoscaler to add nodes when CPU exceeds 65%, and rely on automatic load-based splitting to distribute the incoming `OrderId` writes.',
        },
        {
          label: 'C',
          text: 'Replace the sequential `OrderId` primary key with a UUIDv4 (or bit-reversed positive sequence) to distribute inserts evenly across splits, and redefine `OrderItems` with `PRIMARY KEY (OrderId, OrderItemId)` using `INTERLEAVE IN PARENT Orders ON DELETE CASCADE`.',
        },
        {
          label: 'D',
          text: 'Change `Orders` primary key to `(CreatedAt, OrderId)` so recent orders group together in cache, and retain the `FOREIGN KEY` constraint on `OrderItems` so Spanner co-locates referenced rows on the same split.',
        },
      ],
      explanation:
        'Cloud Spanner partitions data lexicographically by primary key into splits. Monotonically increasing primary keys (such as sequential integers or leading timestamps) funnel all new inserts to the single rightmost split, creating a severe hotspot that adding nodes cannot resolve. Switching `OrderId` to a UUIDv4 or a bit-reversed sequence scatters writes uniformly across all splits and nodes. Defining `OrderItems` as `INTERLEAVE IN PARENT Orders` physically stores child line-item rows adjacent to their parent `Orders` row inside the same split, eliminating distributed cross-split joins for single-order lookups.',
      examTip:
        'In Cloud Spanner: monotonic primary keys = guaranteed write hotspot; fix with UUIDv4, bit-reversed sequences, or hash prefix. Foreign keys enforce referential integrity only—use `INTERLEAVE IN PARENT` for physical parent-child co-location.',
      distractors: {
        A: 'A secondary index on monotonic `CreatedAt` introduces a second write hotspot, and adding nodes does not relieve a single hot split caused by a sequential primary key.',
        B: 'Load-based splitting cannot mitigate a monotonically increasing key because every new insert still lands at the exact end of the key space on one server.',
        D: 'Leading with `CreatedAt` worsens monotonic hotspotting, and `FOREIGN KEY` constraints do not physically co-locate child rows with parent rows in Spanner.',
      },
    },
    es: {
      question:
        'Tu servicio global de checkout e-commerce escribe 50,000 nuevos pedidos por segundo en Cloud Spanner usando el DDL mostrado arriba. Durante ventas flash pico, la utilización de CPU de alta prioridad sube al 95% en un solo nodo mientras los demás permanecen por debajo del 15%, y las consultas que unen `Orders` con `OrderItems` para un `OrderId` dado sufren latencia p99 elevada por RPCs entre splits. Necesitas eliminar el hotspot de escritura y co-localizar físicamente cada pedido con sus artículos. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Mantener la clave primaria secuencial `OrderId`, agregar un índice secundario sobre `Orders(CreatedAt)` con `STORING (TotalAmount)` y escalar la instancia de Spanner de 6 a 24 nodos.',
        },
        {
          label: 'B',
          text: 'Mantener el esquema sin cambios, habilitar Cloud Spanner Autoscaler para añadir nodos cuando la CPU supere el 65% y confiar en el load-based splitting automático para distribuir las escrituras de `OrderId`.',
        },
        {
          label: 'C',
          text: 'Reemplazar la clave primaria secuencial `OrderId` por un UUIDv4 (o una secuencia bit-reversed positiva) para distribuir inserciones uniformemente entre splits, y redefinir `OrderItems` con `PRIMARY KEY (OrderId, OrderItemId)` usando `INTERLEAVE IN PARENT Orders ON DELETE CASCADE`.',
        },
        {
          label: 'D',
          text: 'Cambiar la clave primaria de `Orders` a `(CreatedAt, OrderId)` para que los pedidos recientes se agrupen en caché, y conservar la restricción `FOREIGN KEY` en `OrderItems` para que Spanner co-localice las filas referenciadas en el mismo split.',
        },
      ],
      explanation:
        'Cloud Spanner particiona los datos lexicográficamente por clave primaria en splits. Las claves primarias monotónicamente crecientes (enteros secuenciales o timestamps al inicio) dirigen todas las inserciones nuevas al último split, creando un hotspot que añadir nodos no puede resolver. Cambiar `OrderId` a UUIDv4 o a una secuencia bit-reversed dispersa las escrituras uniformemente entre todos los splits. Definir `OrderItems` con `INTERLEAVE IN PARENT Orders` almacena físicamente las filas hijas junto a su fila padre en el mismo split, eliminando joins distribuidos entre splits.',
      examTip:
        'En Cloud Spanner: claves primarias monotónicas = hotspot seguro; se corrige con UUIDv4, secuencias bit-reversed o prefijo hash. Las Foreign Keys solo garantizan integridad referencial; usa `INTERLEAVE IN PARENT` para co-localización física.',
      distractors: {
        A: 'Un índice secundario sobre el timestamp monotónico `CreatedAt` añade otro hotspot de escritura, y agregar nodos no alivia un único split saturado por una clave secuencial.',
        B: 'El load-based splitting no puede mitigar una clave monotónicamente creciente porque toda nueva inserción sigue cayendo al extremo final del espacio de claves en un solo servidor.',
        D: 'Colocar `CreatedAt` al principio agrava el hotspot monotónico, y las restricciones `FOREIGN KEY` no co-localizan físicamente filas hijas con filas padre en Spanner.',
      },
    },
  },
  {
    id: 'exam2-26',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'App Profiles', 'Replication', 'Workload Isolation'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/app-profiles',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'An ad-tech platform stores 45 TB of user profile vectors in a single-cluster Cloud Bigtable instance in `us-central1-a`. Real-time bidding microservices require sub-10 ms p99 point-lookup latency 24/7. Every two hours, a Dataflow batch job performs full-table scans over the Bigtable instance to compute ML audience aggregates, causing cluster CPU to exceed 90% and pushing online bidding p99 latency to 140 ms. You need to isolate the batch analytics reads from live serving traffic with minimal operational overhead and near-real-time data freshness. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Add a second cluster to the same Bigtable instance in `us-central1-b`, and create two separate App Profiles with single-cluster routing—routing online bidding traffic exclusively to the first cluster and Dataflow batch reads exclusively to the second cluster.',
        },
        {
          label: 'B',
          text: 'Add a second cluster to the same Bigtable instance in `us-central1-b`, and configure both the online bidding service and the Dataflow job to use the `default` App Profile with multi-cluster routing enabled.',
        },
        {
          label: 'C',
          text: 'Enable Bigtable autoscaling on the existing single cluster with a maximum node count of 3x the current size so the cluster scales up automatically whenever Dataflow begins scanning.',
        },
        {
          label: 'D',
          text: 'Provision a second independent Bigtable instance for analytics and run a scheduled Dataflow job every two hours to copy all 45 TB from the serving instance into the analytics instance before running aggregations.',
        },
      ],
      explanation:
        'Cloud Bigtable replication within a single multi-cluster instance is designed specifically for workload isolation as well as high availability. By adding a second cluster to the same instance, Bigtable asynchronously replicates mutations from the serving cluster to the analytics cluster automatically. Configuring two separate App Profiles with single-cluster routing guarantees that heavy Dataflow full-table scans hit only the dedicated analytics cluster, completely isolating CPU, memory caches, and p99 latency on the online serving cluster.',
      examTip:
        'Bigtable Workload Isolation = 2 clusters in the SAME instance + 2 separate App Profiles with SINGLE-CLUSTER routing (never multi-cluster routing for strict batch-vs-online isolation).',
      distractors: {
        B: 'Multi-cluster routing directs traffic to the nearest available cluster, meaning Dataflow batch scans in the same region can still land on the serving cluster and degrade online p99 latency.',
        C: 'Bigtable autoscaling reacts to CPU changes over several minutes and requires tablet rebalancing; heavy full-table scans still cause cache eviction and latency spikes on the serving cluster.',
        D: 'Copying 45 TB every two hours via Dataflow still reads heavily from the serving instance, duplicates operational pipelines, and adds unnecessary data transfer and compute costs.',
      },
    },
    es: {
      question:
        'Una plataforma ad-tech almacena 45 TB de vectores de perfil de usuario en una instancia de Cloud Bigtable de un solo clúster en `us-central1-a`. Los microservicios de pujas en tiempo real exigen una latencia p99 de lectura puntual inferior a 10 ms las 24/7. Cada dos horas, un job batch de Dataflow ejecuta escaneos completos de tabla en Bigtable para calcular agregaciones de audiencias ML, disparando la CPU del clúster por encima del 90% y elevando la latencia p99 online a 140 ms. Necesitas aislar las lecturas analíticas batch del tráfico online con mínima sobrecarga operativa y datos casi en tiempo real. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Agregar un segundo clúster a la misma instancia de Bigtable en `us-central1-b` y crear dos App Profiles independientes con single-cluster routing: dirigir el tráfico de pujas online exclusivamente al primer clúster y las lecturas batch de Dataflow exclusivamente al segundo.',
        },
        {
          label: 'B',
          text: 'Agregar un segundo clúster a la misma instancia de Bigtable en `us-central1-b` y configurar tanto el servicio de pujas online como el job de Dataflow para usar el App Profile `default` con multi-cluster routing habilitado.',
        },
        {
          label: 'C',
          text: 'Habilitar el autoescalado de Bigtable en el clúster único existente con un máximo de nodos de 3x el tamaño actual para que escale automáticamente cuando Dataflow comience a escanear.',
        },
        {
          label: 'D',
          text: 'Aprovisionar una segunda instancia independiente de Bigtable para analítica y ejecutar un job programado de Dataflow cada dos horas para copiar los 45 TB desde la instancia de servicio a la de analítica antes de las agregaciones.',
        },
      ],
      explanation:
        'La replicación de Cloud Bigtable dentro de una misma instancia multiclúster está diseñada específicamente para aislamiento de cargas de trabajo además de alta disponibilidad. Al añadir un segundo clúster a la misma instancia, Bigtable replica de forma asíncrona y automática los cambios hacia el clúster analítico. Configurar dos App Profiles separados con single-cluster routing garantiza que los escaneos masivos de Dataflow solo impacten al clúster analítico dedicado, aislando por completo la CPU, las cachés y la latencia p99 del clúster online.',
      examTip:
        'Aislamiento de cargas en Bigtable = 2 clústeres en la MISMA instancia + 2 App Profiles separados con SINGLE-CLUSTER routing (nunca multi-cluster routing si buscas aislar batch de online).',
      distractors: {
        B: 'Multi-cluster routing envía el tráfico al clúster disponible más cercano, por lo que los escaneos batch de Dataflow en la misma región pueden caer igualmente en el clúster online y degradar su latencia p99.',
        C: 'El autoescalado de Bigtable tarda varios minutos en reaccionar y rebalancear tablets; además, los escaneos completos siguen provocando expulsión de caché y picos de latencia en el clúster de servicio.',
        D: 'Copiar 45 TB cada dos horas con Dataflow igualmente exige lecturas pesadas sobre la instancia de producción, duplica pipelines operativos y dispara el coste de cómputo.',
      },
    },
  },
  {
    id: 'exam2-27',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery', 'Table Clones', 'Table Snapshots', 'Backup'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/table-clones-intro',
    codeSnippet: null,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'Your enterprise operates a 30 TB production BigQuery table (`finance.ledger_entries`). You receive two new requirements that must be implemented with minimal storage cost: (1) A development team needs an independent, writable sandbox copy of the 30 TB table to test destructive schema changes and DML updates against realistic data without paying for a full duplicate 30 TB of storage; (2) Compliance requires an immutable point-in-time backup retained for 90 days—well beyond BigQuery’s 7-day Time Travel limit—so historical states can be restored if logical corruption is discovered months later. Which TWO actions should you take? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Increase the `finance` dataset Time Travel window to 90 days using `ALTER SCHEMA finance SET OPTIONS (max_time_travel_hours = 2160)` to satisfy compliance recovery.',
        },
        {
          label: 'B',
          text: 'Create a BigQuery Table Clone (`CREATE TABLE dev.ledger_clone CLONE finance.ledger_entries`) for the development team so they get a writable table billed only for the delta bytes added or modified.',
        },
        {
          label: 'C',
          text: 'Create a standard full table copy (`CREATE TABLE dev.ledger_copy COPY finance.ledger_entries`) for the development team because BigQuery automatically deduplicates full table copies at zero storage cost.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery Table Snapshot for the development team so they can run DML updates and schema migrations directly against the snapshot at zero base storage cost.',
        },
        {
          label: 'E',
          text: 'Create a BigQuery Table Snapshot (`CREATE SNAPSHOT TABLE archive.ledger_snap CLONE finance.ledger_entries OPTIONS (expiration_timestamp = ...)`) with a 90-day expiration for compliance so it remains read-only and bills only for changed/deleted bytes relative to the base table.',
        },
      ],
      explanation:
        'BigQuery Table Clones and Table Snapshots are lightweight, zero-initial-cost metadata pointers that serve distinct lifecycle needs. A **Table Clone** (B) is writable and independent of the base table—ideal for dev/test sandboxes because you are billed only for the delta bytes modified or added in the clone. A **Table Snapshot** (E) is immutable (read-only) and supports arbitrary retention periods (such as 90 days) beyond BigQuery’s 7-day maximum Time Travel window, billing only for data not already stored in the base table.',
      examTip:
        'BigQuery lightweight copies: need WRITABLE dev/test copy paying only for deltas -> Table Clone. Need IMMUTABLE point-in-time backup > 7 days -> Table Snapshot.',
      distractors: {
        A: 'BigQuery Time Travel supports a maximum of 7 days (168 hours); setting `max_time_travel_hours = 2160` fails validation.',
        C: 'A full `CREATE TABLE ... COPY` creates an independent full-size physical duplicate and immediately bills for the entire 30 TB of storage.',
        D: 'BigQuery Table Snapshots are strictly read-only (immutable); you cannot execute DML updates or alter schemas directly on a snapshot without first restoring it to a writable table.',
      },
    },
    es: {
      question:
        'Tu empresa opera una tabla de producción de 30 TB en BigQuery (`finance.ledger_entries`). Recibes dos nuevos requisitos que deben implementarse con el mínimo coste de almacenamiento: (1) Un equipo de desarrollo necesita una copia sandbox independiente y modificable de la tabla de 30 TB para probar cambios destructivos de esquema y actualizaciones DML con datos reales sin pagar por duplicar los 30 TB; (2) Cumplimiento exige una copia inmutable de un punto en el tiempo retenida durante 90 días —mucho más allá del límite de 7 días de Time Travel de BigQuery— para poder restaurar estados históricos si se detecta corrupción lógica meses después. ¿Qué DOS acciones debes realizar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Aumentar la ventana de Time Travel del dataset `finance` a 90 días usando `ALTER SCHEMA finance SET OPTIONS (max_time_travel_hours = 2160)` para cubrir la recuperación de cumplimiento.',
        },
        {
          label: 'B',
          text: 'Crear un BigQuery Table Clone (`CREATE TABLE dev.ledger_clone CLONE finance.ledger_entries`) para el equipo de desarrollo, obteniendo una tabla escribible que solo factura los bytes delta añadidos o modificados.',
        },
        {
          label: 'C',
          text: 'Crear una copia completa estándar (`CREATE TABLE dev.ledger_copy COPY finance.ledger_entries`) para el equipo de desarrollo, ya que BigQuery deduplica automáticamente las copias completas sin coste de almacenamiento.',
        },
        {
          label: 'D',
          text: 'Crear un BigQuery Table Snapshot para el equipo de desarrollo para que ejecuten actualizaciones DML y migraciones de esquema directamente sobre el snapshot sin coste base.',
        },
        {
          label: 'E',
          text: 'Crear un BigQuery Table Snapshot (`CREATE SNAPSHOT TABLE archive.ledger_snap CLONE finance.ledger_entries OPTIONS (expiration_timestamp = ...)`) con expiración a 90 días para cumplimiento, manteniéndolo de solo lectura y facturando solo los bytes modificados o eliminados respecto a la tabla base.',
        },
      ],
      explanation:
        'Los BigQuery Table Clones y Table Snapshots son punteros ligeros de metadatos con coste inicial cero que cubren necesidades distintas. Un **Table Clone** (B) es modificable e independiente de la tabla base, ideal para entornos dev/test porque solo factura los bytes delta modificados o añadidos. Un **Table Snapshot** (E) es inmutable (solo lectura) y admite retención arbitraria (como 90 días) superando el límite máximo de 7 días de Time Travel, facturando únicamente los bytes que ya no existen en la tabla base.',
      examTip:
        'Copias ligeras en BigQuery: ¿necesitas copia ESCRIBIBLE pagando solo deltas? -> Table Clone. ¿Necesitas backup INMUTABLE > 7 días? -> Table Snapshot.',
      distractors: {
        A: 'BigQuery Time Travel admite un máximo de 7 días (168 horas); intentar establecer `max_time_travel_hours = 2160` falla en la validación.',
        C: 'Un `CREATE TABLE ... COPY` completo crea una duplicación física total independiente y factura de inmediato los 30 TB completos adicionales.',
        D: 'Los Table Snapshots de BigQuery son estrictamente de solo lectura (inmutables); no permiten ejecutar DML ni cambios de esquema directamente sin restaurarlos antes a una tabla nueva.',
      },
    },
  },
  {
    id: 'exam2-28',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Search Indexes', 'JSON', 'Query Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/search-intro',
    codeSnippet: `-- Typical incident-response query scanning 40+ TB across 30 days of semi-structured logs
SELECT event_timestamp, service_name, payload
FROM observability.app_logs
WHERE event_date BETWEEN DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY) AND CURRENT_DATE()
  AND TO_JSON_STRING(payload) LIKE '%ERR_40912%';

-- Proposed optimization
CREATE SEARCH INDEX idx_logs_payload
ON observability.app_logs(payload);

SELECT event_timestamp, service_name, payload
FROM observability.app_logs
WHERE event_date BETWEEN DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY) AND CURRENT_DATE()
  AND SEARCH(payload, 'ERR_40912');`,
    correctAnswers: ['D'],
    en: {
      question:
        'Your SRE team stores 100 TB of microservice logs in a BigQuery table partitioned by `event_date`, where each row contains a nested semi-structured `JSON` column named `payload`. During outages, engineers run ad-hoc needle-in-a-haystack queries searching for arbitrary trace IDs, user tokens, or error codes (such as `ERR_40912`) across 30 days of logs. Currently, `LIKE` filters scan 40+ TB per query and take over 3 minutes. You need to dramatically reduce latency and bytes scanned for arbitrary token lookups inside `payload` without flattening hundreds of dynamic JSON keys. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Rebuild the `observability.app_logs` table with `CLUSTER BY payload, service_name` so BigQuery sorts and prunes storage blocks by JSON content.',
        },
        {
          label: 'B',
          text: 'Create a BigQuery Materialized View over `observability.app_logs` that pre-filters `TO_JSON_STRING(payload) LIKE \'%ERR_%\'` to serve all incident queries from precomputed results.',
        },
        {
          label: 'C',
          text: 'Purchase a 250 GB BigQuery BI Engine reservation for the `observability` project so all 100 TB of JSON logs are cached in memory for substring filtering.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery Search Index on the `payload` column (`CREATE SEARCH INDEX ... ON observability.app_logs(payload)`) and rewrite queries to use the `SEARCH()` function (or indexed equality/`IN` predicates) so BigQuery prunes non-matching storage blocks via the inverted index.',
        },
      ],
      explanation:
        'BigQuery Search Indexes build a managed inverted token index over `STRING`, `JSON`, `ARRAY`, and `STRUCT` columns, specifically engineered for needle-in-a-haystack lookups in large log and semi-structured datasets. By creating a search index on `payload` and querying with `SEARCH(payload, \'ERR_40912\')`, BigQuery looks up the token in the index and scans only the tiny fraction of storage blocks containing that token, cutting latency and bytes billed by orders of magnitude while automatically maintaining the index as new rows stream in.',
      examTip:
        'BigQuery Search Index (`CREATE SEARCH INDEX` + `SEARCH()`) is the exact GCP answer for needle-in-a-haystack lookups in massive semi-structured `JSON` or `STRING` log tables (remember: you CANNOT cluster by `JSON`).',
      distractors: {
        A: 'BigQuery does not support clustering on the `JSON` data type; attempting `CLUSTER BY payload` returns a schema error.',
        B: 'Materialized Views cannot dynamically index arbitrary ad-hoc search tokens (like unique trace IDs or new error codes) and do not support non-deterministic or general substring search indexing.',
        C: 'BI Engine is designed for sub-second BI aggregations on datasets fitting within its memory cap (~250 GB max per reservation), not arbitrary substring searches across a 100 TB JSON log corpus.',
      },
    },
    es: {
      question:
        'Tu equipo SRE almacena 100 TB de logs de microservicios en una tabla de BigQuery particionada por `event_date`, donde cada fila contiene una columna semiestructurada `JSON` llamada `payload`. Durante incidentes, los ingenieros ejecutan consultas ad-hoc tipo "aguja en un pajar" buscando trace IDs, tokens de usuario o códigos de error arbitrarios (como `ERR_40912`) a lo largo de 30 días. Actualmente los filtros `LIKE` escanean más de 40 TB por consulta y tardan más de 3 minutos. Necesitas reducir drásticamente la latencia y los bytes escaneados para búsquedas de tokens arbitrarios dentro de `payload` sin aplanar cientos de claves JSON dinámicas. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Reconstruir la tabla `observability.app_logs` con `CLUSTER BY payload, service_name` para que BigQuery ordene y pode bloques de almacenamiento por contenido JSON.',
        },
        {
          label: 'B',
          text: 'Crear una Materialized View de BigQuery sobre `observability.app_logs` que prefiltre `TO_JSON_STRING(payload) LIKE \'%ERR_%\'` para responder todas las consultas de incidentes desde resultados precalculados.',
        },
        {
          label: 'C',
          text: 'Comprar una reserva de 250 GB de BigQuery BI Engine para el proyecto `observability` a fin de cachear en memoria los 100 TB de logs JSON para filtrado de subcadenas.',
        },
        {
          label: 'D',
          text: 'Crear un BigQuery Search Index sobre la columna `payload` (`CREATE SEARCH INDEX ... ON observability.app_logs(payload)`) y reescribir las consultas con la función `SEARCH()` para que BigQuery pode los bloques que no coinciden mediante el índice invertido.',
        },
      ],
      explanation:
        'Los BigQuery Search Indexes construyen un índice invertido de tokens gestionado sobre columnas `STRING`, `JSON`, `ARRAY` y `STRUCT`, diseñado específicamente para búsquedas "aguja en un pajar" en grandes tablas de logs semiestructurados. Al crear el índice de búsqueda sobre `payload` y consultar con `SEARCH(payload, \'ERR_40912\')`, BigQuery localiza el token en el índice y escanea solo la mínima fracción de bloques que contienen ese valor, reduciendo latencia y bytes escaneados en órdenes de magnitud.',
      examTip:
        'BigQuery Search Index (`CREATE SEARCH INDEX` + `SEARCH()`) es la respuesta exacta en GCP para búsquedas puntuales en tablas masivas de logs `JSON` o `STRING` (recuerda: NO se puede hacer `CLUSTER BY` sobre columnas `JSON`).',
      distractors: {
        A: 'BigQuery no soporta clustering sobre el tipo de dato `JSON`; ejecutar `CLUSTER BY payload` produce un error de esquema.',
        B: 'Las Materialized Views no pueden indexar tokens arbitrarios ad-hoc (como trace IDs únicos o nuevos códigos de error) ni acelerar búsquedas arbitrarias con `LIKE \'%...%\'`.',
        C: 'BI Engine está pensado para agregaciones BI subsegundo sobre datasets que quepan en su límite de memoria (~250 GB máx. por reserva), no para búsquedas arbitrarias sobre 100 TB de logs JSON.',
      },
    },
  },
  {
    id: 'exam2-29',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'CDC', 'Storage Write API', 'max_staleness'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/change-data-capture',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'Your payments platform streams 15,000 row-level `UPSERT` and `DELETE` events per second from an operational database into a 40 TB BigQuery table (`payments.transactions`) partitioned by `created_date`. Currently, events land in a staging table and a scheduled `MERGE` statement runs every 2 minutes against `payments.transactions`. Because updates touch historical partitions from the last 60 days, each `MERGE` rewrites gigabytes of immutable storage blocks, exhausting your 1,500-slot reservation. Downstream analytical dashboards can tolerate up to 5 minutes of data staleness. How should you redesign this ingestion pattern?',
      options: [
        {
          label: 'A',
          text: 'Keep the 2-minute staging-table `MERGE` architecture, but upgrade the reservation to BigQuery Enterprise Plus with 4,000 autoscaling slots to absorb the partition rewrites.',
        },
        {
          label: 'B',
          text: 'Define an unenforced `PRIMARY KEY` on `payments.transactions`, stream `UPSERT` and `DELETE` records directly using the BigQuery Storage Write API with the `_CHANGE_TYPE` pseudocolumn, and configure `max_staleness = INTERVAL 5 MINUTE` on the table so background merges amortize compaction costs without forcing on-the-fly query merges.',
        },
        {
          label: 'C',
          text: 'Switch ingestion to the legacy BigQuery `tabledata.insertAll` streaming API and pass a deterministic `insertId` per transaction so BigQuery automatically overwrites updated rows and removes deleted rows.',
        },
        {
          label: 'D',
          text: 'Replace the `MERGE` statement with a scheduled `CREATE OR REPLACE TABLE` query every 5 minutes using `QUALIFY ROW_NUMBER() OVER (PARTITION BY transaction_id ORDER BY updated_at DESC) = 1`.',
        },
      ],
      explanation:
        'BigQuery Change Data Capture (CDC) via the Storage Write API (`_CHANGE_TYPE = \'UPSERT\' | \'DELETE\'` and optional `_CHANGE_SEQUENCE_NUMBER`) eliminates the write-amplification bottleneck of frequent batch `MERGE` jobs. BigQuery stores incoming mutations in a delta buffer and merges them asynchronously in the background. Setting `max_staleness = INTERVAL 5 MINUTE` instructs BigQuery that queries do not need to merge uncompacted delta rows newer than 5 minutes at read time, drastically reducing query slot consumption while meeting the dashboard freshness SLA.',
      examTip:
        'High-frequency BigQuery UPSERT/DELETEs breaking slots via repeated `MERGE` -> BigQuery CDC via Storage Write API (`_CHANGE_TYPE`) + `PRIMARY KEY (NOT ENFORCED)` + `max_staleness`.',
      distractors: {
        A: 'Adding 4,000 Enterprise Plus slots throws expensive compute at a fundamental write-amplification anti-pattern without fixing repeated full-partition rewrites.',
        C: 'The legacy `tabledata.insertAll` API only offers best-effort duplicate insert suppression within a short window (~1 minute); it does not support `UPSERT` or `DELETE` CDC semantics.',
        D: '`CREATE OR REPLACE TABLE` rewrites the entire 40 TB table every 5 minutes, causing extreme slot consumption, storage churn, and table unavailability risk.',
      },
    },
    es: {
      question:
        'Tu plataforma de pagos transmite en streaming 15,000 eventos por segundo de tipo `UPSERT` y `DELETE` desde una base de datos operacional hacia una tabla de BigQuery de 40 TB (`payments.transactions`) particionada por `created_date`. Actualmente los eventos llegan a una tabla staging y una sentencia `MERGE` programada se ejecuta cada 2 minutos contra `payments.transactions`. Dado que las actualizaciones tocan particiones históricas de los últimos 60 días, cada `MERGE` reescribe gigabytes de bloques de almacenamiento, agotando tu reserva de 1,500 slots. Los dashboards analíticos toleran hasta 5 minutos de desfase (staleness). ¿Cómo debes rediseñar este patrón de ingesta?',
      options: [
        {
          label: 'A',
          text: 'Mantener la arquitectura de `MERGE` cada 2 minutos desde staging, pero actualizar la reserva a BigQuery Enterprise Plus con 4,000 slots autoescalables para absorber las reescrituras de particiones.',
        },
        {
          label: 'B',
          text: 'Definir una `PRIMARY KEY` (not enforced) en `payments.transactions`, transmitir los registros `UPSERT` y `DELETE` directamente con la BigQuery Storage Write API usando la pseudocolumna `_CHANGE_TYPE` y configurar `max_staleness = INTERVAL 5 MINUTE` en la tabla para que las fusiones en segundo plano amorticen el coste sin forzar fusiones al vuelo en cada consulta.',
        },
        {
          label: 'C',
          text: 'Cambiar la ingesta a la API legacy de streaming `tabledata.insertAll` y pasar un `insertId` determinista por transacción para que BigQuery sobrescriba automáticamente las filas actualizadas y borre las eliminadas.',
        },
        {
          label: 'D',
          text: 'Reemplazar la sentencia `MERGE` por una consulta programada `CREATE OR REPLACE TABLE` cada 5 minutos usando `QUALIFY ROW_NUMBER() OVER (PARTITION BY transaction_id ORDER BY updated_at DESC) = 1`.',
        },
      ],
      explanation:
        'BigQuery Change Data Capture (CDC) a través de la Storage Write API (`_CHANGE_TYPE = \'UPSERT\' | \'DELETE\'` y opcionalmente `_CHANGE_SEQUENCE_NUMBER`) elimina el cuello de botella de amplificación de escritura de los jobs `MERGE` frecuentes. BigQuery almacena las mutaciones entrantes en un búfer delta y las compacta en segundo plano. Configurar `max_staleness = INTERVAL 5 MINUTE` permite que las consultas lean el estado base ya fusionado dentro de la ventana de 5 minutos sin pagar cómputo de fusión en tiempo de lectura, cumpliendo el SLA de frescura.',
      examTip:
        'UPSERT/DELETE de alta frecuencia en BigQuery saturando slots con `MERGE` repetidos -> BigQuery CDC mediante Storage Write API (`_CHANGE_TYPE`) + `PRIMARY KEY (NOT ENFORCED)` + `max_staleness`.',
      distractors: {
        A: 'Añadir 4,000 slots de Enterprise Plus solo arroja cómputo costoso sobre un antipatrón de amplificación de escritura sin eliminar las reescrituras constantes de particiones.',
        C: 'La API legacy `tabledata.insertAll` solo ofrece deduplicación best-effort de inserciones durante una ventana corta (~1 minuto) y no soporta semántica CDC de `UPSERT` ni `DELETE`.',
        D: '`CREATE OR REPLACE TABLE` reescribe los 40 TB completos cada 5 minutos, disparando el consumo de slots y la rotación de almacenamiento.',
      },
    },
  },
  {
    id: 'exam2-30',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Storage', 'Bucket Lock', 'WORM', 'Compliance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage/docs/bucket-lock',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A regulated broker-dealer must archive daily trade confirmation PDFs and audit records in Cloud Storage for 7 years to comply with SEC Rule 17a-4 Write-Once-Read-Many (WORM) mandates. Auditors require a cryptographic guarantee that no user—including Project Owners and Organization Administrators—can delete archived objects or shorten the 7-year retention window. Additionally, the legal team must be able to freeze individual archived objects indefinitely when a regulatory subpoena arrives, even after the 7-year period expires. Which Cloud Storage configuration satisfies all requirements?',
      options: [
        {
          label: 'A',
          text: 'Enable Object Versioning on the bucket, configure an Object Lifecycle Management rule to delete noncurrent versions after 2,555 days, and restrict bucket deletion with an IAM Deny Policy.',
        },
        {
          label: 'B',
          text: 'Configure a 7-year bucket Retention Policy without locking it, enable Uniform Bucket-Level Access, and remove `storage.buckets.update` permissions from all custom IAM roles.',
        },
        {
          label: 'C',
          text: 'Configure a 7-year bucket Retention Policy and permanently lock it using Bucket Lock (ensuring irreversible WORM immutability), and apply a Temporary Hold or Event-Based Hold to specific objects subject to legal subpoenas.',
        },
        {
          label: 'D',
          text: 'Store all trade confirmations in the Archive storage class and set the bucket’s Soft Delete retention duration to 7 years so deleted objects can always be recovered during an audit.',
        },
      ],
      explanation:
        'Cloud Storage **Bucket Lock** permanently locks a bucket’s Retention Policy so that neither the policy nor the bucket can be shortened or deleted until every object meets the retention period—not even by an Organization Administrator. This directly satisfies SEC Rule 17a-4 WORM compliance. To preserve specific objects beyond the 7-year retention window during litigation or subpoenas, you place an **Object Hold** (Temporary Hold or Event-Based Hold) on those objects, preventing deletion until the hold is explicitly released.',
      examTip:
        'SEC Rule 17a-4 / FINRA WORM in GCS = Retention Policy + **LOCKED** (Bucket Lock) + Object Holds (Temporary or Event-Based) for legal freezes beyond the retention window.',
      distractors: {
        A: 'Object Versioning and Lifecycle rules can be disabled or modified by privileged administrators and do not enforce immutable WORM compliance.',
        B: 'An unlocked Retention Policy can still be shortened or removed by a Project Owner or Org Admin restoring their IAM permissions, failing SEC 17a-4 WORM audits.',
        D: 'Archive storage class is purely a pricing/access tier (not an immutability lock), and Soft Delete supports a maximum retention duration of 90 days—not 7 years.',
      },
    },
    es: {
      question:
        'Una firma de corretaje regulada debe archivar confirmaciones diarias de operaciones en PDF y registros de auditoría en Cloud Storage durante 7 años para cumplir con la normativa WORM (Write-Once-Read-Many) de la SEC Rule 17a-4. Los auditores exigen la garantía de que ningún usuario —incluidos Project Owners y Organization Administrators— pueda borrar objetos archivados ni acortar la ventana de retención de 7 años. Además, el equipo legal debe poder congelar objetos individuales indefinidamente cuando llega una citación judicial, incluso después de vencidos los 7 años. ¿Qué configuración de Cloud Storage cumple todos los requisitos?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Object Versioning en el bucket, configurar una regla de Object Lifecycle Management para borrar versiones no actuales tras 2,555 días y restringir el borrado del bucket con una IAM Deny Policy.',
        },
        {
          label: 'B',
          text: 'Configurar una Retention Policy de 7 años en el bucket sin bloquearla, habilitar Uniform Bucket-Level Access y eliminar el permiso `storage.buckets.update` de todos los roles IAM personalizados.',
        },
        {
          label: 'C',
          text: 'Configurar una Retention Policy de 7 años en el bucket y bloquearla permanentemente mediante Bucket Lock (garantizando inmutabilidad WORM irreversible), y aplicar un Temporary Hold o Event-Based Hold a los objetos específicos sujetos a citaciones legales.',
        },
        {
          label: 'D',
          text: 'Almacenar todas las confirmaciones en la clase Archive y configurar la duración de Soft Delete del bucket en 7 años para que los objetos eliminados siempre puedan recuperarse en una auditoría.',
        },
      ],
      explanation:
        'Cloud Storage **Bucket Lock** bloquea permanentemente la Retention Policy de un bucket de modo que nadie —ni siquiera un Organization Administrator— pueda acortar la retención ni eliminar objetos antes de cumplirse los 7 años, cumpliendo directamente la normativa WORM SEC Rule 17a-4. Para retener objetos específicos más allá de los 7 años durante litigios o citaciones, se aplica un **Object Hold** (Temporary Hold o Event-Based Hold), impidiendo su eliminación hasta que se libere explícitamente.',
      examTip:
        'Cumplimiento WORM SEC Rule 17a-4 / FINRA en GCS = Retention Policy + **LOCKED** (Bucket Lock) + Object Holds (Temporary o Event-Based) para bloqueos legales más allá del plazo.',
      distractors: {
        A: 'Object Versioning y las reglas de Lifecycle pueden ser modificadas o desactivadas por administradores con privilegios y no proporcionan inmutabilidad WORM certificable.',
        B: 'Una Retention Policy sin bloquear puede ser acortada o eliminada por un Project Owner u Org Admin que restaure sus permisos IAM, incumpliendo las auditorías WORM.',
        D: 'La clase Archive es solo un nivel tarifario (no impide borrados), y Soft Delete tiene un límite máximo de retención de 90 días, no 7 años.',
      },
    },
  },
  {
    id: 'exam2-31',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigLake', 'BigQuery', 'Parquet', 'Metadata Caching'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/biglake-intro',
    codeSnippet: `CREATE EXTERNAL TABLE retail_lake.sales_biglake
WITH PARTITION COLUMNS (
  dt DATE
)
WITH CONNECTION \`my-proj.us.gcs-biglake-conn\`
OPTIONS (
  format = 'PARQUET',
  uris = ['gs://corp-retail-lake/sales/*'],
  hive_partition_uri_prefix = 'gs://corp-retail-lake/sales',
  metadata_cache_mode = 'AUTOMATIC',
  max_staleness = INTERVAL 30 MINUTE
);`,
    correctAnswers: ['A'],
    en: {
      question:
        'A retail enterprise maintains 50 TB of Hive-partitioned Parquet files in Cloud Storage (`gs://corp-retail-lake/sales/dt=2026-01-01/`). Both Dataproc Spark ML pipelines and Looker dashboards powered by BigQuery must query this dataset. Architecture standards mandate that (1) Parquet files in Cloud Storage remain the single source of truth with zero 50 TB data duplication, (2) BigQuery enforces row-level and column-level security without granting analysts IAM read permissions on the GCS bucket, and (3) repeated BI queries avoid slow GCS directory-listing latency across hundreds of thousands of Parquet files. Which design should you implement?',
      options: [
        {
          label: 'A',
          text: 'Create a BigLake external table over the Hive-partitioned GCS Parquet files using a Cloud Resource Connection, and enable `metadata_cache_mode = \'AUTOMATIC\'` with an appropriate `max_staleness` interval.',
        },
        {
          label: 'B',
          text: 'Load the 50 TB of Parquet files into a BigQuery Native Table partitioned by `dt` and schedule nightly exports back to GCS so Spark stays synchronized.',
        },
        {
          label: 'C',
          text: 'Create a standard BigQuery External Table pointing directly to `gs://corp-retail-lake/sales/*` with Hive partitioning enabled and apply BigQuery row-level access policies.',
        },
        {
          label: 'D',
          text: 'Deploy BigQuery Omni over the Cloud Storage bucket to run federated queries with local metadata caching while leaving the Parquet files untouched.',
        },
      ],
      explanation:
        '**BigLake tables** unify data lakes and data warehouses by delegating Cloud Storage access to a BigQuery Cloud Resource Connection (service account), so analysts never need GCS IAM permissions while BigQuery enforces fine-grained row-level security, column-level security, and data masking. Enabling **metadata caching** (`metadata_cache_mode = \'AUTOMATIC\'` + `max_staleness`) caches file lists, partitions, and statistics in BigQuery, eliminating expensive repeated GCS metadata listings across hundreds of thousands of Parquet files while keeping GCS Parquet as the single source of truth for Spark.',
      examTip:
        'Need GCS Parquet as single source of truth + BigQuery row/column security without GCS IAM + fast repeated queries over many files -> **BigLake table** with `metadata_cache_mode = \'AUTOMATIC\'`.',
      distractors: {
        B: 'Loading 50 TB into a BigQuery Native Table duplicates the entire dataset and introduces fragile bidirectional synchronization with Spark.',
        C: 'Standard BigQuery External Tables require end users to hold GCS read IAM permissions, do not support BigQuery row-level or column-level security, and lack BigLake metadata caching.',
        D: 'BigQuery Omni is used for querying data stored in external clouds (AWS S3 and Azure Blob Storage), not Google Cloud Storage.',
      },
    },
    es: {
      question:
        'Una empresa minorista mantiene 50 TB de archivos Parquet particionados estilo Hive en Cloud Storage (`gs://corp-retail-lake/sales/dt=2026-01-01/`). Tanto los pipelines ML de Dataproc Spark como los dashboards de Looker sobre BigQuery deben consultar este dataset. Los estándares arquitectónicos exigen que: (1) los archivos Parquet en Cloud Storage sigan siendo la única fuente de verdad sin duplicar 50 TB, (2) BigQuery aplique seguridad a nivel de fila y columna sin otorgar a los analistas permisos IAM de lectura sobre el bucket de GCS, y (3) las consultas BI repetidas eviten la latencia de listar cientos de miles de archivos en GCS. ¿Qué diseño debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Crear una tabla externa BigLake sobre los archivos Parquet particionados en GCS usando una Cloud Resource Connection, y habilitar `metadata_cache_mode = \'AUTOMATIC\'` con un intervalo `max_staleness` adecuado.',
        },
        {
          label: 'B',
          text: 'Cargar los 50 TB de archivos Parquet en una tabla nativa de BigQuery particionada por `dt` y programar exportaciones nocturnas de vuelta a GCS para mantener sincronizado a Spark.',
        },
        {
          label: 'C',
          text: 'Crear una BigQuery External Table estándar apuntando directamente a `gs://corp-retail-lake/sales/*` con particionamiento Hive habilitado y aplicar políticas de acceso por fila en BigQuery.',
        },
        {
          label: 'D',
          text: 'Desplegar BigQuery Omni sobre el bucket de Cloud Storage para ejecutar consultas federadas con caché local de metadatos dejando los archivos Parquet intactos.',
        },
      ],
      explanation:
        'Las **tablas BigLake** unifican data lakes y data warehouses delegando el acceso a Cloud Storage a una Cloud Resource Connection (cuenta de servicio), por lo que los analistas nunca necesitan permisos IAM en GCS mientras BigQuery aplica seguridad granular por fila, por columna y enmascaramiento. Habilitar **metadata caching** (`metadata_cache_mode = \'AUTOMATIC\'` + `max_staleness`) cachea la lista de archivos, particiones y estadísticas en BigQuery, eliminando costosos listados repetidos en GCS mientras mantiene Parquet como única fuente de verdad para Spark.',
      examTip:
        'Parquet en GCS como fuente única + seguridad por fila/columna en BigQuery sin IAM en GCS + consultas rápidas sobre muchos archivos -> **tabla BigLake** con `metadata_cache_mode = \'AUTOMATIC\'`.',
      distractors: {
        B: 'Cargar 50 TB en una tabla nativa de BigQuery duplica todo el volumen de datos e introduce una sincronización bidireccional frágil y costosa con Spark.',
        C: 'Las tablas externas estándar de BigQuery exigen que los usuarios tengan permisos de lectura en GCS, no soportan seguridad por fila/columna de BigQuery y carecen de metadata caching.',
        D: 'BigQuery Omni sirve para consultar datos almacenados en nubes externas (AWS S3 y Azure Blob Storage), no en Google Cloud Storage.',
      },
    },
  },
  {
    id: 'exam2-32',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Column Families', 'Garbage Collection', 'cbt'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/garbage-collection',
    codeSnippet: `# Configuring Cloud Bigtable Garbage Collection via cbt CLI
cbt -project=iot-prod -instance=telemetry-bt \\
  setgcpolicy sensor_readings metrics "maxage=30d || maxversions=3"`,
    correctAnswers: ['D'],
    en: {
      question:
        'An industrial IoT team is designing a Cloud Bigtable table (`sensor_readings`) to ingest 180 distinct telemetry metrics from 2 million devices. A developer proposes creating 180 separate column families (one per metric) and setting an intersection garbage collection policy (`maxage=30d && maxversions=3`) so Bigtable deletes any cell that is either older than 30 days OR exceeds the 3 most recent versions. Before moving to production, you review the schema for Bigtable best practices and retention correctness. What should you recommend?',
      options: [
        {
          label: 'A',
          text: 'Keep the 180 separate column families so each metric compacts independently, and change the garbage collection rule to a union policy (`maxage=30d || maxversions=3`).',
        },
        {
          label: 'B',
          text: 'Consolidate the 180 metrics into 2–5 logical column families with short column qualifiers, and keep the intersection garbage collection policy (`maxage=30d && maxversions=3`) so cells are purged as soon as either limit is exceeded.',
        },
        {
          label: 'C',
          text: 'Keep the 180 column families with no Bigtable garbage collection policy, and run a nightly Dataflow batch pipeline to delete cells older than 30 days or beyond 3 versions.',
        },
        {
          label: 'D',
          text: 'Consolidate the 180 metrics into a small number of column families (well below the 100 column-family limit) using concise column qualifiers, and configure a union garbage collection policy (`maxage=30d || maxversions=3`).',
        },
      ],
      explanation:
        'Cloud Bigtable recommends keeping the total number of column families per table under **100** (ideally far fewer), because each column family carries memory and compaction overhead across every tablet; grouping related metrics into a few column families with short column qualifiers (since qualifiers are stored per cell) is a core schema best practice. For garbage collection, a **union** rule (`||`) marks a cell for deletion if **either** condition is met (older than 30 days **OR** more than 3 versions exist), whereas an intersection rule (`&&`) deletes a cell only when **both** conditions are simultaneously true.',
      examTip:
        'Bigtable GC logic is a classic exam trap: **Union (`||`)** = delete when EITHER condition is met (stricter retention, keeps less data). **Intersection (`&&`)** = delete only when BOTH conditions are met (keeps more data). Always keep column families < 100.',
      distractors: {
        A: 'Creating 180 column families exceeds Cloud Bigtable’s 100 column-family best-practice limit, degrading tablet memory efficiency and compaction performance.',
        B: 'An intersection policy (`&&`) only deletes a cell when it is BOTH older than 30 days AND exceeds 3 versions—meaning 6-month-old data with only 1–3 versions would never be garbage collected.',
        C: 'Exceeding 100 column families hurts performance, and writing a custom Dataflow job to manually delete expired cells wastes compute and write throughput when native Bigtable GC handles expiration automatically during compaction.',
      },
    },
    es: {
      question:
        'Un equipo de IoT industrial está diseñando una tabla de Cloud Bigtable (`sensor_readings`) para ingerir 180 métricas de telemetría distintas desde 2 millones de dispositivos. Un desarrollador propone crear 180 column families separadas (una por métrica) y establecer una política de garbage collection de intersección (`maxage=30d && maxversions=3`) para que Bigtable elimine cualquier celda que tenga más de 30 días de antigüedad O que supere las 3 versiones más recientes. Antes de pasar a producción, revisas el esquema según las mejores prácticas de Bigtable y la exactitud de retención. ¿Qué debes recomendar?',
      options: [
        {
          label: 'A',
          text: 'Mantener las 180 column families separadas para que cada métrica se compacte de forma independiente y cambiar la regla de garbage collection a una política de unión (`maxage=30d || maxversions=3`).',
        },
        {
          label: 'B',
          text: 'Consolidar las 180 métricas en 2–5 column families lógicas con column qualifiers cortos y mantener la política de garbage collection de intersección (`maxage=30d && maxversions=3`) para purgar celdas en cuanto se supere cualquiera de los límites.',
        },
        {
          label: 'C',
          text: 'Mantener las 180 column families sin política de garbage collection en Bigtable y ejecutar un pipeline batch nocturno de Dataflow para eliminar celdas con más de 30 días o más de 3 versiones.',
        },
        {
          label: 'D',
          text: 'Consolidar las 180 métricas en un número reducido de column families (muy por debajo del límite de 100) usando column qualifiers concisos, y configurar una política de garbage collection de unión (`maxage=30d || maxversions=3`).',
        },
      ],
      explanation:
        'Cloud Bigtable recomienda mantener el número de column families por tabla por debajo de **100** (idealmente solo unas pocas), ya que cada column family añade sobrecarga de memoria y compactación en cada tablet; agrupar métricas relacionadas con qualifiers cortos (que se repiten en cada celda) es una práctica fundamental. En garbage collection, una regla de **unión** (`||`) elimina la celda si se cumple **cualquiera** de las condiciones (más de 30 días **O** más de 3 versiones), mientras que la intersección (`&&`) solo elimina cuando se cumplen **ambas** condiciones a la vez.',
      examTip:
        'Trampa clásica del examen en Bigtable GC: **Unión (`||`)** = borra si se cumple CUALQUIERA de las reglas (retención más estricta). **Intersección (`&&`)** = borra solo si se cumplen AMBAS a la vez. Y mantén siempre < 100 column families.',
      distractors: {
        A: 'Crear 180 column families supera el límite recomendado de 100 por tabla en Cloud Bigtable, degradando la memoria de tablets y el rendimiento de compactación.',
        B: 'Una política de intersección (`&&`) solo borra una celda cuando tiene más de 30 días Y ADEMÁS supera 3 versiones; si una celda solo tiene 1–3 versiones, nunca se borraría aunque tenga años de antigüedad.',
        C: 'Superar las 100 column families perjudica el rendimiento, y construir un job manual de Dataflow desperdicia cómputo y escrituras cuando el garbage collection nativo de Bigtable lo ejecuta automáticamente en compactación.',
      },
    },
  },
  {
    id: 'exam2-33',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataplex', 'Data Governance', 'Dataproc Metastore', 'Zones'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataplex/docs/lake-overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'Your enterprise data estate spans 14 Cloud Storage buckets (a mix of raw landing JSON/CSV files and cleansed Hive-partitioned Parquet datasets) and 8 BigQuery datasets distributed across 6 Google Cloud projects. Data governance leads want to organize these assets into a unified logical domain without physically moving or duplicating any files, enforce separation between unstructured staging buckets and schema-validated curated assets, and automatically discover and register GCS tables into both BigQuery and Dataproc Metastore. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Consolidate all 14 GCS buckets into a single central GCS bucket using Storage Transfer Service, then manually attach Data Catalog tag templates to classify raw versus curated prefixes.',
        },
        {
          label: 'B',
          text: 'Create a Dataplex Lake with a Raw Zone (attaching the raw JSON/CSV GCS buckets) and a Curated Zone (attaching the cleansed Parquet GCS buckets and BigQuery datasets), and enable automated Dataplex Discovery to register discovered tables in Dataproc Metastore and BigQuery without moving data.',
        },
        {
          label: 'C',
          text: 'Create a Dataplex Lake with a single Curated Zone, attach all 14 GCS buckets and 8 BigQuery datasets into that zone, and enable Discovery so Dataplex automatically converts raw JSON files into Parquet.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery Analytics Hub Data Exchange across the 6 projects, publish all 14 GCS buckets as listings, and enable automatic table synchronization with Dataproc Metastore.',
        },
      ],
      explanation:
        '**Dataplex** provides centralized data mesh governance over distributed GCS buckets and BigQuery datasets across projects without moving underlying data. A **Dataplex Lake** logically groups domain assets into **Raw Zones** (supporting structured, semi-structured, and unstructured raw data in any format) and **Curated Zones** (enforcing structured, compatible schemas and clean Hive-style partitions for analytics). Enabling automated **Dataplex Discovery** scans attached GCS buckets, infers schemas and partitions, and automatically registers metadata tables into both BigQuery and Dataproc Metastore.',
      examTip:
        'Dataplex Lakes organize multi-project GCS + BigQuery assets **without moving data**: Raw Zone = landing/unstructured/any format; Curated Zone = schema-enforced Parquet/Avro/ORC/BQ; Discovery = auto-registers tables in BigQuery & Dataproc Metastore.',
      distractors: {
        A: 'Moving data into a single bucket violates the requirement not to move/duplicate files and lacks automated schema discovery into Dataproc Metastore and BigQuery.',
        C: 'Dataplex Curated Zones reject heterogeneous raw files that violate structured format/schema rules, and Dataplex Discovery registers metadata—it does not automatically rewrite JSON files into Parquet.',
        D: 'Analytics Hub is a data-sharing platform for BigQuery datasets/clean rooms, not a lakehouse governance plane for cataloging multi-format GCS buckets into Dataproc Metastore.',
      },
    },
    es: {
      question:
        'El ecosistema de datos de tu empresa abarca 14 buckets de Cloud Storage (una mezcla de archivos crudos JSON/CSV de aterrizaje y datasets depurados en Parquet particionado Hive) y 8 datasets de BigQuery distribuidos en 6 proyectos de Google Cloud. Los responsables de gobernanza quieren organizar estos activos en un dominio lógico unificado sin mover ni duplicar físicamente ningún archivo, exigir separación entre buckets de staging no estructurados y activos curados con esquema validado, y descubrir y registrar automáticamente las tablas de GCS tanto en BigQuery como en Dataproc Metastore. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Consolidar los 14 buckets de GCS en un único bucket central con Storage Transfer Service y luego adjuntar manualmente plantillas de etiquetas en Data Catalog para clasificar prefijos raw frente a curated.',
        },
        {
          label: 'B',
          text: 'Crear un Dataplex Lake con una Raw Zone (adjuntando los buckets GCS de JSON/CSV crudos) y una Curated Zone (adjuntando los buckets GCS de Parquet depurado y los datasets de BigQuery), y habilitar Dataplex Discovery automático para registrar las tablas descubiertas en Dataproc Metastore y BigQuery sin mover datos.',
        },
        {
          label: 'C',
          text: 'Crear un Dataplex Lake con una única Curated Zone, adjuntar los 14 buckets de GCS y los 8 datasets de BigQuery en esa zona y habilitar Discovery para que Dataplex convierta automáticamente los JSON crudos a Parquet.',
        },
        {
          label: 'D',
          text: 'Crear un Data Exchange en BigQuery Analytics Hub entre los 6 proyectos, publicar los 14 buckets de GCS como listings y habilitar la sincronización automática de tablas con Dataproc Metastore.',
        },
      ],
      explanation:
        '**Dataplex** ofrece gobernanza centralizada sobre buckets de GCS y datasets de BigQuery distribuidos entre proyectos sin mover los datos físicos. Un **Dataplex Lake** organiza los activos en **Raw Zones** (que aceptan datos estructurados, semiestructurados y no estructurados en cualquier formato) y **Curated Zones** (que exigen formatos estructurados, esquemas compatibles y particiones limpias). Habilitar **Dataplex Discovery** escanea automáticamente los buckets adjuntos, infiere esquemas/particiones y registra las tablas en BigQuery y Dataproc Metastore.',
      examTip:
        'Dataplex Lakes gobierna GCS + BigQuery multiproyecto **sin mover datos**: Raw Zone = staging/cualquier formato; Curated Zone = esquema validado; Discovery = registro automático en BigQuery y Dataproc Metastore.',
      distractors: {
        A: 'Mover todos los archivos a un único bucket incumple el requisito de no mover datos y no automatiza el descubrimiento de esquemas hacia Dataproc Metastore y BigQuery.',
        C: 'Las Curated Zones rechazan archivos crudos heterogéneos que no cumplan reglas de esquema estructurado, y Dataplex Discovery solo registra metadatos; no convierte archivos JSON a Parquet.',
        D: 'Analytics Hub es una plataforma para compartir datasets/listings de BigQuery, no un plano de gobernanza para catalogar buckets GCS multifomato en Dataproc Metastore.',
      },
    },
  },
  {
    id: 'exam2-34',
    examId: 'mock-2',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud SQL', 'High Availability', 'Read Replicas', 'Disaster Recovery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/sql/docs/postgres/high-availability',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A B2B SaaS application runs its transactional database on Cloud SQL for PostgreSQL in `us-central1`. Engineering and SLA requirements dictate two capabilities: (1) automatic failover in under 60 seconds with zero committed-data loss (RPO = 0) if a single compute zone in `us-central1` experiences an outage, and (2) low-latency local read queries for European reporting users, plus the ability to manually promote the European database to primary if the entire `us-central1` region fails. Which Cloud SQL topology meets both requirements?',
      options: [
        {
          label: 'A',
          text: 'Enable High Availability (regional configuration) on the `us-central1` primary instance for synchronous cross-zone automatic failover, AND create a Cross-Region Read Replica in `europe-west1` to serve local European reads and support manual DR promotion.',
        },
        {
          label: 'B',
          text: 'Deploy a single-zone primary in `us-central1` paired with a Cross-Region Read Replica in `europe-west1`, relying on the Cross-Region Read Replica to perform automatic zero-data-loss failover during both zonal and regional outages.',
        },
        {
          label: 'C',
          text: 'Enable High Availability (regional configuration) on the `us-central1` primary and configure European reporting apps to query the regional standby instance directly to offload read traffic.',
        },
        {
          label: 'D',
          text: 'Deploy two independent Cloud SQL primary instances—one in `us-central1` and one in `europe-west1`—with built-in synchronous active-active multi-region replication.',
        },
      ],
      explanation:
        'Cloud SQL **High Availability (regional configuration)** synchronously replicates data to a regional persistent disk with a hot standby VM in a secondary zone of the same region, delivering automatic failover (~60s RTO, RPO = 0) on a zonal failure. However, the HA standby cannot serve read queries and does not protect against a full regional outage. Pairing HA with a **Cross-Region Read Replica** in `europe-west1` provides asynchronous replication for low-latency European reads and gives operators a warm replica that can be manually promoted to standalone primary during a regional disaster.',
      examTip:
        'Cloud SQL distinction: **HA (regional)** = synchronous, automatic zonal failover, standby NOT readable. **Cross-Region Read Replica** = asynchronous, readable locally, manual promotion for regional DR. Combine both when you need zonal HA + remote reads/regional DR.',
      distractors: {
        B: 'Cross-Region Read Replicas use asynchronous replication (non-zero RPO) and do NOT automatically fail over when a zone or region goes down—promotion is manual.',
        C: 'A Cloud SQL HA standby instance cannot serve read queries; it only takes over after a failover event, and it resides in the same US region (high latency for Europe, no regional DR).',
        D: 'Cloud SQL does not support built-in active-active synchronous multi-region primaries; global synchronous multi-region writes require Cloud Spanner.',
      },
    },
    es: {
      question:
        'Una aplicación SaaS B2B ejecuta su base de datos transaccional en Cloud SQL for PostgreSQL en `us-central1`. Los requisitos de ingeniería y SLA exigen dos capacidades: (1) conmutación por error (failover) automática en menos de 60 segundos con cero pérdida de datos confirmados (RPO = 0) si falla una zona de cómputo en `us-central1`, y (2) consultas de lectura locales de baja latencia para usuarios de reportes en Europa, además de poder promover manualmente la instancia europea a primaria si cae toda la región `us-central1`. ¿Qué topología de Cloud SQL cumple ambos requisitos?',
      options: [
        {
          label: 'A',
          text: 'Habilitar High Availability (configuración regional) en la instancia primaria de `us-central1` para failover automático síncrono entre zonas, Y crear una Cross-Region Read Replica en `europe-west1` para servir lecturas locales en Europa y soportar promoción manual ante desastre regional.',
        },
        {
          label: 'B',
          text: 'Desplegar una primaria en una sola zona de `us-central1` junto con una Cross-Region Read Replica en `europe-west1`, confiando en la réplica interregional para ejecutar failover automático sin pérdida de datos ante fallos zonales y regionales.',
        },
        {
          label: 'C',
          text: 'Habilitar High Availability (configuración regional) en la primaria de `us-central1` y configurar las apps europeas de reportes para consultar directamente la instancia standby regional y descargar lecturas.',
        },
        {
          label: 'D',
          text: 'Desplegar dos instancias primarias independientes de Cloud SQL —una en `us-central1` y otra en `europe-west1`— con replicación nativa síncrona active-active multirregión.',
        },
      ],
      explanation:
        'Cloud SQL **High Availability (configuración regional)** replica datos de forma síncrona mediante disco persistente regional hacia una VM standby en otra zona de la misma región, proporcionando failover automático (~60 s RTO, RPO = 0) ante fallos zonales. Sin embargo, el standby HA no atiende lecturas ni protege ante la caída completa de la región. Combinar HA con una **Cross-Region Read Replica** en `europe-west1` añade replicación asíncrona para lecturas locales de baja latencia en Europa y permite promoción manual a primaria en un desastre regional.',
      examTip:
        'Diferencia clave en Cloud SQL: **HA (regional)** = síncrono, failover zonal automático, standby NO legible. **Cross-Region Read Replica** = asíncrono, legible localmente, promoción manual para DR regional. Combina ambos cuando necesites las dos capacidades.',
      distractors: {
        B: 'Las Cross-Region Read Replicas usan replicación asíncrona (RPO > 0) y NO realizan failover automático ante fallos zonales o regionales; su promoción es manual.',
        C: 'Una instancia standby HA de Cloud SQL no puede servir tráfico de lectura; además reside en la misma región de EE. UU. (alta latencia desde Europa y sin protección regional).',
        D: 'Cloud SQL no soporta primarias active-active síncronas multirregión de forma nativa; para escrituras síncronas multirregión se requiere Cloud Spanner.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 4: PREPARING AND USING DATA FOR ANALYSIS (exam2-35 to exam2-41)
  // =========================================================================
  {
    id: 'exam2-35',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Authorized Routines', 'Table Functions', 'Access Control'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/authorized-routines',
    codeSnippet: `-- Parameterized Table Function in shared dataset hr_reporting
CREATE OR REPLACE TABLE FUNCTION hr_reporting.get_dept_kpis(
  start_date DATE,
  end_date DATE,
  dept_id STRING
) AS (
  SELECT
    department_id,
    COUNT(DISTINCT employee_id) AS active_headcount,
    ROUND(AVG(tenure_months), 1) AS avg_tenure_months,
    COUNTIF(termination_date BETWEEN start_date AND end_date) AS attritions
  FROM hr_private.employee_records
  WHERE department_id = dept_id
    AND hire_date <= end_date
  GROUP BY department_id
);`,
    correctAnswers: ['D'],
    en: {
      question:
        'Your HR analytics team wants 60 business-unit managers to run dynamic attrition and headcount KPI queries by passing custom `start_date`, `end_date`, and `dept_id` arguments. Compliance strictly prohibits granting managers `bigquery.tables.getData` permissions on the underlying `hr_private.employee_records` table (which contains salaries and SSNs). Static Authorized Views do not meet the requirement because the date-range aggregation logic depends on runtime date parameters passed by the caller. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Create an Authorized View in `hr_reporting` that accepts `start_date`, `end_date`, and `dept_id` as view input parameters and authorize the view on `hr_private`.',
        },
        {
          label: 'B',
          text: 'Grant managers `roles/bigquery.dataViewer` on `hr_private.employee_records` and attach Column-Level Security policy tags to every column in the table.',
        },
        {
          label: 'C',
          text: 'Create the `hr_reporting.get_dept_kpis` Table Function and grant managers `roles/bigquery.dataViewer` on `hr_reporting`, without configuring any authorization on `hr_private`.',
        },
        {
          label: 'D',
          text: 'Create the parameterized Table Function `hr_reporting.get_dept_kpis` in `hr_reporting`, grant managers `roles/bigquery.dataViewer` on `hr_reporting`, and add `hr_reporting.get_dept_kpis` as an Authorized Routine on the `hr_private` dataset.',
        },
      ],
      explanation:
        '**BigQuery Authorized Routines** (supporting Table Functions / TVFs and Stored Procedures) extend the Authorized View pattern to parameterized SQL logic. By creating a Table Function in a separate `hr_reporting` dataset, authorizing that routine on the protected `hr_private` dataset, and granting managers read/execute access only to `hr_reporting`, callers can dynamically pass `start_date`, `end_date`, and `dept_id` and receive only pre-aggregated KPIs—while never holding permission to query the raw `hr_private.employee_records` table.',
      examTip:
        'Static SQL hiding raw tables -> Authorized View. **Parameterized** SQL (`start_date`, `department`) hiding raw tables -> **Authorized Routine** (Table Function / TVF authorized on the source dataset).',
      distractors: {
        A: 'BigQuery Views cannot accept runtime input parameters; parameterized queries returning result sets require a Table Function (TVF).',
        B: 'Applying restricted policy tags to every column blocks managers from reading the columns needed to compute aggregates, and granting `dataViewer` on `hr_private` violates the rule against raw table access.',
        C: 'Without authorizing the Table Function on the source dataset `hr_private`, BigQuery evaluates permissions using the caller’s credentials and rejects the query with an Access Denied error.',
      },
    },
    es: {
      question:
        'Tu equipo de analítica de RR. HH. quiere que 60 directores de unidad de negocio ejecuten consultas dinámicas de KPIs de rotación y plantilla pasando argumentos personalizados `start_date`, `end_date` y `dept_id`. Cumplimiento prohíbe estrictamente otorgar a los directores el permiso `bigquery.tables.getData` sobre la tabla subyacente `hr_private.employee_records` (que contiene salarios y números de seguridad social). Las Authorized Views estáticas no cubren el requisito porque la lógica de agregación depende de los parámetros de fechas enviados en tiempo de ejecución. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Crear una Authorized View en `hr_reporting` que acepte `start_date`, `end_date` y `dept_id` como parámetros de entrada de la vista y autorizarla sobre `hr_private`.',
        },
        {
          label: 'B',
          text: 'Otorgar a los directores `roles/bigquery.dataViewer` sobre `hr_private.employee_records` y adjuntar etiquetas de política de Column-Level Security a todas las columnas de la tabla.',
        },
        {
          label: 'C',
          text: 'Crear la Table Function `hr_reporting.get_dept_kpis` y otorgar a los directores `roles/bigquery.dataViewer` en `hr_reporting`, sin configurar ninguna autorización sobre `hr_private`.',
        },
        {
          label: 'D',
          text: 'Crear la Table Function parametrizada `hr_reporting.get_dept_kpis` en `hr_reporting`, otorgar a los directores `roles/bigquery.dataViewer` sobre `hr_reporting` y agregar `hr_reporting.get_dept_kpis` como Authorized Routine en el dataset `hr_private`.',
        },
      ],
      explanation:
        'Las **BigQuery Authorized Routines** (que admiten Table Functions / TVFs y Stored Procedures) amplían el patrón de Authorized Views a lógica SQL parametrizada. Al crear una Table Function en el dataset `hr_reporting`, autorizar dicha rutina sobre el dataset protegido `hr_private` y otorgar a los directores acceso únicamente a `hr_reporting`, los usuarios pueden pasar dinámicamente `start_date`, `end_date` y `dept_id` y obtener solo KPIs preagregados sin tener jamás permisos sobre la tabla cruda `hr_private.employee_records`.',
      examTip:
        'SQL estático ocultando tablas crudas -> Authorized View. SQL **parametrizado** (`start_date`, `department`) ocultando tablas crudas -> **Authorized Routine** (Table Function autorizada en el dataset origen).',
      distractors: {
        A: 'Las vistas de BigQuery no pueden aceptar parámetros de entrada en tiempo de ejecución; para devolver conjuntos de filas parametrizados se necesita una Table Function (TVF).',
        B: 'Restringir todas las columnas con policy tags impide a los directores calcular las agregaciones, y otorgar `dataViewer` sobre `hr_private` incumple la prohibición de acceso a la tabla cruda.',
        C: 'Sin autorizar la Table Function en el dataset origen `hr_private`, BigQuery valida los permisos con la identidad del usuario que consulta y rechaza la ejecución por falta de permisos.',
      },
    },
  },
  {
    id: 'exam2-36',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Differential Privacy', 'Data Security', 'Compliance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/differential-privacy',
    codeSnippet: `SELECT WITH DIFFERENTIAL_PRIVACY
  OPTIONS(
    epsilon = 1,
    delta = 1e-5,
    max_groups_contributed = 2,
    privacy_unit_column = patient_id
  )
  zip_code,
  age_bracket,
  COUNT(*) AS noisy_case_count,
  AVG(hospital_days, contribution_bounds_per_group => (0, 30)) AS avg_stay
FROM health_prod.patient_diagnoses
GROUP BY zip_code, age_bracket;`,
    correctAnswers: ['B'],
    en: {
      question:
        'A national public health agency must publish aggregate disease incidence statistics grouped by `zip_code` and `age_bracket` from a 20-million-row BigQuery table (`health_prod.patient_diagnoses`). Privacy auditors reject your current `GROUP BY ... HAVING COUNT(*) >= 10` query because an external adversary with auxiliary knowledge can still run overlapping cohort queries to execute a differencing attack and infer whether a specific individual was diagnosed. You need a native BigQuery SQL mechanism that provides mathematical protection against differencing and membership-inference attacks. What should you use?',
      options: [
        {
          label: 'A',
          text: 'Apply BigQuery Row-Level Access Policies on `health_prod.patient_diagnoses` combined with `HAVING COUNT(DISTINCT patient_id) >= 25` to prevent small-cohort inference.',
        },
        {
          label: 'B',
          text: 'Use BigQuery’s native `SELECT WITH DIFFERENTIAL_PRIVACY` clause specifying `privacy_unit_column = patient_id`, `epsilon`, and `delta` so BigQuery bounds per-patient contributions, drops small groups using noisy thresholding, and adds calibrated statistical noise to aggregate results.',
        },
        {
          label: 'C',
          text: 'De-identify `patient_id` using Sensitive Data Protection (Cloud DLP) deterministic encryption (`CRYPTO_DETERMINISTIC`) before executing standard `GROUP BY zip_code, age_bracket` queries.',
        },
        {
          label: 'D',
          text: 'Attach a BigQuery Dynamic Data Masking rule (`DEFAULT_MASKING_VALUE`) to `patient_id` and `zip_code` via Data Catalog policy tags before running standard aggregations.',
        },
      ],
      explanation:
        'BigQuery’s built-in **Differential Privacy** (`SELECT WITH DIFFERENTIAL_PRIVACY OPTIONS(epsilon=..., delta=..., privacy_unit_column=...)`) provides rigorous mathematical guarantees against differencing, reconstruction, and membership-inference attacks. By specifying `privacy_unit_column = patient_id`, BigQuery limits how much any single patient can influence the output (contribution bounding), suppresses sparse groups via noisy thresholds, and injects calibrated noise governed by the privacy parameters (`epsilon`, `delta`), preventing adversaries from isolating an individual by comparing overlapping aggregate queries.',
      examTip:
        'When a question mentions **differencing attacks**, **re-identification via overlapping aggregates**, or **calibrated noise** on public statistics in BigQuery -> `SELECT WITH DIFFERENTIAL_PRIVACY` (`epsilon`, `delta`, `privacy_unit_column`).',
      distractors: {
        A: 'Static k-anonymity thresholds (`HAVING COUNT >= 25`) remain mathematically vulnerable to differencing attacks between two overlapping queries that differ by a single person, and Row-Level Security does not add statistical noise.',
        C: 'Pseudonymizing `patient_id` hides the identifier column but leaves exact aggregate counts by `zip_code` and `age_bracket` completely unchanged and still vulnerable to differencing attacks.',
        D: 'Dynamic Data Masking replaces column values with nulls/defaults on direct reads; masking `zip_code` destroys the requested grouping, while masking only `patient_id` still yields exact un-noised counts.',
      },
    },
    es: {
      question:
        'Una agencia nacional de salud pública debe publicar estadísticas agregadas de incidencia de enfermedades agrupadas por `zip_code` y `age_bracket` a partir de una tabla de BigQuery de 20 millones de filas (`health_prod.patient_diagnoses`). Los auditores de privacidad rechazan tu consulta actual con `GROUP BY ... HAVING COUNT(*) >= 10` porque un adversario externo con conocimiento auxiliar aún puede lanzar consultas de cohortes superpuestas para ejecutar un ataque de diferenciación (differencing attack) e inferir si un individuo específico fue diagnosticado. Necesitas un mecanismo SQL nativo de BigQuery que aporte protección matemática frente a ataques de diferenciación e inferencia de pertenencia. ¿Qué debes usar?',
      options: [
        {
          label: 'A',
          text: 'Aplicar BigQuery Row-Level Access Policies sobre `health_prod.patient_diagnoses` junto con `HAVING COUNT(DISTINCT patient_id) >= 25` para impedir inferencias en cohortes pequeñas.',
        },
        {
          label: 'B',
          text: 'Usar la cláusula nativa `SELECT WITH DIFFERENTIAL_PRIVACY` de BigQuery especificando `privacy_unit_column = patient_id`, `epsilon` y `delta` para que BigQuery acote la contribución por paciente, elimine grupos pequeños con umbrales ruidosos e inyecte ruido estadístico calibrado a las agregaciones.',
        },
        {
          label: 'C',
          text: 'Desidentificar `patient_id` mediante cifrado determinista de Sensitive Data Protection (Cloud DLP `CRYPTO_DETERMINISTIC`) antes de ejecutar las consultas estándar `GROUP BY zip_code, age_bracket`.',
        },
        {
          label: 'D',
          text: 'Adjuntar una regla de BigQuery Dynamic Data Masking (`DEFAULT_MASKING_VALUE`) a `patient_id` y `zip_code` mediante policy tags de Data Catalog antes de ejecutar agregaciones estándar.',
        },
      ],
      explanation:
        'La **Privacidad Diferencial** nativa de BigQuery (`SELECT WITH DIFFERENTIAL_PRIVACY OPTIONS(epsilon=..., delta=..., privacy_unit_column=...)`) ofrece garantías matemáticas rigurosas contra ataques de diferenciación, reconstrucción e inferencia de pertenencia. Al especificar `privacy_unit_column = patient_id`, BigQuery limita cuánto puede influir un único paciente en el resultado, suprime grupos pequeños mediante umbrales ruidosos e inyecta ruido calibrado según `epsilon` y `delta`, impidiendo aislar a un individuo al restar consultas agregadas superpuestas.',
      examTip:
        'Si el escenario menciona **ataques de diferenciación (differencing attacks)**, **reidentificación mediante agregados superpuestos** o **ruido estadístico calibrado** en BigQuery -> `SELECT WITH DIFFERENTIAL_PRIVACY` (`epsilon`, `delta`, `privacy_unit_column`).',
      distractors: {
        A: 'Los umbrales estáticos de k-anonimato (`HAVING COUNT >= 25`) siguen siendo matemáticamente vulnerables a ataques de diferenciación entre dos consultas que difieran en una persona, y Row-Level Security no añade ruido estadístico.',
        C: 'Seudonimizar `patient_id` oculta el identificador pero deja intactos los conteos exactos por `zip_code` y `age_bracket`, que siguen siendo vulnerables a ataques de diferenciación.',
        D: 'Dynamic Data Masking sustituye valores por nulos/valores por defecto; enmascarar `zip_code` destruye la agrupación requerida, y enmascarar solo `patient_id` sigue devolviendo conteos exactos sin ruido.',
      },
    },
  },
  {
    id: 'exam2-37',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Vertex AI Feature Store', 'BigQuery ML', 'TRANSFORM', 'Training-Serving Skew'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/vertex-ai/docs/featurestore/latest/overview',
    codeSnippet: null,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'Eight machine learning teams at a fintech company independently build fraud-detection and churn models using customer data in BigQuery. Teams frequently duplicate complex SQL feature pipelines, suffer from severe training-serving skew because online Java microservices re-implement Z-score scaling and one-hot encoding differently from training jobs, and struggle with data leakage when joining historical transactions for training. You want to centralize reusable features with sub-15 ms online serving and point-in-time historical retrieval, AND eliminate preprocessing skew for models trained in BigQuery ML. Which TWO solutions should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Adopt Vertex AI Feature Store (backed by BigQuery offline feature views synced to online serving) so all 8 teams share governed feature definitions, perform point-in-time historical lookups without leakage, and serve identical features online at low latency.',
        },
        {
          label: 'B',
          text: 'Store shared SQL transformation scripts in a Git repository and require each online Java microservice to parse the SQL and re-compute feature scaling statistics on each incoming API request.',
        },
        {
          label: 'C',
          text: 'Provision a BigQuery BI Engine reservation over the raw feature tables and point the online fraud-detection Java microservices directly to BI Engine for sub-15 ms key-value feature lookups.',
        },
        {
          label: 'D',
          text: 'For BigQuery ML models, define preprocessing functions (`ML.STANDARD_SCALER`, `ML.ONE_HOT_ENCODER`, `ML.BUCKETIZE`) inside the `TRANSFORM` clause of `CREATE MODEL` so exact training statistics and transformations are baked into the model artifact and applied identically at `ML.PREDICT` time.',
        },
        {
          label: 'E',
          text: 'For BigQuery ML models, run `ML.STANDARD_SCALER` and `ML.ONE_HOT_ENCODER` inside a standalone `CREATE TABLE` query prior to `CREATE MODEL` so the model trains faster without needing a `TRANSFORM` clause.',
        },
      ],
      explanation:
        'Eliminating feature duplication and training-serving skew requires both a centralized feature management layer and artifact-coupled preprocessing. **Vertex AI Feature Store** (A) manages feature views directly on top of BigQuery for point-in-time correct offline training joins (preventing data leakage) while syncing to an optimized low-latency online store shared across all 8 teams. For **BigQuery ML** models, placing feature transformations inside the **`TRANSFORM` clause** (D) persists the exact learned means, standard deviations, and vocabulary mappings inside the model artifact itself so `ML.PREDICT` automatically applies identical transformations during serving.',
      examTip:
        'Training-serving skew in GCP PDE has two golden weapons: (1) **Vertex AI Feature Store** (shared offline point-in-time + low-latency online serving) and (2) **BQML `TRANSFORM` clause** (persists scaling/encoding inside the model artifact).',
      distractors: {
        B: 'Re-implementing feature scaling in Java microservices guarantees ongoing training-serving skew and cannot compute historical batch statistics accurately per API request.',
        C: 'BigQuery BI Engine accelerates OLAP SQL aggregations for BI dashboards; it is not an operational low-latency online ML feature store for transactional key-value lookups.',
        E: 'Running preprocessing in a standalone table outside the `TRANSFORM` clause does NOT save transformation parameters with the model, forcing serving pipelines to manually replicate scaling/encoding—causing training-serving skew.',
      },
    },
    es: {
      question:
        'Ocho equipos de machine learning en una fintech construyen de forma independiente modelos de detección de fraude y churn usando datos de clientes en BigQuery. Los equipos duplican pipelines SQL complejos, sufren un grave training-serving skew porque los microservicios online en Java reimplementan la normalización Z-score y el one-hot encoding de manera distinta a los jobs de entrenamiento, y padecen fuga de datos (data leakage) al unir transacciones históricas para entrenar. Quieres centralizar features reutilizables con servicio online < 15 ms y recuperación histórica point-in-time, ADEMÁS de eliminar el skew de preprocesamiento en los modelos entrenados en BigQuery ML. ¿Qué DOS soluciones debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Adoptar Vertex AI Feature Store (respaldado por vistas offline en BigQuery sincronizadas a online serving) para que los 8 equipos compartan definiciones gobernadas de features, hagan lecturas históricas point-in-time sin fuga de datos y sirvan features idénticas online con baja latencia.',
        },
        {
          label: 'B',
          text: 'Almacenar scripts SQL compartidos en un repositorio Git y exigir que cada microservicio Java online interprete el SQL y recalcule las estadísticas de escalado en cada petición API.',
        },
        {
          label: 'C',
          text: 'Aprovisionar una reserva de BigQuery BI Engine sobre las tablas de features crudas y apuntar los microservicios online de fraude directamente a BI Engine para lecturas clave-valor en menos de 15 ms.',
        },
        {
          label: 'D',
          text: 'Para los modelos de BigQuery ML, definir las funciones de preprocesamiento (`ML.STANDARD_SCALER`, `ML.ONE_HOT_ENCODER`, `ML.BUCKETIZE`) dentro de la cláusula `TRANSFORM` de `CREATE MODEL` para que las estadísticas exactas y transformaciones queden integradas en el artefacto del modelo y se apliquen igual en `ML.PREDICT`.',
        },
        {
          label: 'E',
          text: 'Para los modelos de BigQuery ML, ejecutar `ML.STANDARD_SCALER` y `ML.ONE_HOT_ENCODER` en una consulta `CREATE TABLE` independiente antes de `CREATE MODEL` para entrenar más rápido sin usar la cláusula `TRANSFORM`.',
        },
      ],
      explanation:
        'Eliminar la duplicación de features y el training-serving skew exige una capa centralizada de gestión de features y preprocesamiento acoplado al modelo. **Vertex AI Feature Store** (A) gestiona vistas de features sobre BigQuery para uniones históricas point-in-time sin data leakage y las sincroniza a un almacén online de baja latencia compartido entre los 8 equipos. En **BigQuery ML**, incluir las transformaciones dentro de la cláusula **`TRANSFORM`** (D) persiste las medias, desviaciones estándar y vocabularios exactos dentro del propio modelo para que `ML.PREDICT` las aplique automáticamente al predecir.',
      examTip:
        'Training-serving skew en GCP PDE tiene dos soluciones clave: (1) **Vertex AI Feature Store** (point-in-time offline + baja latencia online compartida) y (2) **cláusula `TRANSFORM` en BQML** (integra escalado/codificación dentro del artefacto del modelo).',
      distractors: {
        B: 'Reimplementar el escalado de features en microservicios Java perpetúa el training-serving skew y no permite reproducir estadísticas históricas de entrenamiento por petición API.',
        C: 'BigQuery BI Engine acelera agregaciones SQL OLAP para dashboards BI; no es un feature store online clave-valor de baja latencia para inferencia transaccional.',
        E: 'Ejecutar el preprocesamiento en una tabla externa fuera de la cláusula `TRANSFORM` NO guarda los parámetros de transformación en el modelo, obligando a replicarlos manualmente en producción y provocando training-serving skew.',
      },
    },
  },
  {
    id: 'exam2-38',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Matrix Factorization', 'Recommendations', 'Implicit Feedback'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-matrix-factorization',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'An e-commerce marketplace stores 500 million user-product interaction records in BigQuery containing `(user_id, product_id, interaction_score)`, where `interaction_score` aggregates implicit behavioral signals (product page views, cart additions, and purchases) rather than explicit 1-to-5 star ratings. The analytics team wants to build a personalized top-10 product recommendation engine entirely in SQL using BigQuery ML without deploying external ML frameworks. Which BigQuery ML model type and configuration should they use?',
      options: [
        {
          label: 'A',
          text: 'Train a `KMEANS` model on `(user_id, product_id, interaction_score)` and use `ML.PREDICT` to assign each user to a cluster of recommended products.',
        },
        {
          label: 'B',
          text: 'Train a `DNN_CLASSIFIER` model with `product_id` as the multi-class target label across all 250,000 catalog SKUs and rank the softmax output probabilities.',
        },
        {
          label: 'C',
          text: 'Train a `MATRIX_FACTORIZATION` model with `feedback_type = \'IMPLICIT\'`, specifying `user_col`, `item_col`, and `rating_col`, and generate personalized top-10 product recommendations using `ML.RECOMMEND`.',
        },
        {
          label: 'D',
          text: 'Train an `ARIMA_PLUS` model with `time_series_id_col = \'user_id\'` to forecast the next 10 `product_id` values each user will purchase.',
        },
      ],
      explanation:
        'BigQuery ML’s **`MATRIX_FACTORIZATION`** model implements collaborative filtering by decomposing the sparse user-item interaction matrix into latent user and item factor embeddings. Because the dataset relies on behavioral engagement (views, clicks, purchases) instead of explicit star ratings, configuring `feedback_type = \'IMPLICIT\'` (using Weighted Alternating Least Squares / WALS) properly treats unobserved user-item pairs as weak negative signals rather than missing data. Calling **`ML.RECOMMEND`** then returns the highest-scoring predicted products for each user directly in SQL.',
      examTip:
        'BigQuery ML model mapping: Recommendations (user/item interactions) -> `MATRIX_FACTORIZATION` (`IMPLICIT` for clicks/purchases, `EXPLICIT` for star ratings) + `ML.RECOMMEND`.',
      distractors: {
        A: '`KMEANS` is an unsupervised clustering algorithm for segmenting customers or items—it does not perform collaborative filtering or predict individual user-item affinity rankings.',
        B: 'A `DNN_CLASSIFIER` predicting across 250,000 discrete SKU classes is impractical in BQML (exceeding practical multi-class label cardinality) and fails to leverage collaborative latent factor structure.',
        D: '`ARIMA_PLUS` is a univariate time-series forecasting model for continuous numerical metrics (e.g., daily revenue), not discrete product SKU recommendations.',
      },
    },
    es: {
      question:
        'Un marketplace de e-commerce almacena 500 millones de registros de interacción usuario-producto en BigQuery con `(user_id, product_id, interaction_score)`, donde `interaction_score` agrega señales de comportamiento implícitas (vistas de producto, añadidos al carrito y compras) en lugar de calificaciones explícitas de 1 a 5 estrellas. El equipo de analítica quiere construir un motor personalizado de recomendación de los 10 mejores productos íntegramente en SQL usando BigQuery ML sin desplegar frameworks ML externos. ¿Qué tipo de modelo y configuración de BigQuery ML deben utilizar?',
      options: [
        {
          label: 'A',
          text: 'Entrenar un modelo `KMEANS` sobre `(user_id, product_id, interaction_score)` y usar `ML.PREDICT` para asignar a cada usuario un clúster de productos recomendados.',
        },
        {
          label: 'B',
          text: 'Entrenar un modelo `DNN_CLASSIFIER` con `product_id` como etiqueta objetivo multiclase sobre los 250,000 SKUs del catálogo y ordenar las probabilidades softmax.',
        },
        {
          label: 'C',
          text: 'Entrenar un modelo `MATRIX_FACTORIZATION` con `feedback_type = \'IMPLICIT\'`, especificando `user_col`, `item_col` y `rating_col`, y generar el top-10 personalizado con `ML.RECOMMEND`.',
        },
        {
          label: 'D',
          text: 'Entrenar un modelo `ARIMA_PLUS` con `time_series_id_col = \'user_id\'` para pronosticar los siguientes 10 valores de `product_id` que comprará cada usuario.',
        },
      ],
      explanation:
        'El modelo **`MATRIX_FACTORIZATION`** de BigQuery ML implementa filtrado colaborativo descomponiendo la matriz dispersa usuario-artículo en factores latentes. Al tratarse de señales implícitas de comportamiento (clics, vistas, compras) y no estrellas explícitas, configurar `feedback_type = \'IMPLICIT\'` (mediante WALS) trata adecuadamente las interacciones no observadas. Posteriormente, **`ML.RECOMMEND`** genera directamente en SQL las recomendaciones de productos mejor puntuadas para cada usuario.',
      examTip:
        'Mapeo de modelos en BigQuery ML: Recomendaciones usuario-artículo -> `MATRIX_FACTORIZATION` (`IMPLICIT` para clics/compras, `EXPLICIT` para valoraciones de estrellas) + `ML.RECOMMEND`.',
      distractors: {
        A: '`KMEANS` es un algoritmo de clustering no supervisado para segmentación; no realiza filtrado colaborativo ni calcula afinidades personalizadas usuario-artículo.',
        B: 'Un `DNN_CLASSIFIER` sobre 250,000 clases discretas de SKU es inviable en BQML por cardinalidad de etiquetas y desaprovecha la factorización colaborativa.',
        D: '`ARIMA_PLUS` es un modelo de pronóstico de series temporales numéricas continuas (como ventas diarias), no un motor de recomendación de SKUs.',
      },
    },
  },
  {
    id: 'exam2-39',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Gemini', 'AI.GENERATE_TABLE', 'Generative AI'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/generate-text',
    codeSnippet: `-- Register remote Gemini model via Cloud Resource Connection
CREATE OR REPLACE MODEL support.gemini_flash
REMOTE WITH CONNECTION \`corp-prod.us.vertex-ai-conn\`
OPTIONS (endpoint = 'gemini-2.0-flash');

-- Extract typed structured columns directly in SQL
SELECT
  call_id,
  sentiment,
  product_category,
  refund_reason
FROM AI.GENERATE_TABLE(
  MODEL \`support.gemini_flash\`,
  (
    SELECT
      call_id,
      CONCAT('Analyze this support transcript and extract fields: ', transcript_text) AS prompt
    FROM support.call_transcripts
  ),
  STRUCT(
    'sentiment STRING, product_category STRING, refund_reason STRING' AS output_schema,
    0.0 AS temperature
  )
);`,
    correctAnswers: ['A'],
    en: {
      question:
        'Your customer operations team stores 2 million unstructured call-center transcripts in a BigQuery table (`support.call_transcripts`). Product leadership wants a repeatable SQL pipeline that extracts three strongly typed columns—`sentiment` (positive/neutral/negative), `product_category`, and a concise `refund_reason`—from every transcript directly inside BigQuery, without exporting data to external Python services or building labeled training datasets from scratch. Which approach should you choose?',
      options: [
        {
          label: 'A',
          text: 'Create a BigQuery Cloud Resource Connection to Vertex AI, register a remote Gemini model (`CREATE MODEL ... REMOTE WITH CONNECTION`), and execute `AI.GENERATE_TABLE` (or `ML.GENERATE_TEXT` with a structured output schema) directly over `support.call_transcripts` in BigQuery.',
        },
        {
          label: 'B',
          text: 'Train a native BigQuery ML `LOGISTIC_REG` model directly on the raw `transcript_text` column to predict `sentiment`, `product_category`, and `refund_reason` simultaneously.',
        },
        {
          label: 'C',
          text: 'Use BigQuery’s `ML.GENERATE_EMBEDDING` function with a `text-embedding-004` remote model to directly output the `sentiment`, `product_category`, and `refund_reason` text columns.',
        },
        {
          label: 'D',
          text: 'Export all 2 million transcripts from BigQuery to Cloud Storage and trigger a single HTTP Cloud Run function that loops sequentially over the files calling the Cloud Natural Language API v1.',
        },
      ],
      explanation:
        'BigQuery integrates directly with Vertex AI Gemini foundation models through **remote models** backed by a Cloud Resource Connection. Using **`AI.GENERATE_TABLE`** (which builds on `ML.GENERATE_TEXT` with enforced `output_schema`), BigQuery handles batching, retries, and structured JSON-to-column parsing at scale over millions of rows directly in SQL, returning clean typed `sentiment`, `product_category`, and `refund_reason` columns with zero labeled training data or external orchestration infrastructure.',
      examTip:
        'Unstructured text/multimodal extraction directly in BigQuery SQL -> Remote Vertex AI Gemini model (`REMOTE WITH CONNECTION`) + `AI.GENERATE_TABLE` / `ML.GENERATE_TEXT`. Use `ML.GENERATE_EMBEDDING` only for vector similarity search / RAG.',
      distractors: {
        B: '`LOGISTIC_REG` requires a large labeled training dataset, supports only a single classification target per model, and cannot generate free-text extracted `refund_reason` summaries.',
        C: '`ML.GENERATE_EMBEDDING` produces dense floating-point vector arrays for semantic similarity search—it does not generate or extract structured text fields.',
        D: 'Exporting 2 million rows to process sequentially in a single Cloud Run function will hit execution timeouts, and the standard Natural Language API cannot extract custom business fields like `refund_reason` without custom LLM prompting.',
      },
    },
    es: {
      question:
        'Tu equipo de operaciones de soporte almacena 2 millones de transcripciones no estructuradas de llamadas en una tabla de BigQuery (`support.call_transcripts`). Dirección de producto quiere un pipeline SQL repetible que extraiga tres columnas tipadas —`sentiment` (positivo/neutral/negativo), `product_category` y un `refund_reason` conciso— de cada transcripción directamente dentro de BigQuery, sin exportar datos a servicios Python externos ni construir datasets etiquetados desde cero. ¿Qué enfoque debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Crear una Cloud Resource Connection de BigQuery hacia Vertex AI, registrar un modelo remoto Gemini (`CREATE MODEL ... REMOTE WITH CONNECTION`) y ejecutar `AI.GENERATE_TABLE` (o `ML.GENERATE_TEXT` con esquema estructurado de salida) directamente sobre `support.call_transcripts` en BigQuery.',
        },
        {
          label: 'B',
          text: 'Entrenar un modelo nativo `LOGISTIC_REG` de BigQuery ML directamente sobre la columna cruda `transcript_text` para predecir simultáneamente `sentiment`, `product_category` y `refund_reason`.',
        },
        {
          label: 'C',
          text: 'Usar la función `ML.GENERATE_EMBEDDING` de BigQuery con un modelo remoto `text-embedding-004` para devolver directamente las columnas de texto `sentiment`, `product_category` y `refund_reason`.',
        },
        {
          label: 'D',
          text: 'Exportar los 2 millones de transcripciones de BigQuery a Cloud Storage y disparar una única función HTTP en Cloud Run que recorra los archivos secuencialmente llamando a Cloud Natural Language API v1.',
        },
      ],
      explanation:
        'BigQuery se integra nativamente con los modelos fundacionales Gemini de Vertex AI mediante **modelos remotos** respaldados por una Cloud Resource Connection. Al usar **`AI.GENERATE_TABLE`** (construido sobre `ML.GENERATE_TEXT` con `output_schema` tipado), BigQuery gestiona el batching, reintentos y parseo estructurado a columnas sobre millones de filas directamente en SQL, devolviendo `sentiment`, `product_category` y `refund_reason` sin necesidad de datos etiquetados ni servicios externos.',
      examTip:
        'Extracción estructurada desde texto no estructurado directamente en BigQuery SQL -> Modelo remoto Gemini en Vertex AI (`REMOTE WITH CONNECTION`) + `AI.GENERATE_TABLE` / `ML.GENERATE_TEXT`. `ML.GENERATE_EMBEDDING` es solo para vectores/RAG.',
      distractors: {
        B: '`LOGISTIC_REG` requiere un gran volumen de datos etiquetados, predice un único objetivo por modelo y no puede generar resúmenes de texto libre como `refund_reason`.',
        C: '`ML.GENERATE_EMBEDDING` devuelve vectores numéricos densos de punto flotante para búsqueda semántica, no atributos de texto estructurado extraídos.',
        D: 'Exportar 2 millones de filas para procesarlas secuencialmente en una sola función Cloud Run excederá el timeout, y la Natural Language API estándar no extrae campos de negocio personalizados como `refund_reason`.',
      },
    },
  },
  {
    id: 'exam2-40',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Explainable AI', 'ML.EXPLAIN_PREDICT', 'Compliance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-explain-predict',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A consumer lending institution deploys a BigQuery ML `BOOSTED_TREE_CLASSIFIER` model (`lending.credit_risk_v4`) to automate personal loan underwriting. Under fair-lending regulations, whenever an individual applicant is denied credit, the bank must generate an adverse action notice listing the exact top 3 input features (such as debt-to-income ratio, credit utilization, or recent delinquencies) that most strongly pushed that specific applicant’s risk score toward denial. Which BigQuery ML function should you use?',
      options: [
        {
          label: 'A',
          text: 'Run `ML.GLOBAL_EXPLAIN(MODEL lending.credit_risk_v4)` and copy the top 3 features returned into every denied applicant’s adverse action notice.',
        },
        {
          label: 'B',
          text: 'Run `ML.EXPLAIN_PREDICT(MODEL lending.credit_risk_v4, (SELECT ...), STRUCT(3 AS top_k_features))` to compute local, per-instance feature attributions (TreeSHAP / Shapley values) for each denied applicant.',
        },
        {
          label: 'C',
          text: 'Run `ML.FEATURE_INFO(MODEL lending.credit_risk_v4)` to retrieve the feature attributions for the denied applicant’s input record.',
        },
        {
          label: 'D',
          text: 'Run `ML.WEIGHTS(MODEL lending.credit_risk_v4)` and multiply each feature’s global weight by the applicant’s input values to determine the top 3 denial reasons.',
        },
      ],
      explanation:
        '**`ML.EXPLAIN_PREDICT`** provides **local (instance-level) explainability** alongside every prediction. For `BOOSTED_TREE_CLASSIFIER` models, BigQuery ML uses TreeSHAP (Shapley values) to quantify how much each input feature pushed that specific applicant’s prediction away from the baseline, returning the exact `top_k_features` (here, 3) required for legally compliant, individualized adverse action notices.',
      examTip:
        'Explainability in BigQuery ML: **Per-individual / local** prediction reasons (adverse action notice) -> `ML.EXPLAIN_PREDICT`. **Model-wide / aggregate** feature importance -> `ML.GLOBAL_EXPLAIN` (requires `enable_global_explain=TRUE`).',
      distractors: {
        A: '`ML.GLOBAL_EXPLAIN` returns aggregate dataset-wide feature importance across the entire model, not why a specific applicant was denied (which varies per individual).',
        C: '`ML.FEATURE_INFO` only reports descriptive statistics (min, max, mean, null count, category count) of the training input columns—not prediction attributions.',
        D: '`ML.WEIGHTS` applies to linear and logistic regression models, not boosted tree ensembles, and cannot capture non-linear tree split attributions.',
      },
    },
    es: {
      question:
        'Una entidad de crédito al consumo despliega un modelo `BOOSTED_TREE_CLASSIFIER` en BigQuery ML (`lending.credit_risk_v4`) para automatizar la aprobación de préstamos personales. Según las regulaciones de crédito justo, cada vez que se deniega un préstamo a un solicitante individual, el banco debe emitir una notificación de acción adversa indicando las 3 variables de entrada exactas (como ratio deuda-ingresos, utilización de crédito o impagos recientes) que más empujaron la puntuación de riesgo de ese solicitante concreto hacia la denegación. ¿Qué función de BigQuery ML debes usar?',
      options: [
        {
          label: 'A',
          text: 'Ejecutar `ML.GLOBAL_EXPLAIN(MODEL lending.credit_risk_v4)` y copiar las 3 principales características devueltas en la notificación de acción adversa de cada solicitante denegado.',
        },
        {
          label: 'B',
          text: 'Ejecutar `ML.EXPLAIN_PREDICT(MODEL lending.credit_risk_v4, (SELECT ...), STRUCT(3 AS top_k_features))` para calcular atribuciones locales por instancia (TreeSHAP / valores de Shapley) para cada solicitante denegado.',
        },
        {
          label: 'C',
          text: 'Ejecutar `ML.FEATURE_INFO(MODEL lending.credit_risk_v4)` para obtener las atribuciones de variables correspondientes al registro de entrada del solicitante denegado.',
        },
        {
          label: 'D',
          text: 'Ejecutar `ML.WEIGHTS(MODEL lending.credit_risk_v4)` y multiplicar el peso global de cada variable por los valores de entrada del solicitante para determinar los 3 principales motivos de denegación.',
        },
      ],
      explanation:
        '**`ML.EXPLAIN_PREDICT`** proporciona **explicabilidad local (a nivel de instancia)** junto a cada predicción. Para modelos `BOOSTED_TREE_CLASSIFIER`, BigQuery ML calcula valores TreeSHAP (Shapley) que cuantifican exactamente cuánto contribuyó cada variable a desplazar la predicción de ese solicitante específico desde la línea base, devolviendo las `top_k_features` (3) exigidas para notificaciones individualizadas de acción adversa.',
      examTip:
        'Explicabilidad en BigQuery ML: motivos **individuales / locales** por predicción -> `ML.EXPLAIN_PREDICT`. Importancia **global** del modelo -> `ML.GLOBAL_EXPLAIN` (requiere `enable_global_explain=TRUE`).',
      distractors: {
        A: '`ML.GLOBAL_EXPLAIN` devuelve la importancia agregada de las variables en todo el conjunto de datos, no los motivos específicos por los que se denegó a un solicitante concreto.',
        C: '`ML.FEATURE_INFO` solo muestra estadísticas descriptivas de entrenamiento (mínimo, máximo, media, nulos), no atribuciones de predicción.',
        D: '`ML.WEIGHTS` se aplica a modelos lineales y de regresión logística, no a árboles boosted, y no puede reflejar atribuciones no lineales.',
      },
    },
  },
  {
    id: 'exam2-41',
    examId: 'mock-2',
    domain: 4,
    subdomain: '4.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Analytics Hub', 'Data Clean Rooms', 'BigQuery', 'Privacy'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/data-clean-rooms',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A consumer packaged goods (CPG) manufacturer and a national grocery retailer want to collaborate on joint advertising campaign attribution by joining their respective BigQuery loyalty customer datasets on hashed email identifiers. Strict privacy agreements prohibit either company from viewing, copying, or exporting the other company’s raw customer rows, and every joint query must automatically enforce minimum aggregation thresholds (or differential privacy) to prevent re-identification of individual shoppers. Which Google Cloud capability should you use?',
      options: [
        {
          label: 'A',
          text: 'Publish both tables as standard BigQuery Analytics Hub listings in a private Data Exchange and ask both analytics teams to include `GROUP BY` clauses in their attribution SQL.',
        },
        {
          label: 'B',
          text: 'Place both companies’ BigQuery projects inside the same VPC Service Controls perimeter and grant both analytics teams `roles/bigquery.dataViewer` on each other’s hashed loyalty tables.',
        },
        {
          label: 'C',
          text: 'Copy both companies’ datasets into a shared third-party BigQuery project and apply Column-Level Security policy tags to hide shopper names while allowing joins on hashed emails.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery Analytics Hub Data Clean Room, publish both datasets as clean-room listings with egress controls enabled and aggregation-threshold (or differential privacy) analysis rules configured, and execute joint SQL attribution queries inside the clean room.',
        },
      ],
      explanation:
        '**BigQuery Analytics Hub Data Clean Rooms** enable multiple organizations to run collaborative SQL joins and analytics over sensitive datasets without exposing raw underlying records to each other. Publishers attach declarative **analysis rules** (such as **aggregation threshold** rules requiring a minimum number of distinct join entities per group, or **differential privacy** rules) alongside strict **data egress controls** that block `SELECT *`, table copies, exports, and unauthorized extraction—delivering cryptographically and policy-enforced privacy-safe attribution.',
      examTip:
        'Two competing/external parties joining sensitive BigQuery datasets WITHOUT seeing or exporting each other’s raw rows -> **Analytics Hub Data Clean Room** (analysis rules: aggregation threshold / differential privacy + egress controls).',
      distractors: {
        A: 'Standard Analytics Hub listings allow subscribers to execute arbitrary `SELECT *` queries and copy or export raw rows; relying on honor-system `GROUP BY` clauses violates technical privacy enforcement.',
        B: 'VPC Service Controls prevents unauthorized exfiltration outside the perimeter, but granting `dataViewer` still allows both companies’ analysts inside the perimeter to inspect each other’s raw customer rows.',
        C: 'Copying raw data into a third project violates data-minimization agreements and lacks enforced aggregation-threshold or egress controls against row-level inspection.',
      },
    },
    es: {
      question:
        'Un fabricante de bienes de consumo (CPG) y una cadena nacional de supermercados quieren colaborar en la atribución conjunta de campañas publicitarias uniendo sus respectivos datasets de clientes de fidelización en BigQuery mediante correos electrónicos hasheados. Estrictos acuerdos de privacidad prohíben que cualquiera de las empresas vea, copie o exporte las filas crudas de clientes de la otra, y cada consulta conjunta debe imponer automáticamente umbrales mínimos de agregación (o privacidad diferencial) para evitar la reidentificación de compradores individuales. ¿Qué capacidad de Google Cloud debes utilizar?',
      options: [
        {
          label: 'A',
          text: 'Publicar ambas tablas como listings estándar de BigQuery Analytics Hub en un Data Exchange privado y pedir a ambos equipos que incluyan cláusulas `GROUP BY` en su SQL de atribución.',
        },
        {
          label: 'B',
          text: 'Colocar los proyectos de BigQuery de ambas empresas dentro del mismo perímetro de VPC Service Controls y otorgar a ambos equipos `roles/bigquery.dataViewer` sobre las tablas hasheadas del socio.',
        },
        {
          label: 'C',
          text: 'Copiar los datasets de ambas empresas en un tercer proyecto compartido de BigQuery y aplicar policy tags de Column-Level Security para ocultar los nombres permitiendo joins por correo hasheado.',
        },
        {
          label: 'D',
          text: 'Crear un BigQuery Analytics Hub Data Clean Room, publicar ambos datasets como listings del clean room con controles de egress habilitados y reglas de análisis de umbral de agregación (o privacidad diferencial), y ejecutar las consultas conjuntas de atribución dentro del clean room.',
        },
      ],
      explanation:
        'Los **BigQuery Analytics Hub Data Clean Rooms** permiten que varias organizaciones ejecuten joins y análisis SQL colaborativos sobre datasets sensibles sin exponer nunca las filas crudas entre sí. Los publicadores configuran **reglas de análisis** obligatorias (como **aggregation threshold** que exige un mínimo de entidades distintas por grupo, o **differential privacy**) junto con estrictos **controles de egress** que bloquean `SELECT *`, copias y exportaciones de datos crudos.',
      examTip:
        'Dos empresas externas/competidoras haciendo joins sobre datos sensibles en BigQuery SIN ver ni exportar filas crudas del otro -> **Analytics Hub Data Clean Room** (reglas de análisis + controles de egress).',
      distractors: {
        A: 'Los listings estándar de Analytics Hub permiten a los suscriptores ejecutar `SELECT *` y copiar o exportar filas crudas; depender de `GROUP BY` voluntario no aplica controles técnicos de privacidad.',
        B: 'VPC Service Controls evita la exfiltración fuera del perímetro, pero otorgar `dataViewer` sigue permitiendo que los analistas dentro del perímetro inspeccionen las filas crudas de clientes del socio.',
        C: 'Copiar los datos crudos a un tercer proyecto incumple el principio de no exposición y carece de umbrales de agregación y controles de egress obligatorios.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 5: MAINTAINING AND AUTOMATING DATA WORKLOADS (exam2-42 to exam2-50)
  // =========================================================================
  {
    id: 'exam2-42',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Storage Billing', 'Physical Bytes', 'INFORMATION_SCHEMA'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/datasets-intro#dataset_storage_billing_models',
    codeSnippet: `-- Storage audit query for dataset analytics_events (currently LOGICAL billing)
SELECT
  table_schema,
  ROUND(SUM(active_logical_bytes) / POW(1024, 4), 2)     AS active_logical_tb,     -- 500.00 TB
  ROUND(SUM(active_physical_bytes) / POW(1024, 4), 2)    AS active_physical_tb,    --  83.00 TB
  ROUND(SUM(time_travel_physical_bytes) / POW(1024, 4), 2) AS time_travel_phys_tb, --   4.00 TB
  ROUND(SUM(fail_safe_physical_bytes) / POW(1024, 4), 2) AS fail_safe_phys_tb      --   4.00 TB
FROM \`region-us\`.INFORMATION_SCHEMA.TABLE_STORAGE
WHERE table_schema = 'analytics_events'
GROUP BY table_schema;`,
    correctAnswers: ['C'],
    en: {
      question:
        'Your FinOps team runs the `INFORMATION_SCHEMA.TABLE_STORAGE` audit above on a mostly append-only BigQuery dataset (`analytics_events`) currently billed using the default **Logical** byte model (~$0.02/GiB active). The query reveals a 6:1 compression ratio: 500 TB active logical bytes versus only 83 TB active physical bytes, plus 4 TB of Time Travel physical bytes and 4 TB of Fail-Safe physical bytes. Physical active storage costs roughly 2x logical per GiB (~$0.04/GiB) and includes Time Travel and Fail-Safe bytes in the bill. You want to minimize monthly storage cost without impacting query speed. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Keep the dataset on `LOGICAL` storage billing because switching to `PHYSICAL` billing doubles the per-GiB rate and adds charges for Time Travel and Fail-Safe bytes, increasing the total monthly bill.',
        },
        {
          label: 'B',
          text: 'Stay on `LOGICAL` storage billing and reduce the dataset’s `max_time_travel_hours` from 168 hours (7 days) to 48 hours (2 days) to eliminate Time Travel storage charges.',
        },
        {
          label: 'C',
          text: 'Switch the dataset’s `storage_billing_model` to `PHYSICAL` (`ALTER SCHEMA analytics_events SET OPTIONS (storage_billing_model = \'PHYSICAL\')`) because the 6:1 compression ratio easily outweighs the 2x unit rate and the 8 TB of Time Travel + Fail-Safe physical overhead.',
        },
        {
          label: 'D',
          text: 'Export all partitions older than 7 days to Cloud Storage Standard class as uncompressed CSV files and query them via standard BigQuery External Tables.',
        },
      ],
      explanation:
        'Under **Logical** billing, 500 TB at ~$0.02/GiB costs roughly **$10,000/month** (Time Travel and Fail-Safe bytes are not billed). Under **Physical** billing, BigQuery bills compressed bytes including Time Travel and Fail-Safe: `(83 + 4 + 4) = 91 TB` at ~$0.04/GiB costs roughly **$3,640/month**—a **>63% storage cost reduction** with zero impact on query performance. As a rule of thumb, whenever a dataset’s compression ratio exceeds ~2:1 and churn (Time Travel + Fail-Safe) is low, switching to `PHYSICAL` billing yields major savings.',
      examTip:
        'BigQuery Physical vs Logical billing math: Physical costs ~2x per GiB AND bills Time Travel + Fail-Safe. Compare `logical_bytes * 1` vs `(active_physical + time_travel_physical + fail_safe_physical) * 2` using `INFORMATION_SCHEMA.TABLE_STORAGE`.',
      distractors: {
        A: 'Even at 2x the unit rate and including 8 TB of Time Travel + Fail-Safe overhead, 91 TB physical costs far less than 500 TB logical (~$3.6k vs ~$10k/month).',
        B: 'Time Travel bytes are already included at no extra cost under `LOGICAL` billing, so shortening the Time Travel window saves $0 while remaining on logical billing.',
        D: 'Exporting to uncompressed CSV in GCS Standard (~$0.02/GiB) costs as much as or more than BigQuery logical storage and severely degrades query performance.',
      },
    },
    es: {
      question:
        'Tu equipo FinOps ejecuta la auditoría anterior sobre `INFORMATION_SCHEMA.TABLE_STORAGE` en un dataset de BigQuery mayormente append-only (`analytics_events`), facturado actualmente con el modelo predeterminado de bytes **Logical** (~$0.02/GiB activo). La consulta muestra una relación de compresión 6:1: 500 TB lógicos activos frente a solo 83 TB físicos activos, más 4 TB físicos de Time Travel y 4 TB físicos de Fail-Safe. El almacenamiento físico activo cuesta aproximadamente el doble por GiB (~$0.04/GiB) e incluye en la factura los bytes de Time Travel y Fail-Safe. Quieres minimizar el coste mensual de almacenamiento sin afectar el rendimiento de las consultas. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Mantener el dataset en facturación `LOGICAL` porque cambiar a `PHYSICAL` duplica la tarifa por GiB y añade cargos por Time Travel y Fail-Safe, aumentando la factura mensual total.',
        },
        {
          label: 'B',
          text: 'Permanecer en facturación `LOGICAL` y reducir `max_time_travel_hours` del dataset de 168 horas (7 días) a 48 horas (2 días) para eliminar los cargos de almacenamiento de Time Travel.',
        },
        {
          label: 'C',
          text: 'Cambiar el `storage_billing_model` del dataset a `PHYSICAL` (`ALTER SCHEMA analytics_events SET OPTIONS (storage_billing_model = \'PHYSICAL\')`) porque la compresión 6:1 compensa holgadamente la tarifa 2x y los 8 TB de sobrecarga física de Time Travel + Fail-Safe.',
        },
        {
          label: 'D',
          text: 'Exportar todas las particiones de más de 7 días a Cloud Storage clase Standard como archivos CSV sin comprimir y consultarlas mediante tablas externas estándar de BigQuery.',
        },
      ],
      explanation:
        'Bajo facturación **Logical**, 500 TB a ~$0.02/GiB cuestan alrededor de **$10,000/mes** (Time Travel y Fail-Safe son gratuitos). Bajo facturación **Physical**, BigQuery cobra los bytes comprimidos incluyendo Time Travel y Fail-Safe: `(83 + 4 + 4) = 91 TB` a ~$0.04/GiB cuestan alrededor de **$3,640/mes**, logrando un **ahorro superior al 63%** sin penalizar el rendimiento de lectura. Como regla práctica, si la compresión supera ~2:1 y el churn es bajo, `PHYSICAL` reduce drásticamente el coste.',
      examTip:
        'Cálculo rápido Physical vs Logical en BigQuery: Physical cuesta ~2x por GiB Y cobra Time Travel + Fail-Safe. Compara `logical_bytes * 1` frente a `(active_physical + time_travel_physical + fail_safe_physical) * 2` en `INFORMATION_SCHEMA.TABLE_STORAGE`.',
      distractors: {
        A: 'Incluso al doble de tarifa unitaria e incluyendo los 8 TB de Time Travel + Fail-Safe, 91 TB físicos cuestan mucho menos que 500 TB lógicos (~$3.6k vs ~$10k/mes).',
        B: 'Los bytes de Time Travel ya son gratuitos bajo facturación `LOGICAL`, por lo que acortar la ventana ahorra $0 mientras se permanezca en facturación lógica.',
        D: 'Exportar a CSV sin comprimir en GCS Standard (~$0.02/GiB) resulta igual o más caro que BigQuery lógico y degrada severamente la velocidad de las consultas.',
      },
    },
  },
  {
    id: 'exam2-43',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Cost Control', 'Quotas', 'maximum_bytes_billed'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/best-practices-costs',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'After onboarding 40 junior analysts to an on-demand BigQuery analytics project, a single unpartitioned `SELECT *` cross-join scanned 180 TB over the weekend and produced an unexpected $1,125 bill. The FinOps lead requires hard technical guardrails that: (1) automatically abort any individual ad-hoc query estimated to scan more than 500 GB before it runs or incurs charges, (2) enforce a hard 5 TB daily query scan ceiling per analyst, and (3) validate estimated query bytes in CI/CD before deploying scheduled SQL queries. Which combination of controls should you implement?',
      options: [
        {
          label: 'A',
          text: 'Enforce `maximum_bytes_billed` (500 GB) on ad-hoc query jobs, configure the BigQuery custom cost quota `QueryUsagePerUserPerDay` to 5 TB per user, and run `bq query --dry_run` in CI/CD pipelines to estimate bytes processed prior to deployment.',
        },
        {
          label: 'B',
          text: 'Configure a Cloud Billing Budget alert at $500 per day linked to a Pub/Sub topic so Cloud Billing automatically cancels any BigQuery query mid-execution the instant spend crosses $500.',
        },
        {
          label: 'C',
          text: 'Instruct analysts to append `LIMIT 100` to every ad-hoc query and enforce a linter check in CI/CD requiring `LIMIT` on all `SELECT` statements so BigQuery only scans the first 100 rows.',
        },
        {
          label: 'D',
          text: 'Migrate the project to a 3-year 1,000-slot BigQuery Enterprise Plus commitment so analysts can run arbitrary 180 TB scans without receiving per-query on-demand charges.',
        },
      ],
      explanation:
        'BigQuery provides three native, preventative cost-control layers for on-demand workloads: (1) **`maximum_bytes_billed`** fails any single query job *before* execution (at zero charge) if the query plan estimates scanning more than the specified byte threshold (500 GB); (2) the custom quota **`QueryUsagePerUserPerDay`** imposes a hard daily per-user byte ceiling (5 TB) across all queries; and (3) **`bq query --dry_run`** returns an accurate byte-scan estimate in CI/CD without executing the query or incurring charges.',
      examTip:
        'On-demand BigQuery cost guardrails: per-query hard cap = `maximum_bytes_billed`; per-user daily cap = `QueryUsagePerUserPerDay`; pre-flight CI/CD estimate = `--dry_run`. Never trust `LIMIT` or Billing Budgets to stop runaway scans!',
      distractors: {
        B: 'Cloud Billing Budgets are asynchronous with reporting latency; they only send notifications and do NOT automatically cancel active BigQuery queries mid-flight.',
        C: 'Adding `LIMIT 100` in BigQuery does NOT reduce bytes scanned or query cost—BigQuery still scans every referenced column across all partitions before truncating the output.',
        D: 'Committing to 1,000 Enterprise Plus slots for 3 years costs tens of thousands of dollars per month—far exceeding the cost of enforcing simple on-demand caps.',
      },
    },
    es: {
      question:
        'Tras incorporar a 40 analistas junior en un proyecto analítico de BigQuery bajo demanda (on-demand), un solo cross-join `SELECT *` sin filtro de partición escaneó 180 TB durante el fin de semana y generó una factura inesperada de $1,125. El responsable FinOps exige controles técnicos estrictos que: (1) aborten automáticamente cualquier consulta ad-hoc cuya estimación supere los 500 GB antes de ejecutarse o generar cargos, (2) impongan un tope diario estricto de 5 TB escaneados por analista, y (3) validen los bytes estimados en CI/CD antes de desplegar consultas SQL programadas. ¿Qué combinación de controles debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Exigir `maximum_bytes_billed` (500 GB) en los jobs de consultas ad-hoc, configurar la cuota personalizada de coste de BigQuery `QueryUsagePerUserPerDay` en 5 TB por usuario y ejecutar `bq query --dry_run` en los pipelines CI/CD para estimar los bytes procesados antes del despliegue.',
        },
        {
          label: 'B',
          text: 'Configurar una alerta de Cloud Billing Budget a $500 diarios vinculada a Pub/Sub para que Cloud Billing cancele automáticamente cualquier consulta de BigQuery en ejecución en cuanto el gasto supere $500.',
        },
        {
          label: 'C',
          text: 'Indicar a los analistas que añadan `LIMIT 100` a cada consulta ad-hoc e imponer un linter en CI/CD que exija `LIMIT` en todos los `SELECT` para que BigQuery solo escanee las primeras 100 filas.',
        },
        {
          label: 'D',
          text: 'Migrar el proyecto a un compromiso de 3 años de 1,000 slots en BigQuery Enterprise Plus para que los analistas ejecuten escaneos de 180 TB sin cargos por consulta on-demand.',
        },
      ],
      explanation:
        'BigQuery ofrece tres barreras preventivas nativas para costes on-demand: (1) **`maximum_bytes_billed`** aborta cualquier consulta individual *antes* de ejecutarse (sin coste) si el estimado supera el umbral (500 GB); (2) la cuota personalizada **`QueryUsagePerUserPerDay`** impone un límite duro diario por usuario (5 TB); y (3) **`bq query --dry_run`** calcula la estimación de bytes en CI/CD sin ejecutar la consulta ni generar costes.',
      examTip:
        'Barreras de coste on-demand en BigQuery: límite por consulta = `maximum_bytes_billed`; límite diario por usuario = `QueryUsagePerUserPerDay`; estimación en CI/CD = `--dry_run`. Nunca confíes en `LIMIT` ni en Billing Budgets para frenar consultas descontroladas.',
      distractors: {
        B: 'Los Cloud Billing Budgets son asíncronos y tienen latencia de reporte; solo emiten alertas y NO cancelan consultas de BigQuery en vuelo.',
        C: 'Añadir `LIMIT 100` en BigQuery NO reduce los bytes escaneados ni el coste; BigQuery escanea igualmente todas las columnas referenciadas antes de limitar la salida.',
        D: 'Comprometer 1,000 slots de Enterprise Plus durante 3 años cuesta decenas de miles de dólares al mes, una sobredimensión injustificada frente a los límites nativos on-demand.',
      },
    },
  },
  {
    id: 'exam2-44',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Workflows', 'Eventarc', 'Serverless', 'Orchestration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/workflows/docs/overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'Your marketing operations team receives roughly 20 partner CSV files per day in a Cloud Storage bucket at unpredictable times. Whenever a file arrives, a lightweight automated sequence must: (1) invoke a Cloud Run service to validate headers and row counts, (2) submit a BigQuery load job and poll until it finishes with exponential-backoff retries, and (3) send a Slack webhook summarizing success or failure. The team has no existing Apache Airflow expertise and wants zero always-on idle infrastructure costs. Which orchestration architecture is the best fit?',
      options: [
        {
          label: 'A',
          text: 'Deploy a Cloud Composer 3 environment with a DAG using `GCSObjectExistenceSensor` polling the bucket every 60 seconds, followed by `BigQueryInsertJobOperator` and a Slack operator.',
        },
        {
          label: 'B',
          text: 'Use Eventarc to trigger a Cloud Workflows execution on each `google.cloud.storage.object.v1.finalized` event, orchestrating the Cloud Run validation call, the native BigQuery load-job connector with built-in retries, and the HTTP Slack webhook on a pay-per-step serverless basis.',
        },
        {
          label: 'C',
          text: 'Deploy a streaming Apache Beam pipeline on Dataflow using `FileIO.matchContinuously()` to watch the bucket, run validation transforms, write to BigQuery, and call the Slack webhook.',
        },
        {
          label: 'D',
          text: 'Use Cloud Scheduler every 15 minutes to spin up an ephemeral Dataproc Spark cluster that checks for new CSV files, validates them in PySpark, loads them to BigQuery, and sends the Slack alert.',
        },
      ],
      explanation:
        '**Cloud Workflows** triggered by **Eventarc** is purpose-built for lightweight, event-driven, serverless orchestration across HTTP endpoints and Google Cloud APIs. It scales to zero between the 20 daily file arrivals (no 24/7 idle infrastructure cost), supports native connectors for BigQuery load jobs with automatic long-running operation polling and configurable retry/backoff policies, and requires simple YAML/JSON definitions rather than operating a managed Airflow environment.',
      examTip:
        'Orchestration rule of thumb: complex Python DAG ecosystems with heavy scheduling/backfills -> **Cloud Composer**; lightweight event-driven API/service chaining scaling to zero -> **Eventarc + Cloud Workflows**.',
      distractors: {
        A: 'Cloud Composer incurs 24/7 always-on environment infrastructure costs and requires Airflow expertise, which is unnecessary overhead for 20 simple event-driven executions per day.',
        C: 'A streaming Dataflow job runs continuous 24/7 workers designed for high-throughput event streams—not sporadic 20-file/day API orchestration and webhook notifications.',
        D: 'Polling every 15 minutes with ephemeral Dataproc clusters introduces unnecessary cluster startup overhead, idle polling runs, and Spark complexity for simple CSV validation and BigQuery load API calls.',
      },
    },
    es: {
      question:
        'Tu equipo de operaciones de marketing recibe alrededor de 20 archivos CSV de socios al día en un bucket de Cloud Storage en horarios impredecibles. Cada vez que llega un archivo, una secuencia automatizada ligera debe: (1) invocar un servicio Cloud Run para validar encabezados y conteo de filas, (2) lanzar un job de carga en BigQuery y esperar hasta su finalización con reintentos de backoff exponencial, y (3) enviar un webhook a Slack resumiendo el éxito o fallo. El equipo no tiene experiencia previa en Apache Airflow y exige cero costes de infraestructura ociosa 24/7. ¿Qué arquitectura de orquestación encaja mejor?',
      options: [
        {
          label: 'A',
          text: 'Desplegar un entorno de Cloud Composer 3 con un DAG que use `GCSObjectExistenceSensor` consultando el bucket cada 60 segundos, seguido de `BigQueryInsertJobOperator` y un operador de Slack.',
        },
        {
          label: 'B',
          text: 'Usar Eventarc para disparar una ejecución de Cloud Workflows en cada evento `google.cloud.storage.object.v1.finalized`, orquestando la validación en Cloud Run, el conector nativo de carga de BigQuery con reintentos integrados y el webhook HTTP a Slack en modelo serverless de pago por paso.',
        },
        {
          label: 'C',
          text: 'Desplegar un pipeline Apache Beam en streaming sobre Dataflow usando `FileIO.matchContinuously()` para vigilar el bucket, validar filas, escribir en BigQuery y llamar al webhook de Slack.',
        },
        {
          label: 'D',
          text: 'Usar Cloud Scheduler cada 15 minutos para levantar un clúster efímero de Dataproc Spark que busque nuevos CSV, los valide en PySpark, los cargue en BigQuery y envíe la alerta a Slack.',
        },
      ],
      explanation:
        '**Cloud Workflows** disparado por **Eventarc** está diseñado específicamente para orquestación serverless ligera y orientada a eventos entre APIs de Google Cloud y endpoints HTTP. Escala a cero entre los 20 archivos diarios (eliminando costes 24/7), ofrece conectores nativos para jobs de BigQuery con sondeo automático de operaciones largas y políticas de reintento/backoff, y se define en YAML/JSON sin operar Apache Airflow.',
      examTip:
        'Regla de orquestación: ecosistemas complejos de DAGs en Python con backfills y dependencias ricas -> **Cloud Composer**; encadenamiento ligero orientado a eventos escalando a cero -> **Eventarc + Cloud Workflows**.',
      distractors: {
        A: 'Cloud Composer conlleva costes de infraestructura gestionada 24/7 y curva de operación de Airflow injustificados para solo 20 ejecuciones diarias.',
        C: 'Un job streaming de Dataflow mantiene workers activos 24/7 pensados para flujos de alto volumen, no para orquestar 20 cargas diarias y webhooks HTTP.',
        D: 'Levantar clústeres efímeros de Dataproc cada 15 minutos genera sobrecarga de arranque, sondeos vacíos y complejidad Spark innecesaria para validaciones simples y `bq load`.',
      },
    },
  },
  {
    id: 'exam2-45',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Composer', 'Airflow', 'KubernetesPodOperator', 'Autoscaling'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/composer/docs/composer-3/composer-overview',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'Four analytics teams share a single Cloud Composer environment orchestrating 120 Apache Airflow DAGs. Two severe operational issues have emerged: (1) Team A’s new tasks require `pandas==2.2` and `pydantic==2.x`, whereas Team B’s legacy forecasting tasks break unless pinned to `pandas==1.5` and `pydantic==1.x`, causing repeated PyPI installation conflicts; (2) workers sit mostly idle for 18 hours per day, then burst to 40 concurrent memory-intensive Python tasks at 02:00 UTC, causing out-of-memory kills and scheduler heartbeat lag. How should you architect Cloud Composer to resolve both issues cost-effectively?',
      options: [
        {
          label: 'A',
          text: 'List both `pandas==1.5` and `pandas==2.2` in the Composer environment’s PyPI packages configuration and double the fixed minimum worker count to handle the 02:00 UTC peak.',
        },
        {
          label: 'B',
          text: 'Provision four separate Cloud Composer 1 environments with static oversized Compute Engine node pools so each team has isolated Python packages and dedicated peak capacity 24/7.',
        },
        {
          label: 'C',
          text: 'Move the conflicting pandas data transformations into top-level DAG module code with `virtualenv` subprocess calls and increase `dag_dir_list_interval` to reduce scheduler load.',
        },
        {
          label: 'D',
          text: 'Use Cloud Composer 3 (or Composer 2 with dynamic worker autoscaling tuned for low min / high max workers and dedicated scheduler resources), and isolate conflicting team workloads inside versioned Docker containers in Artifact Registry executed via `KubernetesPodOperator` (or `GKEStartPodOperator` / `CloudRunExecuteJobOperator`).',
        },
      ],
      explanation:
        '**Cloud Composer 3** (and Composer 2) automatically scales worker count down during idle hours and bursts upward during the 02:00 UTC peak, while separating scheduler resources from heavy task execution. To resolve conflicting Python/OS dependencies across teams without maintaining multiple expensive Composer environments, package each team’s runtime into an immutable Docker image in **Artifact Registry** and invoke it via **`KubernetesPodOperator`** (or **`GKEStartPodOperator`** / **`CloudRunExecuteJobOperator`**), keeping the Composer Airflow workers lightweight and focused strictly on orchestration.',
      examTip:
        'Cloud Composer dependency conflicts across teams (`pandas 1.x` vs `2.x`) + bursty heavy workloads -> Composer 3/2 autoscaling + containerized isolation via **`KubernetesPodOperator`** / **`GKEStartPodOperator`** / **`CloudRunExecuteJobOperator`**.',
      distractors: {
        A: 'A single Python environment cannot simultaneously install two conflicting versions of `pandas` or `pydantic`, and doubling fixed minimum workers wastes money during the 18 idle hours per day.',
        B: 'Cloud Composer 1 is legacy/deprecated without Autopilot autoscaling, and running four static oversized 24/7 environments quadruples fixed infrastructure and operational costs.',
        C: 'Executing data transformations in top-level DAG code runs during every scheduler parse cycle, severely freezing the Airflow scheduler and violating Airflow best practices.',
      },
    },
    es: {
      question:
        'Cuatro equipos de analítica comparten un único entorno de Cloud Composer que orquesta 120 DAGs de Apache Airflow. Han surgido dos problemas operativos graves: (1) las nuevas tareas del Equipo A requieren `pandas==2.2` y `pydantic==2.x`, mientras que las tareas legacy de pronóstico del Equipo B fallan salvo que usen `pandas==1.5` y `pydantic==1.x`, provocando conflictos constantes en PyPI; (2) los workers permanecen casi ociosos 18 horas al día y luego estallan a 40 tareas Python intensivas en memoria a las 02:00 UTC, causando cierres OOM y retrasos en el heartbeat del scheduler. ¿Cómo debes diseñar Cloud Composer para resolver ambos problemas de forma rentable?',
      options: [
        {
          label: 'A',
          text: 'Incluir tanto `pandas==1.5` como `pandas==2.2` en la configuración de paquetes PyPI del entorno de Composer y duplicar el número mínimo fijo de workers para cubrir el pico de las 02:00 UTC.',
        },
        {
          label: 'B',
          text: 'Aprovisionar cuatro entornos independientes de Cloud Composer 1 con pools estáticos sobredimensionados de Compute Engine para que cada equipo tenga paquetes aislados y capacidad pico dedicada 24/7.',
        },
        {
          label: 'C',
          text: 'Mover las transformaciones de pandas conflictivas al código de nivel superior del archivo DAG con llamadas `virtualenv` y aumentar `dag_dir_list_interval` para aliviar el scheduler.',
        },
        {
          label: 'D',
          text: 'Usar Cloud Composer 3 (o Composer 2 con autoescalado dinámico ajustado con mínimo bajo / máximo alto de workers y recursos dedicados de scheduler) y aislar las cargas conflictivas de cada equipo en contenedores Docker versionados en Artifact Registry ejecutados mediante `KubernetesPodOperator` (o `GKEStartPodOperator` / `CloudRunExecuteJobOperator`).',
        },
      ],
      explanation:
        '**Cloud Composer 3** (y Composer 2) escala automáticamente los workers a la baja durante las horas ociosas y al alza durante el pico de las 02:00 UTC, protegiendo al scheduler. Para resolver conflictos de dependencias Python entre equipos sin pagar múltiples entornos de Composer, se empaqueta el runtime de cada equipo en imágenes Docker inmutables en **Artifact Registry** y se ejecutan con **`KubernetesPodOperator`** (o **`GKEStartPodOperator`** / **`CloudRunExecuteJobOperator`**), manteniendo a Airflow centrado en orquestar.',
      examTip:
        'Conflictos de dependencias en Cloud Composer (`pandas 1.x` vs `2.x`) + picos pesados de cómputo -> Autoescalado en Composer 3/2 + aislamiento en contenedores con **`KubernetesPodOperator`** / **`GKEStartPodOperator`** / **`CloudRunExecuteJobOperator`**.',
      distractors: {
        A: 'Un mismo entorno Python no puede instalar dos versiones incompatibles de `pandas` o `pydantic` a la vez, y duplicar el mínimo fijo de workers desperdicia presupuesto durante las 18 horas ociosas.',
        B: 'Cloud Composer 1 es obsoleto sin autoescalado Autopilot, y mantener cuatro entornos estáticos sobredimensionados 24/7 cuadruplica los costes fijos y la carga operativa.',
        C: 'Colocar transformaciones de datos en el código de nivel superior del DAG hace que se ejecuten en cada ciclo de parseo del scheduler, bloqueando Airflow por completo.',
      },
    },
  },
  {
    id: 'exam2-46',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataproc Serverless', 'Spark', 'AQE', 'BigQuery Connector'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc-serverless/docs/guides/autoscaling',
    codeSnippet: null,
    correctAnswers: ['C', 'E'],
    en: {
      question:
        'A nightly Dataproc Serverless PySpark batch job running in `us-central1` reads 8 TB of clickstream Parquet files, joins them against a skewed product dimension table, and writes aggregated results into a BigQuery dataset in `us-central1`. Spark UI metrics show 300+ GB of shuffle disk spills, a single straggler task running 12x longer than peers during the join, thousands of tiny post-shuffle partitions, and slow BigQuery write throughput because the Spark BigQuery Connector’s `temporaryGcsBucket` resides in `us-east1`. Which TWO optimizations should you apply? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Set `spark.sql.shuffle.partitions=10` so the 8 TB join runs across only 10 partitions, eliminating small-partition overhead.',
        },
        {
          label: 'B',
          text: 'Call `df.repartition(1)` right before writing the DataFrame to BigQuery so all output rows are consolidated into a single clean staging file.',
        },
        {
          label: 'C',
          text: 'Enable Spark Adaptive Query Execution (`spark.sql.adaptive.enabled=true` and `spark.sql.adaptive.skewJoin.enabled=true`) and tune `spark.sql.shuffle.partitions` so Spark dynamically splits skewed join partitions and coalesces tiny post-shuffle partitions at runtime.',
        },
        {
          label: 'D',
          text: 'Disable Spark dynamic executor allocation and rewrite the dimension join as a `crossJoin()` to guarantee uniform key distribution across executors.',
        },
        {
          label: 'E',
          text: 'Point the Spark BigQuery Connector’s `temporaryGcsBucket` to a Cloud Storage bucket in the same region (`us-central1`) as Dataproc Serverless and BigQuery (or configure the `writeMethod=direct` BigQuery Storage Write API path where supported) to eliminate cross-region staging transfer bottlenecks.',
        },
      ],
      explanation:
        'The Spark UI symptoms point directly to two distinct bottlenecks: (1) **Data skew and suboptimal shuffle partitioning**, which Spark **Adaptive Query Execution (AQE)** (`spark.sql.adaptive.enabled=true`, `spark.sql.adaptive.skewJoin.enabled=true`) solves dynamically at runtime by splitting oversized skewed join partitions (eliminating stragglers and disk spills) and coalescing tiny post-shuffle partitions alongside sensible `spark.sql.shuffle.partitions` tuning (C); and (2) **Cross-region staging latency**, which is resolved by co-locating the BigQuery Connector’s `temporaryGcsBucket` in `us-central1`—the exact same region as the Dataproc Serverless batch and target BigQuery dataset—or switching to the Storage Write API (`writeMethod=direct`) to bypass GCS staging altogether (E).',
      examTip:
        'Dataproc / Spark performance checklist: skew + shuffle spills + tiny partitions -> **AQE (`spark.sql.adaptive.enabled=true`, `skewJoin.enabled=true`)** + proper `shuffle.partitions`. Slow Spark-to-BigQuery writes -> **same-region `temporaryGcsBucket`** or `writeMethod=direct`.',
      distractors: {
        A: 'Forcing 8 TB of shuffle data into just 10 partitions (~800 GB/partition) causes severe memory exhaustion, massive disk spills, and executor OOM failures.',
        B: '`df.repartition(1)` funnels the entire output through a single executor core, destroying write parallelism and triggering OOM crashes.',
        D: 'A `crossJoin()` computes the Cartesian product of both tables, exploding shuffle volume exponentially rather than reducing spills.',
      },
    },
    es: {
      question:
        'Un job batch nocturno de Dataproc Serverless PySpark en `us-central1` lee 8 TB de archivos Parquet de clickstream, los une con una tabla de dimensión de productos sesgada y escribe los resultados agregados en un dataset de BigQuery en `us-central1`. Las métricas de Spark UI muestran más de 300 GB de shuffle disk spills, una única tarea rezagada (straggler) que tarda 12x más que el resto durante el join, miles de particiones diminutas tras el shuffle y baja velocidad de escritura hacia BigQuery porque el `temporaryGcsBucket` del Spark BigQuery Connector está en `us-east1`. ¿Qué DOS optimizaciones debes aplicar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Establecer `spark.sql.shuffle.partitions=10` para que el join de 8 TB se ejecute en solo 10 particiones y eliminar la sobrecarga de particiones pequeñas.',
        },
        {
          label: 'B',
          text: 'Invocar `df.repartition(1)` justo antes de escribir el DataFrame en BigQuery para consolidar toda la salida en un único archivo staging limpio.',
        },
        {
          label: 'C',
          text: 'Habilitar Spark Adaptive Query Execution (`spark.sql.adaptive.enabled=true` y `spark.sql.adaptive.skewJoin.enabled=true`) y ajustar `spark.sql.shuffle.partitions` para que Spark divida dinámicamente las particiones sesgadas y agrupe particiones diminutas en tiempo de ejecución.',
        },
        {
          label: 'D',
          text: 'Deshabilitar la asignación dinámica de ejecutores en Spark y reescribir el join con la dimensión como `crossJoin()` para garantizar una distribución uniforme de claves.',
        },
        {
          label: 'E',
          text: 'Apuntar el `temporaryGcsBucket` del Spark BigQuery Connector a un bucket de Cloud Storage en la misma región (`us-central1`) que Dataproc Serverless y BigQuery (o usar `writeMethod=direct` con la BigQuery Storage Write API) para eliminar el cuello de botella de transferencia interregional.',
        },
      ],
      explanation:
        'Las métricas de Spark UI señalan dos cuellos de botella claros: (1) **Sesgo de datos y particionamiento de shuffle deficiente**, que **Spark Adaptive Query Execution (AQE)** (`spark.sql.adaptive.enabled=true`, `spark.sql.adaptive.skewJoin.enabled=true`) corrige dinámicamente dividiendo particiones sesgadas (eliminando stragglers y spills a disco) y fusionando particiones diminutas junto a un ajuste correcto de `spark.sql.shuffle.partitions` (C); y (2) **Latencia de staging interregional**, que se resuelve ubicando `temporaryGcsBucket` en `us-central1` —la misma región que Dataproc Serverless y BigQuery— o usando `writeMethod=direct` vía Storage Write API (E).',
      examTip:
        'Optimización Dataproc/Spark: sesgo + shuffle spills + particiones diminutas -> **AQE (`spark.sql.adaptive.enabled=true`, `skewJoin.enabled=true`)** + ajuste de `shuffle.partitions`. Escrituras lentas Spark->BigQuery -> **`temporaryGcsBucket` en la misma región** o `writeMethod=direct`.',
      distractors: {
        A: 'Forzar 8 TB de shuffle en solo 10 particiones (~800 GB por partición) provoca agotamiento de memoria, spills masivos a disco y caídas OOM de los ejecutores.',
        B: '`df.repartition(1)` canaliza toda la salida por un único ejecutor, destruyendo el paralelismo y provocando errores OOM.',
        D: 'Un `crossJoin()` genera el producto cartesiano de ambas tablas, multiplicando exponencialmente el volumen de shuffle en lugar de reducir los spills.',
      },
    },
  },
  {
    id: 'exam2-47',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Editions', 'Slot Estimator', 'Reservations', 'FinOps'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/slot-estimator',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'Your analytics organization wants to migrate a predictable BI reporting project from BigQuery on-demand pricing to BigQuery Editions. Business-hour usage (Monday–Friday, 08:00–18:00) averages a steady 400 slots, bursts to 1,200 slots for 30 minutes every Monday morning during executive refreshes, and drops to near-zero overnight and on weekends. You need a data-driven approach to right-size slot capacity and minimize total compute spend without throttling the Monday morning burst. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Use the BigQuery Slot Estimator and `INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT` to verify the sustained slot floor, then configure a BigQuery Enterprise Edition reservation combining a modest baseline (or 0 baseline if overnight/weekend idle time outweighs CUD discounts) with autoscaling up to `max_slots = 1200` so burst capacity is billed per second only when needed.',
        },
        {
          label: 'B',
          text: 'Purchase a 3-year 1,200-slot BigQuery Enterprise Plus commitment equal to the Monday morning peak so every query always has dedicated pre-paid slots with maximum discount.',
        },
        {
          label: 'C',
          text: 'Purchase a 1-year 400-slot commitment on BigQuery Standard Edition and rely on Standard Edition’s built-in burst allowance to scale up to 1,200 slots on Monday mornings.',
        },
        {
          label: 'D',
          text: 'Query `INFORMATION_SCHEMA.TABLE_STORAGE` to calculate required slot concurrency and purchase legacy Flat-Rate Flex Slots manually every Monday at 07:55.',
        },
      ],
      explanation:
        'The **BigQuery Slot Estimator** and **`INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT`** provide exact historical per-second slot consumption and performance-vs-capacity modeling. Under **BigQuery Enterprise Edition**, pairing a right-sized baseline (committing only for truly continuous 24/7 floor usage—or using 0 baseline when nights/weekends are idle) with **autoscaling reservations** (`max_slots = 1200`) delivers full 1,200-slot performance during Monday morning bursts while billing autoscaled slots per second (with a 60-second minimum) and scaling down to zero overhead overnight and on weekends.',
      examTip:
        'BigQuery Editions right-sizing: analyze with **Slot Estimator** + `JOBS_TIMELINE_BY_PROJECT`. Never buy a 24/7 commitment for peak burst—commit only for sustained 24/7 floor and use **Enterprise Edition autoscaling** for peaks! Note: Standard Edition does NOT support CUD commitments.',
      distractors: {
        B: 'Buying a 24/7 1,200-slot commitment pays around the clock for capacity that sits idle >75% of the week (nights, weekends, and non-peak weekdays), dramatically inflating total spend.',
        C: 'BigQuery Standard Edition does NOT support 1-year or 3-year slot commitments (CUDs); commitments are available only on Enterprise and Enterprise Plus editions.',
        D: '`INFORMATION_SCHEMA.TABLE_STORAGE` reports storage bytes (not query slot usage), and legacy Flat-Rate Flex Slots were superseded by BigQuery Editions autoscaling.',
      },
    },
    es: {
      question:
        'Tu organización de analítica quiere migrar un proyecto predecible de reportes BI desde precios on-demand de BigQuery hacia BigQuery Editions. El uso en horario laboral (lunes a viernes, 08:00–18:00) mantiene una media estable de 400 slots, hace picos de 1,200 slots durante 30 minutos cada lunes por la mañana en las actualizaciones ejecutivas, y cae casi a cero por las noches y fines de semana. Necesitas un enfoque basado en datos para dimensionar la capacidad de slots y minimizar el gasto total de cómputo sin estrangular el pico del lunes. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Usar el BigQuery Slot Estimator e `INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT` para verificar el suelo sostenido de slots, y configurar una reserva en BigQuery Enterprise Edition combinando una línea base conservadora (o baseline 0 si las horas ociosas nocturnas/fin de semana superan el descuento CUD) con autoescalado hasta `max_slots = 1200` para pagar los picos por segundo solo cuando se utilicen.',
        },
        {
          label: 'B',
          text: 'Comprar un compromiso a 3 años de 1,200 slots en BigQuery Enterprise Plus equivalente al pico del lunes por la mañana para que cada consulta tenga siempre slots prepagados con el máximo descuento.',
        },
        {
          label: 'C',
          text: 'Comprar un compromiso a 1 año de 400 slots en BigQuery Standard Edition y confiar en el autoescalado integrado de Standard Edition para llegar a 1,200 slots los lunes.',
        },
        {
          label: 'D',
          text: 'Consultar `INFORMATION_SCHEMA.TABLE_STORAGE` para calcular la concurrencia necesaria de slots y comprar manualmente legacy Flat-Rate Flex Slots cada lunes a las 07:55.',
        },
      ],
      explanation:
        'El **BigQuery Slot Estimator** e **`INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT`** proporcionan telemetría exacta por segundo del uso histórico de slots y modelado coste-rendimiento. En **BigQuery Enterprise Edition**, combinar una línea base dimensionada solo al suelo continuo 24/7 (o baseline 0 si las noches y fines de semana están vacíos) con **reservas autoescalables** (`max_slots = 1200`) absorbe los picos del lunes pagando los slots autoescalados por segundo y reduciendo a cero el gasto ocioso.',
      examTip:
        'Dimensionamiento en BigQuery Editions: analiza con **Slot Estimator** + `JOBS_TIMELINE_BY_PROJECT`. Nunca compres un compromiso 24/7 para el pico máximo; compromete solo el suelo constante 24/7 y usa **autoescalado en Enterprise Edition** para picos. Standard Edition NO admite compromisos CUD.',
      distractors: {
        B: 'Un compromiso 24/7 de 1,200 slots paga las 24 horas por capacidad que permanece ociosa más del 75% de la semana (noches, fines de semana y horas valle), disparando el gasto.',
        C: 'BigQuery Standard Edition NO soporta compromisos de slots (CUDs a 1 o 3 años); los compromisos solo existen en Enterprise y Enterprise Plus.',
        D: '`INFORMATION_SCHEMA.TABLE_STORAGE` informa bytes de almacenamiento (no consumo de slots de consulta), y los antiguos Flat-Rate Flex Slots fueron reemplazados por el autoescalado de BigQuery Editions.',
      },
    },
  },
  {
    id: 'exam2-48',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Audit Logs', 'Aggregated Log Sink', 'BigQuery', 'Security'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/logging/docs/export/aggregated_sinks',
    codeSnippet: `# Create an Organization-level Aggregated Log Sink routing BigQuery Data Access logs
gcloud logging sinks create org-bq-data-access-sink \\
  bigquery.googleapis.com/projects/sec-audit-prod/datasets/bq_audit_logs \\
  --organization=123456789012 \\
  --include-children \\
  --use-partitioned-tables \\
  --log-filter='logName:"cloudaudit.googleapis.com%2Fdata_access" AND protoPayload.serviceName="bigquery.googleapis.com"'`,
    correctAnswers: ['C'],
    en: {
      question:
        'Your enterprise security operations center (SOC) must capture and query every BigQuery `DATA_READ` and `DATA_WRITE` audit event across 85 Google Cloud projects—as well as any new projects created in the future—inside a centralized security BigQuery dataset (`sec-audit-prod.bq_audit_logs`) in near real time, with 3-year retention and minimal administrative overhead. Remember that Cloud Logging’s `_Default` log bucket retains logs for only 30 days by default. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Run a script to create an individual project-level Cloud Logging sink inside each of the 85 projects pointing to `sec-audit-prod.bq_audit_logs`, and grant each sink’s writer identity `roles/bigquery.dataEditor`.',
        },
        {
          label: 'B',
          text: 'Schedule a daily BigQuery query over `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` to copy job metadata into `sec-audit-prod.bq_audit_logs`.',
        },
        {
          label: 'C',
          text: 'Create an Organization-level Aggregated Log Sink with `--include-children` and `--use-partitioned-tables` filtering BigQuery `data_access` audit logs to `sec-audit-prod.bq_audit_logs`, and grant the sink’s writer service account `roles/bigquery.dataEditor` on the destination dataset.',
        },
        {
          label: 'D',
          text: 'Create an Organization-level Log Sink (omitting `--include-children` to avoid duplicate entries) filtering `cloudaudit.googleapis.com%2Factivity` logs to `sec-audit-prod.bq_audit_logs`.',
        },
      ],
      explanation:
        'BigQuery emits Data Access audit logs (`DATA_READ` and `DATA_WRITE`) automatically by default. To route them in real time across all 85 existing projects AND any future projects added to the organization with a single managed configuration, create an **Organization-level Aggregated Log Sink** with **`--include-children`** (and `--use-partitioned-tables` for efficient querying), filtering `cloudaudit.googleapis.com%2Fdata_access` for `bigquery.googleapis.com`, and grant its writer identity `roles/bigquery.dataEditor` on the central security BigQuery dataset.',
      examTip:
        'Centralized org-wide real-time audit logging across existing + future projects = **Aggregated Organization Log Sink (`--organization` + `--include-children`)** routing `data_access` logs to a central BigQuery dataset (and remember: BigQuery Data Access logs are ON by default!).',
      distractors: {
        A: 'Creating 85 separate project-level sinks creates high IAM/maintenance overhead and fails to automatically capture logs from newly provisioned projects.',
        B: 'A daily scheduled query over `JOBS_BY_ORGANIZATION` is neither real-time nor a complete Cloud Audit Log (`DATA_READ`/`DATA_WRITE`) compliance record (for example, it omits Storage Read API reads and non-job data access events).',
        D: 'Omitting `--include-children` causes an Organization sink to capture only logs generated directly at the organization node (missing all 85 child projects), and `activity` logs only record Admin Activity—not `DATA_READ`/`DATA_WRITE` events.',
      },
    },
    es: {
      question:
        'El centro de operaciones de seguridad (SOC) de tu empresa debe capturar y consultar en tiempo casi real cada evento de auditoría `DATA_READ` y `DATA_WRITE` de BigQuery en 85 proyectos de Google Cloud —así como en cualquier proyecto nuevo que se cree en el futuro— dentro de un dataset centralizado de seguridad en BigQuery (`sec-audit-prod.bq_audit_logs`), con retención de 3 años y mínima carga administrativa. Recuerda que el bucket `_Default` de Cloud Logging retiene los logs solo 30 días por defecto. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Ejecutar un script para crear un Cloud Logging sink individual a nivel de proyecto en cada uno de los 85 proyectos apuntando a `sec-audit-prod.bq_audit_logs` y otorgar `roles/bigquery.dataEditor` a cada identidad escritora.',
        },
        {
          label: 'B',
          text: 'Programar una consulta diaria en BigQuery sobre `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` para copiar los metadatos de jobs hacia `sec-audit-prod.bq_audit_logs`.',
        },
        {
          label: 'C',
          text: 'Crear un Aggregated Log Sink a nivel de Organización con `--include-children` y `--use-partitioned-tables` filtrando los logs de auditoría `data_access` de BigQuery hacia `sec-audit-prod.bq_audit_logs`, y otorgar `roles/bigquery.dataEditor` a la cuenta de servicio escritora del sink en el dataset destino.',
        },
        {
          label: 'D',
          text: 'Crear un Log Sink a nivel de Organización (omitiendo `--include-children` para evitar duplicados) filtrando los logs `cloudaudit.googleapis.com%2Factivity` hacia `sec-audit-prod.bq_audit_logs`.',
        },
      ],
      explanation:
        'BigQuery genera logs de auditoría de Data Access (`DATA_READ` y `DATA_WRITE`) automáticamente por defecto. Para enrutarlos en tiempo real desde los 85 proyectos existentes Y cualquier proyecto futuro con una sola configuración, se crea un **Aggregated Log Sink a nivel de Organización** con **`--include-children`** (y `--use-partitioned-tables` para optimizar consultas), filtrando `cloudaudit.googleapis.com%2Fdata_access` de `bigquery.googleapis.com`, y otorgando `roles/bigquery.dataEditor` a su identidad escritora en el dataset central.',
      examTip:
        'Auditoría centralizada en tiempo real en toda la organización (proyectos actuales + futuros) = **Aggregated Organization Log Sink (`--organization` + `--include-children`)** hacia BigQuery (y recuerda: los Data Access logs de BigQuery vienen activos por defecto).',
      distractors: {
        A: 'Crear 85 sinks individuales genera una gran sobrecarga operativa/IAM y no cubre automáticamente los proyectos que se creen en el futuro.',
        B: 'Una consulta diaria sobre `JOBS_BY_ORGANIZATION` no es en tiempo real ni sustituye el registro de cumplimiento de Cloud Audit Logs (`DATA_READ`/`DATA_WRITE`, por ejemplo lecturas vía Storage Read API).',
        D: 'Omitir `--include-children` hace que el sink de organización capture solo logs del nodo raíz (ignorando los 85 proyectos hijos), y `activity` solo registra Admin Activity, no eventos `DATA_READ`/`DATA_WRITE`.',
      },
    },
  },
  {
    id: 'exam2-49',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['CI/CD', 'Cloud Build', 'Terraform', 'Dataflow Flex Templates'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/templates/using-flex-templates',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'Your data platform team wants a fully automated, reproducible CI/CD pipeline for managing Pub/Sub topics, BigQuery schemas, and streaming Apache Beam pipelines running on Dataflow. Engineering governance requires: (1) fast pull-request unit tests on Beam `DoFn` transforms without incurring Dataflow worker startup latency, (2) automated integration testing in an isolated staging GCP project, (3) packaging Beam pipelines into immutable versioned artifacts that support dynamic pipeline graph construction from runtime parameters, and (4) declarative infrastructure-as-code promotion to production with drift detection. Which CI/CD design meets all requirements?',
      options: [
        {
          label: 'A',
          text: 'Use Cloud Build to execute unit tests directly on `DataflowRunner` inside the production project with dry-run flags, package pipelines as Dataflow Classic Templates in Cloud Storage, and run `gcloud` shell scripts to update production resources.',
        },
        {
          label: 'B',
          text: 'Use Cloud Build to run Beam unit tests via `TestPipeline` on `DirectRunner`, run integration tests against a staging GCP project, build and push a Dataflow Flex Template container image to Artifact Registry, and deploy infrastructure and Dataflow jobs declaratively using Terraform.',
        },
        {
          label: 'C',
          text: 'Build a Compute Engine custom VM image with Packer containing the Beam JAR and Terraform binary, then have engineers trigger deployments manually from laptops via `gcloud dataflow jobs run`.',
        },
        {
          label: 'D',
          text: 'Use Cloud Composer to poll GitHub every 5 minutes, run `pytest` inside Airflow workers, and execute imperative `bq mk` and `gcloud pubsub` commands directly against production.',
        },
      ],
      explanation:
        'Google Cloud’s recommended CI/CD architecture for Beam/Dataflow + data infrastructure combines: (1) **Cloud Build** running fast local unit tests using Apache Beam’s **`TestPipeline` + `DirectRunner`** (seconds, zero cloud VM spin-up); (2) isolated **staging project** integration tests; (3) **Dataflow Flex Templates** packaged as immutable Docker containers in **Artifact Registry** (unlike Classic Templates, Flex Templates construct the execution graph dynamically at launch time from runtime parameters); and (4) **Terraform** for declarative, versioned infrastructure promotion and drift detection.',
      examTip:
        'Dataflow CI/CD gold standard: PR unit tests = `TestPipeline` + `DirectRunner`; immutable parameterized runtime package = **Flex Template** in **Artifact Registry** (not Classic Template); infra promotion = **Cloud Build + Terraform**.',
      distractors: {
        A: '`DataflowRunner` takes minutes to provision VMs (too slow for PR unit tests), testing in production violates isolation, Classic Templates cannot build dynamic pipeline graphs at runtime, and imperative shell scripts lack drift detection.',
        C: 'Dataflow Flex Templates run from container images in Artifact Registry (not GCE VM images), and manual laptop deployments violate automated CI/CD governance.',
        D: 'Cloud Composer is a data pipeline orchestrator rather than a CI/CD build/test runner, and imperative `bq`/`gcloud` commands against production lack Terraform’s declarative state and drift control.',
      },
    },
    es: {
      question:
        'Tu equipo de plataforma de datos quiere un pipeline CI/CD totalmente automatizado y reproducible para gestionar topics de Pub/Sub, esquemas de BigQuery y pipelines Apache Beam en streaming sobre Dataflow. La gobernanza de ingeniería exige: (1) pruebas unitarias rápidas en cada pull request sobre transformaciones `DoFn` de Beam sin sufrir la latencia de arranque de workers de Dataflow, (2) pruebas de integración automatizadas en un proyecto GCP de staging aislado, (3) empaquetar los pipelines Beam en artefactos inmutables versionados que soporten construcción dinámica del grafo a partir de parámetros en tiempo de ejecución, y (4) promoción declarativa Infrastructure-as-Code a producción con detección de drift. ¿Qué diseño CI/CD cumple todos los requisitos?',
      options: [
        {
          label: 'A',
          text: 'Usar Cloud Build para ejecutar pruebas unitarias directamente sobre `DataflowRunner` en el proyecto de producción con flags dry-run, empaquetar los pipelines como Dataflow Classic Templates en Cloud Storage y ejecutar scripts shell `gcloud` para actualizar producción.',
        },
        {
          label: 'B',
          text: 'Usar Cloud Build para ejecutar pruebas unitarias de Beam con `TestPipeline` sobre `DirectRunner`, ejecutar pruebas de integración en un proyecto GCP de staging, construir y publicar una imagen de contenedor Dataflow Flex Template en Artifact Registry y desplegar infraestructura y jobs declarativamente con Terraform.',
        },
        {
          label: 'C',
          text: 'Construir una imagen VM personalizada de Compute Engine con Packer que incluya el JAR de Beam y Terraform, y que los ingenieros disparen despliegues manualmente desde sus portátiles mediante `gcloud dataflow jobs run`.',
        },
        {
          label: 'D',
          text: 'Usar Cloud Composer para consultar GitHub cada 5 minutos, ejecutar `pytest` en los workers de Airflow y lanzar comandos imperativos `bq mk` y `gcloud pubsub` directamente contra producción.',
        },
      ],
      explanation:
        'La arquitectura CI/CD recomendada en Google Cloud para Beam/Dataflow e infraestructura de datos combina: (1) **Cloud Build** ejecutando pruebas unitarias rápidas con **`TestPipeline` + `DirectRunner`** (segundos, sin arrancar VMs); (2) pruebas de integración en un **proyecto staging** aislado; (3) **Dataflow Flex Templates** empaquetados como contenedores Docker inmutables en **Artifact Registry** (que construyen el grafo dinámicamente al lanzarse, a diferencia de Classic Templates); y (4) **Terraform** para promoción declarativa y detección de drift.',
      examTip:
        'Estándar CI/CD en Dataflow: unit tests en PR = `TestPipeline` + `DirectRunner`; paquete inmutable con grafo dinámico = **Flex Template** en **Artifact Registry** (no Classic Template); promoción de infra = **Cloud Build + Terraform**.',
      distractors: {
        A: '`DataflowRunner` tarda minutos en aprovisionar VMs, probar en producción rompe el aislamiento, los Classic Templates no construyen grafos dinámicos en ejecución y los scripts shell carecen de control de drift.',
        C: 'Los Dataflow Flex Templates usan imágenes de contenedor en Artifact Registry (no imágenes VM de GCE), y los despliegues manuales desde portátiles incumplen CI/CD automatizado.',
        D: 'Cloud Composer es un orquestador de datos, no un sistema CI/CD, y los comandos imperativos contra producción carecen del estado declarativo y control de drift de Terraform.',
      },
    },
  },
  {
    id: 'exam2-50',
    examId: 'mock-2',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Disaster Recovery', 'Cross-Region Replication', 'Table Snapshots'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/data-replication',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A regulated retail bank hosts its core analytical ledger dataset in BigQuery in `us-central1`. Business continuity and audit regulations enforce two non-negotiable guarantees: (1) self-service point-in-time recovery of any table state up to **30 days** in the past in case logical corruption from a buggy ETL release is discovered weeks later, and (2) survival of a complete `us-central1` regional outage with automated asynchronous replication to `us-east4`, an RPO under 15 minutes, and fast promotion of the secondary region to primary. Which BigQuery DR strategy satisfies both requirements?',
      options: [
        {
          label: 'A',
          text: 'Increase BigQuery Time Travel to 30 days on the `us-central1` dataset and rely on BigQuery’s built-in Fail-Safe storage to automatically fail over the dataset to `us-east4` during a regional outage.',
        },
        {
          label: 'B',
          text: 'Migrate the dataset to the `US` multi-region and combine 7-day Time Travel with 7-day Fail-Safe so analysts can self-service query historical versions up to 30 days old during any regional outage.',
        },
        {
          label: 'C',
          text: 'Schedule automated daily BigQuery Table Snapshots (with 30-day expiration, or scheduled exports to cross-region GCS) to cover 30-day self-service point-in-time recovery beyond the 7-day Time Travel limit, AND enable BigQuery Cross-Region Dataset Replication from `us-central1` to `us-east4` for regional disaster recovery and fast promotion.',
        },
        {
          label: 'D',
          text: 'Enable BigQuery Cross-Region Dataset Replication from `us-central1` to `us-east4` alone, because the secondary replica automatically retains 30 days of historical table versions isolated from erroneous `DELETE` or `TRUNCATE` statements on the primary.',
        },
      ],
      explanation:
        'BigQuery’s built-in **Time Travel** is capped at **7 days** (self-service), and **Fail-Safe** provides an additional **7 days** of non-queryable emergency storage accessible *only* by contacting Google Cloud Support—meaning neither satisfies 30-day self-service point-in-time recovery. Scheduling daily **BigQuery Table Snapshots** (retained for 30 days, or cross-region GCS exports) cleanly solves 30-day logical corruption recovery. Pairing snapshots with **BigQuery Cross-Region Dataset Replication** from `us-central1` to `us-east4` continuously replicates metadata and data asynchronously across regions (typically seconds-to-minutes RPO) and lets operators rapidly promote `us-east4` to primary if `us-central1` fails.',
      examTip:
        'BigQuery DR boundaries to memorize: Time Travel = max **7 days** (self-service); Fail-Safe = **7 extra days** (Google Support only, NOT queryable); >7 days PITR = **Table Snapshots** (or GCS exports); regional outage survival + promotion = **Cross-Region Dataset Replication**.',
      distractors: {
        A: 'BigQuery Time Travel cannot exceed 7 days, and Fail-Safe is non-queryable support-only recovery storage—not an automated cross-region failover mechanism.',
        B: 'Even combined, Time Travel (7 days) + Fail-Safe (7 days) covers only 14 days total, Fail-Safe is not self-service, and a `US` multi-region does not provide explicit controllable promotion to `us-east4`.',
        D: 'Cross-Region Dataset Replication replicates all DDL/DML mutations (including accidental `DELETE` or `TRUNCATE` jobs) to the secondary replica and still obeys the 7-day maximum Time Travel window—it cannot recover 30-day-old logical corruption without snapshots or exports.',
      },
    },
    es: {
      question:
        'Un banco minorista regulado aloja su dataset contable analítico principal en BigQuery en `us-central1`. Las normativas de continuidad de negocio y auditoría exigen dos garantías innegociables: (1) recuperación autoservicio a un punto en el tiempo (PITR) de cualquier tabla hasta **30 días** atrás en caso de descubrir semanas después corrupción lógica por un despliegue ETL defectuoso, y (2) sobrevivir a una caída completa de la región `us-central1` con replicación asíncrona automatizada hacia `us-east4`, RPO inferior a 15 minutos y promoción rápida de la región secundaria a primaria. ¿Qué estrategia de DR en BigQuery cumple ambos requisitos?',
      options: [
        {
          label: 'A',
          text: 'Ampliar BigQuery Time Travel a 30 días en el dataset de `us-central1` y confiar en el almacenamiento integrado Fail-Safe de BigQuery para hacer failover automático del dataset a `us-east4` ante una caída regional.',
        },
        {
          label: 'B',
          text: 'Migrar el dataset a la multirregión `US` y combinar 7 días de Time Travel con 7 días de Fail-Safe para que los analistas consulten en autoservicio versiones históricas de hasta 30 días durante cualquier caída regional.',
        },
        {
          label: 'C',
          text: 'Programar BigQuery Table Snapshots diarios automatizados (con expiración a 30 días, o exportaciones programadas a GCS interregional) para cubrir la recuperación autoservicio de 30 días más allá del límite de 7 días de Time Travel, Y habilitar BigQuery Cross-Region Dataset Replication de `us-central1` a `us-east4` para DR regional y promoción rápida.',
        },
        {
          label: 'D',
          text: 'Habilitar únicamente BigQuery Cross-Region Dataset Replication de `us-central1` a `us-east4`, ya que la réplica secundaria retiene automáticamente 30 días de versiones históricas aisladas de sentencias `DELETE` o `TRUNCATE` erróneas en la primaria.',
        },
      ],
      explanation:
        'El **Time Travel** integrado de BigQuery tiene un límite máximo de **7 días** (autoservicio), y **Fail-Safe** añade solo **7 días** adicionales de recuperación de emergencia no consultable accesibles únicamente mediante Google Cloud Support; por tanto, ninguno cubre 30 días de recuperación autoservicio. Programar **BigQuery Table Snapshots** diarios con retención de 30 días (o exportaciones a GCS) resuelve la recuperación ante corrupción lógica. Combinarlo con **BigQuery Cross-Region Dataset Replication** de `us-central1` a `us-east4` replica continuamente datos y metadatos entre regiones y permite promover rápidamente `us-east4` a primaria si falla `us-central1`.',
      examTip:
        'Límites de DR en BigQuery para memorizar: Time Travel = máx. **7 días** (autoservicio); Fail-Safe = **7 días extra** (solo Soporte de Google, NO consultable); PITR > 7 días = **Table Snapshots** (o exportaciones GCS); caída regional + promoción = **Cross-Region Dataset Replication**.',
      distractors: {
        A: 'BigQuery Time Travel no puede superar los 7 días, y Fail-Safe es almacenamiento de emergencia gestionado por Soporte de Google, no un mecanismo de failover automático interregional.',
        B: 'Incluso sumados, Time Travel (7 días) + Fail-Safe (7 días) cubren solo 14 días, Fail-Safe no es autoservicio y la multirregión `US` no ofrece promoción controlada explícita hacia `us-east4`.',
        D: 'Cross-Region Dataset Replication replica también las mutaciones erróneas (`DELETE`/`TRUNCATE`) hacia la réplica secundaria y mantiene el máximo de 7 días de Time Travel; sin snapshots o exportaciones no puede recuperar datos de hace 30 días.',
      },
    },
  },
];
