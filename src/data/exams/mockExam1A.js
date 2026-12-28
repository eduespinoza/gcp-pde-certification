/**
 * Mock Exam 1 — Part A (Domains 1 & 2, Questions 1–24)
 * Google Cloud Professional Data Engineer (GCP PDE) Exam Simulator
 * Bilingual (EN / ES) — Official Blueprint Weighted Scenarios
 */

export const mockExam1AQuestions = [
  // =========================================================================
  // DOMAIN 1: DESIGNING DATA PROCESSING SYSTEMS (exam1-01 to exam1-11)
  // =========================================================================

  {
    id: 'exam1-01',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud KMS', 'CMEK', 'BigQuery', 'Encryption'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/customer-managed-encryption',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A European fintech company stores 45 TB of customer transaction records in BigQuery and raw settlement Parquet files in Cloud Storage. Internal security policy mandates that encryption keys rotate automatically every 90 days and that security engineers can immediately revoke Google Cloud access to the data during an incident by disabling a key version. There is no regulatory requirement for dedicated FIPS 140-2 Level 3 hardware modules, and the team wants to minimize operational overhead and key-management costs. Which encryption strategy should you implement?',
      options: [
        {
          label: 'A',
          text: 'Use Customer-Supplied Encryption Keys (CSEK) by passing AES-256 keys in every BigQuery and Cloud Storage API request, rotating them via a Cloud Scheduler script every 90 days.',
        },
        {
          label: 'B',
          text: 'Configure Customer-Managed Encryption Keys (CMEK) using software-backed symmetric keys in Cloud KMS with an automated 90-day rotation schedule, and disable the CryptoKey version during an incident.',
        },
        {
          label: 'C',
          text: 'Rely on Google-managed default encryption at rest and file a Google Cloud Support emergency ticket to rotate or revoke the internal DEK/KEK hierarchy if a breach occurs.',
        },
        {
          label: 'D',
          text: 'Provision Cloud HSM-backed keys in Cloud KMS with a 90-day rotation period and apply them as CMEK to all Cloud Storage buckets and BigQuery datasets.',
        },
      ],
      explanation:
        'Cloud KMS Customer-Managed Encryption Keys (CMEK) work natively with both BigQuery and Cloud Storage, support built-in automatic 90-day rotation schedules (`rotationPeriod`), and allow immediate revocation of data access by disabling or destroying a CryptoKey version. Because there is no FIPS 140-2 Level 3 hardware compliance requirement, standard software-backed Cloud KMS CMEK provides the required lifecycle control at a fraction of the cost of Cloud HSM.',
      examTip:
        'Map encryption requirements directly: Google-managed = zero control; CMEK (Cloud KMS) = customer rotation + kill-switch in GCP; Cloud HSM = FIPS 140-2 Level 3 hardware in GCP; Cloud EKM = keys stay physically outside GCP; CSEK = GCS & Compute Engine only (NOT BigQuery).',
      distractors: {
        A: 'CSEK is not supported by BigQuery (only Cloud Storage and Compute Engine persistent disks), and manually managing and passing raw key material on every request introduces high operational risk.',
        C: 'Google-managed encryption does not let customers configure a custom 90-day rotation schedule or independently disable a key version to revoke access during a security incident.',
        D: 'Cloud HSM satisfies the technical features via CMEK, but incurs significantly higher monthly per-key-version costs for FIPS 140-2 Level 3 hardware modules that the scenario explicitly states are not required.',
      },
    },
    es: {
      question:
        'Una fintech europea almacena 45 TB de registros de transacciones de clientes en BigQuery y archivos Parquet de liquidación sin procesar en Cloud Storage. La política interna de seguridad exige que las claves de cifrado roten automáticamente cada 90 días y que los ingenieros de seguridad puedan revocar de inmediato el acceso de Google Cloud a los datos durante un incidente deshabilitando una versión de clave. No existe ningún requisito normativo de módulos de hardware dedicados FIPS 140-2 Nivel 3, y el equipo desea minimizar la carga operativa y los costos de gestión de claves. ¿Qué estrategia de cifrado debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Usar Customer-Supplied Encryption Keys (CSEK) enviando claves AES-256 en cada solicitud API de BigQuery y Cloud Storage, rotándolas mediante un script en Cloud Scheduler cada 90 días.',
        },
        {
          label: 'B',
          text: 'Configurar Customer-Managed Encryption Keys (CMEK) utilizando claves simétricas respaldadas por software en Cloud KMS con una programación automática de rotación cada 90 días, y deshabilitar la versión de CryptoKey ante un incidente.',
        },
        {
          label: 'C',
          text: 'Confiar en el cifrado en reposo predeterminado gestionado por Google y abrir un ticket de emergencia con Google Cloud Support para rotar o revocar la jerarquía interna DEK/KEK en caso de brecha.',
        },
        {
          label: 'D',
          text: 'Aprovisionar claves respaldadas por Cloud HSM en Cloud KMS con un periodo de rotación de 90 días y aplicarlas como CMEK a todos los buckets de Cloud Storage y datasets de BigQuery.',
        },
      ],
      explanation:
        'Customer-Managed Encryption Keys (CMEK) en Cloud KMS se integran de forma nativa tanto con BigQuery como con Cloud Storage, ofrecen programación automática de rotación cada 90 días (`rotationPeriod`) y permiten revocar el acceso a los datos de inmediato deshabilitando o destruyendo una versión de CryptoKey. Al no exigirse cumplimiento de hardware FIPS 140-2 Nivel 3, las claves respaldadas por software en Cloud KMS cumplen todos los requisitos a un costo mucho menor que Cloud HSM.',
      examTip:
        'Asocia cada requisito de cifrado: Google-managed = sin control de ciclo de vida; CMEK (Cloud KMS) = rotación y revocación del cliente en GCP; Cloud HSM = hardware FIPS 140-2 Nivel 3 en GCP; Cloud EKM = claves fuera de GCP; CSEK = solo GCS y Compute Engine (NO BigQuery).',
      distractors: {
        A: 'BigQuery no soporta CSEK (solo Cloud Storage y discos persistentes de Compute Engine), además de que enviar claves en cada petición añade una alta carga operativa.',
        C: 'El cifrado gestionado por Google no permite al cliente definir una rotación de 90 días ni deshabilitar una versión de clave de forma autónoma para cortar el acceso ante un incidente.',
        D: 'Cloud HSM cumple funcionalmente mediante CMEK, pero introduce costos mensuales por versión de clave significativamente mayores por hardware FIPS 140-2 Nivel 3 que el escenario indica explícitamente que no es necesario.',
      },
    },
  },

  {
    id: 'exam1-02',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['IAM', 'BigQuery', 'Least Privilege', 'Cloud Storage'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/access-control',
    codeSnippet: `# Executed nightly as sa-bq-loader@project-etl.iam.gserviceaccount.com
bq --project_id=project-etl load \\
  --source_format=PARQUET \\
  project-prod:sales_curated.orders \\
  gs://raw-orders-bucket/2025/*.parquet`,
    correctAnswers: ['C'],
    en: {
      question:
        'Your enterprise separates GCP resources across three projects: `project-raw` hosts the Cloud Storage bucket `gs://raw-orders-bucket` (among 15 buckets), `project-etl` owns the pipeline service account `sa-bq-loader@project-etl.iam.gserviceaccount.com` and pays for BigQuery compute jobs, and `project-prod` contains 12 BigQuery datasets including restricted HR and finance data. The nightly batch job shown below must read Parquet files from `gs://raw-orders-bucket`, run the load job in `project-etl`, and write tables only into the `sales_curated` dataset in `project-prod`. Which IAM role assignment follows the Principle of Least Privilege?',
      options: [
        {
          label: 'A',
          text: 'Grant `roles/storage.objectViewer` on `project-raw`, `roles/bigquery.jobUser` on `project-prod`, and `roles/bigquery.dataEditor` on `project-prod`.',
        },
        {
          label: 'B',
          text: 'Grant `roles/storage.objectViewer` on `gs://raw-orders-bucket`, `roles/bigquery.user` on `project-etl`, and `roles/bigquery.dataViewer` on the `project-prod:sales_curated` dataset.',
        },
        {
          label: 'C',
          text: 'Grant `roles/storage.objectViewer` on `gs://raw-orders-bucket`, `roles/bigquery.jobUser` on `project-etl`, and `roles/bigquery.dataEditor` on the `project-prod:sales_curated` dataset.',
        },
        {
          label: 'D',
          text: 'Grant `roles/storage.legacyBucketReader` on `gs://raw-orders-bucket`, `roles/bigquery.admin` on `project-etl`, and `roles/bigquery.dataOwner` on the `project-prod:sales_curated` dataset.',
        },
      ],
      explanation:
        'BigQuery separates job-execution permissions from data-access permissions. Because `--project_id=project-etl` executes the load job inside `project-etl`, the service account needs `roles/bigquery.jobUser` at the `project-etl` project level. To write tables into only `sales_curated` without touching the other 11 datasets in `project-prod`, grant `roles/bigquery.dataEditor` scoped strictly to the `project-prod:sales_curated` dataset. Finally, grant `roles/storage.objectViewer` scoped directly to `gs://raw-orders-bucket` rather than the entire `project-raw` project.',
      examTip:
        'For cross-project BigQuery loads, always trace three permissions independently: (1) GCS bucket read (`storage.objectViewer` on the bucket), (2) job execution (`bigquery.jobUser` on the BILLING/EXECUTION project), and (3) dataset write (`bigquery.dataEditor` on the TARGET dataset).',
      distractors: {
        A: 'Granting project-level `roles/storage.objectViewer` and `roles/bigquery.dataEditor` exposes 14 unrelated buckets and 11 restricted datasets (HR/finance), and `bigquery.jobUser` is placed on the wrong project (`project-prod` instead of `project-etl`).',
        B: '`roles/bigquery.dataViewer` only permits reading data and will fail with permission denied when attempting to create or load rows into `sales_curated.orders`; additionally `roles/bigquery.user` grants unnecessary dataset creation rights.',
        D: '`roles/bigquery.admin` and `roles/bigquery.dataOwner` grant excessive administrative and IAM/deletion privileges far beyond loading data, and `legacyBucketReader` alone does not grant `storage.objects.get` needed to read Parquet object contents.',
      },
    },
    es: {
      question:
        'Tu empresa separa los recursos de GCP en tres proyectos: `project-raw` aloja el bucket de Cloud Storage `gs://raw-orders-bucket` (entre 15 buckets), `project-etl` es propietario de la cuenta de servicio `sa-bq-loader@project-etl.iam.gserviceaccount.com` y asume el cómputo de los jobs de BigQuery, y `project-prod` contiene 12 datasets de BigQuery incluyendo datos restringidos de RR. HH. y finanzas. El proceso batch nocturno mostrado abajo debe leer archivos Parquet de `gs://raw-orders-bucket`, ejecutar el load job en `project-etl` y escribir tablas únicamente en el dataset `sales_curated` de `project-prod`. ¿Qué asignación de roles IAM sigue el Principio de Mínimo Privilegio?',
      options: [
        {
          label: 'A',
          text: 'Otorgar `roles/storage.objectViewer` en `project-raw`, `roles/bigquery.jobUser` en `project-prod` y `roles/bigquery.dataEditor` en `project-prod`.',
        },
        {
          label: 'B',
          text: 'Otorgar `roles/storage.objectViewer` en `gs://raw-orders-bucket`, `roles/bigquery.user` en `project-etl` y `roles/bigquery.dataViewer` en el dataset `project-prod:sales_curated`.',
        },
        {
          label: 'C',
          text: 'Otorgar `roles/storage.objectViewer` en `gs://raw-orders-bucket`, `roles/bigquery.jobUser` en `project-etl` y `roles/bigquery.dataEditor` en el dataset `project-prod:sales_curated`.',
        },
        {
          label: 'D',
          text: 'Otorgar `roles/storage.legacyBucketReader` en `gs://raw-orders-bucket`, `roles/bigquery.admin` en `project-etl` y `roles/bigquery.dataOwner` en el dataset `project-prod:sales_curated`.',
        },
      ],
      explanation:
        'BigQuery separa los permisos de ejecución de jobs de los permisos de acceso a datos. Dado que `--project_id=project-etl` ejecuta el trabajo de carga en `project-etl`, la cuenta de servicio requiere `roles/bigquery.jobUser` en `project-etl`. Para escribir solo en `sales_curated` sin acceder a los otros 11 datasets de `project-prod`, se asigna `roles/bigquery.dataEditor` acotado exclusivamente al dataset `project-prod:sales_curated`. Por último, `roles/storage.objectViewer` se asigna a nivel del bucket `gs://raw-orders-bucket` y no de todo `project-raw`.',
      examTip:
        'En cargas cross-project de BigQuery, separa siempre 3 permisos: (1) lectura del bucket GCS (`storage.objectViewer` en el bucket), (2) ejecución del job (`bigquery.jobUser` en el proyecto donde CORRE el job) y (3) escritura (`bigquery.dataEditor` en el DATASET destino).',
      distractors: {
        A: 'Asignar roles a nivel de proyecto expone otros 14 buckets y 11 datasets restringidos (RR. HH./finanzas), y además `bigquery.jobUser` está en el proyecto equivocado (`project-prod` en lugar de `project-etl`).',
        B: '`roles/bigquery.dataViewer` solo permite lectura y fallará al intentar cargar datos en `sales_curated.orders`; además `roles/bigquery.user` añade permisos innecesarios de creación de datasets.',
        D: '`roles/bigquery.admin` y `roles/bigquery.dataOwner` otorgan privilegios administrativos y de borrado excesivos, y `legacyBucketReader` no concede `storage.objects.get` para leer el contenido de los archivos Parquet.',
      },
    },
  },

  {
    id: 'exam1-03',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud EKM', 'Cloud KMS', 'Compliance', 'BigQuery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/kms/docs/ekm',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A national banking regulator approves migrating your bank’s 120 TB analytical data warehouse to BigQuery, under one non-negotiable condition: the root encryption keys (KEKs) protecting BigQuery datasets must never be stored inside Google Cloud infrastructure and must remain physically hosted inside the bank’s existing on-premises Thales CipherTrust HSM. Additionally, every time Google Cloud requests key access to unwrap a data encryption key, the external key manager must receive a cryptographic justification reason for audit logging. Which Google Cloud capability meets these requirements?',
      options: [
        {
          label: 'A',
          text: 'Cloud External Key Manager (Cloud EKM) connected over VPC to the on-premises Thales HSM, paired with Key Access Justifications.',
        },
        {
          label: 'B',
          text: 'Cloud HSM in Cloud KMS with single-tenant FIPS 140-2 Level 3 hardware modules and Key Access Justifications enabled.',
        },
        {
          label: 'C',
          text: 'Customer-Supplied Encryption Keys (CSEK) stored in the on-premises HSM and transmitted via BigQuery REST headers on each query.',
        },
        {
          label: 'D',
          text: 'Cloud KMS Imported Keys, importing key material wrapped from the on-premises Thales HSM into a Cloud KMS key ring.',
        },
      ],
      explanation:
        'Cloud External Key Manager (Cloud EKM) allows BigQuery and other CMEK-integrated services to encrypt data using keys that physically reside outside Google Cloud in a supported external key management partner (such as Thales CipherTrust, Fortanix, or Entrust), reachable via VPC (EKM via VPC) or the internet. Pairing Cloud EKM with Key Access Justifications provides the explicit reason for every key access request so the external KMS can audit or deny requests automatically.',
      examTip:
        'Whenever a question says keys must "physically reside outside Google Cloud" or "never be stored in Google infrastructure" while encrypting BigQuery/GCS/Compute resources, the answer is always Cloud External Key Manager (Cloud EKM).',
      distractors: {
        B: 'Cloud HSM hosts FIPS 140-2 Level 3 hardware modules physically inside Google Cloud data centers, violating the regulatory mandate that keys remain outside Google Cloud infrastructure.',
        C: 'BigQuery does not support Customer-Supplied Encryption Keys (CSEK), and CSEK does not provide Key Access Justifications.',
        D: 'Cloud KMS Imported Keys still store the imported key material inside Google Cloud KMS infrastructure, violating the requirement that keys never reside within Google Cloud.',
      },
    },
    es: {
      question:
        'Un regulador bancario nacional aprueba migrar el data warehouse analítico de 120 TB de tu banco a BigQuery bajo una condición innegociable: las claves raíz de cifrado (KEK) que protegen los datasets de BigQuery nunca pueden almacenarse dentro de la infraestructura de Google Cloud y deben residir físicamente en el HSM on-premises Thales CipherTrust del banco. Además, cada vez que Google Cloud solicite acceso a la clave para desenvolver una clave de cifrado de datos, el gestor externo debe recibir un motivo de justificación para el registro de auditoría. ¿Qué capacidad de Google Cloud cumple estos requisitos?',
      options: [
        {
          label: 'A',
          text: 'Cloud External Key Manager (Cloud EKM) conectado por VPC al HSM Thales on-premises, combinado con Key Access Justifications.',
        },
        {
          label: 'B',
          text: 'Cloud HSM en Cloud KMS con módulos de hardware FIPS 140-2 Nivel 3 y Key Access Justifications habilitado.',
        },
        {
          label: 'C',
          text: 'Customer-Supplied Encryption Keys (CSEK) almacenadas en el HSM on-premises y enviadas en los encabezados REST de BigQuery en cada consulta.',
        },
        {
          label: 'D',
          text: 'Cloud KMS Imported Keys, importando el material de clave envuelto desde el HSM Thales on-premises a un key ring de Cloud KMS.',
        },
      ],
      explanation:
        'Cloud External Key Manager (Cloud EKM) permite que BigQuery y otros servicios compatibles con CMEK cifren datos usando claves que residen físicamente fuera de Google Cloud en un partner de gestión externa compatible (como Thales CipherTrust, Fortanix o Entrust), accesible mediante VPC (EKM via VPC) o internet. Al combinar Cloud EKM con Key Access Justifications, cada solicitud de uso de clave incluye el motivo explícito para auditoría o aprobación automática.',
      examTip:
        'Cuando una pregunta diga que las claves deben "residir físicamente fuera de Google Cloud" o "nunca almacenarse en la infraestructura de Google", la respuesta siempre es Cloud External Key Manager (Cloud EKM).',
      distractors: {
        B: 'Cloud HSM aloja módulos de hardware FIPS 140-2 Nivel 3 físicamente dentro de los centros de datos de Google Cloud, incumpliendo el mandato normativo.',
        C: 'BigQuery no soporta Customer-Supplied Encryption Keys (CSEK), y CSEK tampoco ofrece Key Access Justifications.',
        D: 'Cloud KMS Imported Keys almacena igualmente el material de la clave importada dentro de la infraestructura de Cloud KMS en Google Cloud.',
      },
    },
  },

  {
    id: 'exam1-04',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Idempotency', 'Partitioning', 'Batch Load'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/managing-partitioned-table-data#overwrite_a_partition',
    codeSnippet: `# Existing Airflow BashOperator task for logical date 2025-03-14
bq load \\
  --source_format=PARQUET \\
  analytics_prod.daily_sales \\
  gs://retail-curated/sales/dt=2025-03-14/*.parquet`,
    correctAnswers: ['D'],
    en: {
      question:
        'A Cloud Composer DAG runs the `bq load` command shown below every night to load 150 GB of daily sales records into `analytics_prod.daily_sales`, which is partitioned by `sale_date` (DATE) and retains 5 years of history. Last night, a transient network timeout caused Airflow to automatically retry the task after the first load had actually succeeded, doubling reported revenue for `2025-03-14` on executive dashboards. How should you redesign this load step so retries and historical backfills are strictly idempotent without affecting other dates?',
      options: [
        {
          label: 'A',
          text: 'Add the `--replace` (`WRITE_TRUNCATE`) flag to the existing `bq load` command targeting `analytics_prod.daily_sales`.',
        },
        {
          label: 'B',
          text: 'Add a `PRIMARY KEY (transaction_id) NOT ENFORCED` constraint on `analytics_prod.daily_sales` so BigQuery automatically rejects duplicate transaction rows during retries.',
        },
        {
          label: 'C',
          text: 'Replace the batch `bq load` job with the BigQuery legacy Streaming API (`tabledata.insertAll`) using `transaction_id` as the `insertId` to guarantee permanent deduplication across backfills.',
        },
        {
          label: 'D',
          text: 'Target the explicit partition decorator `analytics_prod.daily_sales$20250314` with `--replace` (`WRITE_TRUNCATE`), or load into a temporary staging table and run a transactional `MERGE` keyed on `transaction_id`.',
        },
      ],
      explanation:
        'By default, `bq load` uses `WRITE_APPEND`, which duplicates rows if a job is retried or backfilled. Combining `--replace` (`WRITE_TRUNCATE`) with an explicit partition decorator (`analytics_prod.daily_sales$YYYYMMDD`) atomically overwrites only that single day’s partition while leaving all other 5 years of partitions untouched. Alternatively, loading into a staging table and executing a `MERGE` statement keyed on `transaction_id` also guarantees idempotency when a daily file contains late updates across multiple dates.',
      examTip:
        'Idempotent daily BigQuery loads = `WRITE_TRUNCATE` (`--replace`) + partition decorator (`table$YYYYMMDD`) for single-partition files, or staging table + `MERGE` for multi-partition updates. Never trust `PRIMARY KEY ... NOT ENFORCED` to prevent duplicates!',
      distractors: {
        A: 'Using `--replace` without a partition decorator truncates the entire `daily_sales` table, permanently wiping 5 years of historical sales data.',
        B: 'BigQuery primary keys are `NOT ENFORCED` metadata constraints used only for query optimization (such as join elimination); BigQuery does not enforce uniqueness or reject duplicate rows on load.',
        C: 'Legacy streaming inserts are far more expensive than free batch loads and only provide best-effort deduplication within a ~1-minute window—useless for later Airflow retries or historical backfills.',
      },
    },
    es: {
      question:
        'Un DAG de Cloud Composer ejecuta cada noche el comando `bq load` mostrado abajo para cargar 150 GB de ventas diarias en `analytics_prod.daily_sales`, particionada por `sale_date` (DATE) y con 5 años de histórico. Anoche, un timeout de red transitorio hizo que Airflow reintentara automáticamente la tarea después de que la primera carga ya hubiera finalizado con éxito, duplicando los ingresos reportados para `2025-03-14` en los paneles ejecutivos. ¿Cómo debes rediseñar este paso para que los reintentos y backfills históricos sean estrictamente idempotentes sin afectar otras fechas?',
      options: [
        {
          label: 'A',
          text: 'Añadir el flag `--replace` (`WRITE_TRUNCATE`) al comando `bq load` existente apuntando a `analytics_prod.daily_sales`.',
        },
        {
          label: 'B',
          text: 'Agregar una restricción `PRIMARY KEY (transaction_id) NOT ENFORCED` en `analytics_prod.daily_sales` para que BigQuery rechace automáticamente las filas duplicadas durante los reintentos.',
        },
        {
          label: 'C',
          text: 'Reemplazar el trabajo batch `bq load` por la API legada de Streaming de BigQuery (`tabledata.insertAll`) usando `transaction_id` como `insertId` para garantizar deduplicación permanente en backfills.',
        },
        {
          label: 'D',
          text: 'Apuntar al decorador explícito de partición `analytics_prod.daily_sales$20250314` con `--replace` (`WRITE_TRUNCATE`), o cargar en una tabla temporal de staging y ejecutar un `MERGE` transaccional por `transaction_id`.',
        },
      ],
      explanation:
        'Por defecto, `bq load` usa `WRITE_APPEND`, lo que duplica filas si el proceso se reintenta o se ejecuta un backfill. Combinar `--replace` (`WRITE_TRUNCATE`) con el decorador de partición (`analytics_prod.daily_sales$YYYYMMDD`) sobrescribe de forma atómica únicamente la partición de ese día sin tocar los 5 años restantes. Alternativamente, cargar en staging y ejecutar un `MERGE` por `transaction_id` también asegura idempotencia cuando el archivo diario abarca múltiples fechas.',
      examTip:
        'Carga diaria idempotente en BigQuery = `WRITE_TRUNCATE` (`--replace`) + decorador de partición (`tabla$YYYYMMDD`), o staging + `MERGE`. ¡Nunca confíes en `PRIMARY KEY ... NOT ENFORCED` para bloquear duplicados!',
      distractors: {
        A: 'Usar `--replace` sin un decorador de partición trunca toda la tabla `daily_sales`, borrando los 5 años de historial de ventas.',
        B: 'Las claves primarias en BigQuery son metadatos `NOT ENFORCED` útiles para optimizaciones del planificador, pero BigQuery no impide ni rechaza la inserción de filas duplicadas.',
        C: 'Las inserciones en streaming legadas tienen costo por volumen (a diferencia de las cargas batch gratuitas) y solo ofrecen deduplicación best-effort durante ~1 minuto, inútil para reintentos tardíos o backfills.',
      },
    },
  },

  {
    id: 'exam1-05',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataform', 'BigQuery', 'CI/CD', 'Data Quality'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataform/docs/assertions',
    codeSnippet: null,
    correctAnswers: ['B', 'D'],
    en: {
      question:
        'Your analytics engineering team manages 180 interdependent BigQuery SQL transformations in Dataform (SQLX). Recently, a pull request introduced a fan-out join bug that duplicated customer rows in production, and engineers have accidentally overwritten production tables while testing SQL changes locally. You need to establish a reliable multi-environment (`dev`, `staging`, `prod`) Git CI/CD workflow with automated fail-fast data quality checks before downstream reporting tables are refreshed. Which TWO practices should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Hardcode the production GCP project ID in all SQLX `FROM` clauses and use BigQuery Authorized Views to redirect queries between `dev`, `staging`, and `prod`.',
        },
        {
          label: 'B',
          text: 'Configure built-in Dataform `assertions` (`uniqueKey`, `nonNull`, and custom `type: "assertion"` SQLX queries) as upstream dependencies so downstream reporting tables fail fast if duplicates or nulls are detected.',
        },
        {
          label: 'C',
          text: 'Migrate all SQLX models into BigQuery Scheduled Queries in a single shared GCP project and promote changes by manually copying verified SQL scripts into production.',
        },
        {
          label: 'D',
          text: 'Isolate `dev`, `staging`, and `prod` into separate GCP projects and configure Dataform release configurations with compilation overrides (`defaultDatabase`, `schemaSuffix`) driven by Git branches in CI/CD.',
        },
        {
          label: 'E',
          text: 'Add `UNIQUE` and `NOT NULL` constraints enforced via `PRIMARY KEY (...) NOT ENFORCED` on every BigQuery table created by Dataform to automatically abort invalid writes.',
        },
      ],
      explanation:
        'In Dataform, `assertions` (configured directly in a table’s `config` block via `uniqueKey`, `nonNull`, `rowConditions`, or as standalone `type: "assertion"` files) automatically generate SQL quality-check views/queries; when referenced as dependencies, any failing assertion halts downstream table refreshes before corrupted data reaches BI dashboards. For environment isolation and safe CI/CD, Google Cloud recommends separate GCP projects for `dev`, `staging`, and `prod`, using Dataform `ref()` expressions paired with release configurations and compilation overrides (`defaultDatabase`, `schemaSuffix`) mapped to Git branches.',
      examTip:
        'Dataform best-practice pair on the exam: (1) `assertions` in the DAG to catch duplicates/nulls before downstream tables run, and (2) `ref()` + separate GCP projects + Dataform compilation overrides (`defaultDatabase` / `schemaSuffix`) for Git-driven dev/staging/prod promotion.',
      distractors: {
        A: 'Hardcoding project IDs breaks Dataform’s `ref()` dependency graph and makes environment promotion impossible; Authorized Views control read permissions, not CI/CD environment routing.',
        C: 'BigQuery Scheduled Queries lack native Git version control, automatic DAG dependency ordering, and integrated assertion testing, increasing human error.',
        E: 'BigQuery `PRIMARY KEY (...) NOT ENFORCED` constraints are informational only and do not block duplicate rows or abort write jobs.',
      },
    },
    es: {
      question:
        'Tu equipo de analytics engineering gestiona 180 transformaciones SQL interdependientes de BigQuery en Dataform (SQLX). Recientemente, un pull request introdujo un error de join que duplicó filas de clientes en producción, y algunos ingenieros sobrescribieron accidentalmente tablas productivas al probar cambios localmente. Necesitas establecer un flujo CI/CD en Git con múltiples entornos (`dev`, `staging`, `prod`) y validaciones automáticas de calidad de datos fail-fast antes de actualizar las tablas de reporting aguas abajo. ¿Qué DOS prácticas debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Escribir explícitamente el ID del proyecto de producción en todas las cláusulas `FROM` de SQLX y usar Authorized Views de BigQuery para redirigir consultas entre `dev`, `staging` y `prod`.',
        },
        {
          label: 'B',
          text: 'Configurar `assertions` integradas de Dataform (`uniqueKey`, `nonNull` y archivos `type: "assertion"` personalizados) como dependencias aguas arriba para que las tablas de reporting fallen rápido si se detectan duplicados o nulos.',
        },
        {
          label: 'C',
          text: 'Migrar todos los modelos SQLX a BigQuery Scheduled Queries en un único proyecto compartido y promover cambios copiando manualmente los scripts SQL verificados a producción.',
        },
        {
          label: 'D',
          text: 'Aislar `dev`, `staging` y `prod` en proyectos de GCP separados y usar configuraciones de release de Dataform con compilation overrides (`defaultDatabase`, `schemaSuffix`) controlados por ramas Git en CI/CD.',
        },
        {
          label: 'E',
          text: 'Añadir restricciones `UNIQUE` y `NOT NULL` mediante `PRIMARY KEY (...) NOT ENFORCED` en cada tabla de BigQuery creada por Dataform para abortar automáticamente escrituras inválidas.',
        },
      ],
      explanation:
        'Las `assertions` de Dataform (definidas en el bloque `config` con `uniqueKey`, `nonNull`, `rowConditions` o como archivos independientes `type: "assertion"`) ejecutan pruebas SQL automáticas; al declararlas como dependencias, cualquier fallo detiene la actualización de las tablas dependientes antes de contaminar los dashboards. Para aislar entornos con seguridad, Google Cloud recomienda proyectos GCP separados para `dev`, `staging` y `prod`, usando `ref()` junto con release configurations y compilation overrides (`defaultDatabase`, `schemaSuffix`) vinculados a ramas Git.',
      examTip:
        'Dupla ganadora de Dataform en el examen: (1) `assertions` en el DAG para frenar duplicados/nulos antes de propagarlos, y (2) `ref()` + proyectos GCP separados + compilation overrides (`defaultDatabase` / `schemaSuffix`) para CI/CD multi-entorno.',
      distractors: {
        A: 'Fijar IDs de proyecto en el SQL rompe el grafo de dependencias `ref()` e impide promover código entre entornos; las Authorized Views son para control de acceso de lectura, no para CI/CD.',
        C: 'BigQuery Scheduled Queries carecen de integración nativa con Git, grafo de dependencias automático y framework de assertions, elevando el riesgo de errores manuales.',
        E: 'Las restricciones `PRIMARY KEY (...) NOT ENFORCED` en BigQuery no se hacen cumplir al escribir y jamás abortan inserciones con duplicados.',
      },
    },
  },

  {
    id: 'exam1-06',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataplex', 'Data Quality', 'Governance', 'BigQuery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataplex/docs/auto-data-quality-overview',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A healthcare analytics platform ingests daily CSV and Parquet drops from 40 external hospital partners into a Cloud Storage raw data lake and loads curated tables into BigQuery. Partner uploads occasionally exhibit unexpected schema drift, null patient IDs, or out-of-range billing amounts that silently corrupt downstream ML models. The governance team wants a fully managed, serverless solution that automatically profiles datasets, recommends and enforces declarative data quality rules across both Cloud Storage (via BigLake) and BigQuery, exports failed rows to a BigQuery audit table, and alerts engineers via Cloud Monitoring. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Dataplex Auto Data Quality scans combined with Dataplex Data Profiling scans, configured to export scan results to BigQuery and trigger Cloud Monitoring alerts on rule threshold violations.',
        },
        {
          label: 'B',
          text: 'Sensitive Data Protection (Cloud DLP) inspection jobs scheduled daily over the Cloud Storage buckets and BigQuery tables with Pub/Sub notifications.',
        },
        {
          label: 'C',
          text: 'BigQuery Audit Logs routed via a Cloud Logging sink into BigQuery with log-based alerting policies on `load` job metadata.',
        },
        {
          label: 'D',
          text: 'BigQuery Data Transfer Service with schema auto-detection enabled and email notifications on transfer failure.',
        },
      ],
      explanation:
        'Dataplex Auto Data Quality (paired with Dataplex Data Profiling) is Google Cloud’s fully managed, serverless data quality service for BigQuery and BigLake/Cloud Storage assets. Data Profiling analyzes statistical distributions and automatically generates recommended data quality rules (completeness, uniqueness, range checks, regex, SQL assertions), while Auto Data Quality runs scheduled or on-demand scans, publishes metrics to Cloud Monitoring for alerting, and exports detailed pass/fail results—including failing row queries—into a BigQuery results table.',
      examTip:
        'Automated profiling + rule recommendations + declarative data quality scans across GCS/BigLake and BigQuery + export results to BigQuery + Cloud Monitoring alerts = Dataplex Auto Data Quality.',
      distractors: {
        B: 'Sensitive Data Protection (Cloud DLP) discovers, classifies, and de-identifies sensitive PII/PHI (such as SSNs or credit cards), not business data quality rules like range checks, null thresholds, or completeness.',
        C: 'Cloud Audit Logs capture API calls and job metadata (who ran a job and whether it succeeded), but they do not inspect row-level column values, null percentages, or domain ranges inside the data.',
        D: 'BigQuery Data Transfer Service only reports job-level ingestion errors; enabling schema auto-detection actually masks upstream schema drift instead of validating business rules.',
      },
    },
    es: {
      question:
        'Una plataforma de analítica sanitaria ingiere entregas diarias en CSV y Parquet de 40 hospitales externos en un data lake raw en Cloud Storage y carga tablas curadas en BigQuery. Ocasionalmente, las entregas presentan cambios inesperados de esquema, IDs de pacientes nulos o importes de facturación fuera de rango que corrompen silenciosamente los modelos de ML aguas abajo. El equipo de gobernanza quiere una solución serverless totalmente gestionada que perfile datasets automáticamente, recomiende y aplique reglas declarativas de calidad de datos tanto en Cloud Storage (vía BigLake) como en BigQuery, exporte los resultados fallidos a una tabla de auditoría en BigQuery y envíe alertas mediante Cloud Monitoring. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Escaneos de Dataplex Auto Data Quality combinados con Dataplex Data Profiling, configurados para exportar resultados a BigQuery y disparar alertas en Cloud Monitoring ante incumplimientos de umbrales.',
        },
        {
          label: 'B',
          text: 'Trabajos de inspección de Sensitive Data Protection (Cloud DLP) programados diariamente sobre los buckets de Cloud Storage y las tablas de BigQuery con notificaciones a Pub/Sub.',
        },
        {
          label: 'C',
          text: 'BigQuery Audit Logs enrutados mediante un sink de Cloud Logging a BigQuery con políticas de alerta basadas en logs sobre los metadatos de trabajos `load`.',
        },
        {
          label: 'D',
          text: 'BigQuery Data Transfer Service con detección automática de esquema habilitada y notificaciones por correo electrónico ante fallos de transferencia.',
        },
      ],
      explanation:
        'Dataplex Auto Data Quality (junto con Dataplex Data Profiling) es la solución serverless gestionada de Google Cloud para calidad de datos sobre BigQuery y tablas BigLake en Cloud Storage. Data Profiling analiza los datos y recomienda reglas de calidad automáticamente (completitud, unicidad, rangos, regex, expresiones SQL), mientras Auto Data Quality ejecuta validaciones programadas o bajo demanda, envía métricas a Cloud Monitoring para alertado y exporta resultados detallados a una tabla de auditoría en BigQuery.',
      examTip:
        'Perfilado automático + recomendación de reglas + escaneos declarativos de calidad en BigQuery/BigLake + exportación de resultados a BigQuery + alertas en Cloud Monitoring = Dataplex Auto Data Quality.',
      distractors: {
        B: 'Sensitive Data Protection (Cloud DLP) detecta, clasifica y anonimiza datos sensibles PII/PHI (como números de identificación o tarjetas), no valida reglas de calidad de negocio como rangos o tasas de nulos.',
        C: 'Cloud Audit Logs registra llamadas API y metadatos de ejecución, pero no inspecciona el contenido de las filas ni detecta valores nulos o fuera de rango.',
        D: 'BigQuery Data Transfer Service solo notifica fallos técnicos de carga; además, la autodetección de esquema ocultaría el schema drift en lugar de aplicar reglas declarativas de calidad.',
      },
    },
  },

  {
    id: 'exam1-07',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataform', 'ELT', 'BigQuery', 'Architecture'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataform/docs/overview',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'An e-commerce company already lands all raw operational and clickstream data into BigQuery staging tables every hour. A team of 12 SQL-proficient analytics engineers needs to build and maintain 250 layered ELT transformations (staging → intermediate → marts) with automatic DAG dependency resolution, incremental table updates, Git pull-request reviews, unit tests, and zero cluster provisioning or VM management. Which Google Cloud service is the best fit?',
      options: [
        {
          label: 'A',
          text: 'Cloud Data Fusion using Wrangler transformations executed on ephemeral Dataproc clusters.',
        },
        {
          label: 'B',
          text: 'Dataflow using Apache Beam SQL pipelines reading from and writing back to BigQuery via the Storage API.',
        },
        {
          label: 'C',
          text: 'Dataform using SQLX definitions with `ref()` dependency graphs, incremental table configs, and Git repository integration.',
        },
        {
          label: 'D',
          text: 'Dataproc Serverless running Spark SQL batch workloads triggered via Cloud Scheduler.',
        },
      ],
      explanation:
        'Dataform is Google Cloud’s purpose-built ELT development and orchestration service for SQL-first transformations inside BigQuery. Engineers write SQLX models using `ref()` to automatically resolve DAG execution order across 250 tables, natively configure incremental models and assertions, collaborate via Git repositories, and execute everything directly inside BigQuery’s serverless compute engine with zero cluster management or extra service fees beyond BigQuery query execution.',
      examTip:
        'Data already in BigQuery + SQL-first team + Git version control + `ref()` DAG dependencies + incremental tables + zero cluster ops = Dataform (Google Cloud’s native dbt equivalent).',
      distractors: {
        A: 'Cloud Data Fusion targets visual no-code ETL across heterogeneous external sources and runs on Dataproc clusters, adding startup latency, cluster costs, and poor ergonomics for Git-based SQL workflows.',
        B: 'Exporting data out of BigQuery into Dataflow workers just to run SQL transformations and write it back to BigQuery adds unnecessary serialization, network egress/processing costs, and Beam code overhead.',
        D: 'Dataproc Serverless requires moving data out of BigQuery into Spark executors and lacks built-in SQL DAG dependency tracking (`ref()`) and Git-native ELT workflow compilation.',
      },
    },
    es: {
      question:
        'Una empresa de comercio electrónico ya deposita cada hora todos sus datos operacionales y de clickstream sin procesar en tablas de staging de BigQuery. Un equipo de 12 ingenieros de analítica expertos en SQL necesita construir y mantener 250 transformaciones ELT en capas (staging → intermediate → marts) con resolución automática de dependencias DAG, actualizaciones incrementales de tablas, revisiones por pull request en Git, pruebas unitarias y cero aprovisionamiento de clústeres o gestión de VMs. ¿Qué servicio de Google Cloud es la mejor opción?',
      options: [
        {
          label: 'A',
          text: 'Cloud Data Fusion utilizando transformaciones de Wrangler ejecutadas sobre clústeres efímeros de Dataproc.',
        },
        {
          label: 'B',
          text: 'Dataflow usando pipelines de Apache Beam SQL leyendo y escribiendo de vuelta en BigQuery mediante la Storage API.',
        },
        {
          label: 'C',
          text: 'Dataform utilizando definiciones SQLX con grafos de dependencias `ref()`, configuraciones de tablas incrementales e integración con repositorios Git.',
        },
        {
          label: 'D',
          text: 'Dataproc Serverless ejecutando cargas batch de Spark SQL disparadas mediante Cloud Scheduler.',
        },
      ],
      explanation:
        'Dataform es el servicio nativo de Google Cloud diseñado específicamente para ELT orientado a SQL dentro de BigQuery. Permite definir modelos en SQLX usando `ref()` para resolver automáticamente el orden del DAG entre 250 tablas, configurar cargas incrementales y assertions, trabajar con flujo Git y ejecutar todo directamente en el motor serverless de BigQuery sin gestionar clústeres ni pagar tarifas adicionales más allá del cómputo de BigQuery.',
      examTip:
        'Datos ya en BigQuery + equipo SQL + Git + dependencias `ref()` + tablas incrementales + cero gestión de clústeres = Dataform.',
      distractors: {
        A: 'Cloud Data Fusion está pensado para ETL visual no-code desde fuentes externas heterogéneas y ejecuta sobre clústeres Dataproc, añadiendo latencia de arranque, mayor costo y peor experiencia Git para SQL.',
        B: 'Sacar datos de BigQuery hacia workers de Dataflow solo para aplicar SQL y volver a escribirlos en BigQuery añade costos innecesarios de cómputo y complejidad de Apache Beam.',
        D: 'Dataproc Serverless exige mover datos fuera de BigQuery hacia ejecutores Spark y carece de resolución nativa de dependencias SQL (`ref()`) y compilación de flujos ELT.',
      },
    },
  },

  {
    id: 'exam1-08',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Cloud Storage', 'Dataproc Metastore', 'Hadoop Migration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc-metastore/docs/overview',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A telecommunications company is migrating a 300-node on-premises Cloudera Hadoop and Apache Spark cluster storing 400 TB in HDFS and table definitions in a self-managed Hive Metastore. Their jobs run in distinct batch windows totaling 6 hours per day, yet on-premises hardware had to remain running 24/7 to keep HDFS blocks available. The CTO wants to lift-and-shift existing Spark/Hive jobs quickly to GCP while slashing compute spend by running ephemeral clusters per workload with zero persistent storage loss. How should you architect storage and metadata on GCP?',
      options: [
        {
          label: 'A',
          text: 'Deploy a persistent 24/7 Dataproc cluster backed by regional SSD Persistent Disks for HDFS and host the Hive Metastore on the primary master node.',
        },
        {
          label: 'B',
          text: 'Mount a Cloud Filestore High Scale SSD NFS share across ephemeral Dataproc clusters to replace HDFS and store Hive table metadata as JSON files on the NFS mount.',
        },
        {
          label: 'C',
          text: 'Store raw Parquet files in Cloud Storage and replace the Hive Metastore with the BigQuery Storage Read API as a Thrift-compatible metadata service for Hive jobs.',
        },
        {
          label: 'D',
          text: 'Migrate HDFS data to Cloud Storage accessed via the Cloud Storage Connector (`gs://`), move Hive table schemas to a managed Dataproc Metastore, and run ephemeral Dataproc clusters per job.',
        },
      ],
      explanation:
        'Google Cloud’s core best practice for Hadoop/Spark modernization is decoupling storage and metadata from compute. Replacing HDFS with Cloud Storage (via the pre-installed Cloud Storage Connector using `gs://` URIs) eliminates 3x HDFS replication overhead and lets you safely delete clusters as soon as jobs finish. Replacing the self-managed Hive Metastore with Dataproc Metastore provides a persistent, managed Apache Hive Thrift metadata service shared across all ephemeral Dataproc clusters.',
      examTip:
        'Hadoop/Spark migration to GCP = decouple compute from storage AND metadata: HDFS → Cloud Storage (`gs://`), Hive Metastore → Dataproc Metastore, long-running cluster → ephemeral Dataproc clusters (or Dataproc Serverless).',
      distractors: {
        A: 'Keeping HDFS on persistent disks and Hive Metastore on the master node keeps storage coupled to compute, forcing 24/7 cluster uptime for 6 hours of work and wasting ~75% of compute budget.',
        B: 'Cloud Filestore is a POSIX NFS service that is far more expensive than Cloud Storage at 400 TB scale, lacks native object-store parallel throughput for Hadoop, and cannot act as a transactional Hive Metastore.',
        C: 'The BigQuery Storage Read API streams table data out of BigQuery; it is not a Hive Thrift-compatible metastore for managing external Spark/Hive tables on GCS.',
      },
    },
    es: {
      question:
        'Una empresa de telecomunicaciones está migrando un clúster Cloudera Hadoop y Apache Spark on-premises de 300 nodos que almacena 400 TB en HDFS y definiciones de tablas en un Hive Metastore autogestionado. Sus trabajos se ejecutan en ventanas batch que suman 6 horas al día, pero el hardware on-premises debía permanecer encendido 24/7 para mantener disponibles los bloques HDFS. El CTO desea migrar rápidamente los jobs existentes de Spark/Hive a GCP reduciendo drásticamente el gasto de cómputo mediante clústeres efímeros por carga sin pérdida de datos. ¿Cómo debes diseñar el almacenamiento y los metadatos en GCP?',
      options: [
        {
          label: 'A',
          text: 'Desplegar un clúster Dataproc persistente 24/7 respaldado por discos SSD Persistent Disks regionales para HDFS y alojar el Hive Metastore en el nodo maestro principal.',
        },
        {
          label: 'B',
          text: 'Montar un recurso compartido NFS Cloud Filestore High Scale SSD en clústeres efímeros de Dataproc para reemplazar HDFS y guardar los metadatos de Hive como archivos JSON en el montaje NFS.',
        },
        {
          label: 'C',
          text: 'Almacenar los archivos Parquet en Cloud Storage y reemplazar el Hive Metastore por la BigQuery Storage Read API como servicio de metadatos compatible con Thrift para los jobs de Hive.',
        },
        {
          label: 'D',
          text: 'Migrar los datos de HDFS a Cloud Storage accediendo mediante el Cloud Storage Connector (`gs://`), mover los esquemas de tablas a un Dataproc Metastore gestionado y ejecutar clústeres efímeros de Dataproc por trabajo.',
        },
      ],
      explanation:
        'La práctica arquitectónica clave al migrar Hadoop/Spark a GCP es desacoplar almacenamiento y metadatos del cómputo. Reemplazar HDFS por Cloud Storage (mediante el Cloud Storage Connector con rutas `gs://`) elimina el factor de replicación 3x y permite destruir los clústeres al terminar cada carga. Mover el catálogo a Dataproc Metastore proporciona un servicio gestionado y persistente compatible con Hive Thrift compartido entre todos los clústeres efímeros.',
      examTip:
        'Migración Hadoop/Spark a GCP = desacoplar cómputo, almacenamiento y metadatos: HDFS → Cloud Storage (`gs://`), Hive Metastore → Dataproc Metastore, clúster permanente → Dataproc efímero (o Serverless).',
      distractors: {
        A: 'Mantener HDFS en discos persistentes y el Metastore en el nodo maestro mantiene acoplados cómputo y almacenamiento, obligando a pagar el clúster 24/7 para solo 6 horas de uso diario.',
        B: 'Cloud Filestore es un sistema de archivos NFS POSIX mucho más caro que Cloud Storage a escala de 400 TB, no ofrece el rendimiento paralelo de almacenamiento de objetos y no reemplaza un Hive Metastore transaccional.',
        C: 'BigQuery Storage Read API sirve para leer datos de BigQuery en paralelo; no es un servicio Hive Thrift Metastore para tablas de Spark/Hive en GCS.',
      },
    },
  },

  {
    id: 'exam1-09',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Datastream', 'CDC', 'BigQuery', 'Oracle'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/datastream/docs/overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A logistics enterprise runs a mission-critical on-premises Oracle 19c OLTP database processing 1,500 transactions per second over Cloud Interconnect. The operations team needs all inserts, updates, and hard deletes continuously replicated into BigQuery with sub-minute latency so supply-chain dashboards stay near real-time. The DBA team strictly forbids running periodic JDBC `SELECT` polling queries against the primary Oracle database during business hours due to CPU contention, and wants a serverless, fully managed GCP replication service. Which service should you choose?',
      options: [
        {
          label: 'A',
          text: 'Database Migration Service (DMS) configured with a continuous migration job targeting BigQuery.',
        },
        {
          label: 'B',
          text: 'Datastream for BigQuery configured with private connectivity over Cloud Interconnect to read Oracle redo logs via log-based CDC.',
        },
        {
          label: 'C',
          text: 'BigQuery Data Transfer Service configured with a 15-minute incremental schedule connected to Oracle over JDBC.',
        },
        {
          label: 'D',
          text: 'Cloud Composer triggering a Dataflow JDBC-to-BigQuery template every 5 minutes using an `updated_at` watermark column.',
        },
      ],
      explanation:
        'Datastream is Google Cloud’s serverless, managed Change Data Capture (CDC) and replication service that reads directly from database transaction logs (such as Oracle LogMiner/Binary Reader redo logs, PostgreSQL WAL, MySQL binlogs, and SQL Server) and replicates inserts, updates, and hard deletes directly into BigQuery (Datastream for BigQuery) or Cloud Storage with near-real-time latency and minimal impact on the source OLTP database.',
      examTip:
        'Know the exact boundary: Datastream = serverless log-based CDC into BigQuery or Cloud Storage (analytics replication); Database Migration Service (DMS) = migrating live OLTP databases into Cloud SQL, AlloyDB, or Spanner.',
      distractors: {
        A: 'Database Migration Service (DMS) migrates operational databases into GCP OLTP engines (Cloud SQL, AlloyDB, Spanner); it does not support BigQuery as a destination.',
        C: 'BigQuery Data Transfer Service does not perform log-based CDC from on-premises Oracle databases and cannot meet sub-minute latency or capture hard deletes without polling.',
        D: 'Periodic JDBC polling violates the DBA’s ban on source query load, misses hard deletes (`DELETE` statements leave no `updated_at` row), and fails the sub-minute latency requirement.',
      },
    },
    es: {
      question:
        'Una empresa logística opera una base de datos OLTP Oracle 19c on-premises crítica que procesa 1,500 transacciones por segundo conectada vía Cloud Interconnect. El equipo de operaciones necesita replicar continuamente inserciones, actualizaciones y borrados físicos (`DELETE`) hacia BigQuery con latencia inferior al minuto para mantener actualizados los paneles de cadena de suministro. Los DBAs prohíben estrictamente ejecutar consultas JDBC periódicas (`SELECT`) de sondeo contra la base primaria de Oracle por contención de CPU, y exigen un servicio serverless totalmente gestionado de GCP. ¿Qué servicio debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Database Migration Service (DMS) configurado con un trabajo de migración continua apuntando a BigQuery.',
        },
        {
          label: 'B',
          text: 'Datastream for BigQuery configurado con conectividad privada sobre Cloud Interconnect para leer los redo logs de Oracle mediante CDC basado en logs.',
        },
        {
          label: 'C',
          text: 'BigQuery Data Transfer Service configurado con una programación incremental cada 15 minutos conectado a Oracle mediante JDBC.',
        },
        {
          label: 'D',
          text: 'Cloud Composer disparando una plantilla Dataflow JDBC-to-BigQuery cada 5 minutos usando una columna watermark `updated_at`.',
        },
      ],
      explanation:
        'Datastream es el servicio serverless gestionado de Change Data Capture (CDC) de Google Cloud. Lee directamente los logs transaccionales de la base origen (redo logs de Oracle, WAL de PostgreSQL, binlog de MySQL, SQL Server) y replica inserciones, actualizaciones y borrados directamente en BigQuery (Datastream for BigQuery) o Cloud Storage con latencia casi en tiempo real y mínimo impacto en el OLTP origen.',
      examTip:
        'Distingue con precisión: Datastream = CDC serverless basado en logs hacia BigQuery o Cloud Storage (analítica); Database Migration Service (DMS) = migración OLTP hacia Cloud SQL, AlloyDB o Spanner.',
      distractors: {
        A: 'Database Migration Service (DMS) migra bases operacionales hacia motores OLTP de GCP (Cloud SQL, AlloyDB, Spanner); no soporta BigQuery como destino.',
        C: 'BigQuery Data Transfer Service no realiza CDC basado en logs desde Oracle on-premises, ni cumple la latencia subminuto ni captura borrados físicos.',
        D: 'El sondeo JDBC periódico incumple la restricción de los DBAs sobre carga en el primario, no captura borrados físicos (`DELETE`) y tampoco alcanza latencia inferior al minuto.',
      },
    },
  },

  {
    id: 'exam1-10',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['DMS', 'Cloud SQL', 'PostgreSQL', 'Migration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/database-migration/docs/postgres/overview',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A SaaS provider is migrating a 2.4 TB production PostgreSQL 14 database from Amazon RDS to Cloud SQL for PostgreSQL. The application serves global customers 24/7 and business stakeholders mandate a cutover maintenance window of under 5 minutes with zero committed data loss. You want a Google Cloud managed, serverless migration workflow without standing up third-party replication VMs. What should you use?',
      options: [
        {
          label: 'A',
          text: 'Database Migration Service (DMS) configured as a continuous migration job using PostgreSQL logical replication (`pglogical`) from Amazon RDS to Cloud SQL, followed by promotion during cutover.',
        },
        {
          label: 'B',
          text: 'Run `pg_dump` from Amazon RDS into a Cloud Storage bucket via Storage Transfer Service, then import the dump into Cloud SQL using `gcloud sql import sql`.',
        },
        {
          label: 'C',
          text: 'Configure Datastream to continuously replicate WAL changes from Amazon RDS directly into a Cloud SQL for PostgreSQL instance.',
        },
        {
          label: 'D',
          text: 'Configure a Dataflow streaming pipeline using `JdbcIO` to poll modified tables from Amazon RDS and upsert rows into Cloud SQL.',
        },
      ],
      explanation:
        'Database Migration Service (DMS) is Google Cloud’s serverless, managed service specifically engineered for migrating relational databases (such as Amazon RDS PostgreSQL, MySQL, Oracle, or SQL Server) into Cloud SQL or AlloyDB. A continuous DMS migration job performs an initial snapshot dump and then streams ongoing changes via PostgreSQL logical replication (`pglogical`) until replication lag nears zero, enabling application cutover and replica promotion in under 5 minutes.',
      examTip:
        'Minimal-downtime OLTP migration from AWS RDS / on-prem PostgreSQL or MySQL to Cloud SQL or AlloyDB = Database Migration Service (DMS) continuous migration job.',
      distractors: {
        B: 'A `pg_dump` / `gcloud sql import` approach on a 2.4 TB database requires hours of dump, transfer, and restore downtime to prevent split-brain writes, violating the <5-minute cutover SLA.',
        C: 'Datastream only writes to BigQuery or Cloud Storage; it cannot target Cloud SQL as a destination for homogeneous OLTP database migration and promotion.',
        D: 'Building a custom Dataflow `JdbcIO` polling pipeline does not handle DDL/schema replication, foreign keys, sequences, or hard deletes cleanly and adds unnecessary operational complexity.',
      },
    },
    es: {
      question:
        'Un proveedor SaaS está migrando una base de datos productiva PostgreSQL 14 de 2.4 TB desde Amazon RDS hacia Cloud SQL for PostgreSQL. La aplicación atiende a clientes globales 24/7 y el negocio exige una ventana de mantenimiento de corte (cutover) inferior a 5 minutos sin pérdida de transacciones confirmadas. Deseas un flujo de migración serverless gestionado por Google Cloud sin mantener VMs de replicación de terceros. ¿Qué debes usar?',
      options: [
        {
          label: 'A',
          text: 'Database Migration Service (DMS) configurado como trabajo de migración continua usando replicación lógica de PostgreSQL (`pglogical`) desde Amazon RDS a Cloud SQL, seguido de promoción en el cutover.',
        },
        {
          label: 'B',
          text: 'Ejecutar `pg_dump` desde Amazon RDS hacia un bucket de Cloud Storage vía Storage Transfer Service y luego importar el volcado en Cloud SQL con `gcloud sql import sql`.',
        },
        {
          label: 'C',
          text: 'Configurar Datastream para replicar continuamente cambios WAL desde Amazon RDS directamente hacia una instancia de Cloud SQL for PostgreSQL.',
        },
        {
          label: 'D',
          text: 'Configurar un pipeline streaming de Dataflow usando `JdbcIO` para sondear tablas modificadas en Amazon RDS y hacer upsert en Cloud SQL.',
        },
      ],
      explanation:
        'Database Migration Service (DMS) es el servicio serverless gestionado de Google Cloud diseñado específicamente para migrar bases de datos relacionales (como Amazon RDS PostgreSQL, MySQL, Oracle o SQL Server) hacia Cloud SQL o AlloyDB. Un trabajo continuo de DMS ejecuta un volcado inicial y replica cambios en curso mediante replicación lógica (`pglogical`) hasta que el lag es casi cero, permitiendo promover la instancia y realizar el cutover en menos de 5 minutos.',
      examTip:
        'Migración OLTP con mínimo downtime desde AWS RDS / on-prem PostgreSQL o MySQL hacia Cloud SQL o AlloyDB = Database Migration Service (DMS) en modo continuo.',
      distractors: {
        B: 'Un enfoque de `pg_dump` y `gcloud sql import` en una base de 2.4 TB requiere horas de indisponibilidad de escritura durante el volcado y restauración, incumpliendo el SLA de <5 minutos.',
        C: 'Datastream solo escribe en BigQuery o Cloud Storage; no soporta Cloud SQL como destino para migraciones OLTP ni promoción de réplicas.',
        D: 'Un pipeline personalizado en Dataflow con `JdbcIO` no replica DDLs, secuencias ni borrados físicos de forma limpia y añade mantenimiento innecesario.',
      },
    },
  },

  {
    id: 'exam1-11',
    examId: 'mock-1',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Storage Transfer Service', 'Cloud Storage', 'AWS S3', 'Migration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage-transfer/docs/overview',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A retail analytics organization is exiting AWS and needs to migrate 60 TB of historical Parquet analytics files (roughly 1.8 million objects) from Amazon S3 into a Cloud Storage bucket in `us-central1`. Because legacy AWS jobs will continue appending new files to S3 for the next 30 days during parallel validation, the migration must run on a daily incremental sync schedule, automatically verify object checksums, and require no custom transfer infrastructure. Which service should you select?',
      options: [
        {
          label: 'A',
          text: 'Order a Transfer Appliance, copy the 60 TB from Amazon S3 onto the appliance, and ship it to a Google Cloud upload facility.',
        },
        {
          label: 'B',
          text: 'Provision a high-CPU Compute Engine VM and run a cron job executing `gcloud storage cp -r s3://... gs://...` every night.',
        },
        {
          label: 'C',
          text: 'Configure a recurring Storage Transfer Service (STS) job from the Amazon S3 bucket to the target Cloud Storage bucket.',
        },
        {
          label: 'D',
          text: 'Use BigQuery Omni with an AWS connection to query the S3 bucket directly without moving data into Cloud Storage.',
        },
      ],
      explanation:
        'Storage Transfer Service (STS) is Google Cloud’s managed, serverless service optimized for high-throughput cloud-to-cloud transfers (such as Amazon S3 or Azure Blob Storage to Cloud Storage) as well as large on-premises transfers. It natively supports scheduled recurring incremental syncs (transferring only new or modified objects), automatic integrity checksum verification, retries, and bandwidth management without provisioning VMs.',
      examTip:
        'Cloud-to-cloud object migration (Amazon S3 / Azure Blob → GCS) with scheduled sync & checksums = Storage Transfer Service (STS). Reserve Transfer Appliance strictly for massive ON-PREMISES transfers over slow/constrained WAN links!',
      distractors: {
        A: 'Transfer Appliance is a physical hardware appliance meant for moving massive on-premises datasets when network bandwidth is severely limited; it cannot be plugged into AWS S3 data centers.',
        B: 'Running `gcloud storage cp` from a single Compute Engine VM creates a single-node network/CPU bottleneck, requires managing VM reliability and credentials manually, and lacks managed incremental sync monitoring.',
        D: 'BigQuery Omni enables in-place multi-cloud analytics on S3 without moving data, which fails the business mandate to migrate files into Cloud Storage and exit AWS.',
      },
    },
    es: {
      question:
        'Una organización de analítica retail está abandonando AWS y necesita migrar 60 TB de archivos históricos Parquet (aproximadamente 1.8 millones de objetos) desde Amazon S3 hacia un bucket de Cloud Storage en `us-central1`. Como los trabajos legados en AWS seguirán añadiendo archivos nuevos a S3 durante los próximos 30 días de validación en paralelo, la migración debe ejecutarse en una sincronización incremental diaria, verificar automáticamente los checksums de los objetos y no requerir infraestructura personalizada de transferencia. ¿Qué servicio debes seleccionar?',
      options: [
        {
          label: 'A',
          text: 'Solicitar un Transfer Appliance, copiar los 60 TB desde Amazon S3 al dispositivo físico y enviarlo a un centro de carga de Google Cloud.',
        },
        {
          label: 'B',
          text: 'Aprovisionar una VM de Compute Engine con alta CPU y ejecutar un cron nocturno con `gcloud storage cp -r s3://... gs://...`.',
        },
        {
          label: 'C',
          text: 'Configurar un trabajo recurrente en Storage Transfer Service (STS) desde el bucket de Amazon S3 hacia el bucket destino en Cloud Storage.',
        },
        {
          label: 'D',
          text: 'Usar BigQuery Omni con una conexión AWS para consultar el bucket S3 directamente sin mover los datos a Cloud Storage.',
        },
      ],
      explanation:
        'Storage Transfer Service (STS) es el servicio serverless gestionado de Google Cloud optimizado para transferencias de alto rendimiento entre nubes (Amazon S3 o Azure Blob Storage hacia Cloud Storage). Ofrece sincronización incremental programada (copiando solo objetos nuevos o modificados), verificación automática de integridad mediante checksums, reintentos y escalado automático sin aprovisionar VMs.',
      examTip:
        'Migración de objetos nube-a-nube (Amazon S3 / Azure Blob → GCS) con sincronización periódica y checksums = Storage Transfer Service (STS). Transfer Appliance es solo para grandes volúmenes ON-PREMISES con ancho de banda muy limitado.',
      distractors: {
        A: 'Transfer Appliance es un dispositivo físico para migraciones on-premises con enlaces WAN lentos; no puede conectarse físicamente a centros de datos de AWS S3.',
        B: 'Ejecutar `gcloud storage cp` desde una sola VM crea un cuello de botella en un único nodo y exige gestionar manualmente fiabilidad, reintentos y credenciales.',
        D: 'BigQuery Omni consulta datos in situ en S3 sin moverlos, lo cual incumple el requisito de migrar los archivos a Cloud Storage para salir de AWS.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 2: INGESTING AND PROCESSING THE DATA (exam1-12 to exam1-24)
  // =========================================================================

  {
    id: 'exam1-12',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Data Transfer Service', 'SaaS Ingestion', 'BigQuery', 'Zero-Code'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/dts-introduction',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A digital marketing team wants to centralize daily campaign performance data from Google Ads, Campaign Manager 360, YouTube Channel Reports, and scheduled Parquet exports from an external partner’s Amazon S3 bucket directly into BigQuery. The team has no software engineers available to write or maintain extraction scripts, needs automatic backfill support for missed days, and wants the lowest possible operational overhead. Which ingestion approach should you recommend?',
      options: [
        {
          label: 'A',
          text: 'Build a Pub/Sub and Dataflow streaming pipeline using custom Python `DoFn` REST clients to poll the Google Ads, Campaign Manager, and S3 APIs.',
        },
        {
          label: 'B',
          text: 'Deploy Cloud Composer with custom PythonOperators calling Google Ads and S3 APIs, staging CSVs in Cloud Storage, and triggering `bq load` jobs.',
        },
        {
          label: 'C',
          text: 'Use Datastream to establish continuous log-based replication from Google Ads, Campaign Manager 360, and Amazon S3 into BigQuery.',
        },
        {
          label: 'D',
          text: 'Configure scheduled transfers in BigQuery Data Transfer Service (BQ DTS) using its native managed connectors for Google Ads, Campaign Manager 360, YouTube, and Amazon S3.',
        },
      ],
      explanation:
        'BigQuery Data Transfer Service (BQ DTS) automates scheduled, zero-code data movement directly into BigQuery from Google SaaS applications (Google Ads, Campaign Manager 360, Google Play, YouTube, Merchant Center), Cloud Storage, Amazon S3, Amazon Redshift, Teradata, and third-party marketplace connectors. It natively handles schema mapping, scheduled runs, and historical backfills without writing code or running clusters.',
      examTip:
        'Zero-code scheduled ingestion of Google Marketing/SaaS sources (Google Ads, Campaign Manager, YouTube) or recurring S3/GCS drops directly into BigQuery = BigQuery Data Transfer Service (BQ DTS).',
      distractors: {
        A: 'Pub/Sub + Dataflow is built for real-time event streaming and custom programmatic transformations, requiring significant code development and maintenance.',
        B: 'Cloud Composer requires running a managed Airflow/GKE environment plus writing and maintaining custom API pagination, auth, and retry code.',
        C: 'Datastream performs log-based CDC from relational databases (Oracle, PostgreSQL, MySQL, SQL Server) and does not integrate with SaaS marketing APIs or S3 object stores.',
      },
    },
    es: {
      question:
        'Un equipo de marketing digital quiere centralizar diariamente los datos de rendimiento de campañas desde Google Ads, Campaign Manager 360, YouTube Channel Reports y exportaciones Parquet programadas de un bucket Amazon S3 de un socio directamente en BigQuery. El equipo no cuenta con ingenieros de software para escribir o mantener scripts de extracción, necesita soporte automático de backfill para días omitidos y busca la menor carga operativa posible. ¿Qué enfoque de ingesta debes recomendar?',
      options: [
        {
          label: 'A',
          text: 'Construir un pipeline streaming en Pub/Sub y Dataflow usando clientes REST en Python dentro de `DoFn` para sondear las APIs de Google Ads, Campaign Manager y S3.',
        },
        {
          label: 'B',
          text: 'Desplegar Cloud Composer con PythonOperators personalizados que llamen a las APIs de Google Ads y S3, guarden CSVs en Cloud Storage y lancen trabajos `bq load`.',
        },
        {
          label: 'C',
          text: 'Usar Datastream para establecer replicación continua basada en logs desde Google Ads, Campaign Manager 360 y Amazon S3 hacia BigQuery.',
        },
        {
          label: 'D',
          text: 'Configurar transferencias programadas en BigQuery Data Transfer Service (BQ DTS) utilizando sus conectores gestionados nativos para Google Ads, Campaign Manager 360, YouTube y Amazon S3.',
        },
      ],
      explanation:
        'BigQuery Data Transfer Service (BQ DTS) automatiza la ingesta programada sin código directamente en BigQuery desde aplicaciones SaaS de Google (Google Ads, Campaign Manager 360, YouTube, Google Play), Cloud Storage, Amazon S3, Redshift y conectores de terceros. Gestiona de forma nativa esquemas, ejecuciones programadas y backfills históricos sin escribir código ni administrar infraestructura.',
      examTip:
        'Ingesta programada sin código desde fuentes SaaS de marketing de Google (Ads, Campaign Manager, YouTube) o cargas periódicas de S3/GCS a BigQuery = BigQuery Data Transfer Service (BQ DTS).',
      distractors: {
        A: 'Pub/Sub + Dataflow está pensado para streaming de eventos y transformaciones programáticas complejas, exigiendo desarrollo y mantenimiento de código.',
        B: 'Cloud Composer implica mantener un entorno gestionado de Airflow/GKE y escribir código personalizado de autenticación, paginación y reintentos.',
        C: 'Datastream realiza CDC basado en logs desde bases de datos relacionales (Oracle, PostgreSQL, MySQL, SQL Server), no desde APIs SaaS de marketing ni buckets S3.',
      },
    },
  },

  {
    id: 'exam1-13',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Data Fusion', 'No-Code ETL', 'Data Lineage', 'SAP'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/data-fusion/docs/concepts/overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A manufacturing conglomerate wants business analysts—who have no Java, Python, or Spark programming experience—to build and maintain ETL pipelines that extract tables from on-premises SAP ERP and Salesforce CRM, apply visual cleansing/masking transformations, and load them into BigQuery. Compliance auditors also require automatic field-level data lineage showing how each source SAP column maps to downstream BigQuery columns. Which Google Cloud service best fits these requirements?',
      options: [
        {
          label: 'A',
          text: 'Dataform with custom SQLX pipelines and BigQuery External Connections.',
        },
        {
          label: 'B',
          text: 'Cloud Data Fusion using its visual pipeline studio, pre-built SAP/Salesforce Hub connectors, Wrangler, and built-in field-level lineage.',
        },
        {
          label: 'C',
          text: 'Dataflow using Google-provided Classic Templates triggered via Cloud Scheduler.',
        },
        {
          label: 'D',
          text: 'Dataproc Serverless running PySpark ETL notebooks orchestrated by Cloud Composer.',
        },
      ],
      explanation:
        'Cloud Data Fusion (built on open-source CDAP) is Google Cloud’s fully managed, code-free visual data integration service. It provides an extensive Hub of enterprise connectors (including SAP ERP/BW and Salesforce), interactive visual data preparation via Wrangler, and automatic dataset- and field-level data lineage out of the box—ideal for business analysts who cannot write Spark or Beam code.',
      examTip:
        'Keywords on the exam pointing straight to Cloud Data Fusion: "business analysts / non-programmers", "visual drag-and-drop / code-free ETL", "SAP / Salesforce / mainframe pre-built connectors", "Wrangler", and "field-level lineage".',
      distractors: {
        A: 'Dataform runs SQL transformations strictly inside BigQuery and cannot connect visually to SAP ERP or Salesforce CRM to extract external enterprise data.',
        C: 'Google-provided Dataflow templates cover common GCP-to-GCP patterns and lack a visual drag-and-drop ETL canvas, SAP/Salesforce Hub connectors, and built-in field-level lineage.',
        D: 'Dataproc Serverless with PySpark and Cloud Composer requires strong Python/Spark engineering skills, violating the no-code requirement for business analysts.',
      },
    },
    es: {
      question:
        'Un conglomerado industrial desea que analistas de negocio —sin experiencia programando en Java, Python o Spark— construyan y mantengan pipelines ETL que extraigan tablas de SAP ERP on-premises y Salesforce CRM, apliquen transformaciones visuales de limpieza y enmascaramiento, y carguen los resultados en BigQuery. Además, los auditores de cumplimiento exigen linaje automático a nivel de campo que muestre cómo cada columna origen de SAP se mapea a columnas de BigQuery. ¿Qué servicio de Google Cloud encaja mejor?',
      options: [
        {
          label: 'A',
          text: 'Dataform con pipelines SQLX personalizados y BigQuery External Connections.',
        },
        {
          label: 'B',
          text: 'Cloud Data Fusion utilizando su estudio visual de pipelines, conectores preconstruidos del Hub para SAP/Salesforce, Wrangler y linaje integrado a nivel de campo.',
        },
        {
          label: 'C',
          text: 'Dataflow usando Classic Templates provistos por Google disparados mediante Cloud Scheduler.',
        },
        {
          label: 'D',
          text: 'Dataproc Serverless ejecutando notebooks PySpark ETL orquestados por Cloud Composer.',
        },
      ],
      explanation:
        'Cloud Data Fusion (basado en CDAP) es el servicio gestionado de integración visual de datos sin código de Google Cloud. Ofrece un amplio Hub de conectores empresariales (incluidos SAP y Salesforce), preparación visual interactiva con Wrangler y linaje automático a nivel de dataset y de campo, siendo ideal para analistas de negocio sin perfil programador.',
      examTip:
        'Palabras clave en el examen para Cloud Data Fusion: "analistas de negocio / sin código", "interfaz visual / drag-and-drop", "conectores SAP / Salesforce / ERP", "Wrangler" y "linaje a nivel de campo".',
      distractors: {
        A: 'Dataform ejecuta transformaciones SQL únicamente dentro de BigQuery y no ofrece conectores visuales de extracción desde SAP ERP o Salesforce.',
        C: 'Las plantillas de Dataflow no proporcionan un diseñador visual no-code, carecen de conectores empresariales SAP/Salesforce listos para usar y no ofrecen linaje visual a nivel de campo.',
        D: 'Dataproc Serverless con PySpark y Cloud Composer requiere habilidades de programación en Python y Spark, incumpliendo el requisito no-code.',
      },
    },
  },

  {
    id: 'exam1-14',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Session Windows', 'Streaming'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/concepts/streaming-pipelines#windows',
    codeSnippet: `(
    p
    | "ReadClicks" >> beam.io.ReadFromPubSub(subscription=SUBSCRIPTION)
    | "ParseEvent" >> beam.Map(parse_click_json)
    | "KeyByUser"  >> beam.Map(lambda e: (e["user_id"], e))
    # [INSERT WINDOWING TRANSFORM HERE]
    | "AggregateSession" >> beam.CombinePerKey(SessionSummaryFn())
)`,
    correctAnswers: ['C'],
    en: {
      question:
        'An online retailer processes 120,000 clickstream events per second in a streaming Dataflow pipeline written in Python Apache Beam (shown below). Product managers want to compute per-user shopping session metrics (duration, pages viewed, cart value) where a user’s session remains open as long as they keep clicking and closes only after 30 minutes of continuous inactivity for that specific user. Which windowing transform should replace the comment?',
      options: [
        {
          label: 'A',
          text: '`| "Window" >> beam.WindowInto(beam.window.FixedWindows(30 * 60))`',
        },
        {
          label: 'B',
          text: '`| "Window" >> beam.WindowInto(beam.window.SlidingWindows(30 * 60, 5 * 60))`',
        },
        {
          label: 'C',
          text: '`| "Window" >> beam.WindowInto(beam.window.Sessions(30 * 60))`',
        },
        {
          label: 'D',
          text: '`| "Window" >> beam.WindowInto(beam.window.GlobalWindows(), trigger=trigger.Repeatedly(trigger.AfterProcessingTime(30 * 60)), accumulation_mode=trigger.AccumulationMode.DISCARDING)`',
        },
      ],
      explanation:
        'Apache Beam Session Windows (`beam.window.Sessions(gap_size)` in Python or `Sessions.withGapDuration(Duration.standardMinutes(30))` in Java) dynamically group elements per key (`user_id`) into variable-length windows separated by a specified gap of inactivity. Each new event from a user extends their session window until 30 minutes of event-time inactivity pass, accurately capturing real user journeys regardless of total duration.',
      examTip:
        'Beam window cheat sheet: non-overlapping equal intervals = `FixedWindows`; overlapping rolling averages = `SlidingWindows`; per-key bursts separated by an inactivity gap = `Sessions` (`Sessions.withGapDuration` / `beam.window.Sessions`).',
      distractors: {
        A: '`FixedWindows(1800)` slices time into rigid 30-minute wall-clock buckets (e.g., 10:00–10:30, 10:30–11:00), arbitrarily splitting active shopping sessions that cross a half-hour boundary.',
        B: '`SlidingWindows(1800, 300)` assigns every click to six overlapping 30-minute windows, causing duplicate counting across windows rather than delineating distinct inactivity-bounded sessions.',
        D: 'A `GlobalWindows` processing-time trigger fires globally every 30 minutes of wall-clock time regardless of individual user event timestamps or inactivity gaps, breaking session semantics and out-of-order event accuracy.',
      },
    },
    es: {
      question:
        'Un comercio electrónico procesa 120,000 eventos de clickstream por segundo en un pipeline streaming de Dataflow escrito en Apache Beam para Python (mostrado abajo). Los gerentes de producto desean calcular métricas por sesión de compra de cada usuario (duración, páginas vistas, valor del carrito), de modo que la sesión permanezca abierta mientras el usuario siga haciendo clic y se cierre únicamente tras 30 minutos de inactividad continua para ese usuario específico. ¿Qué transformación de ventanas debe reemplazar el comentario?',
      options: [
        {
          label: 'A',
          text: '`| "Window" >> beam.WindowInto(beam.window.FixedWindows(30 * 60))`',
        },
        {
          label: 'B',
          text: '`| "Window" >> beam.WindowInto(beam.window.SlidingWindows(30 * 60, 5 * 60))`',
        },
        {
          label: 'C',
          text: '`| "Window" >> beam.WindowInto(beam.window.Sessions(30 * 60))`',
        },
        {
          label: 'D',
          text: '`| "Window" >> beam.WindowInto(beam.window.GlobalWindows(), trigger=trigger.Repeatedly(trigger.AfterProcessingTime(30 * 60)), accumulation_mode=trigger.AccumulationMode.DISCARDING)`',
        },
      ],
      explanation:
        'Las Session Windows de Apache Beam (`beam.window.Sessions(gap_size)` en Python o `Sessions.withGapDuration(Duration.standardMinutes(30))` en Java) agrupan elementos dinámicamente por clave (`user_id`) en ventanas de duración variable delimitadas por un intervalo de inactividad. Cada nuevo clic del usuario extiende su ventana hasta que transcurren 30 minutos de inactividad en tiempo de evento.',
      examTip:
        'Resumen rápido de ventanas Beam: intervalos fijos sin solapamiento = `FixedWindows`; promedios móviles solapados = `SlidingWindows`; actividad por usuario separada por inactividad = `Sessions`.',
      distractors: {
        A: '`FixedWindows(1800)` corta el tiempo en bloques rígidos de 30 minutos (10:00–10:30, 10:30–11:00), partiendo artificialmente sesiones activas que cruzan la media hora.',
        B: '`SlidingWindows(1800, 300)` coloca cada clic en seis ventanas solapadas de 30 minutos, generando conteos repetidos en lugar de sesiones delimitadas por inactividad.',
        D: 'Un trigger de `AfterProcessingTime` en `GlobalWindows` dispara cada 30 minutos de reloj sin considerar la inactividad individual de cada usuario ni el event time de eventos tardíos.',
      },
    },
  },

  {
    id: 'exam1-15',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Pub/Sub', 'Dataflow', 'Storage Write API', 'Exactly-Once'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/concepts/streaming-with-cloud-pubsub#exactly-once',
    codeSnippet: null,
    correctAnswers: ['A', 'E'],
    en: {
      question:
        'A payments processor streams 40,000 card-authorization events per second from microservices into Pub/Sub, transforms them in a Dataflow streaming pipeline, and writes settlement records into BigQuery. Financial auditors report occasional duplicate rows in BigQuery caused by Pub/Sub at-least-once redeliveries and transient Dataflow worker retries. You must guarantee end-to-end exactly-once semantics from Pub/Sub through Dataflow into BigQuery without manual post-processing deduplication jobs. Which TWO changes should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Publish a unique deterministic message ID attribute (e.g., `auth_tx_id`) from the producer and configure `ReadFromPubSub` with `id_label` (`withIdAttribute` in Java) so Dataflow deduplicates Pub/Sub redeliveries.',
        },
        {
          label: 'B',
          text: 'Configure `WriteToBigQuery` with `method=WriteToBigQuery.Method.STREAMING_INSERTS` because the legacy `tabledata.insertAll` API guarantees permanent strict exactly-once writes via `insertId`.',
        },
        {
          label: 'C',
          text: 'Enable Pub/Sub Exactly-Once Delivery on the subscription and configure `WriteToBigQuery` with `method=WriteToBigQuery.Method.STORAGE_API_AT_LEAST_ONCE` for lowest write latency.',
        },
        {
          label: 'D',
          text: 'Enable Dataflow Streaming Engine (`--enable_streaming_engine`) with default Pub/Sub and BigQuery sink settings, since Streaming Engine automatically enforces end-to-end exactly-once across external sources and sinks.',
        },
        {
          label: 'E',
          text: 'Configure `WriteToBigQuery` to use the BigQuery Storage Write API (`method=WriteToBigQuery.Method.STORAGE_WRITE_API`) with its default exactly-once committed/offset-tracked stream mode.',
        },
      ],
      explanation:
        'Achieving true end-to-end exactly-once in a Pub/Sub → Dataflow → BigQuery pipeline requires both source deduplication and an exactly-once sink. On the input side, Pub/Sub provides at-least-once delivery; setting a deterministic custom ID attribute on published messages and specifying `id_label` (`withIdAttribute`) in `ReadFromPubSub` allows Dataflow’s internal streaming deduplication checkpointing to eliminate duplicate Pub/Sub messages (within the deduplication window). On the output side, using `WriteToBigQuery` with `Method.STORAGE_WRITE_API` (rather than legacy `STREAMING_INSERTS` or `STORAGE_API_AT_LEAST_ONCE`) leverages the BigQuery Storage Write API’s stream offset tracking to guarantee exactly-once ingestion into BigQuery.',
      examTip:
        'End-to-end exactly-once formula for Pub/Sub → Dataflow → BigQuery: (1) Custom ID attribute + `ReadFromPubSub(id_label=...)` / `withIdAttribute`, AND (2) `WriteToBigQuery` with `STORAGE_WRITE_API` (NOT `STORAGE_API_AT_LEAST_ONCE`, NOT legacy `STREAMING_INSERTS`).',
      distractors: {
        B: 'Legacy `STREAMING_INSERTS` (`insertAll`) only offers best-effort deduplication over a ~1-minute window and is higher cost; it does not provide strict exactly-once guarantees.',
        C: 'Choosing `STORAGE_API_AT_LEAST_ONCE` explicitly uses the Storage Write API default stream with at-least-once semantics, permitting duplicate rows in BigQuery on worker retries; furthermore, Dataflow’s managed Pub/Sub reader deduplicates via `id_label`, not Pub/Sub pull-subscriber exactly-once delivery.',
        D: 'Streaming Engine improves state/shuffle performance and autoscaling, but does not deduplicate application-level redeliveries lacking an `id_label` nor override an at-least-once BigQuery sink.',
      },
    },
    es: {
      question:
        'Un procesador de pagos transmite 40,000 eventos de autorización de tarjetas por segundo desde microservicios hacia Pub/Sub, los transforma en un pipeline streaming de Dataflow y escribe registros de liquidación en BigQuery. Los auditores financieros reportan filas duplicadas ocasionales en BigQuery causadas por reenvíos at-least-once de Pub/Sub y reintentos transitorios de workers en Dataflow. Debes garantizar semántica exactly-once de extremo a extremo desde Pub/Sub pasando por Dataflow hasta BigQuery sin procesos manuales posteriores de deduplicación. ¿Qué DOS cambios debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Publicar un atributo determinista de ID único (p. ej. `auth_tx_id`) desde el productor y configurar `ReadFromPubSub` con `id_label` (`withIdAttribute` en Java) para que Dataflow deduplique los reenvíos de Pub/Sub.',
        },
        {
          label: 'B',
          text: 'Configurar `WriteToBigQuery` con `method=WriteToBigQuery.Method.STREAMING_INSERTS` porque la API legada `tabledata.insertAll` garantiza escrituras strictly exactly-once permanentes mediante `insertId`.',
        },
        {
          label: 'C',
          text: 'Habilitar Pub/Sub Exactly-Once Delivery en la suscripción y configurar `WriteToBigQuery` con `method=WriteToBigQuery.Method.STORAGE_API_AT_LEAST_ONCE` para minimizar la latencia de escritura.',
        },
        {
          label: 'D',
          text: 'Habilitar Dataflow Streaming Engine (`--enable_streaming_engine`) manteniendo la configuración predeterminada de Pub/Sub y BigQuery, ya que Streaming Engine impone exactly-once extremo a extremo automáticamente.',
        },
        {
          label: 'E',
          text: 'Configurar `WriteToBigQuery` para usar la BigQuery Storage Write API (`method=WriteToBigQuery.Method.STORAGE_WRITE_API`) con su modo predeterminado exactly-once basado en seguimiento de offsets.',
        },
      ],
      explanation:
        'Lograr exactly-once real extremo a extremo en Pub/Sub → Dataflow → BigQuery exige deduplicación en la entrada y escritura exactamente una vez en el destino. En la entrada, enviar un atributo determinista de ID único y configurarlo con `id_label` (`withIdAttribute`) en `ReadFromPubSub` permite que el checkpointing de Dataflow descarte mensajes reenviados por Pub/Sub. En la salida, `Method.STORAGE_WRITE_API` utiliza la BigQuery Storage Write API con control transaccional de offsets para garantizar ingesta exactly-once en BigQuery.',
      examTip:
        'Fórmula exactly-once en Pub/Sub → Dataflow → BigQuery: (1) atributo ID único + `ReadFromPubSub(id_label=...)` / `withIdAttribute`, Y (2) `WriteToBigQuery` con `STORAGE_WRITE_API` (NO `STORAGE_API_AT_LEAST_ONCE`, NO `STREAMING_INSERTS` legado).',
      distractors: {
        B: 'El método legado `STREAMING_INSERTS` (`insertAll`) solo ofrece deduplicación best-effort durante ~1 minuto y no garantiza strictly exactly-once.',
        C: '`STORAGE_API_AT_LEAST_ONCE` utiliza explícitamente el stream at-least-once de la Storage Write API permitiendo duplicados ante reintentos; además el lector gestionado de Dataflow deduplíca mediante `id_label`.',
        D: 'Streaming Engine descarga el estado y el shuffle al servicio backend para rendimiento y autoescalado, pero no deduplíca mensajes duplicados de origen ni convierte un sink at-least-once en exactly-once.',
      },
    },
  },

  {
    id: 'exam1-16',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Hot Key', 'CombinePerKey'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/common-errors#hot-key',
    codeSnippet: `(
    windowed_events
    | "KeyByTenant" >> beam.Map(lambda e: (e["tenant_id"], e["revenue"]))
    | "GroupByTenant" >> beam.GroupByKey()
    | "SumRevenue" >> beam.Map(lambda kv: (kv[0], sum(kv[1])))
)`,
    correctAnswers: ['D'],
    en: {
      question:
        'A multi-tenant B2B analytics pipeline in Dataflow processes 200,000 events per second using the Apache Beam code shown below. Although there are 5,000 tenants, three Fortune 500 enterprise tenants generate 60% of total event volume. In Dataflow Monitoring, you observe severe hot-key warnings, 3 worker VMs pinned at 100% CPU with repeated OutOfMemory errors, and a stalling system watermark even though 37 other workers sit nearly idle. How should you refactor the pipeline to eliminate the bottleneck?',
      options: [
        {
          label: 'A',
          text: 'Increase `--max_num_workers` from 40 to 200 and upgrade worker machine types to `n2-highcpu-32` while keeping `GroupByKey()`.',
        },
        {
          label: 'B',
          text: 'Insert `beam.Reshuffle()` immediately before `beam.GroupByKey()` so events from the three enterprise tenants are distributed evenly across all workers.',
        },
        {
          label: 'C',
          text: 'Attach 2 TB SSD Persistent Disks (`--disk_size_gb=2000`) to every Dataflow worker so `GroupByKey()` can spill large iterables safely to disk.',
        },
        {
          label: 'D',
          text: 'Replace `GroupByKey()` and `Map(sum)` with `beam.CombinePerKey(sum).with_hot_key_fanout(...)` so Beam performs multi-stage partial aggregations across multiple workers before the final per-tenant combine.',
        },
      ],
      explanation:
        'With `GroupByKey()`, Apache Beam must send every raw element sharing the same `tenant_id` to a single worker for that key, creating a classic hot-key bottleneck that horizontal worker scaling cannot fix. Replacing `GroupByKey()` + `Map(sum)` with an associative/commutative `CombinePerKey(sum)` enables local worker-side pre-combining, and adding `.with_hot_key_fanout(...)` introduces an intermediate fan-out step that splits hot keys across multiple randomized sub-keys on different workers before combining the partial sums.',
      examTip:
        'Hot-key skew in Dataflow (`GroupByKey` bottleneck where few keys dominate traffic) = switch to `CombinePerKey` + `.with_hot_key_fanout(...)` (or manual key salting for non-combinable transforms). Adding more workers NEVER fixes a single hot key in `GroupByKey`!',
      distractors: {
        A: 'Adding more workers does not parallelize a single key inside `GroupByKey()`; all 60% of events for the three enterprise tenants still funnel onto just three worker threads.',
        B: '`beam.Reshuffle()` redistributes elements before grouping, but the subsequent `GroupByKey()` immediately co-locates all values for each hot `tenant_id` back onto a single worker.',
        C: 'Larger persistent disks do not solve single-worker CPU saturation or watermark stalls, and add unnecessary disk I/O cost.',
      },
    },
    es: {
      question:
        'Un pipeline analítico B2B multitenant en Dataflow procesa 200,000 eventos por segundo usando el código de Apache Beam mostrado abajo. Aunque existen 5,000 clientes (tenants), tres grandes empresas generan el 60% del volumen total de eventos. En Dataflow Monitoring observas alertas severas de hot-key, 3 VMs saturadas al 100% de CPU con errores OutOfMemory repetidos y un estancamiento del watermark mientras otros 37 workers permanecen casi inactivos. ¿Cómo debes refactorizar el pipeline para eliminar el cuello de botella?',
      options: [
        {
          label: 'A',
          text: 'Aumentar `--max_num_workers` de 40 a 200 y escalar el tipo de máquina a `n2-highcpu-32` manteniendo `GroupByKey()`.',
        },
        {
          label: 'B',
          text: 'Insertar `beam.Reshuffle()` inmediatamente antes de `beam.GroupByKey()` para distribuir los eventos de los tres clientes grandes entre todos los workers.',
        },
        {
          label: 'C',
          text: 'Adjuntar discos SSD Persistent Disks de 2 TB (`--disk_size_gb=2000`) a cada worker para que `GroupByKey()` pueda volcar iterables grandes a disco sin errores.',
        },
        {
          label: 'D',
          text: 'Reemplazar `GroupByKey()` y `Map(sum)` por `beam.CombinePerKey(sum).with_hot_key_fanout(...)` para que Beam realice agregaciones parciales multietapa en múltiples workers antes de la suma final por tenant.',
        },
      ],
      explanation:
        'Con `GroupByKey()`, Apache Beam está obligado a enviar todos los elementos con el mismo `tenant_id` a un único worker, provocando un cuello de botella de hot-key que no se resuelve añadiendo más workers. Cambiar a `CombinePerKey(sum)` habilita pre-agregación local y añadir `.with_hot_key_fanout(...)` divide las claves calientes en múltiples subclaves intermedias distribuidas entre varios workers antes de combinar los subtotales finales.',
      examTip:
        'Sesgo por clave caliente (hot-key) en Dataflow con `GroupByKey` = refactorizar a `CombinePerKey` + `.with_hot_key_fanout(...)` (o salting manual si no es asociativo). Añadir más workers NUNCA paraleliza una misma clave en `GroupByKey`.',
      distractors: {
        A: 'Escalar horizontalmente a 200 workers no divide una sola clave dentro de `GroupByKey()`; el 60% de los eventos seguirá convergiendo en solo tres workers.',
        B: '`beam.Reshuffle()` redistribuye temporalmente los elementos, pero inmediatamente después `GroupByKey()` vuelve a agrupar todos los eventos del mismo `tenant_id` en un único worker.',
        C: 'Agrandar los discos no resuelve la saturación de CPU de un solo hilo ni el estancamiento del watermark, y encarece la ejecución.',
      },
    },
  },

  {
    id: 'exam1-17',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Side Input', 'Stream Enrichment'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/concepts/beam-programming-model',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A streaming Dataflow pipeline ingests 50,000 point-of-sale events per second from Pub/Sub and must enrich every event with product category and margin fields stored in a 50 MB BigQuery catalog table. The product catalog is updated once per hour by a separate batch process, and end-to-end enrichment latency must remain under 2 seconds at minimal cost. Which Apache Beam pattern should you use?',
      options: [
        {
          label: 'A',
          text: 'Use the slowly changing Side Input pattern: trigger a `PeriodicImpulse` (or `GenerateSequence`) every hour inside a GlobalWindow to reload the 50 MB catalog into a `pvalue.AsDict` / `AsSingleton` side input cached in worker memory.',
        },
        {
          label: 'B',
          text: 'Execute a parameterized BigQuery SQL lookup query inside the `DoFn.process()` method for each incoming event using the BigQuery Python client.',
        },
        {
          label: 'C',
          text: 'Read the BigQuery catalog table once at pipeline startup as a bounded PCollection and join it with the unbounded Pub/Sub stream using `CoGroupByKey`.',
        },
        {
          label: 'D',
          text: 'Call the BigQuery Storage Read API from `DoFn.process()` on every incoming event to stream the matching product row without SQL overhead.',
        },
      ],
      explanation:
        'A 50 MB lookup table fits easily into worker RAM and changes only once per hour—the textbook use case for Apache Beam’s slowly changing Side Input pattern. By generating an hourly impulse (`PeriodicImpulse` / `GenerateSequence`) in a `GlobalWindow` with a repeating trigger, the pipeline reloads the 50 MB catalog from BigQuery/GCS into a `pvalue.AsDict` (or `AsSingleton`) side input broadcast to workers, delivering microsecond in-memory lookups at 50,000 events/sec with near-zero BigQuery query cost.',
      examTip:
        'Enriching a high-throughput Dataflow stream with a SMALL (tens of MBs) slowly changing table = Beam Side Input (`AsDict`/`AsSingleton`) + `PeriodicImpulse` refresh. If the lookup table is HUGE (hundreds of GBs / TBs) and fast-changing, use Cloud Bigtable or Memorystore (Redis) instead!',
      distractors: {
        B: 'Issuing 50,000 interactive BigQuery SQL queries per second immediately exceeds BigQuery concurrency quotas, introduces multi-second latency, and generates enormous scan costs.',
        C: 'Reading the catalog once at startup never picks up hourly catalog updates, and joining a bounded PCollection with an unbounded windowed stream via `CoGroupByKey` requires shuffling all 50,000 events/sec and breaks across window boundaries.',
        D: 'Opening a BigQuery Storage Read API session per element at 50,000 events/sec creates severe RPC/session overhead and throttling compared to an in-memory 50 MB side input.',
      },
    },
    es: {
      question:
        'Un pipeline streaming de Dataflow ingiere 50,000 eventos de punto de venta por segundo desde Pub/Sub y debe enriquecer cada evento con la categoría de producto y el margen almacenados en una tabla de catálogo de 50 MB en BigQuery. El catálogo se actualiza una vez por hora mediante un proceso batch independiente, y la latencia de enriquecimiento extremo a extremo debe mantenerse por debajo de 2 segundos al mínimo costo. ¿Qué patrón de Apache Beam debes utilizar?',
      options: [
        {
          label: 'A',
          text: 'Usar el patrón de Side Input de cambio lento: disparar `PeriodicImpulse` (o `GenerateSequence`) cada hora dentro de una `GlobalWindow` para recargar el catálogo de 50 MB como side input `pvalue.AsDict` / `AsSingleton` en la memoria de los workers.',
        },
        {
          label: 'B',
          text: 'Ejecutar una consulta SQL parametrizada de BigQuery dentro del método `DoFn.process()` por cada evento entrante usando el cliente Python de BigQuery.',
        },
        {
          label: 'C',
          text: 'Leer la tabla de catálogo de BigQuery una sola vez al iniciar el pipeline como una PCollection acotada y unirla con el stream de Pub/Sub mediante `CoGroupByKey`.',
        },
        {
          label: 'D',
          text: 'Llamar a la BigQuery Storage Read API desde `DoFn.process()` en cada evento entrante para leer la fila del producto sin sobrecarga SQL.',
        },
      ],
      explanation:
        'Una tabla de referencia de 50 MB cabe cómodamente en la RAM de los workers y solo cambia cada hora: es el caso de libro del patrón Side Input de cambio lento en Apache Beam. Al usar `PeriodicImpulse` (o `GenerateSequence`) cada hora en una `GlobalWindow`, el pipeline recarga el catálogo en un side input `AsDict` / `AsSingleton` en memoria, logrando búsquedas en microsegundos a 50,000 eventos/s y costo mínimo en BigQuery.',
      examTip:
        'Enriquecer un stream de Dataflow con una tabla PEQUEÑA (decenas de MB) de cambio lento = Beam Side Input (`AsDict`/`AsSingleton`) + `PeriodicImpulse`. Si el catálogo es GIGANTE (cientos de GB/TB) o cambia en milisegundos, usa Bigtable o Memorystore.',
      distractors: {
        B: 'Lanzar 50,000 consultas interactivas por segundo contra BigQuery agotaría de inmediato las cuotas de concurrencia, dispararía la latencia y generaría costos desorbitados.',
        C: 'Leer el catálogo solo al inicio nunca reflejaría las actualizaciones horarias, y hacer `CoGroupByKey` con un stream de 50,000 eventos/s forzaría un shuffle masivo innecesario.',
        D: 'Abrir sesiones de BigQuery Storage Read API por cada elemento a 50,000 eventos/s provoca saturación de RPC y throttling frente a una lectura local en RAM.',
      },
    },
  },

  {
    id: 'exam1-18',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Ordering Keys', 'Regional Endpoint', 'Streaming'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/ordering',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A digital banking platform publishes deposit, withdrawal, and fee events for 8 million customer accounts to a Pub/Sub topic so a downstream ledger service can compute accurate running balances. Events for the same `account_id` must be delivered strictly in the order they were published, whereas events across different accounts can be processed in parallel. How should you configure Pub/Sub publishers and subscriptions?',
      options: [
        {
          label: 'A',
          text: 'Attach `account_id` as the `ordering_key` on each message and publish to the default global endpoint (`pubsub.googleapis.com`) so Pub/Sub routes messages to the lowest-latency region automatically.',
        },
        {
          label: 'B',
          text: 'Attach `account_id` as the `ordering_key`, publish all messages for a given key to the same regional Pub/Sub endpoint (e.g., `us-central1-pubsub.googleapis.com`), and enable message ordering (`--enable-message-ordering`) on the subscription.',
        },
        {
          label: 'C',
          text: 'Create a dedicated Pub/Sub topic and pull subscription per `account_id` to isolate each customer’s ledger stream.',
        },
        {
          label: 'D',
          text: 'Enable Pub/Sub Exactly-Once Delivery on the subscription and rely on Pub/Sub’s built-in `publish_time` FIFO ordering guarantee without setting ordering keys.',
        },
      ],
      explanation:
        'Pub/Sub guarantees ordered delivery per key only when three conditions are met: (1) publishers set the `ordering_key` attribute (here, `account_id`), (2) publishers send messages for the same ordering key to the same **regional** Pub/Sub endpoint (such as `us-central1-pubsub.googleapis.com`), and (3) the receiving subscription has message ordering enabled (`--enable-message-ordering`). Because ordering is enforced per key, distinct `account_id` values still scale in parallel.',
      examTip:
        'Classic Pub/Sub exam trap: `ordering_key` + `--enable-message-ordering` on the subscription is NOT enough on its own—publishers MUST use a **regional endpoint** (`<region>-pubsub.googleapis.com`), because the global endpoint can route consecutive messages to different regions and break order!',
      distractors: {
        A: 'Publishing to the global endpoint (`pubsub.googleapis.com`) may route messages with the same `ordering_key` to different regions, which breaks Pub/Sub’s strict ordering guarantee.',
        C: 'Pub/Sub has a default quota of 10,000 topics per project; creating topics for 8 million accounts is completely infeasible.',
        D: 'Without ordering keys and message ordering enabled, Pub/Sub provides no FIFO ordering guarantee—even with Exactly-Once Delivery enabled, messages can arrive out of `publish_time` order.',
      },
    },
    es: {
      question:
        'Una plataforma de banca digital publica eventos de depósito, retiro y comisiones de 8 millones de cuentas en un tópico de Pub/Sub para que un servicio de libro mayor calcule saldos acumulados precisos. Los eventos de un mismo `account_id` deben entregarse estrictamente en el orden en que fueron publicados, mientras que los eventos de cuentas distintas pueden procesarse en paralelo. ¿Cómo debes configurar los publicadores y suscripciones de Pub/Sub?',
      options: [
        {
          label: 'A',
          text: 'Adjuntar `account_id` como `ordering_key` en cada mensaje y publicar hacia el endpoint global predeterminado (`pubsub.googleapis.com`) para que Pub/Sub enrute automáticamente a la región con menor latencia.',
        },
        {
          label: 'B',
          text: 'Adjuntar `account_id` como `ordering_key`, publicar todos los mensajes de una clave al mismo endpoint regional de Pub/Sub (p. ej., `us-central1-pubsub.googleapis.com`) y habilitar el ordenamiento de mensajes (`--enable-message-ordering`) en la suscripción.',
        },
        {
          label: 'C',
          text: 'Crear un tópico de Pub/Sub y una suscripción pull dedicada por cada `account_id` para aislar el flujo de cada cliente.',
        },
        {
          label: 'D',
          text: 'Habilitar Pub/Sub Exactly-Once Delivery en la suscripción y confiar en el ordenamiento FIFO automático por `publish_time` sin configurar ordering keys.',
        },
      ],
      explanation:
        'Pub/Sub garantiza entrega ordenada por clave únicamente cuando se cumplen tres condiciones: (1) el publicador establece `ordering_key` (`account_id`), (2) los mensajes para esa clave se publican en el mismo **endpoint regional** (`us-central1-pubsub.googleapis.com`), y (3) la suscripción tiene habilitado `--enable-message-ordering`. Como el orden aplica por clave, cuentas distintas siguen procesándose en paralelo.',
      examTip:
        'Trampa clásica de Pub/Sub en el examen: `ordering_key` + `--enable-message-ordering` NO basta si publicas al endpoint global; los publicadores DEBEN usar un **endpoint regional** (`<region>-pubsub.googleapis.com`).',
      distractors: {
        A: 'Publicar al endpoint global (`pubsub.googleapis.com`) puede dirigir mensajes consecutivos con el mismo `ordering_key` a regiones distintas, rompiendo la garantía de orden.',
        C: 'Pub/Sub tiene una cuota predeterminada de 10,000 tópicos por proyecto; es imposible crear un tópico por cada uno de los 8 millones de clientes.',
        D: 'Sin ordering keys ni ordenamiento habilitado, Pub/Sub no garantiza orden FIFO aunque Exactly-Once Delivery esté activo.',
      },
    },
  },

  {
    id: 'exam1-19',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Dead Letter', 'Error Handling'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/common-errors',
    codeSnippet: `class ParseTelemetry(beam.DoFn):
    def process(self, element):
        record = json.loads(element.decode("utf-8"))
        if "device_id" not in record or "reading" not in record:
            raise ValueError("Missing required telemetry fields")
        yield record`,
    correctAnswers: ['C'],
    en: {
      question:
        'An IoT streaming Dataflow pipeline reads 80,000 JSON telemetry messages per second from Pub/Sub using the `ParseTelemetry` `DoFn` shown below. Roughly 0.05% of devices intermittently emit truncated JSON or omit `device_id`. Whenever a bad message arrives, the unhandled exception causes Dataflow to retry the entire work bundle indefinitely, stalling processing of valid telemetry. You must prevent bad records from blocking the pipeline while storing the raw malformed payloads along with the exact parse error message in a BigQuery quarantine table for firmware debugging. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Attach a Pub/Sub Dead-Letter Topic with `max_delivery_attempts=5` to the subscription and leave `ParseTelemetry` unchanged so Pub/Sub redirects malformed payloads after 5 bundle failures.',
        },
        {
          label: 'B',
          text: 'Attach a strict Pub/Sub Avro schema to the topic so Pub/Sub rejects malformed JSON payloads at publish time.',
        },
        {
          label: 'C',
          text: 'Wrap the parsing and validation logic in a `try/except` block inside `ParseTelemetry`, emit invalid records with error metadata via `pvalue.TaggedOutput("dead_letter", ...)` using `.with_outputs(...)`, and write that side output to the BigQuery quarantine table.',
        },
        {
          label: 'D',
          text: 'Wrap `ParseTelemetry` in a `try/except` block that logs a warning to Cloud Logging and returns without yielding so the bundle succeeds immediately.',
        },
      ],
      explanation:
        'In Apache Beam / Dataflow streaming pipelines, unhandled exceptions inside a `DoFn` trigger indefinite bundle retries that stall valid messages in the same bundle. The standard Dataflow dead-letter pattern catches parse/validation exceptions inside `DoFn.process()`, emits the raw payload plus exception details to a tagged side output (`pvalue.TaggedOutput("dead_letter", ...)` via `.with_outputs("dead_letter", main="valid")`), and routes the dead-letter PCollection to a BigQuery quarantine table (or GCS/Pub/Sub) while valid records flow uninterrupted.',
      examTip:
        'Poison-pill malformed payloads inside Dataflow transformations = Beam multi-output dead-letter pattern (`try/except` + `pvalue.TaggedOutput` / `TupleTag` + `.with_outputs()`) routed to a BigQuery/GCS error sink. Pub/Sub Dead-Letter Topics handle subscription delivery failures, NOT structured application-level parse exceptions inside Dataflow `DoFn`s!',
      distractors: {
        A: 'Dataflow’s managed Pub/Sub reader retries failing streaming bundles indefinitely inside Beam workers rather than cleanly nacking individual malformed messages with error details; a Pub/Sub DLT alone will not capture the application parse error reason or stop downstream `DoFn` stalls.',
        B: 'Rejecting malformed messages at publish time discards the raw payloads at the edge devices instead of capturing them in the BigQuery quarantine table for firmware debugging.',
        D: 'Silently swallowing exceptions prevents stalls but loses the malformed payloads and fails the requirement to persist them in a BigQuery quarantine table.',
      },
    },
    es: {
      question:
        'Un pipeline streaming de IoT en Dataflow lee 80,000 mensajes JSON de telemetría por segundo desde Pub/Sub utilizando el `DoFn` `ParseTelemetry` mostrado abajo. Aproximadamente el 0.05% de los dispositivos emite intermitentemente JSON truncado u omite `device_id`. Cada vez que llega un mensaje corrupto, la excepción no controlada hace que Dataflow reintente indefinidamente el bundle completo, bloqueando el procesamiento de datos válidos. Debes evitar que los registros defectuosos detengan el stream y almacenar los payloads crudos malformados junto con el mensaje exacto del error en una tabla de cuarentena en BigQuery para depuración de firmware. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Adjuntar un Pub/Sub Dead-Letter Topic con `max_delivery_attempts=5` a la suscripción y dejar `ParseTelemetry` sin cambios para que Pub/Sub redirija los payloads defectuosos tras 5 fallos.',
        },
        {
          label: 'B',
          text: 'Asociar un esquema estricto Avro de Pub/Sub al tópico para que Pub/Sub rechace los mensajes JSON malformados en el momento de la publicación.',
        },
        {
          label: 'C',
          text: 'Envolver la lógica de parseo y validación en un bloque `try/except` dentro de `ParseTelemetry`, emitir los registros inválidos con metadatos del error mediante `pvalue.TaggedOutput("dead_letter", ...)` usando `.with_outputs(...)`, y escribir esa salida lateral en la tabla de cuarentena de BigQuery.',
        },
        {
          label: 'D',
          text: 'Envolver `ParseTelemetry` en un bloque `try/except` que escriba una advertencia en Cloud Logging y retorne sin hacer `yield` para que el bundle finalice de inmediato.',
        },
      ],
      explanation:
        'En pipelines streaming de Dataflow, las excepciones no controladas dentro de un `DoFn` provocan reintentos infinitos del bundle, bloqueando el flujo de datos válidos. El patrón estándar de dead-letter en Apache Beam consiste en capturar las excepciones en `DoFn.process()`, emitir el payload crudo junto con la causa del error a una salida etiquetada (`pvalue.TaggedOutput("dead_letter", ...)` con `.with_outputs(...)`) y enviarla a una tabla de cuarentena en BigQuery mientras los registros válidos siguen fluyendo sin interrupción.',
      examTip:
        'Mensajes "poison-pill" malformados dentro de un `DoFn` de Dataflow = patrón dead-letter multi-salida en Beam (`try/except` + `pvalue.TaggedOutput` / `TupleTag` + `.with_outputs()`). Un Pub/Sub Dead-Letter Topic resuelve fallos de entrega de suscripción, no excepciones de parseo dentro de Dataflow.',
      distractors: {
        A: 'En streaming, Dataflow reintenta indefinidamente bundles fallidos dentro de los workers en lugar de hacer nack selectivo con detalles de error; un Dead-Letter Topic de Pub/Sub no captura el motivo del error de parseo ni resuelve el bloqueo de excepciones en el `DoFn`.',
        B: 'Rechazar los mensajes al publicar impide recolectar los payloads defectuosos en la tabla de cuarentena de BigQuery para investigar el fallo del firmware.',
        D: 'Capturar la excepción y descartar el elemento evita el bloqueo, pero incumple el requisito de almacenar los payloads malformados en la tabla de cuarentena de BigQuery.',
      },
    },
  },

  {
    id: 'exam1-20',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc Serverless', 'Spark', 'Batch Processing', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc-serverless/docs/overview',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A financial risk team maintains 35 existing Scala and PySpark batch jobs that run sporadically—between 4 and 10 times per day for 15 to 25 minutes each, with unpredictable month-end bursts. The team wants to run their existing Spark code on GCP without rewriting it, eliminate all cluster provisioning, master-node patching, and idle VM management, automatically scale executors per workload, and pay strictly for the compute resources consumed while each batch runs. Which service should you choose?',
      options: [
        {
          label: 'A',
          text: 'Dataproc Serverless for Spark, submitting each job via `gcloud dataproc batches submit` (or Cloud Composer’s `DataprocCreateBatchOperator`).',
        },
        {
          label: 'B',
          text: 'A persistent Dataproc on Compute Engine cluster configured with a Secondary Worker Autoscaling Policy down to 0 secondary workers.',
        },
        {
          label: 'C',
          text: 'Rewrite the 35 Scala and PySpark jobs in Apache Beam Python and deploy them as Dataflow batch pipelines.',
        },
        {
          label: 'D',
          text: 'Dataproc on Compute Engine using manually sized long-running clusters with Preemptible/Spot VMs for primary workers.',
        },
      ],
      explanation:
        'Dataproc Serverless for Spark runs existing Scala, Java, and PySpark batch workloads without creating, sizing, patching, or managing any clusters. It dynamically provisions and autoscales Spark executors per batch job (`gcloud dataproc batches submit`) and bills purely for the Data Compute Units (DCUs) and shuffle storage used during batch execution—making it ideal for sporadic, bursty Spark workloads.',
      examTip:
        'Existing Spark/PySpark/Scala batch jobs + sporadic/bursty runs + ZERO cluster management + pay strictly for runtime = Dataproc Serverless for Spark (`gcloud dataproc batches submit`).',
      distractors: {
        B: 'A persistent Dataproc cluster still requires managing OS/image upgrades and paying 24/7 for master nodes and at least 2 primary worker nodes even when secondary workers scale to 0.',
        C: 'Rewriting 35 production Scala and PySpark jobs into Apache Beam violates the requirement to run existing Spark code without a costly rewrite.',
        D: 'Manually sized long-running clusters incur idle billing and management overhead, and primary workers in Dataproc cannot be Spot/Preemptible VMs (only secondary workers can be Spot/Preemptible).',
      },
    },
    es: {
      question:
        'Un equipo de riesgo financiero mantiene 35 trabajos batch existentes en Scala y PySpark que se ejecutan esporádicamente —entre 4 y 10 veces al día durante 15 a 25 minutos cada uno, con picos impredecibles a fin de mes—. El equipo quiere ejecutar su código Spark actual en GCP sin reescribirlo, eliminar todo aprovisionamiento de clústeres, parcheo de nodos maestros y gestión de VMs inactivas, autoescalar ejecutores por carga y pagar estrictamente por el cómputo consumido mientras corre cada lote. ¿Qué servicio debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Dataproc Serverless for Spark, enviando cada trabajo con `gcloud dataproc batches submit` (o `DataprocCreateBatchOperator` en Cloud Composer).',
        },
        {
          label: 'B',
          text: 'Un clúster persistente de Dataproc en Compute Engine configurado con una política de autoescalado que reduzca a 0 los secondary workers.',
        },
        {
          label: 'C',
          text: 'Reescribir los 35 trabajos de Scala y PySpark en Apache Beam para Python y desplegarlos como pipelines batch en Dataflow.',
        },
        {
          label: 'D',
          text: 'Dataproc en Compute Engine con clústeres de larga duración dimensionados manualmente usando VMs Spot/Preemptible como primary workers.',
        },
      ],
      explanation:
        'Dataproc Serverless for Spark ejecuta cargas batch existentes de Scala, Java y PySpark sin crear, dimensionar ni parchear clústeres. Provisiona y autoescala dinámicamente los ejecutores de Spark por cada trabajo (`gcloud dataproc batches submit`) y cobra exclusivamente por las Data Compute Units (DCUs) y el almacenamiento temporal consumidos durante la ejecución del lote.',
      examTip:
        'Jobs existentes de Spark/PySpark/Scala + ejecuciones esporádicas o con picos + CERO gestión de clústeres + pago estricto por ejecución = Dataproc Serverless for Spark (`gcloud dataproc batches submit`).',
      distractors: {
        B: 'Un clúster persistente de Dataproc sigue requiriendo gestionar actualizaciones y pagar 24/7 por los nodos maestros y al menos 2 primary workers aunque los secondary workers bajen a 0.',
        C: 'Reescribir 35 trabajos productivos de Scala y PySpark en Apache Beam contradice el requisito de reutilizar el código Spark existente sin reescritura.',
        D: 'Los clústeres permanentes generan costos por inactividad y carga operativa; además, en Dataproc los primary workers no pueden ser VMs Spot/Preemptible (solo los secondary workers).',
      },
    },
  },

  {
    id: 'exam1-21',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Flex Templates', 'Docker', 'CI/CD'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/templates/using-flex-templates',
    codeSnippet: `gcloud dataflow flex-template run "daily-risk-scoring-20250314" \\
  --template-file-gcs-location="gs://platform-templates/risk-scoring-spec.json" \\
  --region="us-central1" \\
  --parameters="input_path=gs://risk-in/2025-03-14/*,output_table=prod:risk.scores,enable_geo_enrichment=true"`,
    correctAnswers: ['D'],
    en: {
      question:
        'Your data platform team built a Python Apache Beam pipeline that relies on custom compiled C++ geospatial libraries and dynamically adds or skips transform branches based on runtime parameters (such as `enable_geo_enrichment`). Non-engineering operations analysts and Cloud Composer DAGs must be able to trigger parameterized jobs using the standardized command shown below without installing Python, Beam SDKs, or compilers locally. What deployment workflow must your engineering team set up to enable this?',
      options: [
        {
          label: 'A',
          text: 'Compile the pipeline into a Classic Dataflow Template (`--template_location`) using `ValueProvider` parameters and store the resulting JSON graph in `gs://platform-templates/risk-scoring-spec.json`.',
        },
        {
          label: 'B',
          text: 'Upload the raw Python Beam script and a `requirements.txt` directly to `gs://platform-templates/risk-scoring-spec.json` so Dataflow installs the C++ libraries dynamically on worker boot.',
        },
        {
          label: 'C',
          text: 'Package the Beam pipeline as a Cloud Run Job container image and invoke it via `gcloud dataflow flex-template run` for serverless autoscaling.',
        },
        {
          label: 'D',
          text: 'Package the Apache Beam code and C++ dependencies into a custom Docker image based on the Dataflow Flex Template launcher image, push it to Artifact Registry, and generate the template spec JSON in Cloud Storage with `gcloud dataflow flex-template build` and an optional `metadata.json`.',
        },
      ],
      explanation:
        'Dataflow Flex Templates package an Apache Beam pipeline and all custom OS/C++/Python dependencies into a Docker container pushed to Artifact Registry, referenced by a template specification JSON file built via `gcloud dataflow flex-template build` in Cloud Storage. Unlike Classic Templates (which freeze the execution graph at compile time), Flex Templates launch a temporary launcher VM at runtime to construct the Beam DAG dynamically from runtime parameters—letting non-engineers and Cloud Composer invoke jobs via CLI, REST API, or Cloud Console without local dev tooling.',
      examTip:
        'Custom Docker container / native dependencies OR dynamic DAG construction at runtime + non-engineers triggering jobs via API/Composer = Dataflow Flex Templates (`flex-template build` + Artifact Registry image + GCS spec JSON + `flex-template run`).',
      distractors: {
        A: 'Classic Templates freeze the pipeline execution graph at build time (unable to conditionally add/skip branches like `enable_geo_enrichment`), restrict parameters to `ValueProvider`, and are incompatible with `flex-template run`.',
        B: '`--template-file-gcs-location` expects a Flex Template JSON specification referencing a Docker container image, not a raw `.py` file; moreover, `requirements.txt` cannot reliably package pre-compiled native C++ system libraries without a custom container.',
        C: 'Cloud Run Jobs are for general containerized batch tasks and do not execute distributed Apache Beam graphs via `gcloud dataflow flex-template run`.',
      },
    },
    es: {
      question:
        'Tu equipo de plataforma de datos creó un pipeline Apache Beam en Python que depende de librerías geoespaciales compiladas en C++ y añade u omite ramas de transformación dinámicamente según parámetros de ejecución (como `enable_geo_enrichment`). Analistas de operaciones sin perfil técnico y DAGs de Cloud Composer deben poder lanzar ejecuciones parametrizadas mediante el comando estandarizado mostrado abajo sin instalar Python, SDKs de Beam ni compiladores localmente. ¿Qué flujo de despliegue debe configurar tu equipo de ingeniería para habilitarlo?',
      options: [
        {
          label: 'A',
          text: 'Compilar el pipeline como un Classic Dataflow Template (`--template_location`) usando parámetros `ValueProvider` y guardar el grafo JSON resultante en `gs://platform-templates/risk-scoring-spec.json`.',
        },
        {
          label: 'B',
          text: 'Subir el script Python de Beam y un `requirements.txt` directamente a `gs://platform-templates/risk-scoring-spec.json` para que Dataflow instale las librerías C++ al arrancar los workers.',
        },
        {
          label: 'C',
          text: 'Empaquetar el pipeline de Beam como imagen de contenedor de Cloud Run Jobs e invocarlo mediante `gcloud dataflow flex-template run` para autoescalado serverless.',
        },
        {
          label: 'D',
          text: 'Empaquetar el código Apache Beam y las dependencias C++ en una imagen Docker personalizada basada en la imagen launcher de Dataflow Flex Template, subirla a Artifact Registry y generar el JSON de especificación en Cloud Storage con `gcloud dataflow flex-template build` y un `metadata.json` opcional.',
        },
      ],
      explanation:
        'Los Dataflow Flex Templates empaquetan el pipeline de Apache Beam junto con sus dependencias nativas de SO/C++/Python en una imagen Docker en Artifact Registry, referenciada desde un archivo JSON de especificación generado con `gcloud dataflow flex-template build` en Cloud Storage. A diferencia de las Classic Templates (que congelan el grafo en compilación), Flex Templates construye el grafo Beam dinámicamente en tiempo de ejecución usando los parámetros recibidos, permitiendo que analistas o Composer lancen jobs sin entorno de desarrollo local.',
      examTip:
        'Contenedor Docker personalizado / librerías nativas O grafo Beam dinámico en runtime + ejecución por no-ingenieros/Composer = Dataflow Flex Templates (`flex-template build` + Artifact Registry + JSON en GCS + `flex-template run`).',
      distractors: {
        A: 'Las Classic Templates congelan el grafo al compilar (no soportan ramificación condicional como `enable_geo_enrichment`), limitan los parámetros a `ValueProvider` y no funcionan con `flex-template run`.',
        B: '`--template-file-gcs-location` exige un archivo JSON de especificación Flex Template que apunte a una imagen Docker, no un script `.py` crudo; además `requirements.txt` no sustituye dependencias compiladas de sistema en C++.',
        C: 'Cloud Run Jobs ejecuta contenedores batch genéricos y no orquesta grafos distribuidos de Apache Beam mediante `gcloud dataflow flex-template run`.',
      },
    },
  },

  {
    id: 'exam1-22',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataflow', 'Streaming Engine', 'Autoscaling', 'Performance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/streaming-engine',
    codeSnippet: null,
    correctAnswers: ['B', 'C'],
    en: {
      question:
        'A media streaming company runs a 24/7 Dataflow streaming pipeline processing live viewer telemetry. During major live sports events, traffic spikes 10x within minutes before dropping back to baseline. Currently, the job runs on a fixed pool of workers with large attached Persistent Disks; during spikes, worker disk I/O saturates due to heavy stateful windowing/shuffling, data freshness lags by 15 minutes, and off-peak compute costs are excessively high. Which TWO Dataflow features should you configure? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Enable Dataflow Shuffle (`--experiments=shuffle_mode=service`) so streaming window state is offloaded from worker Persistent Disks to the managed backend.',
        },
        {
          label: 'B',
          text: 'Enable Dataflow Streaming Engine (`--enable_streaming_engine`) to move stateful windowing, timers, and streaming shuffle off worker Persistent Disks into the managed Dataflow backend service.',
        },
        {
          label: 'C',
          text: 'Configure Horizontal Autoscaling (`--autoscaling_algorithm=THROUGHPUT_BASED`) with an appropriate `--max_num_workers` limit so Dataflow scales workers up automatically during 10x live-event bursts and scales down off-peak.',
        },
        {
          label: 'D',
          text: 'Disable Horizontal Autoscaling (`--autoscaling_algorithm=NONE`) and rely solely on Dataflow Prime Vertical Autoscaling to absorb 10x traffic bursts.',
        },
        {
          label: 'E',
          text: 'Keep the fixed worker pool sized permanently for 10x peak volume and upgrade every worker’s disk to 4 TB `pd-extreme` Persistent Disks.',
        },
      ],
      explanation:
        'Dataflow Streaming Engine (`--enable_streaming_engine`) moves streaming state, timers, and shuffle execution off worker VM Persistent Disks onto Google’s managed backend service. This eliminates worker disk I/O bottlenecks, allows smaller worker disks, and enables much faster, smoother Horizontal Autoscaling. Pairing Streaming Engine with Horizontal Autoscaling (`--autoscaling_algorithm=THROUGHPUT_BASED` and a well-sized `--max_num_workers`) lets Dataflow rapidly add workers for 10x sports surges and scale back down afterward to optimize cost.',
      examTip:
        'Memorize the service distinction: **Dataflow Shuffle** = batch pipelines; **Streaming Engine** = streaming pipelines! Pair Streaming Engine + `THROUGHPUT_BASED` Horizontal Autoscaling (`--max_num_workers`) for bursty streaming workloads with disk I/O pressure.',
      distractors: {
        A: 'Dataflow Shuffle (`shuffle_mode=service`) applies exclusively to **batch** pipelines; streaming pipelines require **Streaming Engine**.',
        D: 'Vertical Autoscaling adjusts worker memory when out-of-memory conditions occur, not overall CPU/throughput capacity; disabling Horizontal Autoscaling (`NONE`) leaves the pipeline unable to scale out for 10x event bursts.',
        E: 'Over-provisioning permanently for 10x peak volume with 4 TB `pd-extreme` disks wastes up to 90% of compute and storage spend during baseline hours.',
      },
    },
    es: {
      question:
        'Una empresa de streaming multimedia ejecuta 24/7 un pipeline streaming de Dataflow que procesa telemetría de espectadores en vivo. Durante grandes eventos deportivos, el tráfico se multiplica por 10 en minutos antes de regresar al nivel base. Actualmente el job corre sobre un grupo fijo de workers con grandes Persistent Disks; durante los picos, la E/S de disco se satura por el estado de ventanas y el shuffle, el retraso de datos sube a 15 minutos y el costo fuera de pico es excesivo. ¿Qué DOS características de Dataflow debes configurar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Habilitar Dataflow Shuffle (`--experiments=shuffle_mode=service`) para trasladar el estado de ventanas streaming desde los discos persistentes al backend gestionado.',
        },
        {
          label: 'B',
          text: 'Habilitar Dataflow Streaming Engine (`--enable_streaming_engine`) para mover el estado de ventanas, temporizadores y shuffle streaming fuera de los Persistent Disks de los workers hacia el servicio backend gestionado.',
        },
        {
          label: 'C',
          text: 'Configurar Horizontal Autoscaling (`--autoscaling_algorithm=THROUGHPUT_BASED`) con un límite adecuado de `--max_num_workers` para que Dataflow escale workers automáticamente ante picos de 10x y reduzca en horas valle.',
        },
        {
          label: 'D',
          text: 'Deshabilitar Horizontal Autoscaling (`--autoscaling_algorithm=NONE`) y depender únicamente de Dataflow Prime Vertical Autoscaling para absorber picos de 10x.',
        },
        {
          label: 'E',
          text: 'Mantener un pool fijo de workers dimensionado permanentemente para el pico de 10x y actualizar los discos de cada worker a 4 TB `pd-extreme`.',
        },
      ],
      explanation:
        'Dataflow Streaming Engine (`--enable_streaming_engine`) descarga el almacenamiento de estado, los timers y el shuffle de streaming desde los Persistent Disks de los workers hacia el servicio backend gestionado de Google. Esto elimina los cuellos de botella de E/S en disco, reduce el tamaño de disco requerido por worker y acelera el autoescalado. Combinarlo con Horizontal Autoscaling (`--autoscaling_algorithm=THROUGHPUT_BASED` y `--max_num_workers`) absorbe los picos de 10x y reduce costos en horas valle.',
      examTip:
        'Regla de oro del examen: **Dataflow Shuffle** = pipelines batch; **Streaming Engine** = pipelines streaming. Combina Streaming Engine + `THROUGHPUT_BASED` Horizontal Autoscaling para tráfico streaming con picos y saturación de disco.',
      distractors: {
        A: 'Dataflow Shuffle (`shuffle_mode=service`) es exclusivamente para pipelines **batch**; los pipelines streaming requieren **Streaming Engine**.',
        D: 'Vertical Autoscaling solo ajusta la memoria del worker ante condiciones OOM; deshabilitar Horizontal Autoscaling (`NONE`) impide escalar horizontalmente para soportar 10x más throughput.',
        E: 'Dimensionar de forma fija al pico máximo con discos `pd-extreme` de 4 TB desperdicia hasta el 90% del presupuesto fuera de los eventos deportivos.',
      },
    },
  },

  {
    id: 'exam1-23',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Cloud Storage Subscription', 'Archiving', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/cloudstorage',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A compliance rule requires archiving 100% of raw clickstream events published to a Pub/Sub topic (15,000 messages/sec) into a Cloud Storage bucket as batched Avro files for 7-year retention, with zero transformations required. Files should be finalized roughly every 5 minutes or whenever buffered data reaches 100 MB. Your architect wants to avoid running or paying for any Dataflow streaming workers solely to copy raw messages into Cloud Storage. What is the simplest, most cost-effective solution?',
      options: [
        {
          label: 'A',
          text: 'Deploy the Google-provided `Pub/Sub to Avro Files on Cloud Storage` Dataflow streaming template with a 5-minute fixed window.',
        },
        {
          label: 'B',
          text: 'Create a Pub/Sub Cloud Storage Subscription on the topic configured with Avro file format and batching thresholds of 5 minutes (`max_duration=5m`) and 100 MB (`max_bytes=100MB`).',
        },
        {
          label: 'C',
          text: 'Create a Pub/Sub BigQuery Subscription to land raw events in BigQuery, then run a Cloud Scheduler job every 5 minutes executing `EXPORT DATA OPTIONS(format="AVRO")` to Cloud Storage.',
        },
        {
          label: 'D',
          text: 'Attach a 2nd-gen Cloud Run function triggered by Pub/Sub messages to append each event directly into Cloud Storage Avro objects.',
        },
      ],
      explanation:
        'Pub/Sub Cloud Storage Subscriptions write messages directly from a Pub/Sub topic into a Cloud Storage bucket without any Dataflow jobs, custom code, or intermediate compute infrastructure. They natively support writing in text or Avro format and let you configure file batching thresholds by duration (`max_duration`, 1–10 minutes) and size (`max_bytes`, 1 KB–10 GB)—matching the 5-minute / 100 MB requirement at zero Dataflow compute cost.',
      examTip:
        'No transformations needed + write Pub/Sub directly to Cloud Storage (Avro or text) OR directly to BigQuery = use native **Pub/Sub Cloud Storage Subscription** or **Pub/Sub BigQuery Subscription** instead of paying for a 24/7 Dataflow pipeline!',
      distractors: {
        A: 'Running a 24/7 Dataflow streaming template incurs continuous worker vCPU, memory, and Streaming Engine costs purely to copy untransformed bytes, violating the zero-Dataflow-cost goal.',
        C: 'Routing raw archive data through BigQuery adds unnecessary BigQuery storage/export complexity and cost when the goal is direct raw archival in Cloud Storage.',
        D: 'Cloud Storage objects are immutable (cannot be appended in place), and invoking a Cloud Run function at 15,000 messages/sec to write tiny files causes severe object fragmentation and high API/compute costs.',
      },
    },
    es: {
      question:
        'Una norma de cumplimiento exige archivar el 100% de los eventos crudos de clickstream publicados en un tópico de Pub/Sub (15,000 mensajes/s) en un bucket de Cloud Storage como archivos Avro agrupados para retención de 7 años, sin requerir ninguna transformación. Los archivos deben cerrarse aproximadamente cada 5 minutos o cuando los datos acumulados alcancen 100 MB. Tu arquitecto quiere evitar ejecutar o pagar workers streaming de Dataflow solo para copiar mensajes crudos a Cloud Storage. ¿Cuál es la solución más simple y rentable?',
      options: [
        {
          label: 'A',
          text: 'Desplegar la plantilla streaming de Dataflow provista por Google `Pub/Sub to Avro Files on Cloud Storage` con una ventana fija de 5 minutos.',
        },
        {
          label: 'B',
          text: 'Crear una Pub/Sub Cloud Storage Subscription en el tópico configurada en formato Avro con umbrales de agrupación de 5 minutos (`max_duration=5m`) y 100 MB (`max_bytes=100MB`).',
        },
        {
          label: 'C',
          text: 'Crear una Pub/Sub BigQuery Subscription para aterrizar los eventos crudos en BigQuery y luego ejecutar cada 5 minutos `EXPORT DATA OPTIONS(format="AVRO")` hacia Cloud Storage con Cloud Scheduler.',
        },
        {
          label: 'D',
          text: 'Conectar una función de Cloud Run (2.ª gen.) disparada por mensajes de Pub/Sub para anexar cada evento directamente en objetos Avro de Cloud Storage.',
        },
      ],
      explanation:
        'Las Pub/Sub Cloud Storage Subscriptions escriben mensajes directamente desde un tópico de Pub/Sub hacia un bucket de Cloud Storage sin trabajos de Dataflow, código personalizado ni cómputo intermedio. Soportan de forma nativa formato texto o Avro y permiten configurar umbrales de cierre de archivos por tiempo (`max_duration`, de 1 a 10 minutos) y tamaño (`max_bytes`, de 1 KB a 10 GB), cumpliendo el requisito con cero costo de cómputo en Dataflow.',
      examTip:
        'Sin transformaciones + escribir Pub/Sub directo a Cloud Storage (Avro o texto) O directo a BigQuery = usa **Pub/Sub Cloud Storage Subscription** o **Pub/Sub BigQuery Subscription** en lugar de pagar Dataflow 24/7.',
      distractors: {
        A: 'Ejecutar una plantilla streaming de Dataflow 24/7 genera costos continuos de vCPU, memoria y Streaming Engine únicamente para copiar datos sin transformar.',
        C: 'Pasar los datos por BigQuery añade pasos, almacenamiento y costos innecesarios cuando solo se requiere archivar eventos crudos en Cloud Storage.',
        D: 'Los objetos en Cloud Storage son inmutables (no admiten append) y disparar funciones a 15,000 mensajes/s crearía millones de archivos diminutos y altos costos de API y cómputo.',
      },
    },
  },

  {
    id: 'exam1-24',
    examId: 'mock-1',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Pipeline Update', 'Drain', 'Pub/Sub'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/updating-a-pipeline',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'You operate a business-critical Dataflow streaming pipeline reading financial events from a Pub/Sub topic and writing windowed aggregates to BigQuery. Engineering needs to deploy a new pipeline version that changes both the windowing strategy (from 10-minute Fixed Windows to 15-minute Session Windows) and the state coder format, causing Dataflow’s in-place `--update` compatibility check to fail. You must transition to the new pipeline version with zero data loss of either in-flight windowed state or newly arriving Pub/Sub messages. What procedure should you follow?',
      options: [
        {
          label: 'A',
          text: 'Force the in-place update using `--update` combined with `--transform_name_mapping` so Dataflow migrates the old Fixed Window state into the new Session Window coder automatically.',
        },
        {
          label: 'B',
          text: 'Stop the existing job immediately with `gcloud dataflow jobs cancel` and launch the new pipeline version on the exact same Pub/Sub subscription.',
        },
        {
          label: 'C',
          text: 'Run `gcloud dataflow jobs drain` on the old job, wait until it reaches the `Drained` state, delete the old subscription, and then create a new Pub/Sub subscription for the replacement job.',
        },
        {
          label: 'D',
          text: 'Create a second Pub/Sub subscription on the same topic (or capture a Pub/Sub snapshot prior to transition), launch the replacement Dataflow job on the new subscription, run `gcloud dataflow jobs drain` on the old job so all in-flight windows finish cleanly, and deduplicate any brief overlap downstream.',
        },
      ],
      explanation:
        'When a streaming pipeline introduces breaking changes—such as altering windowing strategies or changing state coders—Dataflow’s in-place `--update` is incompatible. To transition with zero data loss: (1) create a new Pub/Sub subscription on the topic (or take a snapshot) *before* draining so newly published events are captured continuously, (2) launch the new Dataflow job against the new subscription, (3) execute `gcloud dataflow jobs drain` on the old job so it stops ingesting new Pub/Sub messages while cleanly flushing all in-flight windowed state to BigQuery, and (4) reconcile/deduplicate the brief overlap window downstream.',
      examTip:
        'Dataflow streaming update rules: compatible change → `--update` (with `--transform_name_mapping` if renamed); incompatible change (windowing/coder change) with ZERO data loss → parallel Pub/Sub subscription (or snapshot) + launch new job + `--drain` old job (NEVER `--cancel`!).',
      distractors: {
        A: '`--transform_name_mapping` only maps renamed transforms when coders and windowing remain compatible; Dataflow cannot automatically convert Fixed Window serialized state into a different Session Window coder.',
        B: '`gcloud dataflow jobs cancel` immediately terminates workers and discards all in-flight buffered window data, causing guaranteed data loss.',
        C: 'Creating the new Pub/Sub subscription *after* the old job finishes draining loses every message published to the topic during the drain period, because a newly created subscription does not receive messages published prior to its creation.',
      },
    },
    es: {
      question:
        'Operas un pipeline streaming crítico de Dataflow que lee eventos financieros de un tópico de Pub/Sub y escribe agregaciones en ventanas en BigQuery. Ingeniería necesita desplegar una nueva versión que cambia tanto la estrategia de ventanas (de Fixed Windows de 10 minutos a Session Windows de 15 minutos) como el formato del coder de estado, haciendo que la verificación de compatibilidad de `--update` in-place de Dataflow falle. Debes migrar a la nueva versión sin perder ni el estado en vuelo de las ventanas activas ni los mensajes entrantes de Pub/Sub. ¿Qué procedimiento debes seguir?',
      options: [
        {
          label: 'A',
          text: 'Forzar la actualización in-place usando `--update` combinado con `--transform_name_mapping` para que Dataflow migre automáticamente el estado de Fixed Windows al nuevo coder de Session Windows.',
        },
        {
          label: 'B',
          text: 'Detener el trabajo actual de inmediato con `gcloud dataflow jobs cancel` y lanzar la nueva versión del pipeline sobre la misma suscripción de Pub/Sub.',
        },
        {
          label: 'C',
          text: 'Ejecutar `gcloud dataflow jobs drain` en el trabajo antiguo, esperar hasta que alcance el estado `Drained`, eliminar la suscripción anterior y entonces crear una nueva suscripción de Pub/Sub para el trabajo de reemplazo.',
        },
        {
          label: 'D',
          text: 'Crear una segunda suscripción de Pub/Sub en el mismo tópico (o tomar un snapshot de Pub/Sub antes de la transición), lanzar el nuevo trabajo de Dataflow sobre la nueva suscripción, ejecutar `gcloud dataflow jobs drain` en el trabajo antiguo para vaciar limpiamente las ventanas en vuelo y deduplicar cualquier breve solapamiento aguas abajo.',
        },
      ],
      explanation:
        'Cuando un cambio rompe la compatibilidad del grafo streaming (como cambiar la estrategia de ventanas o los coders de estado), `--update` in-place no es posible. Para transicionar con cero pérdida de datos: (1) crea una nueva suscripción en el mismo tópico (o un snapshot) *antes* de drenar para no perder mensajes nuevos, (2) lanza el nuevo job leyendo de la nueva suscripción, (3) ejecuta `gcloud dataflow jobs drain` en el job antiguo para que deje de consumir nuevos mensajes mientras termina limpiamente de emitir las ventanas en vuelo hacia BigQuery, y (4) deduplica el breve solapamiento resultante.',
      examTip:
        'Regla de actualizaciones streaming en Dataflow: cambio compatible → `--update` (con `--transform_name_mapping` si se renombraron pasos); cambio incompatible con CERO pérdida → suscripción paralela (o snapshot) + lanzar nuevo job + `--drain` al antiguo (¡NUNCA `--cancel`!).',
      distractors: {
        A: '`--transform_name_mapping` solo mapea transformaciones renombradas cuando los coders y ventanas siguen siendo compatibles; no convierte estado serializado entre estrategias de ventana distintas.',
        B: '`gcloud dataflow jobs cancel` termina inmediatamente los workers y descarta todo el estado en vuelo de las ventanas abiertas, provocando pérdida de datos.',
        C: 'Crear la nueva suscripción de Pub/Sub *después* de finalizar el drain pierde todos los mensajes publicados durante el periodo de drenado, ya que una suscripción nueva no recibe mensajes anteriores a su creación.',
      },
    },
  },
];
