/**
 * Mock Exam 3 (Part B): Boss-Level Troubleshooting & Edge Cases
 * Domains 3, 4 & 5 — Questions 25 to 50 (26 hardcore bilingual questions)
 */

export const mockExam3BQuestions = [
  // =========================================================================
  // DOMAIN 3: STORING THE DATA (exam3-25 to exam3-34 — 10 Questions)
  // =========================================================================
  {
    id: 'exam3-25',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Key Visualizer', 'Row Key Design', 'Hotspotting'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/keyvis-patterns',
    codeSnippet: `Key Visualizer (CPU / Write Operations — Last 6 Hours)
Row Key Space (Lexicographical)
  ^  20260401T000000#...  [##                        ]
  |  20260401T010000#...  [    ##                    ]
  |  20260401T020000#...  [        ##                ]
  |  20260401T030000#...  [            ##            ]
  |  20260401T040000#...  [                ##        ]
  v  20260401T050000#...  [                    ##    ]
                          00:00      03:00      06:00 -> Time

Sample Row Keys:
  20260401T051201944#sensor-08421
  20260401T051201945#sensor-00193`,
    correctAnswers: ['B'],
    en: {
      question:
        'An IoT telemetry platform writes 180,000 events/sec into a 12-node Cloud Bigtable cluster. Although average cluster CPU is only 14%, p99 write latency has degraded from 9 ms to 640 ms and Cloud Monitoring shows one node consistently pegged at 98% CPU while the other 11 nodes sit below 8%. Inspecting the Key Visualizer heatmap reveals a bright, razor-thin diagonal line moving steadily downward from top-left to bottom-right over time. What is the root cause and the most effective architectural fix?',
      options: [
        {
          label: 'A',
          text: 'The cluster is under-provisioned for write throughput; enable Bigtable Autoscaling with a 60% CPU target and increase max nodes to 24 so tablets split faster.',
        },
        {
          label: 'B',
          text: 'Leading the row key with a monotonically increasing timestamp forces all live writes onto a single tablet and node; redesign the row key using field promotion and a reversed timestamp (e.g., sensor_id#reversed_timestamp).',
        },
        {
          label: 'C',
          text: 'Bigtable compaction is lagging behind write velocity; switch the cluster storage type from SSD to HDD and add a second column family to parallelize memtable flushes.',
        },
        {
          label: 'D',
          text: 'The single hot node is failing to flush writes to Colossus; configure an App Profile with multi-cluster routing across two clusters in the same region to split writes evenly.',
        },
      ],
      explanation:
        'In Cloud Bigtable Key Visualizer, the Y-axis represents the lexicographically sorted row key space (top to bottom) and the X-axis represents time. A bright narrow diagonal line moving downward from top-left to bottom-right is the classic signature of sequential write hotspotting caused by monotonically increasing row keys (here, timestamp#sensor_id). Because Bigtable stores rows contiguously in lexicographical order, every new write appends to the exact same trailing tablet hosted on a single node regardless of cluster size. Promoting the high-cardinality sensor_id to the prefix and appending a reversed timestamp (MAX_LONG - epoch_ms) distributes concurrent writes uniformly across all 12 nodes while still returning the latest readings first for any individual sensor.',
      examTip:
        'Memorize Key Visualizer patterns: Diagonal line = sequential/monotonic key hotspot (timestamps or auto-increment IDs). Horizontal band = single hot key or hot range. Alternating light/dark = evenly distributed healthy traffic.',
      distractors: {
        A: 'Adding nodes or enabling autoscaling cannot solve a sequential tail hotspot—all incoming writes still target the single node owning the rightmost/latest key range.',
        C: 'Switching from SSD to HDD drastically worsens random I/O latency and reduces per-node throughput, and extra column families do not distribute row keys across nodes.',
        D: 'Multi-cluster replication copies all mutations to every cluster in the instance, meaning both clusters would experience the exact same single-node sequential hotspot.',
      },
    },
    es: {
      question:
        'Una plataforma de telemetría IoT escribe 180.000 eventos/seg en un clúster de Cloud Bigtable de 12 nodos. Aunque la CPU media del clúster es solo del 14 %, la latencia de escritura p99 se ha degradado de 9 ms a 640 ms y Cloud Monitoring muestra un único nodo constantemente al 98 % de CPU mientras los otros 11 nodos están por debajo del 8 %. Al inspeccionar el mapa de calor de Key Visualizer aparece una línea diagonal estrecha y brillante que desciende de arriba-izquierda a abajo-derecha con el tiempo. ¿Cuál es la causa raíz y la solución arquitectónica más efectiva?',
      options: [
        {
          label: 'A',
          text: 'El clúster está infraprovisionado para el caudal de escritura; habilita Bigtable Autoscaling con un objetivo de CPU del 60 % y aumenta el máximo de nodos a 24 para que las tablets se dividan más rápido.',
        },
        {
          label: 'B',
          text: 'Iniciar la row key con un timestamp monotónicamente creciente concentra todas las escrituras activas en una sola tablet y un solo nodo; rediseña la row key promoviendo el identificador de alta cardinalidad e invirtiendo el timestamp (p. ej., sensor_id#reversed_timestamp).',
        },
        {
          label: 'C',
          text: 'La compactación de Bigtable va retrasada respecto a la velocidad de escritura; cambia el almacenamiento del clúster de SSD a HDD y añade una segunda column family para paralelizar los volcados de memtable.',
        },
        {
          label: 'D',
          text: 'El nodo saturado no consigue volcar escrituras a Colossus; configura un App Profile con multi-cluster routing entre dos clústeres en la misma región para repartir las escrituras equitativamente.',
        },
      ],
      explanation:
        'En Key Visualizer de Cloud Bigtable, el eje Y representa el espacio de row keys ordenado lexicográficamente (de arriba a abajo) y el eje X representa el tiempo. Una línea diagonal estrecha y brillante descendiendo de izquierda a derecha es la firma clásica del hotspotting secuencial causado por claves monotónicamente crecientes (aquí, timestamp#sensor_id). Como Bigtable almacena las filas de forma contigua en orden lexicográfico, todas las escrituras nuevas golpean la misma tablet final alojada en un único nodo sin importar cuántos nodos tenga el clúster. Promover sensor_id al prefijo y usar un timestamp invertido (MAX_LONG - epoch_ms) distribuye las escrituras uniformemente entre los 12 nodos y mantiene primero las lecturas más recientes de cada sensor.',
      examTip:
        'Memoriza los patrones de Key Visualizer: Línea diagonal = hotspot secuencial/monotónico (timestamps o IDs autoincrementales). Banda horizontal = una clave caliente fija o rango caliente. Patrón suave/alterno = distribución saludable.',
      distractors: {
        A: 'Añadir nodos o activar autoscaling no resuelve un hotspot secuencial: todas las escrituras siguen llegando al único nodo propietario del rango final.',
        C: 'Cambiar de SSD a HDD empeora drásticamente la latencia y el rendimiento por nodo, y añadir column families no reparte las row keys entre nodos.',
        D: 'La replicación multi-cluster replica todas las escrituras en todos los clústeres de la instancia, por lo que ambos clústeres sufrirían exactamente el mismo hotspot en un solo nodo.',
      },
    },
  },

  {
    id: 'exam3-26',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['Cloud Bigtable', 'Key Visualizer', 'Large Rows', 'Salting'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/schema-design-time-series',
    codeSnippet: `Key Visualizer Diagnostics — Table: user_click_history
Alerts:
  [CRITICAL] Large rows detected: max row size 312 MB (limit: 256 MB)
  [WARNING]  Hotspot detected on key prefix: "UNKNOWN" (68% of total ops)

Heatmap (Ops/sec):
  ^  acct_0001..acct_9999 [ . . . . . . . . . . . . . . . . ]
  |  UNKNOWN              [#################################]  <-- Bright Horizontal Band
  v  user_0001..user_9999 [ . . . . . . . . . . . . . . . . ]`,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'A social analytics platform stores every user click in Cloud Bigtable using user_id as the row key and appends each click as a new column qualifier inside a single wide row. Unauthenticated clicks default to user_id = "UNKNOWN". Over the past week, Key Visualizer shows a blinding bright horizontal band spanning the entire timeline at key "UNKNOWN", accompanied by "Large rows" alerts showing rows exceeding 256 MB and failing writes with InvalidArgument errors. Which TWO changes should you implement to resolve both issues? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Increase the column family garbage collection policy to retain up to 10,000 cell versions so Bigtable compacts cells in larger batches.',
        },
        {
          label: 'B',
          text: 'Redesign the schema from wide rows to tall-and-narrow rows by incorporating a time bucket into the row key (e.g., user_id#YYYYMMDDHH) so every row stays well below Bigtable’s 100 MB recommended size.',
        },
        {
          label: 'C',
          text: 'Enable Cloud Bigtable multi-cluster replication with multi-cluster routing so writes to the "UNKNOWN" row are split across separate clusters.',
        },
        {
          label: 'D',
          text: 'Triple the cluster node count so Bigtable automatically splits the 312 MB "UNKNOWN" row across three different tablets.',
        },
        {
          label: 'E',
          text: 'Salt or separate hot sentinel keys like "UNKNOWN" (e.g., prefixing with a bounded hash bucket 00#UNKNOWN..31#UNKNOWN or routing unauthenticated traffic to a distinct sharded key space) so traffic spreads evenly across tablets.',
        },
      ],
      explanation:
        'A bright horizontal band across the entire Key Visualizer timeline indicates a persistent hotspot on a specific key or tiny key range—here, the sentinel key "UNKNOWN" absorbing 68% of all traffic. Simultaneously, storing unbounded events as distinct column qualifiers in a single row violates Bigtable’s 100 MB recommended (256 MB hard) row size limit, causing "Large rows" alerts and write rejections. Fixing both requires: (1) switching to a tall-and-narrow time-bucketed schema (user_id#YYYYMMDDHH) to cap row sizes, and (2) salting/sharding hot sentinel keys (like "UNKNOWN") across multiple prefixes so their load distributes across tablets and nodes.',
      examTip:
        'Bigtable CANNOT split a single row across tablets. Keep rows tall-and-narrow (<100 MB recommended, 256 MB hard limit), and always salt or isolate sentinel values like "NULL", "UNKNOWN", or celebrity accounts.',
      distractors: {
        A: 'Garbage collection cell-version limits apply per column qualifier—not across distinct qualifiers—and increasing version retention makes rows larger, not smaller.',
        C: 'Multi-cluster replication replicates every write to all clusters; each cluster still receives the full write load on the single "UNKNOWN" row and still hits the 256 MB row limit.',
        D: 'A single Bigtable row is atomic and can never be split across multiple tablets or nodes, regardless of how many nodes you add.',
      },
    },
    es: {
      question:
        'Una plataforma de analítica social guarda cada clic de usuario en Cloud Bigtable usando user_id como row key y añadiendo cada clic como un nuevo column qualifier dentro de una sola fila ancha. Los clics no autenticados usan por defecto user_id = "UNKNOWN". Durante la última semana, Key Visualizer muestra una banda horizontal muy brillante a lo largo de toda la línea temporal en la clave "UNKNOWN", acompañada de alertas "Large rows" con filas que superan los 256 MB y escrituras fallando con errores InvalidArgument. ¿Qué DOS cambios debes implementar para resolver ambos problemas? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Aumentar la política de garbage collection de la column family para retener hasta 10.000 versiones de celda y que Bigtable compacte en lotes mayores.',
        },
        {
          label: 'B',
          text: 'Rediseñar el esquema de filas anchas a filas altas y estrechas (tall-and-narrow) incorporando un bloque temporal en la row key (p. ej., user_id#YYYYMMDDHH) para mantener cada fila muy por debajo de los 100 MB recomendados en Bigtable.',
        },
        {
          label: 'C',
          text: 'Habilitar la replicación multi-cluster de Cloud Bigtable con multi-cluster routing para dividir las escrituras a la fila "UNKNOWN" entre distintos clústeres.',
        },
        {
          label: 'D',
          text: 'Triplicar el número de nodos del clúster para que Bigtable divida automáticamente la fila "UNKNOWN" de 312 MB entre tres tablets diferentes.',
        },
        {
          label: 'E',
          text: 'Aplicar salting o separar claves centinela calientes como "UNKNOWN" (p. ej., añadiendo un prefijo hash acotado 00#UNKNOWN..31#UNKNOWN o enrutando tráfico no autenticado a un espacio shardeado) para repartir el tráfico entre tablets.',
        },
      ],
      explanation:
        'Una banda horizontal brillante que cruza todo el eje temporal en Key Visualizer indica un hotspot persistente sobre una clave fija o un rango diminuto: aquí, la clave centinela "UNKNOWN" concentra el 68 % de las operaciones. Al mismo tiempo, acumular eventos ilimitados como column qualifiers distintos en una sola fila viola el límite recomendado de 100 MB (y el límite estricto de 256 MB) por fila, generando alertas "Large rows" y rechazos de escritura. Resolver ambos problemas exige: (1) pasar a un diseño tall-and-narrow con cubos temporales (user_id#YYYYMMDDHH) para acotar el tamaño de fila, y (2) aplicar salting o aislar claves centinela calientes como "UNKNOWN" para distribuir la carga entre múltiples tablets.',
      examTip:
        'Bigtable NUNCA puede partir una sola fila entre varias tablets. Diseña filas tall-and-narrow (<100 MB recomendados, 256 MB límite duro) y aplica siempre salting o filtrado a valores centinela como "NULL", "UNKNOWN" o cuentas celebridad.',
      distractors: {
        A: 'Los límites de versiones del garbage collector aplican por column qualifier (no entre qualifiers distintos) y aumentar las versiones retenidas hace las filas aún más grandes.',
        C: 'La replicación multi-cluster copia todas las escrituras a todos los clústeres; cada clúster sigue recibiendo la carga completa de "UNKNOWN" y chocando contra el límite de 256 MB.',
        D: 'Una fila de Bigtable es la unidad atómica mínima y jamás puede dividirse entre múltiples tablets ni nodos, sin importar cuántos nodos añadas.',
      },
    },
  },

  {
    id: 'exam3-27',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Partition Pruning', 'SQL Optimization', 'Cost Control'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/querying-partitioned-tables',
    codeSnippet: `-- Table DDL:
-- CREATE TABLE sales.orders (...) PARTITION BY DATE(order_ts);
-- Total table size: 50 TB (3 years of data)

-- Analyst query (scans 50 TB instead of ~1.4 TB!):
SELECT
  store_id,
  SUM(net_amount) AS monthly_revenue
FROM \`prod_dw.sales.orders\`
WHERE FORMAT_DATE('%Y-%m', DATE(order_ts)) = '2026-04'
GROUP BY store_id;`,
    correctAnswers: ['C'],
    en: {
      question:
        'Your finance team runs the query above against a 50 TB BigQuery table partitioned by DATE(order_ts). Despite filtering only for April 2026, BigQuery dry-run estimates and job billing logs confirm the query scans the full 50 TB of data every time it executes. Why is partition pruning failing, and how should you fix it with minimal effort?',
      options: [
        {
          label: 'A',
          text: 'The table lacks require_partition_filter = TRUE; enabling that table option forces the BigQuery optimizer to push FORMAT_DATE down into partition metadata.',
        },
        {
          label: 'B',
          text: 'Partitioning by DATE(order_ts) only supports equality filters on a single day; convert the table to MONTH partitioning so FORMAT_DATE(\'%Y-%m\', ...) prunes partitions.',
        },
        {
          label: 'C',
          text: 'Wrapping the partitioning column in a non-prunable function like FORMAT_DATE defeats static partition pruning; rewrite the WHERE clause as a direct range predicate: order_ts >= TIMESTAMP(\'2026-04-01\') AND order_ts < TIMESTAMP(\'2026-05-01\').',
        },
        {
          label: 'D',
          text: 'BigQuery cannot prune TIMESTAMP columns unless they are also clustered; add CLUSTER BY order_ts so the query engine skips non-April blocks.',
        },
      ],
      explanation:
        'BigQuery partition pruning requires predicates that directly compare the partitioning column (or DATE(order_ts) in a simple constant comparison) against constant values. Wrapping order_ts inside FORMAT_DATE(\'%Y-%m\', DATE(order_ts)) makes the predicate opaque to the partition pruner, forcing BigQuery to evaluate the formatting function across every row in all 3 years of partitions (50 TB). Rewriting the filter as a direct half-open range predicate (order_ts >= TIMESTAMP(\'2026-04-01\') AND order_ts < TIMESTAMP(\'2026-05-01\')) restores full partition pruning so only April 2026 partitions (~1.4 TB) are scanned.',
      examTip:
        'Whenever a partitioned BigQuery table unexpectedly scans 100% of its bytes, check the WHERE clause for functions wrapping the partition column (FORMAT_DATE, EXTRACT, CAST to STRING, or complex subqueries) that break partition pruning.',
      distractors: {
        A: 'Setting require_partition_filter = TRUE is a great governance guardrail, but it will cause this FORMAT_DATE query to fail with an error rather than magically pruning it.',
        B: 'Even with monthly partitioning, wrapping the partition column inside FORMAT_DATE() still defeats partition pruning because BigQuery does not invert arbitrary string-formatting functions.',
        D: 'Clustering complements partitioning but does not fix a non-prunable FORMAT_DATE() predicate on the partition column; fixing the WHERE clause is zero-cost and immediate.',
      },
    },
    es: {
      question:
        'Tu equipo financiero ejecuta la consulta anterior sobre una tabla de BigQuery de 50 TB particionada por DATE(order_ts). Aunque solo filtra abril de 2026, las estimaciones dry-run y los logs de facturación confirman que la consulta escanea los 50 TB completos en cada ejecución. ¿Por qué falla el partition pruning y cómo debes solucionarlo con el mínimo esfuerzo?',
      options: [
        {
          label: 'A',
          text: 'A la tabla le falta require_partition_filter = TRUE; activar esa opción obliga al optimizador de BigQuery a empujar FORMAT_DATE a los metadatos de partición.',
        },
        {
          label: 'B',
          text: 'El particionado por DATE(order_ts) solo admite filtros de igualdad para un único día; convierte la tabla a particionado mensual (MONTH) para que FORMAT_DATE(\'%Y-%m\', ...) pode particiones.',
        },
        {
          label: 'C',
          text: 'Envolver la columna de particionado en una función no podable como FORMAT_DATE invalida el partition pruning estático; reescribe el WHERE como un predicado de rango directo: order_ts >= TIMESTAMP(\'2026-04-01\') AND order_ts < TIMESTAMP(\'2026-05-01\').',
        },
        {
          label: 'D',
          text: 'BigQuery no puede podar columnas TIMESTAMP salvo que también estén clusterizadas; añade CLUSTER BY order_ts para que el motor omita los bloques fuera de abril.',
        },
      ],
      explanation:
        'El partition pruning en BigQuery exige predicados que comparen directamente la columna de particionado contra valores constantes. Envolver order_ts dentro de FORMAT_DATE(\'%Y-%m\', DATE(order_ts)) vuelve opaca la expresión para el optimizador, obligando a BigQuery a evaluar la función sobre todas las filas de los 3 años (50 TB). Reescribir el filtro como un rango directo semiabierto (order_ts >= TIMESTAMP(\'2026-04-01\') AND order_ts < TIMESTAMP(\'2026-05-01\')) restaura la poda de particiones inmediatamente para escanear solo abril de 2026 (~1,4 TB).',
      examTip:
        'Siempre que una tabla particionada en BigQuery escanee el 100 % de sus bytes, busca funciones envolviendo la columna de partición en el WHERE (FORMAT_DATE, EXTRACT, CAST a STRING o subconsultas complejas) que rompan el partition pruning.',
      distractors: {
        A: 'Activar require_partition_filter = TRUE es una buena salvaguarda, pero hará que la consulta con FORMAT_DATE falle con error en lugar de hacerla podable.',
        B: 'Incluso con particionado mensual, envolver la columna de partición en FORMAT_DATE() sigue rompiendo la poda porque BigQuery no invierte funciones arbitrarias de formateo de texto.',
        D: 'El clustering complementa al particionado, pero no corrige un predicado no podable con FORMAT_DATE(); reescribir el WHERE es inmediato y sin coste.',
      },
    },
  },

  {
    id: 'exam3-28',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Clustering', 'Block Pruning', 'Storage Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/clustered-tables',
    codeSnippet: `CREATE TABLE \`prod_dw.retail.clickstream\`
(
  event_ts    TIMESTAMP,
  region      STRING,
  customer_id STRING,
  product_id  STRING,
  payload     JSON
)
PARTITION BY DATE(event_ts)
CLUSTER BY region, customer_id, product_id;

-- Daily partition size: 420 GB
-- 85% of analyst queries look like this:
SELECT COUNT(*)
FROM \`prod_dw.retail.clickstream\`
WHERE event_ts >= '2026-04-15' AND event_ts < '2026-04-16'
  AND product_id = 'SKU-99421';`,
    correctAnswers: ['A'],
    en: {
      question:
        'A retail analytics team partitioned their 420 GB/day clickstream table by DATE(event_ts) and configured CLUSTER BY region, customer_id, product_id. After migrating 90 days of data, they notice that 85% of analyst queries filter only by a single day and product_id = \'SKU-99421\', yet actual bytes billed remain ~415 GB per query—almost zero block pruning from clustering. What explains this behavior and how should you resolve it?',
      options: [
        {
          label: 'A',
          text: 'BigQuery sorts clustered storage blocks hierarchically in the exact declared column order; filtering only on the third clustering column (product_id) without leading columns defeats block pruning. Recreate or alter the clustering specification to place product_id first (CLUSTER BY product_id, region, customer_id) and recluster existing data.',
        },
        {
          label: 'B',
          text: 'BigQuery clustering does not prune STRING columns with high cardinality; hash product_id into an INT64 surrogate key and keep it as the third clustering column.',
        },
        {
          label: 'C',
          text: 'Automatic background reclustering only runs on tables larger than 1 PB; schedule a daily DML UPDATE script to manually re-sort blocks inside each partition.',
        },
        {
          label: 'D',
          text: 'Clustering is ignored whenever a table also uses time-unit partitioning; remove PARTITION BY DATE(event_ts) and rely exclusively on clustering across all four columns.',
        },
      ],
      explanation:
        'BigQuery clustering co-locates data hierarchically following the declared order of columns: first by region, then within each region by customer_id, and finally by product_id. Because product_id = \'SKU-99421\' is scattered across nearly every region and customer_id range, almost every storage block in the 420 GB partition contains matching min/max metadata ranges, yielding virtually zero pruning. Moving the most frequently filtered column (product_id) to the leading position (CLUSTER BY product_id, region, customer_id) aligns block sorting with query predicates and dramatically cuts bytes scanned.',
      examTip:
        'Order BigQuery CLUSTER BY columns from most frequently filtered (or grouped/joined) to least frequently filtered. Filtering on column #3 without columns #1 and #2 gives little to no pruning benefit.',
      distractors: {
        B: 'High-cardinality STRING columns actually work exceptionally well for BigQuery clustering; the problem is column order, not data type or cardinality.',
        C: 'BigQuery performs automatic background reclustering for free on clustered tables of all sizes—no manual sort script is required, though altering the clustering spec only applies to new/re-written data unless you overwrite/re-insert existing partitions.',
        D: 'Partitioning and clustering are designed to work together (partitioning eliminates coarse day slices, clustering prunes fine-grained blocks inside each partition).',
      },
    },
    es: {
      question:
        'Un equipo de analítica retail particionó su tabla clickstream de 420 GB/día por DATE(event_ts) y configuró CLUSTER BY region, customer_id, product_id. Tras migrar 90 días de datos, observan que el 85 % de las consultas filtran únicamente por un día y product_id = \'SKU-99421\', pero los bytes facturados siguen rondando los 415 GB por consulta, logrando prácticamente cero poda de bloques por clustering. ¿Qué explica este comportamiento y cómo debes resolverlo?',
      options: [
        {
          label: 'A',
          text: 'BigQuery ordena los bloques clusterizados jerárquicamente en el orden exacto declarado; filtrar solo por la tercera columna de clustering (product_id) sin filtrar por las columnas precedentes anula la poda de bloques. Modifica la especificación para poner product_id primero (CLUSTER BY product_id, region, customer_id) y reescribe los datos existentes.',
        },
        {
          label: 'B',
          text: 'El clustering de BigQuery no poda columnas STRING de alta cardinalidad; aplica un hash a product_id hacia un INT64 sustituto manteniéndolo como tercera columna de clustering.',
        },
        {
          label: 'C',
          text: 'El re-clustering automático en segundo plano solo se ejecuta en tablas mayores a 1 PB; programa un script DML diario para reordenar manualmente los bloques de cada partición.',
        },
        {
          label: 'D',
          text: 'El clustering se ignora cuando una tabla también usa particionado temporal; elimina PARTITION BY DATE(event_ts) y confía exclusivamente en clustering sobre las cuatro columnas.',
        },
      ],
      explanation:
        'El clustering de BigQuery ordena los bloques de almacenamiento jerárquicamente según el orden declarado: primero por region, dentro de cada región por customer_id y finalmente por product_id. Como product_id = \'SKU-99421\' aparece disperso en casi todas las regiones y clientes, casi todos los bloques de la partición de 420 GB incluyen rangos min/max que cubren ese SKU, impidiendo la poda. Colocar la columna más filtrada (product_id) en primera posición (CLUSTER BY product_id, region, customer_id) alinea el orden físico con las consultas y reduce drásticamente los bytes escaneados.',
      examTip:
        'Ordena siempre las columnas de CLUSTER BY en BigQuery de la más filtrada a la menos filtrada. Filtrar solo por la columna #3 sin incluir #1 y #2 elimina casi todo el beneficio de poda.',
      distractors: {
        B: 'Las columnas STRING de alta cardinalidad funcionan de maravilla en BigQuery clustering; el problema es la posición de la columna, no el tipo ni la cardinalidad.',
        C: 'BigQuery realiza re-clustering automático en segundo plano gratis en tablas de cualquier tamaño; solo necesitas reescribir particiones antiguas si cambias la definición de columnas de clustering.',
        D: 'El particionado y el clustering están diseñados para combinarse: el particionado elimina días completos y el clustering poda bloques dentro de cada partición.',
      },
    },
  },

  {
    id: 'exam3-29',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Execution Graph', 'Data Skew', 'JOIN Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/query-plan-explanation',
    codeSnippet: `-- Failing / slow query:
SELECT e.event_id, e.event_ts, u.loyalty_tier
FROM \`prod_dw.web.events\` e         -- 2.1B rows (38% have user_id = 'anonymous')
LEFT JOIN \`prod_dw.crm.users\` u     -- 45M rows (includes user_id = 'anonymous')
  ON e.user_id = u.user_id;

-- BigQuery Execution Graph — Stage S02: Join+
--   Input rows:      2,145,000,000
--   Avg Compute:     420 ms
--   Max Compute:     14 min 32 sec   <-- Extreme straggler!
--   Shuffle output:  810 GB
--   Status:          Resources exceeded during query execution (intermittent)`,
    correctAnswers: ['D'],
    en: {
      question:
        'A nightly BigQuery ETL job joining 2.1 billion web events against a 45-million-row user dimension table takes over 15 minutes and intermittently fails with "Resources exceeded during query execution". Inspecting the Query Execution Graph shows Stage S02 (Join+) has an Avg Compute time of 420 ms, a Max Compute time of 14 minutes 32 seconds, and 810 GB of shuffle output. Profiling reveals that 38% of rows in web.events carry user_id = \'anonymous\'. What is the most effective fix?',
      options: [
        {
          label: 'A',
          text: 'Increase the project’s BigQuery Enterprise Edition autoscale_max_slots from 500 to 2,000 so Stage S02 gets four times as many concurrent workers.',
        },
        {
          label: 'B',
          text: 'Convert the LEFT JOIN to an INNER JOIN so BigQuery skips unmatched rows during the shuffle phase.',
        },
        {
          label: 'C',
          text: 'Add CLUSTER BY user_id to both web.events and crm.users so BigQuery performs a local map-side merge without shuffling.',
        },
        {
          label: 'D',
          text: 'Eliminate the JOIN data skew by filtering out user_id = \'anonymous\' before the join and handling anonymous rows in a separate branch combined with UNION ALL (or salting the skewed key).',
        },
      ],
      explanation:
        'A massive gap between Avg Compute (420 ms) and Max Compute (14 min 32 sec) inside a Join+ stage is the textbook fingerprint of JOIN data skew. During a hash join, BigQuery hashes the join key (user_id) to assign rows to shuffle buckets/workers; because 38% of all events (~800 million rows) share the exact same key \'anonymous\', a single worker slot must process all 800 million rows alone, causing extreme straggler latency and memory exhaustion. Isolating the skewed sentinel key before the join (joining only where user_id != \'anonymous\' and combining the anonymous events via UNION ALL with a constant loyalty_tier) completely eliminates the single-worker bottleneck.',
      examTip:
        'In BigQuery Execution Graph: Avg Compute << Max Compute = DATA SKEW on a single worker (check NULLs, sentinel strings like "guest"/"anonymous", or unbucketed GROUP BY/PARTITION BY keys). Adding slots never fixes a single-worker skew!',
      distractors: {
        A: 'Adding more slots cannot speed up a single straggler worker processing one skewed hash bucket; the remaining 1,999 slots simply sit idle waiting for that one worker.',
        B: 'Because crm.users also contains a record for \'anonymous\', converting LEFT JOIN to INNER JOIN still hashes all 800 million \'anonymous\' rows to the exact same worker.',
        C: 'Clustering prunes storage blocks during table scans; it does not prevent BigQuery’s distributed hash-shuffle from sending all identical join keys to one worker.',
      },
    },
    es: {
      question:
        'Un proceso ETL nocturno en BigQuery que une 2.100 millones de eventos web con una tabla de dimensión de 45 millones de usuarios tarda más de 15 minutos y falla intermitentemente con "Resources exceeded during query execution". El Query Execution Graph muestra que la etapa S02 (Join+) tiene un Avg Compute de 420 ms, un Max Compute de 14 minutos 32 segundos y 810 GB de shuffle output. El perfilado revela que el 38 % de las filas de web.events tienen user_id = \'anonymous\'. ¿Cuál es la solución más efectiva?',
      options: [
        {
          label: 'A',
          text: 'Aumentar autoscale_max_slots de la reserva de BigQuery Enterprise Edition de 500 a 2.000 para dar cuatro veces más workers concurrentes a la etapa S02.',
        },
        {
          label: 'B',
          text: 'Convertir el LEFT JOIN en un INNER JOIN para que BigQuery descarte las filas sin coincidencia durante la fase de shuffle.',
        },
        {
          label: 'C',
          text: 'Añadir CLUSTER BY user_id en web.events y crm.users para que BigQuery haga una fusión local sin shuffle.',
        },
        {
          label: 'D',
          text: 'Eliminar el sesgo de datos (data skew) en el JOIN filtrando user_id = \'anonymous\' antes de la unión y procesando las filas anónimas en una rama separada combinada con UNION ALL (o aplicando salting a la clave sesgada).',
        },
      ],
      explanation:
        'Una brecha enorme entre Avg Compute (420 ms) y Max Compute (14 min 32 s) dentro de una etapa Join+ es la huella inconfundible de data skew en el JOIN. En un hash join, BigQuery aplica un hash a la clave (user_id) para repartir filas entre workers; como el 38 % de los eventos (~800 millones de filas) comparten exactamente la misma clave \'anonymous\', un único slot worker debe procesar los 800 millones de filas en solitario, agotando memoria y disparando la latencia. Aislar la clave centinela antes del JOIN (uniendo solo donde user_id != \'anonymous\' y combinando los eventos anónimos con UNION ALL y un valor constante) elimina por completo el cuello de botella.',
      examTip:
        'En el Query Execution Graph de BigQuery: Avg Compute << Max Compute = DATA SKEW en un solo worker (revisa NULLs, cadenas centinela como "guest"/"anonymous" o claves desbalanceadas en JOIN/OVER). ¡Añadir más slots jamás arregla un skew de un solo worker!',
      distractors: {
        A: 'Añadir más slots no puede acelerar un único worker rezagado que procesa una sola cubeta hash sesgada; los demás slots quedan ociosos esperándolo.',
        B: 'Como crm.users también contiene el registro \'anonymous\', cambiar a INNER JOIN sigue enviando los 800 millones de filas al mismo worker.',
        C: 'El clustering poda bloques de almacenamiento durante la lectura, pero no evita que el hash-shuffle envíe todas las claves idénticas al mismo worker.',
      },
    },
  },

  {
    id: 'exam3-30',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'JOIN Order', 'Semi-Join', 'SQL Performance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/best-practices-performance-compute',
    codeSnippet: `-- Current slow query causing massive shuffle & intermediate row explosion:
-- flagged_accounts: 18M rows (average 12 historical flag rows per account_id)
-- transactions:     12B rows (4.5 TB)

SELECT DISTINCT
  t.tx_id,
  t.account_id,
  t.amount
FROM \`prod_dw.risk.flagged_accounts\` f
JOIN \`prod_dw.payments.transactions\` t
  ON f.account_id = t.account_id
WHERE t.tx_date >= '2026-01-01';`,
    correctAnswers: ['B'],
    en: {
      question:
        'A fraud analytics query checks which of 12 billion transactions belong to accounts present in an 18-million-row flagged_accounts audit table. Each account_id appears an average of 12 times in flagged_accounts due to historical status changes. The current query generates an intermediate shuffle explosion of tens of billions of rows before SELECT DISTINCT deduplicates them, spiking slot usage and occasionally spilling to disk. What is the best query optimization following BigQuery best practices?',
      options: [
        {
          label: 'A',
          text: 'Replace the JOIN with a CROSS JOIN followed by a WHERE f.account_id = t.account_id predicate so BigQuery evaluates the filter lazily.',
        },
        {
          label: 'B',
          text: 'Place the largest table (transactions) on the left and replace the many-to-many JOIN + DISTINCT with a semi-join using WHERE EXISTS (or deduplicate flagged_accounts on account_id before placing it on the right of the join).',
        },
        {
          label: 'C',
          text: 'Add ORDER BY account_id inside two CTEs wrapping flagged_accounts and transactions so BigQuery executes a streaming merge join with zero shuffle.',
        },
        {
          label: 'D',
          text: 'Write the un-deduplicated JOIN output into a temporary physical table first, then run SELECT DISTINCT in a second BigQuery job to isolate shuffle memory.',
        },
      ],
      explanation:
        'Two anti-patterns hurt this query simultaneously: (1) joining an undeduplicated flagged_accounts table (12 rows per account_id) against 12 billion transactions multiplies intermediate shuffle volume by ~12x solely to discard duplicates later via SELECT DISTINCT, and (2) BigQuery best practices recommend placing the largest table on the left and the smallest table on the right to favor broadcast joins and minimize data movement. Since no columns from flagged_accounts are selected, rewriting the query with transactions as the outer table and a semi-join (WHERE EXISTS (SELECT 1 FROM flagged_accounts f WHERE f.account_id = t.account_id))—or pre-deduplicating flagged_accounts on the right—eliminates the 12x row explosion and dramatically cuts shuffle bytes.',
      examTip:
        'BigQuery JOIN rules: (1) Largest table on the LEFT, smallest on the RIGHT. (2) Never do a many-to-many JOIN followed by SELECT DISTINCT when you don’t need columns from the second table—use EXISTS / IN semi-join or deduplicate first.',
      distractors: {
        A: 'In BigQuery, CROSS JOIN with an equality WHERE clause is either rewritten identically to the same exploding INNER JOIN or risks an even worse Cartesian product.',
        C: 'Adding ORDER BY inside CTEs wastes massive compute slots sorting billions of rows and BigQuery does not preserve CTE sort order into hash joins.',
        D: 'Materializing the exploded join into a temporary table still performs the exact same 12x shuffle explosion and adds unnecessary storage I/O.',
      },
    },
    es: {
      question:
        'Una consulta de analítica de fraude verifica cuáles de 12.000 millones de transacciones pertenecen a cuentas presentes en una tabla de auditoría flagged_accounts de 18 millones de filas. Cada account_id aparece en promedio 12 veces en flagged_accounts debido a cambios históricos de estado. La consulta actual provoca una explosión intermedia en el shuffle de decenas de miles de millones de filas antes de que SELECT DISTINCT las deduplica, disparando el consumo de slots y el volcado a disco. ¿Cuál es la mejor optimización siguiendo las buenas prácticas de BigQuery?',
      options: [
        {
          label: 'A',
          text: 'Reemplazar el JOIN por un CROSS JOIN seguido de WHERE f.account_id = t.account_id para que BigQuery evalúe el filtro de forma diferida.',
        },
        {
          label: 'B',
          text: 'Colocar la tabla más grande (transactions) a la izquierda y reemplazar el JOIN muchos-a-muchos + DISTINCT por un semi-join usando WHERE EXISTS (o deduplicar flagged_accounts por account_id antes de ubicarla a la derecha del join).',
        },
        {
          label: 'C',
          text: 'Añadir ORDER BY account_id dentro de dos CTEs que envuelvan flagged_accounts y transactions para que BigQuery ejecute un merge join en streaming sin shuffle.',
        },
        {
          label: 'D',
          text: 'Escribir primero la salida sin deduplicar del JOIN en una tabla temporal física y luego ejecutar SELECT DISTINCT en un segundo job de BigQuery para aislar la memoria de shuffle.',
        },
      ],
      explanation:
        'Dos antipatrones penalizan esta consulta: (1) unir flagged_accounts sin deduplicar (12 filas por account_id) contra 12.000 millones de transacciones multiplica el volumen intermedio de shuffle por ~12x solo para descartar duplicados después con SELECT DISTINCT, y (2) las buenas prácticas de BigQuery recomiendan poner la tabla más grande a la izquierda y la más pequeña a la derecha para favorecer broadcast joins. Como no se selecciona ninguna columna de flagged_accounts, usar transactions como tabla principal con un semi-join (WHERE EXISTS (SELECT 1 FROM flagged_accounts f WHERE f.account_id = t.account_id))—o deduplicar flagged_accounts a la derecha—elimina la explosión de filas y reduce drásticamente el shuffle.',
      examTip:
        'Reglas de JOIN en BigQuery: (1) Tabla más grande a la IZQUIERDA, más pequeña a la DERECHA. (2) Nunca hagas un JOIN muchos-a-muchos seguido de SELECT DISTINCT si no necesitas columnas de la segunda tabla: usa un semi-join EXISTS / IN o deduplica antes.',
      distractors: {
        A: 'Un CROSS JOIN con igualdad en el WHERE produce el mismo plan explosivo que el INNER JOIN o arriesga un producto cartesiano aún peor.',
        C: 'Añadir ORDER BY dentro de CTEs desperdicia enormes cantidades de slots ordenando miles de millones de filas y BigQuery no garantiza merge joins por orden en CTEs.',
        D: 'Materializar el JOIN explotado en una tabla temporal sigue sufriendo la misma explosión 12x en el shuffle y añade escritura/lectura redundante en almacenamiento.',
      },
    },
  },

  {
    id: 'exam3-31',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Spanner', 'Secondary Index', 'Hotspotting', 'Schema Design'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/spanner/docs/schema-design#prevent_hotspots',
    codeSnippet: `CREATE TABLE Orders (
  order_id     STRING(36) NOT NULL,  -- Generated as UUIDv4
  tenant_id    STRING(36) NOT NULL,
  total_amount NUMERIC    NOT NULL,
  status       STRING(20) NOT NULL,
  created_at   TIMESTAMP  NOT NULL OPTIONS (allow_commit_timestamp=true),
) PRIMARY KEY (order_id);

CREATE INDEX OrdersByCreatedAt ON Orders(created_at DESC);`,
    correctAnswers: ['C'],
    en: {
      question:
        'An e-commerce checkout service uses Cloud Spanner with the schema shown above. The team deliberately chose UUIDv4 for order_id to eliminate primary-key write hotspots. Nevertheless, during peak sales (25,000 inserts/sec), Key Visualizer for Cloud Spanner reveals a severe single-split CPU hotspot hitting 95% and p99 commit latency climbs from 15 ms to 1.9 seconds. What is causing the hotspot and how should you fix it?',
      options: [
        {
          label: 'A',
          text: 'UUIDv4 strings are inefficiently indexed as STRING(36); convert order_id to a monotonically increasing INT64 sequence to shrink B-tree split sizes.',
        },
        {
          label: 'B',
          text: 'The secondary index lacks a covering clause; recreate it with STORING (total_amount, status) so Spanner avoids synchronous base-table write locks.',
        },
        {
          label: 'C',
          text: 'Cloud Spanner stores secondary indexes as separate underlying tables ordered by the indexed columns, so leading OrdersByCreatedAt with a monotonically increasing commit timestamp funnels all index inserts onto one split; prefix the index with a high-cardinality or shard column (e.g., (tenant_id, created_at DESC) or (shard_id, created_at DESC)).',
        },
        {
          label: 'D',
          text: 'The Spanner instance needs more compute capacity to handle 25,000 inserts/sec; scale the instance from 4,000 to 12,000 processing units so Spanner distributes the OrdersByCreatedAt tail split.',
        },
      ],
      explanation:
        'Even when the base table primary key (UUIDv4) is perfectly distributed, Cloud Spanner maintains every secondary index as an independent underlying table keyed by the index columns. Because OrdersByCreatedAt leads with created_at (populated with PENDING_COMMIT_TIMESTAMP()), every concurrent INSERT appends to the exact same edge split of the index table, creating an intense write hotspot. Prefixing the index with a well-distributed leading column such as tenant_id or a synthetic hash shard_id (e.g., MOD(FARM_FINGERPRINT(order_id), 64)) spreads index writes evenly across splits.',
      examTip:
        'Classic Spanner boss-level trap: UUIDv4 on the base table does NOT protect you if a secondary index leads with a monotonic timestamp (created_at / updated_at)! Never lead a high-write Spanner PK OR secondary index with a monotonic value.',
      distractors: {
        A: 'Converting UUIDv4 to a monotonic INT64 sequence would introduce a second write hotspot directly on the Orders base table (only bit-reversed sequences avoid hotspotting).',
        B: 'Adding a STORING clause accelerates index-only reads by avoiding back-joins, but it actually increases the amount of data written to the hot index split on every insert.',
        D: 'Adding processing units cannot fix a single-split monotonic hotspot because all concurrent commit timestamps still map to the same single edge split.',
      },
    },
    es: {
      question:
        'Un servicio de checkout de comercio electrónico usa Cloud Spanner con el esquema mostrado arriba. El equipo eligió deliberadamente UUIDv4 para order_id con el fin de eliminar hotspots de escritura en la clave primaria. Sin embargo, durante picos de ventas (25.000 inserciones/seg), Key Visualizer de Cloud Spanner muestra un hotspot severo de CPU del 95 % en un solo split y la latencia p99 de commit sube de 15 ms a 1,9 segundos. ¿Qué está causando el hotspot y cómo debes solucionarlo?',
      options: [
        {
          label: 'A',
          text: 'Las cadenas UUIDv4 son ineficientes como STRING(36); convierte order_id en una secuencia INT64 monotónicamente creciente para reducir el tamaño de los splits.',
        },
        {
          label: 'B',
          text: 'Al índice secundario le falta una cláusula covering; recréalo con STORING (total_amount, status) para que Spanner evite bloqueos síncronos en la tabla base.',
        },
        {
          label: 'C',
          text: 'Cloud Spanner almacena los índices secundarios como tablas subyacentes separadas ordenadas por las columnas indexadas, por lo que iniciar OrdersByCreatedAt con un commit timestamp monotónico concentra todas las inserciones del índice en un solo split; prefija el índice con una columna de alta cardinalidad o un shard (p. ej., (tenant_id, created_at DESC) o (shard_id, created_at DESC)).',
        },
        {
          label: 'D',
          text: 'La instancia de Spanner necesita más cómputo para 25.000 inserciones/seg; escala de 4.000 a 12.000 processing units para que Spanner distribuya el split final de OrdersByCreatedAt.',
        },
      ],
      explanation:
        'Aunque la clave primaria de la tabla base (UUIDv4) esté perfectamente distribuida, Cloud Spanner almacena cada índice secundario como una tabla interna independiente ordenada por sus columnas indexadas. Como OrdersByCreatedAt comienza por created_at (rellenado con PENDING_COMMIT_TIMESTAMP()), cada INSERT concurrente escribe en el mismo split extremo de la tabla del índice, generando un hotspot agudo. Prefijar el índice con una columna bien distribuida como tenant_id o un shard_id sintético calculado mediante hash distribuye las escrituras del índice uniformemente entre splits.',
      examTip:
        'Trampa clásica nivel jefe de Spanner: un UUIDv4 en la tabla base NO te protege si un índice secundario empieza por un timestamp monotónico (created_at / updated_at). Nunca lideres una PK ni un índice secundario de alta escritura con valores monotónicos.',
      distractors: {
        A: 'Cambiar UUIDv4 a un INT64 monotónico crearía un segundo hotspot directamente en la tabla base Orders (solo las secuencias bit-reversed evitan hotspots).',
        B: 'La cláusula STORING acelera lecturas cubiertas por el índice, pero aumenta el tamaño de escritura en el split caliente durante cada inserción.',
        D: 'Añadir processing units no resuelve un hotspot monotónico en un solo split, ya que todos los timestamps actuales siguen concentrándose en el mismo extremo.',
      },
    },
  },

  {
    id: 'exam3-32',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Storage', 'Archive Storage', 'Early Deletion', 'Autoclass'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage/docs/storage-classes#archive',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'To minimize storage spend on 20 TB of raw ML feature files, an engineer set the Cloud Storage bucket’s default storage class to Archive. Over the following 10 days, data scientists read the entire 20 TB twice during feature exploration, overwrote 8 TB of Parquet files to fix schema mismatches, and deleted 4 TB of corrupted runs. At month-end, the Cloud Storage invoice was nearly triple what Standard storage would have cost. Why did this happen and what is the right storage strategy?',
      options: [
        {
          label: 'A',
          text: 'Archive storage enforces a 365-day minimum storage duration—so overwriting 8 TB and deleting 4 TB after 10 days triggered 355 days of early-deletion charges—plus high per-GB retrieval and Class A/B operation fees. Move active or unpredictably accessed datasets to Standard storage or enable Cloud Storage Autoclass.',
        },
        {
          label: 'B',
          text: 'Archive storage bills double for Parquet files unless compressed with GZIP; convert the bucket to Dual-Region Archive and enable gzip content-encoding.',
        },
        {
          label: 'C',
          text: 'Overwriting files in Archive fails to release previous object metadata; enable Object Versioning on the Archive bucket to eliminate early-deletion penalties on overwritten objects.',
        },
        {
          label: 'D',
          text: 'Reading directly from Archive incurs egress charges; use Storage Transfer Service to copy Archive objects into a Nearline bucket before reading, then delete the Archive originals.',
        },
      ],
      explanation:
        'Cloud Storage Archive class has the lowest at-rest per-GB price, but it enforces a strict 365-day minimum storage duration AND charges substantial per-GB data retrieval fees plus higher Class A/B operation prices. Deleting 4 TB and overwriting 8 TB (which deletes the original objects) after only 10 days immediately billed 12 TB × 355 days of prorated early-deletion fees, on top of 40 TB of Archive retrieval fees from reading the dataset twice! For active or unpredictable ML exploration workloads, use Standard storage—or enable Cloud Storage Autoclass, which automatically moves cold untouched objects down to Nearline/Coldline/Archive while waiving early-deletion and retrieval fees when objects are read back.',
      examTip:
        'Know GCS minimum storage durations cold: Standard = 0 days, Nearline = 30 days, Coldline = 90 days, Archive = 365 days. Remember that OVERWRITING an object counts as deleting the old object and triggers early-deletion charges!',
      distractors: {
        B: 'Storage class pricing does not penalize Parquet vs GZIP, and moving to Dual-Region Archive increases storage and replication fees without eliminating retrieval or early-deletion charges.',
        C: 'Object Versioning keeps overwritten objects as noncurrent versions (still billed at Archive storage rates until deleted, at which point the 365-day rule still applies) and does nothing to stop retrieval charges.',
        D: 'Copying objects out of Archive via Storage Transfer Service still triggers full Archive retrieval fees, and deleting the Archive originals still triggers the 355-day early-deletion penalty.',
      },
    },
    es: {
      question:
        'Para minimizar el gasto de almacenamiento de 20 TB de archivos crudos de features de ML, un ingeniero configuró la clase por defecto de un bucket de Cloud Storage como Archive. Durante los siguientes 10 días, los científicos de datos leyeron los 20 TB dos veces durante la exploración, sobrescribieron 8 TB de archivos Parquet para corregir esquemas y borraron 4 TB de ejecuciones corruptas. A fin de mes, la factura de Cloud Storage fue casi el triple de lo que habría costado Standard. ¿Por qué ocurrió esto y cuál es la estrategia correcta?',
      options: [
        {
          label: 'A',
          text: 'La clase Archive impone una duración mínima de almacenamiento de 365 días —sobrescribir 8 TB y borrar 4 TB a los 10 días disparó cargos por borrado anticipado de 355 días— además de altas tarifas de recuperación por GB y operaciones Clase A/B. Mueve datasets activos o con acceso impredecible a Standard o habilita Cloud Storage Autoclass.',
        },
        {
          label: 'B',
          text: 'Archive factura el doble por archivos Parquet salvo que estén comprimidos con GZIP; convierte el bucket a Dual-Region Archive y activa la codificación gzip.',
        },
        {
          label: 'C',
          text: 'Sobrescribir archivos en Archive no libera metadatos previos; habilita Object Versioning en el bucket Archive para eliminar las penalizaciones por borrado anticipado al sobrescribir objetos.',
        },
        {
          label: 'D',
          text: 'Leer directamente desde Archive genera cargos de egress; usa Storage Transfer Service para copiar los objetos de Archive a un bucket Nearline antes de leerlos y borra los originales en Archive.',
        },
      ],
      explanation:
        'La clase Archive de Cloud Storage ofrece el precio más bajo en reposo, pero impone una duración mínima estricta de 365 días ADEMÁS de elevadas tarifas de recuperación (retrieval) por GB y operaciones Clase A/B más caras. Borrar 4 TB y sobrescribir 8 TB (lo que equivale a eliminar los objetos anteriores) tras solo 10 días generó penalizaciones de borrado anticipado de 355 días sobre 12 TB, sumado a 40 TB de tarifas de recuperación por las dos lecturas. Para datos activos o de acceso impredecible, usa Standard o habilita Cloud Storage Autoclass, que mueve automáticamente los objetos fríos y exime de cargos por borrado anticipado y recuperación al volver a leerlos.',
      examTip:
        'Domina las duraciones mínimas de GCS: Standard = 0 días, Nearline = 30 días, Coldline = 90 días, Archive = 365 días. ¡Recuerda que SOBRESCRIBIR un objeto cuenta como borrado del objeto anterior y activa la penalización!',
      distractors: {
        B: 'Las tarifas de GCS no penalizan Parquet frente a GZIP, y Dual-Region Archive encarece aún más el almacenamiento y la replicación sin evitar penalizaciones ni tarifas de lectura.',
        C: 'Object Versioning retiene las versiones anteriores como noncurrent (que siguen facturándose y sujetas al mínimo de 365 días si se borran) y no elimina las tarifas de recuperación.',
        D: 'Copiar objetos desde Archive con Storage Transfer Service sigue pagando la tarifa de recuperación de Archive y borrar los originales dispara igualmente la penalización de 355 días.',
      },
    },
  },

  {
    id: 'exam3-33',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'HyperLogLog++', 'Approximate Aggregation', 'HLL_COUNT'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/hll_functions',
    codeSnippet: `-- Nightly query failing with "Resources exceeded during query execution":
SELECT
  campaign_id,
  country,
  COUNT(DISTINCT user_id) AS unique_users_30d
FROM \`adtech.raw.impressions\`  -- 500 billion rows over 30 days
WHERE impression_date BETWEEN DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY) AND CURRENT_DATE()
GROUP BY campaign_id, country;`,
    correctAnswers: ['D'],
    en: {
      question:
        'An ad-tech platform computes unique user reach across 500 billion raw ad impressions over rolling 7-day, 14-day, and 30-day windows grouped by (campaign_id, country). Running exact COUNT(DISTINCT user_id) over raw impressions routinely fails with "Resources exceeded during query execution" and burns thousands of slot-hours. Product stakeholders confirm that a ~1% approximation error is acceptable, provided analysts can flexibly roll up daily pre-aggregated summaries into any arbitrary multi-day window without rescanning raw impressions. Which approach should you implement?',
      options: [
        {
          label: 'A',
          text: 'Create a daily summary table storing APPROX_COUNT_DISTINCT(user_id) as an INT64 per (impression_date, campaign_id, country), and SUM() that column across 7-day or 30-day windows.',
        },
        {
          label: 'B',
          text: 'Create a daily summary table storing ARRAY_AGG(DISTINCT user_id) per (impression_date, campaign_id, country), then UNNEST and count distinct elements across multi-day windows.',
        },
        {
          label: 'C',
          text: 'Re-partition raw.impressions by integer-range partitioning on FARM_FINGERPRINT(user_id) so exact COUNT(DISTINCT user_id) executes without shuffling.',
        },
        {
          label: 'D',
          text: 'Pre-aggregate daily HyperLogLog++ sketches into a summary table using HLL_COUNT.INIT(user_id) (stored as BYTES), and compute any multi-day unique reach window using HLL_COUNT.MERGE(hll_sketch).',
        },
      ],
      explanation:
        'Exact COUNT(DISTINCT) over 500 billion rows requires shuffling and holding every distinct user_id per group in memory, triggering "Resources exceeded" failures. While APPROX_COUNT_DISTINCT() works for a single query, its integer output cannot be re-aggregated across days without double-counting returning users. BigQuery’s HyperLogLog++ functions solve both scale and re-aggregability: HLL_COUNT.INIT(user_id) produces a compact, mathematically mergeable BYTES sketch per day, and HLL_COUNT.MERGE(hll_sketch) merges daily sketches across any arbitrary 7-, 14-, or 30-day window in milliseconds with <1% typical relative error and zero rescanning of raw impressions.',
      examTip:
        'Single-query approximate distinct count = APPROX_COUNT_DISTINCT(). Pre-aggregated / re-aggregatable distinct counts across arbitrary time windows or dimensions = HLL_COUNT.INIT() + HLL_COUNT.MERGE(). Never SUM() daily distinct counts!',
      distractors: {
        A: 'Summing daily APPROX_COUNT_DISTINCT integers across 30 days severely overcounts any user who appeared on more than one day—distinct counts are not additive.',
        B: 'Storing tens of millions of user_ids inside an ARRAY_AGG exceeds BigQuery’s 100 MB row size limit and still forces full exact deduplication at query time.',
        C: 'Integer-range partitioning is capped at 10,000 partitions and partitioning by user_id breaks date-range pruning while still requiring massive shuffle to group by (campaign_id, country).',
      },
    },
    es: {
      question:
        'Una plataforma de ad-tech calcula el alcance de usuarios únicos sobre 500.000 millones de impresiones crudas en ventanas móviles de 7, 14 y 30 días agrupadas por (campaign_id, country). Ejecutar COUNT(DISTINCT user_id) exacto sobre las impresiones crudas falla habitualmente con "Resources exceeded during query execution" y consume miles de horas-slot. Los responsables de producto confirman que un margen de error de ~1 % es aceptable, siempre que los analistas puedan combinar resúmenes diarios preagregados en cualquier ventana arbitraria de varios días sin volver a escanear las impresiones crudas. ¿Qué enfoque debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Crear una tabla resumen diaria que guarde APPROX_COUNT_DISTINCT(user_id) como INT64 por (impression_date, campaign_id, country) y aplicar SUM() sobre esa columna para ventanas de 7 o 30 días.',
        },
        {
          label: 'B',
          text: 'Crear una tabla resumen diaria que guarde ARRAY_AGG(DISTINCT user_id) por (impression_date, campaign_id, country) y luego aplicar UNNEST y conteo distinto en ventanas multidía.',
        },
        {
          label: 'C',
          text: 'Reparticionar raw.impressions con particionado por rango de enteros sobre FARM_FINGERPRINT(user_id) para que COUNT(DISTINCT user_id) exacto se ejecute sin shuffle.',
        },
        {
          label: 'D',
          text: 'Preagregar sketches diarios de HyperLogLog++ en una tabla resumen usando HLL_COUNT.INIT(user_id) (almacenados como BYTES) y calcular cualquier ventana multidía de usuarios únicos usando HLL_COUNT.MERGE(hll_sketch).',
        },
      ],
      explanation:
        'Un COUNT(DISTINCT) exacto sobre 500.000 millones de filas requiere hacer shuffle y retener en memoria cada user_id único por grupo, provocando errores "Resources exceeded". Aunque APPROX_COUNT_DISTINCT() sirve para una consulta aislada, su entero resultante no puede sumarse entre días porque contaría múltiples veces a los usuarios recurrentes. Las funciones HyperLogLog++ de BigQuery resuelven ambos requisitos: HLL_COUNT.INIT(user_id) guarda un sketch compacto en BYTES por día que es matemáticamente combinable, y HLL_COUNT.MERGE(hll_sketch) fusiona sketches diarios sobre cualquier ventana de 7, 14 o 30 días en milisegundos con ~1 % de error típico sin reescanear los datos crudos.',
      examTip:
        'Conteo distinto aproximado en una sola consulta = APPROX_COUNT_DISTINCT(). Conteos distintos preagregados y combinables en múltiples dimensiones o ventanas de tiempo = HLL_COUNT.INIT() + HLL_COUNT.MERGE(). ¡Nunca hagas SUM() de conteos diarios!',
      distractors: {
        A: 'Sumar enteros diarios de APPROX_COUNT_DISTINCT a lo largo de 30 días sobreestima gravemente la audiencia al contar repetidamente a usuarios que vuelven varios días.',
        B: 'Almacenar millones de user_ids dentro de ARRAY_AGG supera el límite de 100 MB por fila de BigQuery y sigue obligando a una deduplicación exacta costosa en tiempo de consulta.',
        C: 'El particionado por rango de enteros tiene un límite de 10.000 particiones, destruye el partition pruning por fecha y sigue exigiendo shuffle masivo al agrupar por (campaign_id, country).',
      },
    },
  },

  {
    id: 'exam3-34',
    examId: 'mock-3',
    domain: 3,
    subdomain: '3.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigLake', 'Metadata Cache', 'max_staleness', 'Cloud Storage'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/biglake-intro#metadata_caching_for_performance',
    codeSnippet: `CREATE EXTERNAL TABLE \`lakehouse.raw.telemetry_parquet\`
WITH CONNECTION \`us.biglake_conn\`
OPTIONS (
  format = 'PARQUET',
  uris = ['gs://corp-telemetry-lake/events/*.parquet'],
  metadata_cache_mode = 'AUTOMATIC',
  max_staleness = INTERVAL 1 HOUR
);`,
    correctAnswers: ['B'],
    en: {
      question:
        'A data lakehouse team queries 4 million Parquet files in Cloud Storage through the BigLake table shown above. Their hourly Dataflow pipeline finishes writing new Parquet files at :02 past every hour, and Cloud Storage confirms the files exist immediately. However, downstream BigQuery dashboards querying lakehouse.raw.telemetry_parquet fail to display the newly landed rows for up to 50 minutes after each hourly load. What is causing this delay and how should you resolve it?',
      options: [
        {
          label: 'A',
          text: 'BigQuery’s 24-hour query result cache is serving stale SQL results; instruct dashboard tools to pass use_query_cache = FALSE on every query.',
        },
        {
          label: 'B',
          text: 'The BigLake metadata cache is allowed to stay up to 1 hour stale (max_staleness = INTERVAL 1 HOUR) before refreshing GCS object listings; lower max_staleness (e.g., to 5 minutes) or switch to metadata_cache_mode = \'MANUAL\' and call BQ.REFRESH_EXTERNAL_METADATA_CACHE() immediately after the pipeline finishes.',
        },
        {
          label: 'C',
          text: 'Cloud Storage eventual consistency delays list operations across 4 million objects; recreate the BigLake table with Hive partitioning so GCS returns new directories synchronously.',
        },
        {
          label: 'D',
          text: 'The BigLake connection service account only has roles/storage.objectViewer and cannot read object creation timestamps; grant roles/storage.objectAdmin on the bucket.',
        },
      ],
      explanation:
        'BigLake metadata caching accelerates queries over millions of Cloud Storage files by caching file paths and Parquet metadata inside BigQuery. However, setting max_staleness = INTERVAL 1 HOUR tells BigQuery it may serve cached file-list metadata up to 60 minutes old without re-listing GCS—causing newly written files to remain invisible for up to an hour. Lowering max_staleness (for example, to INTERVAL 5 MINUTE) or switching to metadata_cache_mode = \'MANUAL\' and invoking CALL BQ.REFRESH_EXTERNAL_METADATA_CACHE(\'lakehouse.raw.telemetry_parquet\') at the end of the hourly pipeline guarantees fresh visibility right when ETL finishes.',
      examTip:
        'BigLake stale data despite files already in GCS = check max_staleness and metadata_cache_mode! Lower max_staleness for bounded automatic freshness, or use MANUAL mode + BQ.REFRESH_EXTERNAL_METADATA_CACHE() triggered by your orchestrator.',
      distractors: {
        A: 'BigQuery’s query result cache is distinct from BigLake’s external metadata cache; even with use_query_cache = FALSE, BigQuery still consults the cached GCS file list while within max_staleness.',
        C: 'Cloud Storage provides strong global consistency for both object reads and bucket listings; the 50-minute lag is purely BigLake’s configured metadata cache staleness.',
        D: 'roles/storage.objectViewer is fully sufficient for BigLake to list and read Parquet files; granting objectAdmin violates least privilege and has zero effect on cache staleness.',
      },
    },
    es: {
      question:
        'Un equipo de data lakehouse consulta 4 millones de archivos Parquet en Cloud Storage mediante la tabla BigLake mostrada arriba. Su pipeline horario de Dataflow termina de escribir nuevos archivos Parquet en el minuto :02 de cada hora, y Cloud Storage confirma que los archivos existen al instante. Sin embargo, los dashboards de BigQuery que consultan lakehouse.raw.telemetry_parquet tardan hasta 50 minutos en mostrar las filas recién cargadas. ¿Qué provoca este retraso y cómo debes solucionarlo?',
      options: [
        {
          label: 'A',
          text: 'La caché de resultados de consultas de 24 horas de BigQuery devuelve resultados antiguos; configura las herramientas de BI para enviar use_query_cache = FALSE en cada consulta.',
        },
        {
          label: 'B',
          text: 'La caché de metadatos de BigLake tiene permitido un desfase de hasta 1 hora (max_staleness = INTERVAL 1 HOUR) antes de refrescar el listado de objetos de GCS; reduce max_staleness (p. ej., a 5 minutos) o cambia a metadata_cache_mode = \'MANUAL\' e invoca BQ.REFRESH_EXTERNAL_METADATA_CACHE() justo al terminar el pipeline.',
        },
        {
          label: 'C',
          text: 'La consistencia eventual de Cloud Storage retrasa las operaciones de listado sobre 4 millones de objetos; recrea la tabla BigLake con particionado Hive para que GCS devuelva nuevos directorios de forma síncrona.',
        },
        {
          label: 'D',
          text: 'La cuenta de servicio de la conexión BigLake solo tiene roles/storage.objectViewer y no puede leer marcas temporales de creación; concede roles/storage.objectAdmin en el bucket.',
        },
      ],
      explanation:
        'La caché de metadatos de BigLake acelera las consultas sobre millones de archivos en Cloud Storage almacenando internamente las rutas y metadatos de los archivos Parquet. Sin embargo, configurar max_staleness = INTERVAL 1 HOUR permite a BigQuery usar listados en caché con hasta 60 minutos de antigüedad sin consultar de nuevo GCS, ocultando archivos recién aterrizados. Reducir max_staleness (p. ej., a INTERVAL 5 MINUTE) o usar metadata_cache_mode = \'MANUAL\' ejecutando CALL BQ.REFRESH_EXTERNAL_METADATA_CACHE(\'lakehouse.raw.telemetry_parquet\') al finalizar el pipeline garantiza frescura inmediata.',
      examTip:
        'Datos obsoletos en BigLake cuando los archivos ya están en GCS = revisa max_staleness y metadata_cache_mode. Reduce max_staleness o usa modo MANUAL + BQ.REFRESH_EXTERNAL_METADATA_CACHE() al final de tu DAG/pipeline.',
      distractors: {
        A: 'La caché de resultados SQL de BigQuery es independiente de la caché de metadatos de BigLake; incluso con use_query_cache = FALSE, BigQuery seguirá leyendo el listado cacheado mientras siga dentro de max_staleness.',
        C: 'Cloud Storage ofrece consistencia global fuerte tanto para lecturas como para listados de objetos; el retraso de 50 minutos proviene exclusivamente de max_staleness en BigLake.',
        D: 'roles/storage.objectViewer es totalmente suficiente para listar y leer objetos en BigLake; conceder objectAdmin viola el mínimo privilegio y no cambia la frescura de la caché.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 4: PREPARING AND USING DATA FOR ANALYSIS (exam3-35 to exam3-41 — 7 Qs)
  // =========================================================================
  {
    id: 'exam3-35',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Materialized Views', 'Smart Tuning', 'HLL_COUNT'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/materialized-views-create#supported_mvs',
    codeSnippet: `-- Existing Materialized View:
CREATE MATERIALIZED VIEW \`prod_dw.sales.mv_daily_rev\` AS
SELECT DATE(order_ts) AS order_date, region, SUM(amount) AS rev
FROM \`prod_dw.sales.orders\`
GROUP BY 1, 2;

-- Dashboard query (Smart Tuning NOT used; scans full 20 TB base table!):
SELECT region, SUM(amount), COUNT(DISTINCT customer_id)
FROM \`prod_dw.sales.orders\`
WHERE DATE(order_ts) >= CURRENT_DATE() - 7
GROUP BY region;

-- Engineer's attempted MV update (FAILS DDL validation!):
CREATE OR REPLACE MATERIALIZED VIEW \`prod_dw.sales.mv_daily_rev\` AS
SELECT DATE(order_ts) AS order_date, region,
       SUM(amount) AS rev, COUNT(DISTINCT customer_id) AS uniq_cust
FROM \`prod_dw.sales.orders\`
WHERE DATE(order_ts) >= CURRENT_DATE() - 7
GROUP BY 1, 2;`,
    correctAnswers: ['C'],
    en: {
      question:
        'A BI team built mv_daily_rev to accelerate executive Looker dashboards via BigQuery Smart Tuning. However, job statistics show the dashboard query above completely ignores the Materialized View and scans the full 20 TB base table. When an engineer tries to update the MV definition to add COUNT(DISTINCT customer_id) and WHERE DATE(order_ts) >= CURRENT_DATE() - 7, BigQuery rejects the CREATE MATERIALIZED VIEW statement. What explains both issues and how should the MV be redesigned?',
      options: [
        {
          label: 'A',
          text: 'Smart Tuning only activates when queries reference the MV name directly in the FROM clause; update Looker to query mv_daily_rev directly and wrap CURRENT_DATE() inside a SQL UDF.',
        },
        {
          label: 'B',
          text: 'Materialized Views cannot be used on partitioned base tables; remove partitioning from sales.orders so COUNT(DISTINCT) incremental maintenance becomes available.',
        },
        {
          label: 'C',
          text: 'Smart Tuning could not rewrite the query because customer_id was absent from the MV, and BigQuery Materialized Views prohibit both exact COUNT(DISTINCT) and non-deterministic functions like CURRENT_DATE() inside the MV definition. Remove the CURRENT_DATE() filter from the MV and either store HLL_COUNT.INIT(customer_id) (for approximate distinct counts via HLL_COUNT.MERGE) or include customer_id in the MV’s GROUP BY.',
        },
        {
          label: 'D',
          text: 'The MV failed because enable_refresh = TRUE was omitted; add enable_refresh = TRUE and max_staleness = INTERVAL 1 HOUR to unlock COUNT(DISTINCT) and CURRENT_DATE() support.',
        },
      ],
      explanation:
        'BigQuery Smart Tuning automatically rewrites queries against the base table ONLY when every requested column and aggregate can be computed strictly from the Materialized View; requesting COUNT(DISTINCT customer_id) forced a fallback to the 20 TB base table because mv_daily_rev did not contain customer_id. Furthermore, incrementally maintained BigQuery Materialized Views strictly prohibit non-deterministic functions (such as CURRENT_DATE() or CURRENT_TIMESTAMP()) and exact COUNT(DISTINCT) aggregates in the MV definition. The correct pattern is to omit CURRENT_DATE() from the MV (keep the date filter in the dashboard query and align MV partitioning with the base table) and use HLL_COUNT.INIT(customer_id) in the MV with HLL_COUNT.MERGE() in queries—or group by customer_id if exact distinct counts are mandatory.',
      examTip:
        'BigQuery Materialized View gotchas: NO non-deterministic functions (CURRENT_DATE, CURRENT_TIMESTAMP), NO exact COUNT(DISTINCT) (use HLL_COUNT.INIT instead!), and NO UNION ALL in standard incremental MVs. Keep rolling date filters in the querying SQL, not the MV DDL!',
      distractors: {
        A: 'Smart Tuning specifically exists so queries referencing the BASE table are rewritten automatically—and wrapping CURRENT_DATE() in a UDF is still rejected inside an MV definition.',
        B: 'Materialized Views work natively and optimally on partitioned base tables (partition-aligned MVs even allow partition drops without full MV invalidation).',
        D: 'enable_refresh defaults to TRUE, and neither enable_refresh nor max_staleness relaxes BigQuery’s SQL restrictions on exact COUNT(DISTINCT) or CURRENT_DATE() inside an MV.',
      },
    },
    es: {
      question:
        'Un equipo de BI creó mv_daily_rev para acelerar dashboards ejecutivos de Looker mediante Smart Tuning en BigQuery. Sin embargo, las estadísticas muestran que la consulta del dashboard ignora por completo la Materialized View y escanea los 20 TB de la tabla base. Cuando un ingeniero intenta actualizar la definición de la MV para añadir COUNT(DISTINCT customer_id) y WHERE DATE(order_ts) >= CURRENT_DATE() - 7, BigQuery rechaza el DDL CREATE MATERIALIZED VIEW. ¿Qué explica ambos problemas y cómo debe rediseñarse la MV?',
      options: [
        {
          label: 'A',
          text: 'Smart Tuning solo se activa cuando las consultas referencian directamente el nombre de la MV en el FROM; actualiza Looker para consultar mv_daily_rev directamente y envuelve CURRENT_DATE() en una UDF SQL.',
        },
        {
          label: 'B',
          text: 'Las Materialized Views no pueden usarse sobre tablas base particionadas; elimina el particionado de sales.orders para habilitar el mantenimiento incremental de COUNT(DISTINCT).',
        },
        {
          label: 'C',
          text: 'Smart Tuning no pudo reescribir la consulta porque customer_id faltaba en la MV, y las Materialized Views de BigQuery prohíben tanto COUNT(DISTINCT) exacto como funciones no deterministas tipo CURRENT_DATE() dentro de la definición. Elimina el filtro CURRENT_DATE() de la MV y almacena HLL_COUNT.INIT(customer_id) (para conteos aproximados con HLL_COUNT.MERGE) o incluye customer_id en el GROUP BY de la MV.',
        },
        {
          label: 'D',
          text: 'La MV falló porque se omitió enable_refresh = TRUE; añade enable_refresh = TRUE y max_staleness = INTERVAL 1 HOUR para desbloquear COUNT(DISTINCT) y CURRENT_DATE().',
        },
      ],
      explanation:
        'Smart Tuning reescribe consultas contra la tabla base SOLO cuando todas las columnas y agregaciones solicitadas pueden derivarse de la Materialized View; pedir COUNT(DISTINCT customer_id) forzó la lectura de la tabla base de 20 TB porque customer_id no estaba en mv_daily_rev. Además, las Materialized Views incrementales de BigQuery prohíben funciones no deterministas (CURRENT_DATE(), CURRENT_TIMESTAMP()) y agregaciones exactas COUNT(DISTINCT) en su definición. El patrón correcto es mantener el filtro de fecha móvil en la consulta del dashboard (no en la MV) y usar HLL_COUNT.INIT(customer_id) en la MV con HLL_COUNT.MERGE() en las consultas, o agrupar por customer_id si el conteo exacto es obligatorio.',
      examTip:
        'Trampas de Materialized Views en BigQuery: NO funciones no deterministas (CURRENT_DATE, CURRENT_TIMESTAMP), NO COUNT(DISTINCT) exacto (usa HLL_COUNT.INIT) y NO UNION ALL en MVs incrementales estándar. ¡Deja los filtros móviles de fecha en la consulta, nunca en el DDL de la MV!',
      distractors: {
        A: 'Smart Tuning existe precisamente para acelerar consultas que apuntan a la tabla BASE sin reescribirlas, y envolver CURRENT_DATE() en una UDF sigue siendo rechazado en una MV.',
        B: 'Las Materialized Views están diseñadas para tablas base particionadas (el particionado alineado incluso permite borrar particiones sin invalidar toda la MV).',
        D: 'enable_refresh es TRUE por defecto, y ninguna opción de refresco o max_staleness habilita COUNT(DISTINCT) exacto ni CURRENT_DATE() dentro de una MV.',
      },
    },
  },

  {
    id: 'exam3-36',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery', 'BI Engine', 'Looker', 'Performance Debugging'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/bi-engine-optimized-sql',
    codeSnippet: `// Excerpt from BigQuery Job Statistics (biEngineStatistics):
{
  "biEngineMode": "PARTIAL",
  "biEngineReasons": [
    {
      "code": "INPUT_TOO_LARGE",
      "message": "Input table size exceeds available BI Engine reservation memory."
    },
    {
      "code": "UNSUPPORTED_SQL_TEXT",
      "message": "Query contains a JavaScript UDF not supported by BI Engine."
    }
  ]
}`,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'Your organization provisioned a 50 GB BigQuery BI Engine reservation to deliver sub-second Looker executive dashboards. However, dashboard load times remain 12–18 seconds. Inspecting job metadata reveals that most queries run in biEngineMode: "PARTIAL" or "DISABLED" with the biEngineReasons shown above, while ad-hoc analysts simultaneously query multi-terabyte raw tables in the same project. Which TWO actions will maximize BI Engine acceleration for the dashboards? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Configure BI Engine preferred tables to explicitly pin the curated Looker summary/mart tables into the 50 GB reservation so ad-hoc scans of raw tables cannot evict dashboard data.',
        },
        {
          label: 'B',
          text: 'Migrate the project from BigQuery On-Demand pricing to BigQuery Enterprise Edition slots, because BI Engine vectorized execution only activates on slot-based projects.',
        },
        {
          label: 'C',
          text: 'Increase max_staleness on the underlying native BigQuery tables to INTERVAL 6 HOUR so BI Engine retains cached columns longer.',
        },
        {
          label: 'D',
          text: 'Refactor the Looker SQL/LookML queries to replace unsupported constructs—such as JavaScript UDFs—with native BigQuery SQL functions supported by BI Engine’s vectorized execution engine.',
        },
        {
          label: 'E',
          text: 'Disable BigQuery’s 24-hour query result cache across the project so Looker queries hit BI Engine memory directly on every refresh.',
        },
      ],
      explanation:
        'The job’s biEngineStatistics pinpoint two concrete bottlenecks preventing full BI Engine acceleration: (1) INPUT_TOO_LARGE / memory eviction caused by competing ad-hoc queries against huge tables in the same project, and (2) UNSUPPORTED_SQL_TEXT caused by JavaScript UDFs forcing fallback from BI Engine’s vectorized engine to standard BigQuery slots. Explicitly setting BI Engine preferred tables guarantees the 50 GB reservation is dedicated exclusively to the critical Looker mart tables, and replacing JavaScript UDFs with native SQL functions allows queries to run in FULL BI Engine mode.',
      examTip:
        'Always inspect biEngineStatistics.biEngineMode (FULL / PARTIAL / DISABLED) and biEngineReasons when troubleshooting slow BI Engine dashboards. Top two fixes: configure preferred tables and eliminate JS UDFs / unsupported SQL constructs.',
      distractors: {
        B: 'BI Engine works with both On-Demand and Editions/Slot reservations; switching billing models does not fix JavaScript UDF fallback or cache eviction.',
        C: 'max_staleness governs BigLake metadata caching and Materialized View refresh tolerance, not BI Engine caching of native BigQuery tables.',
        E: 'Disabling BigQuery’s free query result cache removes instant cached responses for identical dashboard loads, increasing load and latency rather than improving it.',
      },
    },
    es: {
      question:
        'Tu organización aprovisionó una reserva de BigQuery BI Engine de 50 GB para ofrecer dashboards ejecutivos de Looker por debajo del segundo. Sin embargo, los tiempos de carga siguen entre 12 y 18 segundos. Al revisar los metadatos de los jobs se observa que la mayoría se ejecutan en biEngineMode: "PARTIAL" o "DISABLED" con los biEngineReasons mostrados arriba, mientras analistas ad-hoc consultan tablas crudas de varios terabytes en el mismo proyecto. ¿Qué DOS acciones maximizarán la aceleración de BI Engine para los dashboards? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Configurar preferred tables en BI Engine para fijar explícitamente las tablas resumen/mart de Looker en la reserva de 50 GB y evitar que consultas ad-hoc sobre tablas crudas expulsen los datos del dashboard.',
        },
        {
          label: 'B',
          text: 'Migrar el proyecto de facturación On-Demand a slots de BigQuery Enterprise Edition, ya que la ejecución vectorizada de BI Engine solo se activa en proyectos basados en slots.',
        },
        {
          label: 'C',
          text: 'Aumentar max_staleness en las tablas nativas de BigQuery a INTERVAL 6 HOUR para que BI Engine retenga las columnas cacheadas durante más tiempo.',
        },
        {
          label: 'D',
          text: 'Refactorizar las consultas SQL/LookML de Looker para reemplazar construcciones no soportadas —como UDFs en JavaScript— por funciones nativas de BigQuery SQL compatibles con el motor vectorizado de BI Engine.',
        },
        {
          label: 'E',
          text: 'Deshabilitar la caché de resultados de consultas de 24 horas en todo el proyecto para que Looker acceda directamente a la memoria de BI Engine en cada refresco.',
        },
      ],
      explanation:
        'Las estadísticas biEngineStatistics revelan dos cuellos de botella concretos: (1) INPUT_TOO_LARGE / expulsión de memoria por consultas ad-hoc sobre tablas enormes en el mismo proyecto, y (2) UNSUPPORTED_SQL_TEXT causado por UDFs de JavaScript que impiden usar el motor vectorizado de BI Engine. Configurar preferred tables dedica la reserva de 50 GB exclusivamente a las tablas de los dashboards, y sustituir las UDFs en JavaScript por SQL nativo permite que las consultas alcancen el modo FULL de BI Engine.',
      examTip:
        'Inspecciona siempre biEngineStatistics.biEngineMode (FULL / PARTIAL / DISABLED) y biEngineReasons al depurar BI Engine. Las dos soluciones estrella: definir preferred tables y eliminar UDFs en JavaScript / SQL no soportado.',
      distractors: {
        B: 'BI Engine funciona tanto con On-Demand como con Editions/Slots; cambiar el modelo de cobro no resuelve el rechazo de UDFs de JavaScript ni la expulsión de tablas.',
        C: 'max_staleness aplica a cachés de metadatos de BigLake y a Materialized Views, no a la retención en memoria de BI Engine sobre tablas nativas.',
        E: 'Desactivar la caché gratuita de resultados de BigQuery elimina respuestas instantáneas en consultas repetidas, empeorando la latencia y el consumo.',
      },
    },
  },

  {
    id: 'exam3-37',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Overfitting', 'Data Leakage', 'Regularization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-glm',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A data science team trains a BigQuery ML LOGISTIC_REG model to predict whether telecom subscribers will churn in the next 30 days. On training data, the model achieves 99.4% accuracy and 0.998 ROC AUC, yet when scored against next month’s unseen production subscribers, accuracy collapses to 52%. Inspecting the training SELECT statement shows it pulls all columns (`SELECT * EXCEPT(churn_label)`) from a denormalized customer table that includes `account_cancellation_date` (populated only after a user churns) and `session_uuid` (unique per row), with `L1_REG` and `L2_REG` left at default 0. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Remove target-leakage columns (account_cancellation_date) and high-cardinality identifiers (session_uuid) from the training features, apply L1_REG/L2_REG regularization, and validate using a temporal holdout split.',
        },
        {
          label: 'B',
          text: 'Switch MODEL_TYPE from LOGISTIC_REG to BOOSTED_TREE_CLASSIFIER with MAX_TREE_DEPTH = 15 so the model captures nonlinear interactions across all columns.',
        },
        {
          label: 'C',
          text: 'Set AUTO_CLASS_WEIGHTS = TRUE and increase MAX_ITERATIONS from 20 to 100 so gradient descent converges to a better global optimum.',
        },
        {
          label: 'D',
          text: 'Set EARLY_STOP = FALSE and increase LEARN_RATE to 0.5 so the model does not terminate prematurely on noisy training batches.',
        },
      ],
      explanation:
        'A 99.4% training accuracy paired with 52% real-world accuracy is a classic combination of target leakage and severe overfitting. `account_cancellation_date` is only populated after churn occurs (leaking the answer during training, while always NULL when predicting future churn in production), and `session_uuid` lets the unregularized linear model memorize individual training rows with one-hot weights. Removing both columns, adding L1_REG (Lasso) / L2_REG (Ridge) regularization to penalize excessive feature weights, and evaluating on a proper chronological holdout fixes both leakage and overfitting.',
      examTip:
        'When training accuracy is ~99% and production accuracy collapses to ~50%: immediately suspect (1) target/post-event leakage (columns populated AFTER the outcome) and (2) unique IDs memorized without L1/L2 regularization.',
      distractors: {
        B: 'A deeper boosted tree (MAX_TREE_DEPTH = 15) will exploit the target leakage and memorize unique IDs even more aggressively, making overfitting worse.',
        C: 'Class weighting and extra iterations address class imbalance and underfitting—not target leakage or memorization of UUIDs.',
        D: 'Disabling EARLY_STOP increases overfitting by letting the model continue memorizing training noise after validation loss stops improving.',
      },
    },
    es: {
      question:
        'Un equipo de ciencia de datos entrena un modelo LOGISTIC_REG en BigQuery ML para predecir si clientes de telecomunicaciones se darán de baja (churn) en los próximos 30 días. En los datos de entrenamiento logra un 99,4 % de exactitud y 0,998 de ROC AUC, pero al predecir sobre clientes nuevos del mes siguiente en producción la exactitud cae al 52 %. Al revisar el SELECT de entrenamiento se descubre que selecciona todas las columnas (`SELECT * EXCEPT(churn_label)`) de una tabla desnormalizada que incluye `account_cancellation_date` (rellenada solo después de que el cliente se da de baja) y `session_uuid` (único por fila), con `L1_REG` y `L2_REG` en 0. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Eliminar las columnas con fuga de objetivo (account_cancellation_date) y los identificadores de alta cardinalidad (session_uuid) de las features, aplicar regularización L1_REG/L2_REG y validar con una división temporal.',
        },
        {
          label: 'B',
          text: 'Cambiar MODEL_TYPE de LOGISTIC_REG a BOOSTED_TREE_CLASSIFIER con MAX_TREE_DEPTH = 15 para que el modelo capture interacciones no lineales entre todas las columnas.',
        },
        {
          label: 'C',
          text: 'Activar AUTO_CLASS_WEIGHTS = TRUE y aumentar MAX_ITERATIONS de 20 a 100 para que el descenso de gradiente converja a un mejor óptimo global.',
        },
        {
          label: 'D',
          text: 'Configurar EARLY_STOP = FALSE y aumentar LEARN_RATE a 0,5 para que el modelo no termine prematuramente en lotes ruidosos.',
        },
      ],
      explanation:
        'Un 99,4 % en entrenamiento frente a un 52 % en producción delata la combinación clásica de fuga de datos (data leakage) y sobreajuste extremo. `account_cancellation_date` solo existe después de producirse el churn (revelando la etiqueta durante el entrenamiento mientras en producción siempre es NULL), y `session_uuid` permite al modelo sin regularizar memorizar filas individuales. Eliminar ambas columnas, añadir regularización L1_REG / L2_REG y evaluar con una partición temporal corrige tanto la fuga como el overfitting.',
      examTip:
        'Cuando la exactitud en entrenamiento es ~99 % y en producción cae a ~50 %, sospecha de inmediato: (1) target leakage (columnas rellenadas DESPUÉS del evento) y (2) IDs únicos memorizados sin regularización L1/L2.',
      distractors: {
        B: 'Un árbol boosted profundo (MAX_TREE_DEPTH = 15) explotará aún más la fuga de datos y memorizará los UUIDs con mayor severidad, agravando el overfitting.',
        C: 'El balanceo de clases y más iteraciones combaten desbalanceo o subajuste (underfitting), no fuga de objetivo ni memorización de identificadores.',
        D: 'Desactivar EARLY_STOP agrava el overfitting al permitir que el modelo siga memorizando ruido tras dejar de mejorar la pérdida de validación.',
      },
    },
  },

  {
    id: 'exam3-38',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'DATA_SPLIT_METHOD', 'Time-Ordered Data', 'Temporal Leakage'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-glm#data_split_method',
    codeSnippet: `CREATE OR REPLACE MODEL \`risk_ml.credit_default_model\`
OPTIONS (
  MODEL_TYPE = 'BOOSTED_TREE_CLASSIFIER',
  INPUT_LABEL_COLS = ['defaulted_90d'],
  -- Need earliest 80% by application_ts for training,
  -- and latest 20% for evaluation without adding extra columns
  ???
) AS
SELECT application_ts, credit_score, dti_ratio, income, defaulted_90d
FROM \`risk_dw.loan_applications\`;`,
    correctAnswers: ['D'],
    en: {
      question:
        'A bank is training a credit-default classifier in BigQuery ML over 5 years of timestamped loan applications (application_ts). Previously, leaving DATA_SPLIT_METHOD at its default (AUTO_SPLIT) produced overly optimistic validation scores because loans from the exact same macroeconomic shock week were randomly scattered across both training and evaluation sets. You must train strictly on the earliest 80% of records ordered by application_ts and evaluate on the latest 20%, without creating an extra boolean split column. Which OPTIONS configuration should replace `???`?',
      options: [
        {
          label: 'A',
          text: "DATA_SPLIT_METHOD = 'RANDOM', DATA_SPLIT_EVAL_FRACTION = 0.2 — and append ORDER BY application_ts ASC to the SELECT query.",
        },
        {
          label: 'B',
          text: "DATA_SPLIT_METHOD = 'NO_SPLIT', DATA_SPLIT_COL = 'application_ts' — then run ML.EVALUATE on the same loan_applications table.",
        },
        {
          label: 'C',
          text: "DATA_SPLIT_METHOD = 'CUSTOM', DATA_SPLIT_COL = 'application_ts', DATA_SPLIT_EVAL_FRACTION = 0.2",
        },
        {
          label: 'D',
          text: "DATA_SPLIT_METHOD = 'SEQ', DATA_SPLIT_COL = 'application_ts', DATA_SPLIT_EVAL_FRACTION = 0.2",
        },
      ],
      explanation:
        'For time-ordered datasets where random splitting causes future macroeconomic or seasonal leakage into training, BigQuery ML provides DATA_SPLIT_METHOD = \'SEQ\'. Specifying DATA_SPLIT_COL = \'application_ts\' and DATA_SPLIT_EVAL_FRACTION = 0.2 instructs BigQuery ML to sort rows by application_ts, train on the earliest 80%, and hold out the most recent 20% for evaluation without requiring an additional boolean column.',
      examTip:
        'BigQuery ML split methods: AUTO_SPLIT (uses RANDOM for >500 rows), RANDOM (shuffles—leaks temporal patterns!), SEQ (chronological split using a TIMESTAMP/DATE/numeric DATA_SPLIT_COL), CUSTOM (requires a BOOL column where TRUE = eval, FALSE = train).',
      distractors: {
        A: 'DATA_SPLIT_METHOD = \'RANDOM\' randomly assigns rows to train/eval regardless of any ORDER BY clause in the input SELECT query, preserving temporal leakage.',
        B: 'NO_SPLIT trains on 100% of rows; evaluating on the same training table measures memorization rather than out-of-time generalization.',
        C: 'DATA_SPLIT_METHOD = \'CUSTOM\' strictly requires DATA_SPLIT_COL to be a BOOL column (TRUE for evaluation, FALSE for training) and cannot accept a TIMESTAMP column or DATA_SPLIT_EVAL_FRACTION.',
      },
    },
    es: {
      question:
        'Un banco entrena un clasificador de impago crediticio en BigQuery ML sobre 5 años de solicitudes de préstamo con marca temporal (application_ts). Anteriormente, dejar DATA_SPLIT_METHOD en su valor por defecto (AUTO_SPLIT) generó métricas de validación falsamente optimistas porque préstamos de la misma semana de choque macroeconómico se repartían aleatoriamente entre entrenamiento y evaluación. Debes entrenar estrictamente con el 80 % más antiguo ordenado por application_ts y evaluar con el 20 % más reciente, sin crear una columna booleana adicional. ¿Qué configuración en OPTIONS debe reemplazar `???`?',
      options: [
        {
          label: 'A',
          text: "DATA_SPLIT_METHOD = 'RANDOM', DATA_SPLIT_EVAL_FRACTION = 0.2 — y añadir ORDER BY application_ts ASC al SELECT.",
        },
        {
          label: 'B',
          text: "DATA_SPLIT_METHOD = 'NO_SPLIT', DATA_SPLIT_COL = 'application_ts' — y ejecutar después ML.EVALUATE sobre la misma tabla loan_applications.",
        },
        {
          label: 'C',
          text: "DATA_SPLIT_METHOD = 'CUSTOM', DATA_SPLIT_COL = 'application_ts', DATA_SPLIT_EVAL_FRACTION = 0.2",
        },
        {
          label: 'D',
          text: "DATA_SPLIT_METHOD = 'SEQ', DATA_SPLIT_COL = 'application_ts', DATA_SPLIT_EVAL_FRACTION = 0.2",
        },
      ],
      explanation:
        'Para conjuntos de datos ordenados temporalmente donde el reparto aleatorio filtra patrones futuros al entrenamiento, BigQuery ML ofrece DATA_SPLIT_METHOD = \'SEQ\'. Indicar DATA_SPLIT_COL = \'application_ts\' junto con DATA_SPLIT_EVAL_FRACTION = 0.2 ordena los registros por application_ts, entrena con el 80 % inicial y reserva el 20 % más reciente para evaluación sin crear columnas booleanas extra.',
      examTip:
        'Métodos de división en BigQuery ML: AUTO_SPLIT (usa RANDOM si hay >500 filas), RANDOM (mezcla y filtra el futuro), SEQ (corte cronológico usando una columna TIMESTAMP/DATE/numérica en DATA_SPLIT_COL), CUSTOM (requiere una columna BOOL donde TRUE = eval, FALSE = train).',
      distractors: {
        A: 'DATA_SPLIT_METHOD = \'RANDOM\' reparte filas al azar sin importar el ORDER BY del SELECT, manteniendo la fuga temporal.',
        B: 'NO_SPLIT entrena con el 100 % de las filas; evaluar sobre la misma tabla mide memorización en lugar de generalización temporal.',
        C: 'DATA_SPLIT_METHOD = \'CUSTOM\' exige obligatoriamente que DATA_SPLIT_COL sea de tipo BOOL (TRUE = evaluación, FALSE = entrenamiento) y falla con una columna TIMESTAMP o con DATA_SPLIT_EVAL_FRACTION.',
      },
    },
  },

  {
    id: 'exam3-39',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'VECTOR_SEARCH', 'Vector Index', 'GenAI'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/vector-index',
    codeSnippet: `-- Slow semantic search query (~45s latency over 12M 768-dim rows):
SELECT query.query_id, base.product_id, distance
FROM VECTOR_SEARCH(
  TABLE \`retail_ai.catalog_embeddings\`,
  'embedding',
  (SELECT query_id, embedding FROM \`retail_ai.live_queries\`),
  top_k => 10,
  distance_type => 'COSINE'
);

-- Diagnostic check:
SELECT * FROM \`retail_ai.INFORMATION_SCHEMA.VECTOR_INDEXES\`;
-- Result: 0 rows returned`,
    correctAnswers: ['B'],
    en: {
      question:
        'A retail GenAI search team runs BigQuery VECTOR_SEARCH against a table containing 12 million 768-dimensional product embeddings (`ARRAY<FLOAT64>`). Each top-10 similarity search takes ~45 seconds and consumes massive slot-seconds, failing their <1-second SLA for batch/interactive recommendation lookups. Querying `INFORMATION_SCHEMA.VECTOR_INDEXES` returns zero rows. How should you cut latency to sub-second while keeping cosine similarity search native in BigQuery?',
      options: [
        {
          label: 'A',
          text: 'Alter catalog_embeddings to add CLUSTER BY embedding so BigQuery prunes distant vector blocks before computing cosine distance.',
        },
        {
          label: 'B',
          text: 'Create a BigQuery Vector Index on the embedding column (e.g., CREATE VECTOR INDEX idx_catalog ON retail_ai.catalog_embeddings(embedding) OPTIONS(index_type = \'IVF\', distance_type = \'COSINE\')) so VECTOR_SEARCH uses Approximate Nearest Neighbor (ANN) lookup instead of a brute-force exact scan.',
        },
        {
          label: 'C',
          text: 'Create a BigQuery Search Index (CREATE SEARCH INDEX idx_catalog ON retail_ai.catalog_embeddings(ALL COLUMNS)) to index the floating-point embedding arrays.',
        },
        {
          label: 'D',
          text: 'Pass options => \'{"use_brute_force": true}\' into VECTOR_SEARCH so BigQuery bypasses index lookup overhead and parallelizes cosine math across all slots.',
        },
      ],
      explanation:
        'When no Vector Index exists on the base table (confirmed by 0 rows in INFORMATION_SCHEMA.VECTOR_INDEXES), BigQuery VECTOR_SEARCH falls back to an exact brute-force scan—computing cosine distance against all 12 million 768-dimensional vectors on every query. Creating a Vector Index (`CREATE VECTOR INDEX ... OPTIONS(index_type = \'IVF\', distance_type = \'COSINE\')` or `TREE_AH`) enables fast Approximate Nearest Neighbor (ANN) indexing that inspects only a fraction of candidate clusters, cutting latency from ~45 seconds to under a second.',
      examTip:
        'BigQuery VECTOR_SEARCH without a VECTOR INDEX = slow exact brute-force scan! Create a VECTOR INDEX (IVF or TREE_AH) matching the query’s distance_type (COSINE/EUCLIDEAN) and do NOT pass use_brute_force: true.',
      distractors: {
        A: 'BigQuery does not support clustering on ARRAY<FLOAT64> columns, and 1D lexicographical clustering cannot prune 768-dimensional vector neighborhoods.',
        C: 'BigQuery Search Indexes (`CREATE SEARCH INDEX`) accelerate inverted-index text token lookups (`SEARCH()`), not dense numerical vector embeddings.',
        D: 'Setting `use_brute_force: true` explicitly disables vector index acceleration and forces the exact slow full-table brute-force scan you are trying to avoid.',
      },
    },
    es: {
      question:
        'Un equipo de búsqueda GenAI en retail ejecuta BigQuery VECTOR_SEARCH sobre una tabla con 12 millones de embeddings de productos de 768 dimensiones (`ARRAY<FLOAT64>`). Cada búsqueda de similitud top-10 tarda ~45 segundos y consume enormes slot-seconds, incumpliendo su SLA inferior a 1 segundo. Consultar `INFORMATION_SCHEMA.VECTOR_INDEXES` devuelve cero filas. ¿Cómo debes reducir la latencia por debajo del segundo manteniendo la búsqueda por similitud coseno de forma nativa en BigQuery?',
      options: [
        {
          label: 'A',
          text: 'Modificar catalog_embeddings para añadir CLUSTER BY embedding de modo que BigQuery pode bloques vectoriales lejanos antes de calcular la distancia coseno.',
        },
        {
          label: 'B',
          text: 'Crear un Vector Index de BigQuery sobre la columna embedding (p. ej., CREATE VECTOR INDEX idx_catalog ON retail_ai.catalog_embeddings(embedding) OPTIONS(index_type = \'IVF\', distance_type = \'COSINE\')) para que VECTOR_SEARCH use búsqueda Approximate Nearest Neighbor (ANN) en lugar de un escaneo exhaustivo por fuerza bruta.',
        },
        {
          label: 'C',
          text: 'Crear un Search Index de BigQuery (CREATE SEARCH INDEX idx_catalog ON retail_ai.catalog_embeddings(ALL COLUMNS)) para indexar los arrays de punto flotante.',
        },
        {
          label: 'D',
          text: 'Pasar options => \'{"use_brute_force": true}\' a VECTOR_SEARCH para evitar la sobrecarga de búsqueda de índices y paralelizar el cálculo coseno en todos los slots.',
        },
      ],
      explanation:
        'Cuando no existe ningún Vector Index en la tabla base (confirmado por 0 filas en INFORMATION_SCHEMA.VECTOR_INDEXES), VECTOR_SEARCH recurre a un escaneo exacto por fuerza bruta, calculando la distancia coseno contra los 12 millones de vectores de 768 dimensiones en cada consulta. Crear un Vector Index (`CREATE VECTOR INDEX ... OPTIONS(index_type = \'IVF\', distance_type = \'COSINE\')` o `TREE_AH`) habilita búsqueda rápida Approximate Nearest Neighbor (ANN) examinando solo una fracción de clústeres candidatos y reduciendo la latencia a menos de un segundo.',
      examTip:
        'VECTOR_SEARCH en BigQuery sin VECTOR INDEX = escaneo lento por fuerza bruta. Crea un VECTOR INDEX (IVF o TREE_AH) que coincida con el distance_type de la consulta (COSINE/EUCLIDEAN) y NO pases use_brute_force: true.',
      distractors: {
        A: 'BigQuery no soporta clustering sobre columnas ARRAY<FLOAT64>, y el orden lexicográfico unidimensional no puede podar vecindarios en 768 dimensiones.',
        C: 'Los Search Indexes (`CREATE SEARCH INDEX`) aceleran búsquedas de texto por tokens invertidos (`SEARCH()`), no embeddings vectoriales densos.',
        D: 'Configurar `use_brute_force: true` desactiva explícitamente el índice vectorial y fuerza exactamente el escaneo exhaustivo lento que quieres eliminar.',
      },
    },
  },

  {
    id: 'exam3-40',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Looker', 'BigQuery', 'Concurrency Quotas', 'Aggregate Awareness'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/quotas#query_jobs',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'Every Monday at 8:00 AM, 450 regional managers open a complex 25-tile Looker executive dashboard simultaneously while 70 scheduled Looker PDF/CSV report deliveries execute against the same BigQuery project. Hundreds of tiles fail with: "403 Quota exceeded: Your project exceeded quota for concurrent queries." Query durations on raw fact tables average 22 seconds each. What is the most effective architectural fix to eliminate the concurrency errors while keeping Monday dashboards snappy?',
      options: [
        {
          label: 'A',
          text: 'Raise the BigQuery On-Demand custom bytes-billed per-day quota so all 450 users can scan raw fact tables simultaneously.',
        },
        {
          label: 'B',
          text: 'Disable Looker query caching and Datagroups so stale cache entries do not hold open BigQuery JDBC connections.',
        },
        {
          label: 'C',
          text: 'Implement Looker Aggregate Awareness and Persistent Derived Tables (PDTs) backed by BigQuery BI Engine / Materialized Views to collapse repeated raw queries, and route scheduled heavy Looker deliveries to BigQuery batch priority (or stagger schedules / isolate them on dedicated slots).',
        },
        {
          label: 'D',
          text: 'Point all Looker Explores directly to Cloud Storage Parquet files via BigQuery External Tables so queries bypass BigQuery native table concurrency quotas.',
        },
      ],
      explanation:
        'BigQuery enforces a concurrent interactive query limit (and Looker enforces connection pool limits). Firing 450 × 25 slow raw-table tile queries plus 70 scheduled reports at 8:00 AM instantly saturates interactive concurrency. Combining Looker Aggregate Awareness + Datagroup-synced PDTs (plus BigQuery BI Engine / Materialized Views) serves repeated dashboard tiles in milliseconds and drastically reduces live BigQuery queries, while offloading scheduled PDF/CSV deliveries to BigQuery BATCH priority (which does NOT count against the interactive concurrent query quota!) or staggered schedules protects Monday morning interactive users.',
      examTip:
        'Remember: BigQuery BATCH priority queries do NOT count against the interactive concurrent query limit! Pair Looker Aggregate Awareness + Datagroups/PDTs + BI Engine for interactive users, and route scheduled exports to BATCH priority.',
      distractors: {
        A: 'The 403 error is specifically the concurrent interactive queries quota, not the daily bytes-billed quota; raising daily TB limits has zero effect.',
        B: 'Disabling Looker caching and Datagroups forces every single user tile to hit BigQuery directly, making the concurrency storm dramatically worse.',
        D: 'External tables over GCS have much stricter concurrency limits (default 4–100 depending on source) and higher latency than native BigQuery tables.',
      },
    },
    es: {
      question:
        'Cada lunes a las 8:00 AM, 450 gerentes regionales abren simultáneamente un dashboard ejecutivo de Looker de 25 gráficos mientras 70 envíos programados de informes PDF/CSV de Looker se ejecutan contra el mismo proyecto de BigQuery. Cientos de gráficos fallan con: "403 Quota exceeded: Your project exceeded quota for concurrent queries." Las consultas sobre tablas de hechos crudas duran 22 segundos de media. ¿Cuál es la solución arquitectónica más efectiva para eliminar los errores de concurrencia y mantener ágiles los dashboards?',
      options: [
        {
          label: 'A',
          text: 'Aumentar la cuota personalizada diaria de bytes facturados en BigQuery On-Demand para que los 450 usuarios puedan escanear las tablas de hechos simultáneamente.',
        },
        {
          label: 'B',
          text: 'Deshabilitar la caché de consultas y los Datagroups de Looker para que las entradas cacheadas no mantengan abiertas conexiones JDBC con BigQuery.',
        },
        {
          label: 'C',
          text: 'Implementar Aggregate Awareness y Persistent Derived Tables (PDTs) en Looker respaldadas por BigQuery BI Engine / Materialized Views para colapsar consultas repetidas, y enrutar los envíos programados pesados de Looker a prioridad BATCH de BigQuery (o escalonar horarios / aislarlos en slots dedicados).',
        },
        {
          label: 'D',
          text: 'Apuntar todos los Explores de Looker directamente a archivos Parquet en Cloud Storage mediante tablas externas de BigQuery para esquivar las cuotas de concurrencia de tablas nativas.',
        },
      ],
      explanation:
        'BigQuery impone un límite de consultas interactivas concurrentes. Lanzar 450 × 25 consultas lentas más 70 reportes programados a las 8:00 AM satura inmediatamente esa cuota. Combinar Aggregate Awareness y PDTs gestionadas con Datagroups en Looker (junto con BI Engine / Materialized Views) reduce drásticamente las consultas vivas y acelera cada gráfico, mientras enviar las entregas programadas de PDF/CSV con prioridad BATCH de BigQuery (que NO cuenta contra la cuota de consultas interactivas concurrentes) o escalonarlas protege el tráfico interactivo del lunes.',
      examTip:
        'Recuerda: las consultas con prioridad BATCH en BigQuery NO consumen la cuota de consultas interactivas concurrentes. Combina Aggregate Awareness + Datagroups/PDTs + BI Engine para usuarios interactivos y manda descargas programadas a BATCH.',
      distractors: {
        A: 'El error 403 es la cuota de consultas interactivas concurrentes, no la cuota diaria de bytes facturados; subir el límite de TB diarios no tiene ningún efecto.',
        B: 'Desactivar la caché y los Datagroups de Looker obliga a que cada gráfico de cada usuario golpee BigQuery directamente, empeorando gravemente la tormenta de concurrencia.',
        D: 'Las tablas externas sobre GCS tienen límites de concurrencia aún más estrictos y mayor latencia que las tablas nativas de BigQuery.',
      },
    },
  },

  {
    id: 'exam3-41',
    examId: 'mock-3',
    domain: 4,
    subdomain: '4.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Analytics Hub', 'Data Egress', 'restrictedExportConfig', 'BigQuery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/analytics-hub-manage-listings#data_egress',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A market-data vendor publishes a curated pricing dataset through BigQuery Analytics Hub. A subscriber subscribes to the listing, creates a linked dataset in their own project, and successfully runs SELECT aggregations and Looker dashboards against it. However, when the subscriber’s data engineer—who holds roles/bigquery.admin in the subscriber project—attempts to run `EXPORT DATA` to Cloud Storage or `CREATE TABLE sub_proj.local_ds.prices_copy AS SELECT * FROM sub_proj.linked_market.prices`, BigQuery blocks both statements with an egress restriction error. What is the cause?',
      options: [
        {
          label: 'A',
          text: 'The publisher enabled Data Egress Restrictions (restrictedExportConfig) on the Analytics Hub listing or data exchange, allowing in-place SELECT queries while explicitly blocking exports, table copies, and materializing query results into subscriber tables.',
        },
        {
          label: 'B',
          text: 'The subscriber’s data engineer lacks roles/bigquery.dataEditor on the publisher’s source dataset; the publisher must grant dataEditor to allow CREATE TABLE AS SELECT into the subscriber project.',
        },
        {
          label: 'C',
          text: 'BigQuery Analytics Hub linked datasets never allow CREATE TABLE AS SELECT by architectural design; subscribers must use the BigQuery Storage Read API to copy linked data.',
        },
        {
          label: 'D',
          text: 'A VPC Service Controls perimeter on the subscriber’s project is blocking BigQuery read access to the publisher’s linked dataset.',
        },
      ],
      explanation:
        'BigQuery Analytics Hub allows publishers to protect proprietary datasets from exfiltration by enabling Data Egress Restrictions (`restrictedExportConfig`) on a listing or data exchange. When enabled, subscribers can freely query, join, and visualize the linked dataset in place (e.g., via SQL SELECT or Looker), but BigQuery blocks all data movement out of the listing—including `EXPORT DATA`, table copy jobs, BigQuery Storage Read API bulk downloads, and `CREATE TABLE AS SELECT` / `INSERT INTO` materialization into subscriber tables—even if the user is a BigQuery Admin in their own project.',
      examTip:
        'Can SELECT/dashboard on an Analytics Hub linked dataset, but CANNOT EXPORT DATA or CTAS into a local table? That is Analytics Hub Data Egress Restrictions (restrictedExportConfig) enforced by the publisher.',
      distractors: {
        B: 'Creating a local table in the subscriber’s own project only requires read permission on the source and write permission on the destination; dataEditor on the publisher’s dataset is neither needed nor appropriate.',
        C: 'By default (without egress restrictions), Analytics Hub linked datasets DO support CTAS and exports; furthermore, when restrictedExportConfig is enabled, the Storage Read API is also blocked for raw table export.',
        D: 'If a VPC Service Controls perimeter were blocking access to the publisher’s dataset, the subscriber’s SELECT queries and Looker dashboards would also fail.',
      },
    },
    es: {
      question:
        'Un proveedor de datos de mercado publica un dataset de precios curado mediante BigQuery Analytics Hub. Un suscriptor crea un linked dataset en su propio proyecto y ejecuta sin problemas agregaciones SELECT y dashboards en Looker. Sin embargo, cuando el ingeniero de datos del suscriptor —que posee roles/bigquery.admin en el proyecto suscriptor— intenta ejecutar `EXPORT DATA` hacia Cloud Storage o `CREATE TABLE sub_proj.local_ds.prices_copy AS SELECT * FROM sub_proj.linked_market.prices`, BigQuery bloquea ambas sentencias con un error de restricción de salida (egress). ¿Cuál es la causa?',
      options: [
        {
          label: 'A',
          text: 'El publicador habilitó Data Egress Restrictions (restrictedExportConfig) en el listing o data exchange de Analytics Hub, permitiendo consultas SELECT en el sitio pero bloqueando exportaciones, copias de tablas y materialización de resultados en tablas del suscriptor.',
        },
        {
          label: 'B',
          text: 'Al ingeniero del suscriptor le falta roles/bigquery.dataEditor en el dataset origen del publicador; el publicador debe conceder dataEditor para permitir CREATE TABLE AS SELECT hacia el proyecto suscriptor.',
        },
        {
          label: 'C',
          text: 'Los linked datasets de BigQuery Analytics Hub nunca permiten CREATE TABLE AS SELECT por diseño; los suscriptores deben usar la BigQuery Storage Read API para copiar los datos.',
        },
        {
          label: 'D',
          text: 'Un perímetro de VPC Service Controls en el proyecto del suscriptor está bloqueando el acceso de lectura de BigQuery al linked dataset del publicador.',
        },
      ],
      explanation:
        'BigQuery Analytics Hub permite a los publicadores proteger datos propietarios contra exfiltración habilitando Data Egress Restrictions (`restrictedExportConfig`) en el listing o exchange. Cuando está activo, los suscriptores pueden consultar, unir y visualizar el linked dataset en el sitio (SQL SELECT, Looker), pero BigQuery bloquea cualquier extracción o copia: `EXPORT DATA`, copias de tablas, descargas masivas y materialización mediante `CREATE TABLE AS SELECT` o `INSERT INTO`, incluso si el usuario es BigQuery Admin en su proyecto.',
      examTip:
        '¿Puedes hacer SELECT y dashboards sobre un linked dataset de Analytics Hub, pero NO puedes hacer EXPORT DATA ni CTAS a una tabla local? Es Data Egress Restrictions (restrictedExportConfig) activado por el publicador.',
      distractors: {
        B: 'Hacer CTAS en un proyecto suscriptor solo requiere lectura en el origen y escritura en el destino; nunca se necesita dataEditor sobre el dataset del publicador.',
        C: 'Por defecto (sin restricciones de egress), Analytics Hub sí permite CTAS y exportaciones; además, con restrictedExportConfig activo también se restringe la extracción masiva.',
        D: 'Si VPC Service Controls bloqueara la lectura del dataset del publicador, las consultas SELECT y los dashboards de Looker también fallarían.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 5: MAINTAINING AND AUTOMATING DATA WORKLOADS (exam3-42 to exam3-50 — 9 Qs)
  // =========================================================================
  {
    id: 'exam3-42',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Slot Contention', 'Execution Graph', 'INFORMATION_SCHEMA'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/slots#monitoring_slots',
    codeSnippet: `-- Query Execution Graph Summary (Month-End Run: 19 min 14 sec total)
-- Normal duration: 12 sec
-- Stage S00..S04 Breakdown:
--   Wait:     95.1%  (18 min 17 sec)
--   Read:      1.9%  (22 sec)
--   Compute:   2.1%  (24 sec)
--   Write:     0.9%  (11 sec)

-- Current Reservation Assignment (BigQuery Enterprise Edition):
--   baseline_slots:     200
--   autoscale_max_slots: 400
--   ignore_idle_slots:  true`,
    correctAnswers: ['D'],
    en: {
      question:
        'During month-end financial close, a critical BigQuery reporting query that normally completes in 12 seconds takes 19 minutes 14 seconds. Its Query Execution Graph shows Wait time accounts for 95.1% of total elapsed time across all stages, while Read, Compute, and Write combined take less than 5%. The project runs under the Enterprise Edition reservation shown above, while two sibling analytics reservations in the same administration project have 1,200 idle slots. What is the root cause and fastest remediation?',
      options: [
        {
          label: 'A',
          text: 'The query is hitting single-worker JOIN data skew; rewrite the joins with key salting to reduce straggler wait times.',
        },
        {
          label: 'B',
          text: 'The query is scanning too many small GCS files in a BigLake table; compact the Parquet files into 256 MB chunks.',
        },
        {
          label: 'C',
          text: 'Excessive ORDER BY operations are spilling shuffle memory to disk; remove intermediate ORDER BY clauses to cut Wait time.',
        },
        {
          label: 'D',
          text: 'Severe slot contention and queuing—concurrent month-end queries have saturated the 400-slot cap while ignore_idle_slots = true blocks borrowing from sibling reservations. Inspect INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT, set ignore_idle_slots = false (and/or raise autoscale_max_slots), and stagger overlapping scheduled jobs.',
        },
      ],
      explanation:
        'In BigQuery’s Query Execution Graph, a high Wait percentage (here 95.1% across all stages with Compute at only 2.1%) means workers are waiting in queue for slots to become available—the classic signature of slot contention. Because the reservation is capped at 400 max slots and has `ignore_idle_slots = true`, it cannot borrow any of the 1,200 idle slots sitting unused in sibling reservations! Querying `INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT` confirms concurrent slot demand, and setting `ignore_idle_slots = false` (enabling idle slot sharing), raising `autoscale_max_slots`, or staggering concurrent Composer DAG schedules resolves the queuing immediately.',
      examTip:
        'Execution Graph diagnosis cheat sheet: High WAIT % (e.g., 95%) = SLOT CONTENTION (check reservations, ignore_idle_slots, JOBS_TIMELINE). High Max Compute >> Avg Compute = DATA SKEW. High WRITE/SHUFFLE = huge join/sort explosion.',
      distractors: {
        A: 'JOIN data skew manifests as a huge discrepancy between Avg Compute and Max Compute inside a Join stage, not 95% Wait time across all stages with only 2.1% Compute.',
        B: 'External/BigLake file listing delays show up in Read/input stages; here Read is only 1.9% while Wait is 95.1% under a capped reservation.',
        C: 'Shuffle spill from ORDER BY inflates Compute and Write/Shuffle durations rather than causing 95% slot-queue Wait time across all stages.',
      },
    },
    es: {
      question:
        'Durante el cierre financiero de fin de mes, una consulta crítica de BigQuery que normalmente tarda 12 segundos pasa a tardar 19 minutos y 14 segundos. Su Query Execution Graph muestra que el tiempo de Wait representa el 95,1 % del tiempo total en todas las etapas, mientras que Read, Compute y Write juntos suman menos del 5 %. El proyecto usa la reserva Enterprise Edition mostrada arriba, mientras otras dos reservas hermanas del mismo proyecto de administración tienen 1.200 slots ociosos. ¿Cuál es la causa raíz y la solución más rápida?',
      options: [
        {
          label: 'A',
          text: 'La consulta sufre data skew en un solo worker durante el JOIN; reescribe las uniones aplicando salting a las claves para reducir el tiempo de espera del worker rezagado.',
        },
        {
          label: 'B',
          text: 'La consulta escanea demasiados archivos pequeños de GCS en una tabla BigLake; compacta los archivos Parquet en bloques de 256 MB.',
        },
        {
          label: 'C',
          text: 'Las operaciones ORDER BY excesivas están volcando memoria de shuffle a disco; elimina cláusulas ORDER BY intermedias para reducir el tiempo de Wait.',
        },
        {
          label: 'D',
          text: 'Severa contención y encolado de slots: las consultas concurrentes de cierre han saturado el tope de 400 slots mientras ignore_idle_slots = true impide tomar prestados slots ociosos de reservas hermanas. Inspecciona INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT, establece ignore_idle_slots = false (y/o aumenta autoscale_max_slots) y escalona los jobs programados.',
        },
      ],
      explanation:
        'En el Query Execution Graph de BigQuery, un porcentaje de Wait altísimo (95,1 % en todas las etapas con solo 2,1 % de Compute) indica que las etapas están esperando en cola a que haya slots libres: la firma clásica de contención de slots. Como la reserva está limitada a 400 slots y tiene `ignore_idle_slots = true`, no puede aprovechar los 1.200 slots ociosos de las reservas hermanas. Revisar `INFORMATION_SCHEMA.JOBS_TIMELINE_BY_PROJECT`, activar el préstamo de slots (`ignore_idle_slots = false`), subir `autoscale_max_slots` o escalonar los DAGs concurrentes elimina la cola al instante.',
      examTip:
        'Guía rápida del Query Execution Graph: WAIT % alto (p. ej. 95 %) = CONTENCIÓN DE SLOTS (revisa reservas, ignore_idle_slots, JOBS_TIMELINE). Max Compute >> Avg Compute = DATA SKEW. WRITE/SHUFFLE alto = explosión de JOIN/ORDER BY.',
      distractors: {
        A: 'El data skew en un JOIN muestra una brecha enorme entre Avg Compute y Max Compute en la etapa Join, no un 95 % de Wait con apenas 2,1 % de Compute.',
        B: 'La sobrecarga de lectura de archivos externos aparece en Read, que aquí es solo 1,9 %, frente al 95,1 % de Wait bajo una reserva saturada.',
        C: 'El volcado de shuffle por ORDER BY dispara los tiempos de Compute y Write/Shuffle, no un 95 % de espera en cola de slots.',
      },
    },
  },

  {
    id: 'exam3-43',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.2',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['Cloud Composer', 'Airflow', 'DAG Parsing', 'OOM SIGKILL'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/composer/docs/composer-2/optimize-environment-performance',
    codeSnippet: `# dags/daily_enrichment.py (ANTI-PATTERN)
import pandas as pd
from google.cloud import bigquery
import requests

# Top-level code executed on EVERY DAG parse cycle!
bq_client = bigquery.Client()
ACTIVE_REGIONS = [r.region for r in bq_client.query("SELECT region FROM cfg.regions").result()]
API_TOKEN = requests.get("https://internal.api/token").json()["token"]

def transform_csvs():
    # Runs inside 2 GB Composer worker pod!
    df = pd.read_csv("gs://corp-raw-bucket/daily_6gb_export.csv")
    df.groupby("customer_id").sum().to_parquet("gs://corp-curated/out.parquet")`,
    correctAnswers: ['A', 'C'],
    en: {
      question:
        'A Cloud Composer 2 environment is suffering two severe operational failures: (1) newly deployed DAGs take over 4 minutes to appear in the Airflow UI with frequent "DagBag import timeout" errors, and (2) `PythonOperator` tasks running `transform_csvs()` repeatedly crash mid-execution with "Task exited with return code -9 (SIGKILL)". Reviewing `dags/daily_enrichment.py` reveals the code above. Which TWO remediations directly resolve both failures? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Remove top-level BigQuery queries, external HTTP calls, and heavy library imports from DAG module scope—moving them inside task callables (or caching configuration cleanly)—so the Airflow DAG processor parses files in milliseconds.',
        },
        {
          label: 'B',
          text: 'Increase core.min_file_process_interval to 300 seconds so the DAG processor waits longer before scanning the /dags bucket.',
        },
        {
          label: 'C',
          text: 'Offload the 6 GB pandas transformation out of Airflow worker pods into a managed data processing engine (BigQuery SQL, Dataflow, or Dataproc Serverless)—or increase worker memory—because return code -9 (SIGKILL) indicates Kubernetes OOM-killed the worker pod.',
        },
        {
          label: 'D',
          text: 'Increase scheduler.count from 2 to 6 without modifying worker memory or DAG code so schedulers parse DAGs and execute PythonOperators faster.',
        },
        {
          label: 'E',
          text: 'Wrap transform_csvs() inside a SubDagOperator with CeleryExecutor concurrency set to 1 so memory is shared sequentially.',
        },
      ],
      explanation:
        'Cloud Composer (Airflow) parses every Python file in the `/dags` folder every few seconds. Placing live BigQuery queries, HTTP API calls, and heavy `import pandas` statements at top-level module scope blocks the DAG processor, causing 4-minute parse delays and DagBag import timeouts. Second, `return code -9 (SIGKILL)` on a GKE-backed Composer 2 worker is the unmistakable signature of a Linux/Kubernetes OOMKill—loading a 6 GB CSV into pandas inside a 2 GB Airflow worker pod easily consumes 15–20 GB of RAM. Airflow is an orchestrator, not a heavy data-processing engine: offload the 6 GB transform to BigQuery, Dataflow, or Dataproc Serverless (or scale worker memory if truly small) and keep top-level DAG code lightweight.',
      examTip:
        'Composer 2 troubleshooting duo: Slow DAG parse / DagBag timeout = top-level DB/API calls or heavy imports outside task functions! Task exited with return code -9 (SIGKILL) = Worker pod OOMKilled (don’t run big pandas jobs in Airflow workers—delegate to BigQuery/Dataflow/Dataproc!).',
      distractors: {
        B: 'Raising min_file_process_interval to 300 seconds makes DAG updates appear even MORE slowly (at least 5 minutes) instead of fixing the expensive top-level parse code.',
        D: 'Schedulers do not execute PythonOperator tasks (workers do), and adding schedulers without fixing top-level queries can amplify database and API load.',
        E: 'SubDagOperator is deprecated in Airflow 2, causes worker-slot deadlocks, and still runs inside the same 2 GB worker pod that gets OOM-killed.',
      },
    },
    es: {
      question:
        'Un entorno de Cloud Composer 2 sufre dos fallos operativos graves: (1) los DAGs recién desplegados tardan más de 4 minutos en aparecer en la interfaz de Airflow con frecuentes errores "DagBag import timeout", y (2) las tareas `PythonOperator` que ejecutan `transform_csvs()` fallan repetidamente a mitad de ejecución con "Task exited with return code -9 (SIGKILL)". Al revisar `dags/daily_enrichment.py` se encuentra el código anterior. ¿Qué DOS correcciones resuelven directamente ambos fallos? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Eliminar las consultas a BigQuery, llamadas HTTP externas e importaciones pesadas del ámbito superior (top-level) del archivo DAG —moviéndolas dentro de las funciones de las tareas— para que el DAG processor parsee los archivos en milisegundos.',
        },
        {
          label: 'B',
          text: 'Aumentar core.min_file_process_interval a 300 segundos para que el DAG processor espere más tiempo antes de escanear el bucket /dags.',
        },
        {
          label: 'C',
          text: 'Delegar la transformación pandas de 6 GB fuera de los pods worker de Airflow hacia un motor gestionado de procesamiento (BigQuery SQL, Dataflow o Dataproc Serverless) —o incrementar la memoria del worker— porque el código -9 (SIGKILL) indica que Kubernetes mató el pod por OOM.',
        },
        {
          label: 'D',
          text: 'Aumentar scheduler.count de 2 a 6 sin modificar la memoria de los workers ni el código del DAG para que los schedulers parsen DAGs y ejecuten PythonOperators más rápido.',
        },
        {
          label: 'E',
          text: 'Envolver transform_csvs() dentro de un SubDagOperator con concurrencia 1 en CeleryExecutor para compartir la memoria secuencialmente.',
        },
      ],
      explanation:
        'Cloud Composer (Airflow) parsea todos los archivos Python de la carpeta `/dags` cada pocos segundos. Ejecutar consultas reales a BigQuery, llamadas HTTP e `import pandas` en el nivel superior (top-level) del módulo bloquea el DAG processor y provoca timeouts de importación. Por otro lado, `return code -9 (SIGKILL)` en un worker de Composer 2 sobre GKE es la señal clásica de un OOMKill: cargar un CSV de 6 GB en pandas dentro de un pod de 2 GB supera ampliamente la RAM disponible. Airflow debe orquestar, no procesar gigabytes en memoria: delega el procesamiento a BigQuery, Dataflow o Dataproc Serverless y mantén el código top-level ultraligero.',
      examTip:
        'Dúo de troubleshooting en Composer 2: Parseo lento / DagBag timeout = llamadas a BD/API o imports pesados a nivel top-level del DAG. Return code -9 (SIGKILL) = Pod worker OOMKilled (no proceses pandas pesados en Airflow: delega a BigQuery/Dataflow/Dataproc).',
      distractors: {
        B: 'Subir min_file_process_interval a 300 segundos retrasa aún más la detección de nuevos DAGs (mínimo 5 minutos) sin arreglar el código pesado del parseo.',
        D: 'Los schedulers no ejecutan tareas PythonOperator (lo hacen los workers), y añadir schedulers con llamadas top-level empeora la presión sobre la BD y APIs.',
        E: 'SubDagOperator está obsoleto en Airflow 2, provoca bloqueos (deadlocks) de slots y sigue ejecutándose en el mismo pod de 2 GB que sufre OOMKill.',
      },
    },
  },

  {
    id: 'exam3-44',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Composer', 'Airflow', 'Idempotency', 'Backfill'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/composer/docs/how-to/using/writing-dags',
    codeSnippet: `from datetime import datetime
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

# Buggy DAG task definition:
run_date_nodash = datetime.utcnow().strftime("%Y%m%d")
run_date_iso    = datetime.utcnow().strftime("%Y-%m-%d")

aggregate_daily_orders = BigQueryInsertJobOperator(
    task_id="aggregate_daily_orders",
    configuration={
        "query": {
            "query": f"SELECT * FROM raw.orders WHERE DATE(order_ts) = '{run_date_iso}'",
            "useLegacySql": False,
            "destinationTable": {
                "projectId": "prod-dw",
                "datasetId": "mart",
                "tableId": f"orders_daily\${run_date_nodash}",
            },
            "writeDisposition": "WRITE_TRUNCATE",
        }
    },
)`,
    correctAnswers: ['B'],
    en: {
      question:
        'Following a 5-day upstream API outage, an engineer runs `airflow dags backfill -s 2026-04-01 -e 2026-04-05 daily_orders_dag` in Cloud Composer on April 6, 2026. All 5 backfilled DAG runs finish with green SUCCESS states in Airflow. Yet when analysts inspect BigQuery table `mart.orders_daily`, partitions `20260401` through `20260404` are completely empty, while partition `20260406` was overwritten 5 consecutive times! Reviewing the task code above, how should you fix this DAG so both scheduled runs and historical backfills are strictly idempotent?',
      options: [
        {
          label: 'A',
          text: 'Change writeDisposition from WRITE_TRUNCATE to WRITE_APPEND so historical backfill runs do not overwrite existing partition data.',
        },
        {
          label: 'B',
          text: 'Replace datetime.utcnow() with Airflow’s Jinja template macros (`{{ ds }}` in the SQL WHERE predicate and `orders_daily${{ ds_nodash }}` in destinationTable.tableId) so each run processes and writes strictly to its own logical execution date partition.',
        },
        {
          label: 'C',
          text: 'Set catchup=False and max_active_runs=1 on the DAG object so Airflow serializes partition writes without backfill collisions.',
        },
        {
          label: 'D',
          text: 'Set query.priority to "INTERACTIVE" instead of "BATCH" so BigQuery commits each partition decorator sequentially before the next Airflow task starts.',
        },
      ],
      explanation:
        'Using Python’s `datetime.utcnow()` evaluates the current wall-clock time at DAG parse time (April 6) instead of each DAG run’s logical execution date. Consequently, all 5 backfill runs for April 1–5 queried and truncated partition `20260406` five times while leaving historical partitions untouched! Using Airflow’s templated execution macros (`{{ ds }}` for YYYY-MM-DD and `{{ ds_nodash }}` for YYYYMMDD in the BigQuery partition decorator `orders_daily${{ ds_nodash }}`) combined with `WRITE_TRUNCATE` ensures every run—whether scheduled, retried, or backfilled—is 100% deterministic and idempotent for its exact logical date.',
      examTip:
        'NEVER use datetime.now() or datetime.utcnow() in Airflow DAGs! Always use Airflow Jinja macros ({{ ds }}, {{ ds_nodash }}, {{ data_interval_start }}) + BigQuery partition decorators (table${{ ds_nodash }}) with WRITE_TRUNCATE for idempotent backfills.',
      distractors: {
        A: 'Changing to WRITE_APPEND with datetime.utcnow() would simply append 5 duplicate copies of April 6 data into partition 20260406 while still leaving April 1–5 empty—breaking idempotency even further.',
        C: 'catchup=False only disables automatic scheduler catchup for missed intervals; it does not fix datetime.utcnow() during manual backfills or late retries.',
        D: 'BigQueryInsertJobOperator defaults to INTERACTIVE priority and waits for completion; the bug is hardcoded wall-clock dates, not BigQuery job priority.',
      },
    },
    es: {
      question:
        'Tras una caída de 5 días en una API de origen, un ingeniero ejecuta `airflow dags backfill -s 2026-04-01 -e 2026-04-05 daily_orders_dag` en Cloud Composer el 6 de abril de 2026. Las 5 ejecuciones de backfill terminan en estado SUCCESS en Airflow. Sin embargo, al revisar la tabla de BigQuery `mart.orders_daily`, las particiones `20260401` a `20260404` siguen vacías, mientras que la partición `20260406` se sobrescribió 5 veces seguidas. Viendo el código anterior, ¿cómo debes corregir este DAG para que tanto ejecuciones programadas como backfills históricos sean estrictamente idempotentes?',
      options: [
        {
          label: 'A',
          text: 'Cambiar writeDisposition de WRITE_TRUNCATE a WRITE_APPEND para que los backfills históricos no sobrescriban particiones existentes.',
        },
        {
          label: 'B',
          text: 'Reemplazar datetime.utcnow() por las macros Jinja de Airflow (`{{ ds }}` en el filtro WHERE de SQL y `orders_daily${{ ds_nodash }}` en destinationTable.tableId) para que cada ejecución lea y escriba estrictamente en la partición de su fecha lógica.',
        },
        {
          label: 'C',
          text: 'Establecer catchup=False y max_active_runs=1 en el DAG para que Airflow serialice las escrituras sin colisiones de backfill.',
        },
        {
          label: 'D',
          text: 'Cambiar query.priority a "INTERACTIVE" en lugar de "BATCH" para que BigQuery confirme cada decorador de partición secuencialmente antes de iniciar la siguiente tarea.',
        },
      ],
      explanation:
        'Usar `datetime.utcnow()` en Python evalúa la hora real del reloj al parsear el DAG (6 de abril) en lugar de la fecha lógica (logical_date) de cada ejecución. Por eso los 5 backfills del 1 al 5 de abril consultaron y truncaron la partición `20260406` cinco veces, dejando vacías las particiones históricas. Usar las macros Jinja de Airflow (`{{ ds }}` para YYYY-MM-DD y `{{ ds_nodash }}` para YYYYMMDD en el decorador de partición `orders_daily${{ ds_nodash }}`) junto con `WRITE_TRUNCATE` garantiza determinismo e idempotencia total en ejecuciones normales, reintentos y backfills.',
      examTip:
        '¡NUNCA uses datetime.now() ni datetime.utcnow() en DAGs de Airflow! Usa siempre macros Jinja ({{ ds }}, {{ ds_nodash }}, {{ data_interval_start }}) + decoradores de partición (tabla${{ ds_nodash }}) con WRITE_TRUNCATE.',
      distractors: {
        A: 'Cambiar a WRITE_APPEND manteniendo datetime.utcnow() duplicaría 5 veces los datos del 6 de abril dentro de la partición 20260406 y dejaría vacías las fechas históricas, rompiendo la idempotencia.',
        C: 'catchup=False solo desactiva la recuperación automática de intervalos perdidos; no corrige datetime.utcnow() en backfills manuales ni en reintentos tardíos.',
        D: 'BigQueryInsertJobOperator ya usa prioridad INTERACTIVE por defecto y espera a que el job finalice; el fallo está en usar la fecha del reloj en lugar de la fecha lógica.',
      },
    },
  },

  {
    id: 'exam3-45',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Editions', 'Autoscaling Slots', 'FinOps', 'On-Demand'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/slots-autoscaling-intro',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'To reduce analytics spend, a FinOps lead switched a BI project from BigQuery On-Demand ($6.25/TiB) to BigQuery Standard Edition autoscaling (`baseline = 0`, `autoscale_max_slots = 500`). Unexpectedly, the monthly BigQuery compute bill INCREASED by 40%. Analysis of `INFORMATION_SCHEMA.JOBS` reveals the project runs ~18,000 tiny ad-hoc queries per day—each scanning only 40 MB and completing in 1.5 seconds—spaced 3 to 5 seconds apart throughout business hours. Why did Standard Edition autoscaling cost more than On-Demand?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Standard Edition bills both autoscaled slot-hours AND the $6.25/TiB On-Demand byte-scan fee simultaneously.',
        },
        {
          label: 'B',
          text: 'Setting baseline = 0 forces BigQuery to bill every autoscaled burst at the higher Enterprise Plus Edition per-slot-hour rate.',
        },
        {
          label: 'C',
          text: 'BigQuery Editions autoscale slots in 50-slot increments with a 60-second minimum billing duration per scale-up event; frequent spiky 1.5-second queries repeatedly trigger 50-slot scale-ups billed for a full minute, costing more than On-Demand when total bytes scanned per day are tiny.',
        },
        {
          label: 'D',
          text: 'BigQuery Standard Edition disables the 24-hour query result cache and partition pruning, causing every 40 MB query to scan full tables.',
        },
      ],
      explanation:
        'BigQuery Editions autoscaling scales up in increments of 50 slots and enforces a 60-second minimum billing duration every time slots scale up. When a workload consists of thousands of ultra-short (1–2 second), tiny-scan (40 MB) queries spaced continuously throughout the day, the autoscaler keeps 50+ slots billed nearly nonstop across business hours—even though total daily bytes scanned (~720 GB/day) would cost under $5/day on On-Demand ($6.25/TiB)! Moving low-byte, spiky workloads back to On-Demand (while reserving Editions for high-TB-scan, compute-heavy workloads) immediately eliminates the 40% cost overrun.',
      examTip:
        'Know the BigQuery Editions autoscaling billing mechanics: 50-slot increments + 60-second minimum billing per scale-up! Low-TB spiky workloads often stay cheaper on On-Demand ($6.25/TiB), while high-TB steady/heavy workloads win big on Editions.',
      distractors: {
        A: 'BigQuery Editions replace per-TiB On-Demand compute charges completely with slot-hour billing; you are never charged both for the same query.',
        B: 'Setting baseline = 0 in Standard Edition still bills strictly at the Standard Edition slot-hour rate, not Enterprise Plus.',
        D: 'Query result caching and partition pruning work identically in Standard Edition and On-Demand.',
      },
    },
    es: {
      question:
        'Para reducir el gasto en analítica, un responsable de FinOps migró un proyecto de BI desde BigQuery On-Demand (6,25 USD/TiB) a autoescalado de BigQuery Standard Edition (`baseline = 0`, `autoscale_max_slots = 500`). Inesperadamente, la factura mensual de cómputo en BigQuery AUMENTÓ un 40 %. El análisis de `INFORMATION_SCHEMA.JOBS` muestra que el proyecto ejecuta ~18.000 consultas diminutas al día —cada una escaneando solo 40 MB y durando 1,5 segundos— espaciadas cada pocos segundos durante la jornada laboral. ¿Por qué salió más caro el autoescalado de Standard Edition que On-Demand?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Standard Edition factura simultáneamente tanto las horas-slot autoescaladas como la tarifa On-Demand de 6,25 USD/TiB escaneado.',
        },
        {
          label: 'B',
          text: 'Configurar baseline = 0 obliga a BigQuery a cobrar cada ráfaga autoescalada a la tarifa más alta de Enterprise Plus Edition.',
        },
        {
          label: 'C',
          text: 'BigQuery Editions autoescala slots en incrementos de 50 slots con una facturación mínima de 60 segundos por cada evento de escalado; consultas muy cortas y frecuentes de 1,5 segundos disparan continuamente escalados de 50 slots cobrados por un minuto completo, costando más que On-Demand cuando el volumen total escaneado es pequeño.',
        },
        {
          label: 'D',
          text: 'BigQuery Standard Edition deshabilita la caché de resultados de 24 horas y el partition pruning, haciendo que cada consulta de 40 MB escanee tablas completas.',
        },
      ],
      explanation:
        'El autoescalado de BigQuery Editions escala en bloques de 50 slots con un tiempo mínimo facturable de 60 segundos por cada subida. Si una carga consiste en miles de consultas diminutas de 1,5 segundos y 40 MB repartidas constantemente durante el día, el autoescalador mantiene 50+ slots facturándose de forma casi continua, mientras que los ~720 GB totales escaneados al día habrían costado menos de 5 USD diarios en On-Demand (6,25 USD/TiB). Mantener cargas cortas y de pocos terabytes en On-Demand y reservar Editions para cargas de alto volumen escaneado optimiza los costes.',
      examTip:
        'Domina las reglas de facturación de autoescalado en BigQuery Editions: incrementos de 50 slots + mínimo de 60 segundos por escalado. Cargas con picos breves y pocos TB suelen ser más baratas en On-Demand; cargas pesadas de muchos TB ganan con Editions.',
      distractors: {
        A: 'BigQuery Editions sustituye por completo el cobro por TiB escaneado por cobro por horas-slot; nunca se cobran ambos conceptos por la misma consulta.',
        B: 'Configurar baseline = 0 en Standard Edition sigue facturando estrictamente a la tarifa de Standard Edition, no de Enterprise Plus.',
        D: 'Tanto la caché de resultados de 24 horas como el partition pruning funcionan exactamente igual en Standard Edition que en On-Demand.',
      },
    },
  },

  {
    id: 'exam3-46',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Autoscaling', 'Tablet Rebalancing', 'Latency'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/autoscaling',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'During an unexpected promotional flash sale, a 4-node Cloud Bigtable cluster’s CPU jumps to 85%. Bigtable Autoscaling (configured with a 75% CPU target) adds 4 new nodes to reach 8 nodes. However, immediately after the new nodes join, p99 read latency spikes from 8 ms to 180 ms and remains elevated for roughly 18 minutes before finally settling back to 7 ms. What caused the temporary 18-minute latency spike and how should you prevent it for future planned sales?',
      options: [
        {
          label: 'A',
          text: 'Cloud Bigtable takes up to ~20 minutes to rebalance tablets across newly added nodes, temporarily invalidating node caches and adding load to already-saturated nodes. Pre-scale nodes at least 20–30 minutes before known events and lower the autoscaling CPU target (e.g., to 50–55%) so scaling triggers with ample headroom.',
        },
        {
          label: 'B',
          text: 'SSD-backed Bigtable nodes require full Colossus disk replication when scaling out; switch to HDD storage so new nodes mount tablets instantaneously.',
        },
        {
          label: 'C',
          text: 'The default App Profile pinned all client connections to the original 4 nodes; delete and recreate the App Profile with single-cluster routing after every scale-up event.',
        },
        {
          label: 'D',
          text: 'Adding more than 2 nodes at once triggers mandatory major compactions across all column families; disable Bigtable Autoscaling and enable Bigtable Change Streams instead.',
        },
      ],
      explanation:
        'Although Cloud Bigtable separates compute (nodes) from storage (Colossus), redistributing tablet ownership and warming in-memory caches across newly added nodes takes up to ~20 minutes. When autoscaling is triggered too late (at 75–85% CPU), the original 4 nodes are already saturated while also handling tablet rebalancing overhead, causing p99 latency to spike sharply until rebalancing completes. Best practice is to pre-scale manually at least 20–30 minutes ahead of predictable spikes (like flash sales) and configure a conservative autoscaling CPU target (e.g., 50–55%) for organic surges.',
      examTip:
        'Bigtable scaling golden rule: Expect up to ~20 minutes for tablet rebalancing after adding nodes! Always pre-scale 20–30 min before planned traffic surges, and keep autoscaling CPU targets conservative (e.g., <=55–60% for latency-sensitive workloads).',
      distractors: {
        B: 'Bigtable stores data in Colossus (not local node disks), so no disk copy occurs—and HDD storage has drastically worse random read latency than SSD.',
        C: 'Bigtable clients route dynamically via metadata lookup without recreating App Profiles; single-cluster vs multi-cluster routing does not accelerate intra-cluster tablet rebalancing.',
        D: 'Change Streams capture mutations for downstream pipelines (e.g., Dataflow) and add extra read/write overhead rather than improving scaling latency.',
      },
    },
    es: {
      question:
        'Durante una venta flash promocional, la CPU de un clúster de Cloud Bigtable de 4 nodos salta al 85 %. Bigtable Autoscaling (configurado con un objetivo de CPU del 75 %) añade 4 nodos nuevos hasta llegar a 8. Sin embargo, justo tras unirse los nuevos nodos, la latencia de lectura p99 se dispara de 8 ms a 180 ms y permanece alta unos 18 minutos antes de estabilizarse finalmente en 7 ms. ¿Qué causó ese pico temporal de 18 minutos y cómo debes evitarlo en futuras campañas planificadas?',
      options: [
        {
          label: 'A',
          text: 'Cloud Bigtable tarda hasta ~20 minutos en rebalancear las tablets hacia los nodos recién añadidos, invalidando temporalmente cachés y añadiendo carga sobre nodos ya saturados. Pre-escala los nodos al menos 20–30 minutos antes de eventos conocidos y baja el objetivo de CPU del autoescalado (p. ej., a 50–55 %) para disparar el escalado con margen suficiente.',
        },
        {
          label: 'B',
          text: 'Los nodos Bigtable con SSD requieren replicación completa de disco en Colossus al escalar; cambia a almacenamiento HDD para que los nuevos nodos monten las tablets al instante.',
        },
        {
          label: 'C',
          text: 'El App Profile por defecto fijó todas las conexiones cliente en los 4 nodos originales; borra y recrea el App Profile con single-cluster routing tras cada escalado.',
        },
        {
          label: 'D',
          text: 'Añadir más de 2 nodos a la vez fuerza compactaciones mayores obligatorias en todas las column families; desactiva Bigtable Autoscaling y habilita Bigtable Change Streams.',
        },
      ],
      explanation:
        'Aunque Cloud Bigtable separa el cómputo (nodos) del almacenamiento (Colossus), redistribuir la propiedad de las tablets y calentar las cachés en memoria de los nodos recién añadidos tarda hasta ~20 minutos. Cuando el autoescalado se dispara demasiado tarde (al 75–85 % de CPU), los 4 nodos originales ya están saturados mientras soportan la sobrecarga del rebalanceo, disparando la latencia p99. La buena práctica es pre-escalar manualmente 20–30 minutos antes de picos previsibles y mantener un objetivo de CPU más bajo (50–55 %) para picos inesperados.',
      examTip:
        'Regla de oro de escalado en Bigtable: ¡Cuenta con hasta ~20 minutos para el rebalanceo de tablets tras añadir nodos! Pre-escala 20–30 min antes de eventos conocidos y configura objetivos de CPU conservadores en autoscaling (<=55–60 % para baja latencia).',
      distractors: {
        B: 'Bigtable almacena los datos en Colossus (no en discos locales del nodo), así que no hay copia física de disco, y HDD ofrece latencias de lectura aleatoria mucho peores que SSD.',
        C: 'Los clientes de Bigtable enrutan dinámicamente sin recrear App Profiles, y el enrutamiento single-cluster no acelera el rebalanceo interno de tablets.',
        D: 'Change Streams captura mutaciones para pipelines posteriores (como Dataflow) y añade carga extra en lugar de acelerar el escalado.',
      },
    },
  },

  {
    id: 'exam3-47',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Build', 'Dataflow', 'IAM', 'serviceAccountUser'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/concepts/security-and-permissions#specify_a_user-managed_controller_service_account',
    codeSnippet: `# Cloud Build step running as cicd-deployer@prod-data.iam.gserviceaccount.com:
gcloud dataflow flex-template run "orders-stream-v4" \\
  --template-file-gcs-location="gs://prod-templates/orders_v4.json" \\
  --region="us-central1" \\
  --service-account-email="dataflow-worker@prod-data.iam.gserviceaccount.com"

# Failure output:
# ERROR: (gcloud.dataflow.flex-template.run) PERMISSION_DENIED:
# The user does not have permission to act as service account
# dataflow-worker@prod-data.iam.gserviceaccount.com`,
    correctAnswers: ['D'],
    en: {
      question:
        'Your CI/CD pipeline runs in Cloud Build using a dedicated deployer service account (`cicd-deployer@prod-data.iam.gserviceaccount.com`) that already has `roles/dataflow.developer` and `roles/storage.objectViewer` on the project. When Cloud Build executes the `gcloud dataflow flex-template run` command above—attaching a least-privilege custom worker service account (`dataflow-worker@prod-data.iam.gserviceaccount.com`)—deployment fails with the PERMISSION_DENIED error shown. Which least-privilege IAM change resolves this error?',
      options: [
        {
          label: 'A',
          text: 'Grant roles/dataflow.worker to cicd-deployer@prod-data.iam.gserviceaccount.com at the project level.',
        },
        {
          label: 'B',
          text: 'Grant roles/dataflow.admin to dataflow-worker@prod-data.iam.gserviceaccount.com at the project level.',
        },
        {
          label: 'C',
          text: 'Grant roles/iam.serviceAccountTokenCreator to dataflow-worker@prod-data.iam.gserviceaccount.com on the cicd-deployer service account.',
        },
        {
          label: 'D',
          text: 'Grant roles/iam.serviceAccountUser to cicd-deployer@prod-data.iam.gserviceaccount.com on the dataflow-worker@prod-data.iam.gserviceaccount.com service account resource.',
        },
      ],
      explanation:
        'Whenever a principal (human user or CI/CD service account like `cicd-deployer`) launches a Google Cloud resource (Dataflow job, Compute Engine VM, Dataproc cluster, Cloud Run service) attached to a custom service account (`dataflow-worker`), IAM checks whether the caller holds `iam.serviceAccounts.actAs` on that target service account. Granting `roles/iam.serviceAccountUser` to `cicd-deployer` scoped specifically to the `dataflow-worker` service account resource (not project-wide) satisfies the check following strict least-privilege principles.',
      examTip:
        'Classic GCP IAM exam trap: "does not have permission to act as service account X" ALWAYS means the CALLER/DEPLOYER needs `roles/iam.serviceAccountUser` (iam.serviceAccounts.actAs) ON target service account X!',
      distractors: {
        A: 'roles/dataflow.worker belongs on the Dataflow worker service account (dataflow-worker), not the CI/CD deployer, and does not grant iam.serviceAccounts.actAs.',
        B: 'roles/dataflow.admin is overprivileged and applied to the wrong principal—the deployer is the identity lacking permission to act as the worker SA.',
        C: 'This grants the wrong role in the reverse direction: cicd-deployer needs actAs (serviceAccountUser) on dataflow-worker, not TokenCreator the other way around.',
      },
    },
    es: {
      question:
        'Tu pipeline de CI/CD se ejecuta en Cloud Build usando una cuenta de servicio dedicada (`cicd-deployer@prod-data.iam.gserviceaccount.com`) que ya tiene `roles/dataflow.developer` y `roles/storage.objectViewer` en el proyecto. Cuando Cloud Build ejecuta el comando `gcloud dataflow flex-template run` mostrado arriba —adjuntando una cuenta de servicio worker personalizada (`dataflow-worker@prod-data.iam.gserviceaccount.com`)— el despliegue falla con el error PERMISSION_DENIED indicado. ¿Qué cambio de IAM de mínimo privilegio resuelve el error?',
      options: [
        {
          label: 'A',
          text: 'Conceder roles/dataflow.worker a cicd-deployer@prod-data.iam.gserviceaccount.com a nivel de proyecto.',
        },
        {
          label: 'B',
          text: 'Conceder roles/dataflow.admin a dataflow-worker@prod-data.iam.gserviceaccount.com a nivel de proyecto.',
        },
        {
          label: 'C',
          text: 'Conceder roles/iam.serviceAccountTokenCreator a dataflow-worker@prod-data.iam.gserviceaccount.com sobre la cuenta cicd-deployer.',
        },
        {
          label: 'D',
          text: 'Conceder roles/iam.serviceAccountUser a cicd-deployer@prod-data.iam.gserviceaccount.com sobre el recurso de la cuenta de servicio dataflow-worker@prod-data.iam.gserviceaccount.com.',
        },
      ],
      explanation:
        'Siempre que una identidad (usuario o cuenta CI/CD como `cicd-deployer`) despliega un recurso de GCP (job de Dataflow, VM, clúster de Dataproc) adjuntándole una cuenta de servicio personalizada (`dataflow-worker`), IAM verifica el permiso `iam.serviceAccounts.actAs` sobre la cuenta destino. Conceder `roles/iam.serviceAccountUser` a `cicd-deployer` acotado específicamente al recurso `dataflow-worker` (en lugar de todo el proyecto) resuelve el error respetando el principio de mínimo privilegio.',
      examTip:
        'Trampa clásica de IAM en el examen GCP: "does not have permission to act as service account X" significa SIEMPRE que quien despliega necesita `roles/iam.serviceAccountUser` (iam.serviceAccounts.actAs) SOBRE la cuenta de servicio destino X.',
      distractors: {
        A: 'roles/dataflow.worker corresponde a la cuenta de los workers (dataflow-worker), no al desplegador CI/CD, y tampoco incluye iam.serviceAccounts.actAs.',
        B: 'roles/dataflow.admin es excesivo y está asignado a la identidad equivocada: quien carece del permiso actAs es el desplegador.',
        C: 'Concede un rol distinto en la dirección inversa: cicd-deployer necesita serviceAccountUser (actAs) sobre dataflow-worker, no TokenCreator al revés.',
      },
    },
  },

  {
    id: 'exam3-48',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Scheduled Deletion', 'max-idle', 'max-age'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scheduled-deletion',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A data scientist provisioned a 20-node Dataproc cluster with `--optional-components=JUPYTER` and `--max-idle=10m` for a 2-hour Spark exploration session. Three days later, FinOps discovers the cluster is still active and billing continuously even though zero new jobs were submitted via the Dataproc Jobs API for 72 hours. Why did `--max-idle=10m` fail to delete the cluster, and what guardrail prevents runaway cluster spend?',
      options: [
        {
          label: 'A',
          text: 'The --max-idle flag only works on single-node Dataproc clusters; convert the cluster to single-node mode or run a cron job to delete multi-node clusters.',
        },
        {
          label: 'B',
          text: 'Dataproc’s --max-idle timer only starts after all active Dataproc jobs and YARN applications complete—an open Jupyter PySpark kernel leaves a persistent YARN session running, keeping the cluster non-idle indefinitely. Pair --max-idle with --max-age (e.g., --max-age=4h) as a hard upper-bound TTL (or use Dataproc Serverless for interactive notebooks).',
        },
        {
          label: 'C',
          text: 'Replace --max-idle=10m with a Dataproc Autoscaling policy setting minInstances=0 so Compute Engine terminates all master and primary worker VMs when idle.',
        },
        {
          label: 'D',
          text: 'Scheduled deletion via --max-idle requires deploying a Cloud Scheduler job that polls the Dataproc API; without Cloud Scheduler, the flag is ignored.',
        },
      ],
      explanation:
        'Dataproc’s `--max-idle` timer tracks whether the cluster has zero running Dataproc jobs (or active YARN sessions when notebooks/interactive kernels hold open SparkContexts). An unclosed Jupyter PySpark notebook kernel keeps a live YARN application running continuously, so the idle timer never triggers (and in general, `--max-idle` alone cannot guard against a stuck or lingering job). Combining `--max-idle` with `--max-age` (e.g., `--max-age=4h`) enforces a hard maximum cluster lifetime regardless of job state—or better yet, run exploratory notebooks on Dataproc Serverless / Vertex AI Workbench so there is no persistent cluster to forget.',
      examTip:
        'Dataproc FinOps exam favorite: `--max-idle` waits for ALL jobs/sessions to finish (a lingering Jupyter kernel or stuck YARN job keeps it alive forever!). Always pair `--max-idle` with `--max-age` (hard TTL) for guaranteed cleanup.',
      distractors: {
        A: '--max-idle works on standard, single-node, and high-availability Dataproc clusters alike; the culprit here is a lingering active Spark/YARN session.',
        C: 'Dataproc Autoscaling only scales SECONDARY (preemptible/spot) workers down to 0—master nodes and primary workers (minimum 2 in standard mode) remain running and billing.',
        D: 'Dataproc Scheduled Deletion (`--max-idle`, `--max-age`, `--expiration-time`) is natively managed by the Dataproc control plane and requires no Cloud Scheduler job.',
      },
    },
    es: {
      question:
        'Un científico de datos aprovisionó un clúster de Dataproc de 20 nodos con `--optional-components=JUPYTER` y `--max-idle=10m` para una sesión de exploración con Spark de 2 horas. Tres días después, FinOps descubre que el clúster sigue activo y facturando continuamente aunque no se envió ningún job nuevo por la API de Dataproc Jobs en 72 horas. ¿Por qué `--max-idle=10m` no eliminó el clúster y qué salvaguarda evita este gasto descontrolado?',
      options: [
        {
          label: 'A',
          text: 'El flag --max-idle solo funciona en clústeres Dataproc de un solo nodo; usa modo single-node o un cron externo para borrar clústeres multinodo.',
        },
        {
          label: 'B',
          text: 'El temporizador --max-idle de Dataproc solo empieza a contar cuando finalizan todos los jobs activos y aplicaciones YARN; un kernel PySpark abierto en Jupyter mantiene una sesión YARN activa impidiendo el estado idle indefinidamente. Combina --max-idle con --max-age (p. ej., --max-age=4h) como TTL límite estricto (o usa Dataproc Serverless para notebooks interactivos).',
        },
        {
          label: 'C',
          text: 'Reemplaza --max-idle=10m por una política de Dataproc Autoscaling con minInstances=0 para que Compute Engine apague todos los nodos master y primary workers al quedar ociosos.',
        },
        {
          label: 'D',
          text: 'El borrado programado con --max-idle requiere desplegar un job de Cloud Scheduler que consulte la API de Dataproc; sin Cloud Scheduler el flag se ignora.',
        },
      ],
      explanation:
        'El temporizador `--max-idle` de Dataproc solo cuenta cuando no hay jobs ni sesiones YARN activas en el clúster. Un kernel PySpark abierto en un notebook de Jupyter mantiene viva una aplicación YARN de forma indefinida, impidiendo que el clúster se considere ocioso (al igual que un job colgado). Combinar `--max-idle` con `--max-age` (p. ej., `--max-age=4h`) garantiza un tiempo de vida máximo estricto independientemente del estado de los jobs; o mejor aún, ejecutar sesiones interactivas sobre Dataproc Serverless.',
      examTip:
        'Clásico de FinOps en Dataproc: `--max-idle` espera a que terminen TODOS los jobs/sesiones (¡un kernel Jupyter abierto o un job colgado lo mantiene vivo para siempre!). Combina siempre `--max-idle` con `--max-age` (TTL duro).',
      distractors: {
        A: '--max-idle funciona en clústeres estándar, single-node y alta disponibilidad; la causa es una sesión Spark/YARN aún abierta.',
        C: 'Dataproc Autoscaling solo puede escalar a 0 los workers SECUNDARIOS; los nodos master y los primary workers siguen encendidos y facturando.',
        D: 'Dataproc Scheduled Deletion (`--max-idle`, `--max-age`, `--expiration-time`) está gestionado nativamente por Dataproc sin necesidad de Cloud Scheduler.',
      },
    },
  },

  {
    id: 'exam3-49',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['Disaster Recovery', 'Cloud Bigtable', 'Dataflow', 'Multi-Region'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/replication-overview',
    codeSnippet: null,
    correctAnswers: ['C', 'E'],
    en: {
      question:
        'A global payment processor operates a real-time fraud scoring pipeline (`Pub/Sub -> Dataflow -> Cloud Bigtable`) handling 50,000 TPS with sub-15 ms feature lookups. Regulatory compliance mandates an active-active multi-region disaster recovery architecture capable of surviving a complete Google Cloud region outage with an RTO of less than 5 minutes and near-zero RPO. Which TWO architectural measures are required? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Schedule daily Cloud Bigtable Backups exported to a multi-region Cloud Storage bucket and script automated restore into a standby region upon outage detection.',
        },
        {
          label: 'B',
          text: 'Run a single Dataflow streaming job using a Regional Endpoint with Multi-Zone Worker Placement so workers automatically migrate to another region during a regional outage.',
        },
        {
          label: 'C',
          text: 'Configure Cloud Bigtable Multi-Cluster Replication with clusters in at least two separate regions and route application traffic through an App Profile configured for multi-cluster routing so reads and writes fail over automatically across regions.',
        },
        {
          label: 'D',
          text: 'Replace Cloud Bigtable with Cloud SQL Regional High Availability to gain synchronous cross-region failover with zero RPO at 50,000 TPS.',
        },
        {
          label: 'E',
          text: 'Deploy mirrored active-active Dataflow streaming pipelines in both regions (reading from separate regional subscriptions/topics with global ingestion failover) so stream processing continues without waiting for cold job startup if one region fails.',
        },
      ],
      explanation:
        'Meeting RTO < 5 minutes and near-zero RPO across a full region failure requires eliminating single-region dependencies at both the storage and stream-processing tiers. At the storage layer, Cloud Bigtable Multi-Cluster Replication across two regions with a multi-cluster routing App Profile continuously replicates feature writes asynchronously (seconds of RPO) and automatically routes traffic to the healthy region within seconds if one region fails. At the compute layer, Dataflow is a regional service—running mirrored active-active Dataflow streaming jobs in both regions (with regional Pub/Sub failover/replication) ensures scoring continues immediately without waiting for cold worker provisioning or manual pipeline redeployment.',
      examTip:
        'Multi-zone ≠ Multi-region! Dataflow and Cloud SQL HA are regional (protecting against ZONE failures only). For RTO < 5 min across a full REGION outage: use Bigtable Multi-Cluster Replication (multi-cluster routing) + mirrored active-active Dataflow pipelines in two regions.',
      distractors: {
        A: 'Restoring a multi-terabyte Bigtable backup into a new cluster takes far longer than 5 minutes and loses up to 24 hours of data (violating both RTO and RPO).',
        B: 'Multi-zone worker placement only protects against a single ZONE outage inside one region; a regional outage takes down the entire Dataflow regional endpoint and job.',
        D: 'Cloud SQL Regional HA is multi-zone within a single region (not multi-region active-active) and is ill-suited for 50,000 TPS wide-column key-value feature serving.',
      },
    },
    es: {
      question:
        'Un procesador global de pagos opera un pipeline de scoring de fraude en tiempo real (`Pub/Sub -> Dataflow -> Cloud Bigtable`) a 50.000 TPS con lecturas de features por debajo de 15 ms. El cumplimiento regulatorio exige una arquitectura de recuperación ante desastres (DR) activo-activo multirregión capaz de sobrevivir a la caída completa de una región de Google Cloud con un RTO inferior a 5 minutos y RPO cercano a cero. ¿Qué DOS medidas arquitectónicas son necesarias? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Programar backups diarios de Cloud Bigtable copiados a un bucket multirregión de Cloud Storage y automatizar la restauración en una región de respaldo al detectar una caída.',
        },
        {
          label: 'B',
          text: 'Ejecutar un único job de Dataflow en streaming usando un Regional Endpoint con Multi-Zone Worker Placement para que los workers migren automáticamente a otra región durante una caída regional.',
        },
        {
          label: 'C',
          text: 'Configurar Cloud Bigtable Multi-Cluster Replication con clústeres en al menos dos regiones distintas y enrutar el tráfico mediante un App Profile con multi-cluster routing para que lecturas y escrituras conmuten automáticamente entre regiones.',
        },
        {
          label: 'D',
          text: 'Reemplazar Cloud Bigtable por Cloud SQL Regional High Availability para obtener failover síncrono entre regiones con RPO cero a 50.000 TPS.',
        },
        {
          label: 'E',
          text: 'Desplegar pipelines de Dataflow en streaming espejados activo-activo en ambas regiones (leyendo de suscripciones/tópicos regionales independientes con failover global de ingesta) para que el procesamiento continúe sin esperar arranques en frío si cae una región.',
        },
      ],
      explanation:
        'Cumplir un RTO < 5 minutos y RPO casi cero ante la caída total de una región exige eliminar puntos únicos de fallo regional tanto en almacenamiento como en procesamiento. En almacenamiento, Cloud Bigtable Multi-Cluster Replication entre dos regiones con un App Profile de multi-cluster routing replica escrituras continuamente y redirige tráfico automáticamente a la región sana en segundos. En cómputo, Dataflow es un servicio regional: mantener pipelines de Dataflow activo-activo espejados en ambas regiones garantiza continuidad inmediata sin esperar aprovisionamiento de workers ni redespliegues manuales.',
      examTip:
        '¡Multizona ≠ Multirregión! Dataflow y Cloud SQL HA son regionales (solo protegen contra caídas de ZONA). Para RTO < 5 min ante caída de REGIÓN completa: Bigtable Multi-Cluster Replication (multi-cluster routing) + pipelines Dataflow activo-activo en dos regiones.',
      distractors: {
        A: 'Restaurar un backup diario de Bigtable tarda mucho más de 5 minutos y pierde hasta 24 horas de datos, incumpliendo tanto el RTO como el RPO.',
        B: 'Multi-zone worker placement solo protege frente al fallo de una ZONA dentro de la misma región; si cae la región entera, el endpoint regional y el job de Dataflow caen con ella.',
        D: 'Cloud SQL Regional HA es multizona dentro de una única región (no activo-activo multirregión) y no está diseñado para 50.000 TPS de lecturas clave-valor de baja latencia.',
      },
    },
  },

  {
    id: 'exam3-50',
    examId: 'mock-3',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Cross-Region Replication', 'Disaster Recovery', 'Enterprise Plus'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/data-replication',
    codeSnippet: `-- Secondary replica exists in us-east4 (Primary: us-central1)
-- Step 1 (During DR drill): ETL attempts INSERT into us-east4 replica
-- ERROR: Cannot modify dataset prod_dw: replica in us-east4 is read-only.

-- Step 2: Engineer runs promotion on a project with Enterprise Edition slots:
ALTER SCHEMA \`prod_dw\`
SET OPTIONS (primary_replica = 'us-east4');
-- ERROR: Promotion / managed disaster recovery requires Enterprise Plus edition.`,
    correctAnswers: ['C'],
    en: {
      question:
        'A financial services firm configured BigQuery Cross-Region Dataset Replication for its `prod_dw` dataset from primary region `us-central1` to secondary replica `us-east4`. During a DR drill, ETL writes aimed at `us-east4` immediately fail with a read-only error, and running `ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\')` also fails in their BigQuery Enterprise Edition project. What explains both behaviors and how do you execute a valid regional failover?',
      options: [
        {
          label: 'A',
          text: 'Cross-Region Dataset Replication only supports active-active writes when the dataset is placed in the US multi-region; migrate prod_dw from us-central1 to US multi-region so both regions accept writes.',
        },
        {
          label: 'B',
          text: 'Secondary replicas become writable automatically after 15 minutes of primary inactivity; remove the ALTER SCHEMA command and wait for BigQuery’s automatic DNS switchover.',
        },
        {
          label: 'C',
          text: 'BigQuery secondary dataset replicas are strictly read-only until explicitly promoted to primary, and Cross-Region Dataset Replication / failover requires BigQuery Enterprise Plus Edition. Upgrade the reservation to Enterprise Plus, verify replication status via INFORMATION_SCHEMA.SCHEMATA_REPLICAS, and run ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\') with query location set to us-east4 to promote it to writable primary.',
        },
        {
          label: 'D',
          text: 'You must first run ALTER SCHEMA prod_dw DROP REPLICA \'us-central1\' before BigQuery allows us-east4 to accept writes.',
        },
      ],
      explanation:
        'In BigQuery Cross-Region Dataset Replication, only the single primary replica accepts writes—all secondary replicas are strictly read-only until promoted. Furthermore, cross-region dataset replication (and managed disaster recovery / Turbo Replication with 15-minute RPO SLA) requires BigQuery **Enterprise Plus** Edition. To fail over validly, run on an Enterprise Plus reservation, check replication lag in `region-us-east4.INFORMATION_SCHEMA.SCHEMATA_REPLICAS`, and execute `ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\')` targeting the `us-east4` processing location—which promotes `us-east4` to the writable primary and demotes `us-central1` to read-only.',
      examTip:
        'BigQuery Cross-Region Dataset Replication essentials: (1) Requires Enterprise Plus edition, (2) Secondary replicas are READ-ONLY until promoted, (3) Promote with `ALTER SCHEMA <dataset> SET OPTIONS(primary_replica = \'<replica>\')` executed in the target replica location!',
      distractors: {
        A: 'US multi-region is a single logical BigQuery location (not active-active cross-region dataset replication) and does not provide customer-controlled cross-region failover between us-central1 and us-east4.',
        B: 'BigQuery never auto-promotes a secondary dataset replica after 15 minutes of inactivity; promotion must be explicitly triggered via ALTER SCHEMA (or API/CLI).',
        D: 'Dropping the primary replica is neither required nor allowed prior to promotion—you must promote the secondary replica to primary first so it becomes writable while keeping replication topology intact.',
      },
    },
    es: {
      question:
        'Una firma de servicios financieros configuró BigQuery Cross-Region Dataset Replication para su dataset `prod_dw` desde la región primaria `us-central1` hacia la réplica secundaria `us-east4`. Durante un simulacro de DR, las escrituras ETL dirigidas a `us-east4` fallan al instante con un error de solo lectura, y ejecutar `ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\')` también falla en su proyecto con BigQuery Enterprise Edition. ¿Qué explica ambos comportamientos y cómo ejecutas un failover regional válido?',
      options: [
        {
          label: 'A',
          text: 'Cross-Region Dataset Replication solo soporta escrituras activo-activo cuando el dataset reside en la multirregión US; migra prod_dw de us-central1 a US para que ambas regiones acepten escrituras.',
        },
        {
          label: 'B',
          text: 'Las réplicas secundarias pasan a modo escritura automáticamente tras 15 minutos de inactividad de la primaria; elimina el comando ALTER SCHEMA y espera el cambio automático de DNS de BigQuery.',
        },
        {
          label: 'C',
          text: 'Las réplicas secundarias en BigQuery son estrictamente de solo lectura hasta que se promocionan explícitamente a primaria, y Cross-Region Dataset Replication / failover requiere BigQuery Enterprise Plus Edition. Actualiza la reserva a Enterprise Plus, verifica el estado en INFORMATION_SCHEMA.SCHEMATA_REPLICAS y ejecuta ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\') con la ubicación de ejecución fijada en us-east4 para promocionarla a primaria escribible.',
        },
        {
          label: 'D',
          text: 'Primero debes ejecutar ALTER SCHEMA prod_dw DROP REPLICA \'us-central1\' antes de que BigQuery permita escribir en us-east4.',
        },
      ],
      explanation:
        'En BigQuery Cross-Region Dataset Replication solo la réplica primaria acepta escrituras; todas las réplicas secundarias son estrictamente de solo lectura (read-only) hasta su promoción. Además, esta funcionalidad (junto con Turbo Replication y failover gestionado) exige **BigQuery Enterprise Plus** Edition. Para ejecutar un failover válido, utiliza una reserva Enterprise Plus, verifica el estado de replicación en `region-us-east4.INFORMATION_SCHEMA.SCHEMATA_REPLICAS` y ejecuta `ALTER SCHEMA prod_dw SET OPTIONS(primary_replica = \'us-east4\')` desde la ubicación de procesamiento `us-east4`, promocionando `us-east4` a primaria escribible y convirtiendo `us-central1` en solo lectura.',
      examTip:
        'Claves de BigQuery Cross-Region Dataset Replication: (1) Requiere edición Enterprise Plus, (2) Las réplicas secundarias son SOLO LECTURA hasta ser promocionadas, (3) Promociona con `ALTER SCHEMA <dataset> SET OPTIONS(primary_replica = \'<replica>\')` ejecutado en la ubicación de la réplica destino.',
      distractors: {
        A: 'La multirregión US es una única ubicación lógica de BigQuery (no replicación activo-activo entre dos regiones elegidas) y no ofrece failover explícito controlado entre us-central1 y us-east4.',
        B: 'BigQuery nunca autopromociona una réplica secundaria tras 15 minutos de inactividad; la promoción debe lanzarse explícitamente mediante ALTER SCHEMA (o API/CLI).',
        D: 'No se puede ni se debe eliminar la réplica primaria antes de promocionar la secundaria; primero debes promocionar us-east4 a primaria.',
      },
    },
  },
];
