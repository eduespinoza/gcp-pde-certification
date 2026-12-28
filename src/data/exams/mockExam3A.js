/**
 * Mock Exam 3 (Part A): Boss-Level Troubleshooting & Edge Cases
 * Domains 1 & 2 (24 Questions: exam3-01 through exam3-24)
 * Bilingual: English (en) & Spanish (es)
 */

export const mockExam3AQuestions = [
  {
    id: 'exam3-01',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'CMEK', 'Cloud KMS', 'IAM'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/customer-managed-encryption',
    codeSnippet: `$ bq load --source_format=PARQUET \\
  --destination_kms_key=projects/sec-kms-prod/locations/us-central1/keyRings/bq-ring/cryptoKeys/bq-key \\
  analytics_prod.daily_ledger gs://fin-staging-us-central1/2026-03-14/*.parquet

BigQuery error in load operation: Access Denied: Cloud KMS CryptoKey
projects/sec-kms-prod/locations/us-central1/keyRings/bq-ring/cryptoKeys/bq-key:
Permission 'cloudkms.cryptoKeyVersions.useToEncrypt' denied on resource.`,
    correctAnswers: ['B'],
    en: {
      question:
        'A data engineer is running a nightly BigQuery load job in project `analytics-prod` (project number `482910443120`) into a `us-central1` dataset protected by a Customer-Managed Encryption Key (CMEK) located in a centralized security project `sec-kms-prod`. The engineer already has `roles/bigquery.admin` on `analytics-prod` and `roles/cloudkms.admin` on `sec-kms-prod`, yet the load job consistently fails with the error shown above. The Cloud KMS key is already in `us-central1` and enabled. What is the exact IAM change required to resolve this error following least privilege?',
      options: [
        {
          label: 'A',
          text: 'Grant `roles/cloudkms.cryptoKeyEncrypterDecrypter` on `bq-key` to the data engineer’s user principal executing the `bq load` command.',
        },
        {
          label: 'B',
          text: 'Grant `roles/cloudkms.cryptoKeyEncrypterDecrypter` on `bq-key` to the BigQuery encryption service agent `bq-482910443120@bigquery-encryption.iam.gserviceaccount.com`.',
        },
        {
          label: 'C',
          text: 'Grant `roles/cloudkms.cryptoKeyEncrypterDecrypter` on `bq-key` to the Compute Engine default service account `482910443120-compute@developer.gserviceaccount.com`.',
        },
        {
          label: 'D',
          text: 'Grant `roles/cloudkms.cryptoKeyVersions.useToEncrypt` on `sec-kms-prod` to the Cloud Storage service agent `service-482910443120@gs-project-accounts.iam.gserviceaccount.com`.',
        },
      ],
      explanation:
        'When BigQuery encrypts or decrypts table data using CMEK, BigQuery itself—not the end user—calls Cloud KMS using a dedicated per-project BigQuery encryption service agent formatted as `bq-<PROJECT_NUMBER>@bigquery-encryption.iam.gserviceaccount.com` (retrievable via `bq show --encryption_service_account`). Granting `roles/cloudkms.cryptoKeyEncrypterDecrypter` to that service agent on the specific `CryptoKey` satisfies both `useToEncrypt` and `useToDecrypt` while adhering to least privilege. Note also that `roles/cloudkms.admin` only manages key resources and does NOT include data-plane encrypt/decrypt permissions.',
      examTip:
        'Whenever you see CMEK `useToEncrypt` or `useToDecrypt` denied in BigQuery, GCS, Pub/Sub, or Dataflow, immediately look for the Google-managed **service agent** of the consuming service—never the human user and never `roles/cloudkms.admin`.',
      distractors: {
        A: 'BigQuery accesses the KMS key via its internal encryption service agent, not the calling user’s identity. Granting the user encrypt/decrypt permissions will not fix the load failure.',
        C: 'The Compute Engine default service account is used by GCE VMs or unconfigured Dataflow/Dataproc workers, not by BigQuery’s managed storage encryption engine.',
        D: 'The GCS service agent (`@gs-project-accounts.iam.gserviceaccount.com`) is only needed when encrypting Cloud Storage buckets with CMEK; the failing call here is BigQuery encrypting the destination table.',
      },
    },
    es: {
      question:
        'Un ingeniero de datos ejecuta un trabajo nocturno de carga en BigQuery en el proyecto `analytics-prod` (número de proyecto `482910443120`) hacia un dataset en `us-central1` protegido por una clave Customer-Managed Encryption Key (CMEK) ubicada en un proyecto centralizado de seguridad `sec-kms-prod`. El ingeniero ya tiene `roles/bigquery.admin` en `analytics-prod` y `roles/cloudkms.admin` en `sec-kms-prod`, pero el trabajo de carga falla constantemente con el error mostrado arriba. La clave de Cloud KMS ya está en `us-central1` y habilitada. ¿Cuál es el cambio exacto de IAM necesario para resolver este error siguiendo el principio de mínimo privilegio?',
      options: [
        {
          label: 'A',
          text: 'Otorgar `roles/cloudkms.cryptoKeyEncrypterDecrypter` sobre `bq-key` a la cuenta de usuario del ingeniero de datos que ejecuta el comando `bq load`.',
        },
        {
          label: 'B',
          text: 'Otorgar `roles/cloudkms.cryptoKeyEncrypterDecrypter` sobre `bq-key` al service agent de cifrado de BigQuery `bq-482910443120@bigquery-encryption.iam.gserviceaccount.com`.',
        },
        {
          label: 'C',
          text: 'Otorgar `roles/cloudkms.cryptoKeyEncrypterDecrypter` sobre `bq-key` a la cuenta de servicio predeterminada de Compute Engine `482910443120-compute@developer.gserviceaccount.com`.',
        },
        {
          label: 'D',
          text: 'Otorgar `roles/cloudkms.cryptoKeyVersions.useToEncrypt` en `sec-kms-prod` al service agent de Cloud Storage `service-482910443120@gs-project-accounts.iam.gserviceaccount.com`.',
        },
      ],
      explanation:
        'Cuando BigQuery cifra o descifra datos de tablas con CMEK, es el propio servicio de BigQuery —y no el usuario final— quien invoca a Cloud KMS usando un service agent dedicado por proyecto con formato `bq-<PROJECT_NUMBER>@bigquery-encryption.iam.gserviceaccount.com` (obtenible con `bq show --encryption_service_account`). Otorgar `roles/cloudkms.cryptoKeyEncrypterDecrypter` a ese service agent sobre la `CryptoKey` específica habilita `useToEncrypt` y `useToDecrypt` cumpliendo el mínimo privilegio. Además, `roles/cloudkms.admin` solo administra recursos de claves y NO incluye permisos de cifrado/descifrado en el plano de datos.',
      examTip:
        'Ante un error `useToEncrypt` o `useToDecrypt` denegado en CMEK con BigQuery, GCS, Pub/Sub o Dataflow, busca siempre el **service agent** gestionado por Google del servicio consumidor, nunca el usuario humano ni `roles/cloudkms.admin`.',
      distractors: {
        A: 'BigQuery accede a la clave de KMS mediante su service agent interno de cifrado, no con la identidad del usuario que lanza el job. Dar permisos al usuario no resuelve el fallo.',
        C: 'La cuenta de servicio predeterminada de Compute Engine la usan VMs de GCE o workers de Dataflow/Dataproc sin configurar, no el motor de cifrado de almacenamiento de BigQuery.',
        D: 'El service agent de GCS (`@gs-project-accounts.iam.gserviceaccount.com`) solo se usa para cifrar buckets de Cloud Storage con CMEK; aquí el fallo ocurre al cifrar la tabla destino en BigQuery.',
      },
    },
  },
  {
    id: 'exam3-02',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['VPC-SC', 'Dataflow', 'Artifact Registry', 'BigQuery'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/using-vpc-service-controls',
    codeSnippet: null,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'A financial enterprise runs private Dataflow Flex Template pipelines inside Project `df-prod`, which is enclosed in a strict VPC Service Controls (VPC-SC) perimeter protecting BigQuery, Cloud Storage, Dataflow, and Artifact Registry. The job fails during worker startup and sink initialization: audit logs show `VPC_SERVICE_CONTROLS` denials when pulling the custom Flex Template Docker image from Artifact Registry in a separate `shared-ci` project and when writing output rows to a BigQuery dataset in `warehouse-prod` (in a second perimeter). Dataflow workers run without public IPs on a private subnet. Which TWO actions are required to make this pipeline run securely while keeping VPC-SC enforcement intact? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Configure VPC-SC egress rules on the `df-prod` perimeter (and matching ingress rules on the target perimeters, or consolidate projects into a shared perimeter where trust boundaries align) permitting the Dataflow worker service account to access Artifact Registry in `shared-ci` and BigQuery in `warehouse-prod`.',
        },
        {
          label: 'B',
          text: 'Assign external IP addresses to the Dataflow workers and route traffic through Cloud NAT so workers can pull images from Artifact Registry over the public internet endpoint.',
        },
        {
          label: 'C',
          text: 'Grant `roles/artifactregistry.admin` and `roles/bigquery.admin` to the Dataflow worker service account across both projects so IAM overrides the perimeter restriction.',
        },
        {
          label: 'D',
          text: 'Enable Private Google Access on the Dataflow subnet and configure Cloud DNS private zones and VPC routes to direct `*.googleapis.com` and `*.pkg.dev` traffic to the `restricted.googleapis.com` VIP (`199.36.153.4/30`).',
        },
        {
          label: 'E',
          text: 'Switch the VPC routes to `private.googleapis.com` (`199.36.153.8/30`) because it bypasses VPC-SC perimeter validation for Artifact Registry and BigQuery.',
        },
      ],
      explanation:
        'VPC Service Controls enforces network-level service perimeters independently of IAM. To allow Dataflow in `df-prod` to read an Artifact Registry image in `shared-ci` and write to BigQuery in `warehouse-prod`, you must explicitly authorize cross-perimeter API calls using **VPC-SC egress/ingress rules** (or place projects sharing the same security boundary into the same perimeter). Second, for no-public-IP Dataflow workers inside a VPC-SC perimeter, you must enable Private Google Access and route Google API domains (`*.googleapis.com`, `*.pkg.dev`) to the **`restricted.googleapis.com` VIP (`199.36.153.4/30`)**, which restricts reachable APIs strictly to those supported by VPC-SC.',
      examTip:
        'Memorize the two VIPs: `restricted.googleapis.com` is `199.36.153.4/30` (VPC-SC compliant APIs only) and `private.googleapis.com` is `199.36.153.8/30` (all Google APIs, still subject to VPC-SC!). Neither IAM roles nor Cloud NAT bypass VPC-SC.',
      distractors: {
        B: 'Adding external IPs or Cloud NAT violates private Dataflow security posture and does NOT bypass VPC-SC denials, which evaluate project/perimeter identity on the API layer.',
        C: 'IAM and VPC-SC are orthogonal layers—both must allow a request. Even `roles/owner` or `admin` roles cannot bypass a VPC-SC perimeter block.',
        E: '`private.googleapis.com` (`199.36.153.8/30`) does NOT bypass VPC-SC checks; worse, it exposes non-VPC-SC-protected Google APIs, which weakens exfiltration protection compared to `restricted.googleapis.com`.',
      },
    },
    es: {
      question:
        'Una empresa financiera ejecuta pipelines privados de Dataflow Flex Templates dentro del proyecto `df-prod`, encerrado en un perímetro estricto de VPC Service Controls (VPC-SC) que protege BigQuery, Cloud Storage, Dataflow y Artifact Registry. El trabajo falla al iniciar los workers y al inicializar el sink: los logs de auditoría muestran denegaciones `VPC_SERVICE_CONTROLS` al descargar la imagen Docker personalizada del Flex Template desde Artifact Registry en un proyecto separado `shared-ci` y al escribir filas en un dataset de BigQuery en `warehouse-prod` (en un segundo perímetro). Los workers de Dataflow se ejecutan sin IPs públicas en una subred privada. ¿Qué DOS acciones son necesarias para que el pipeline funcione de forma segura manteniendo intacta la protección de VPC-SC? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Configurar reglas de egress de VPC-SC en el perímetro de `df-prod` (y reglas de ingress correspondientes en los perímetros destino, o consolidar proyectos en el mismo perímetro cuando compartan frontera de confianza) permitiendo a la cuenta de servicio de los workers acceder a Artifact Registry en `shared-ci` y a BigQuery en `warehouse-prod`.',
        },
        {
          label: 'B',
          text: 'Asignar direcciones IP externas a los workers de Dataflow y enrutar el tráfico mediante Cloud NAT para descargar las imágenes de Artifact Registry por internet público.',
        },
        {
          label: 'C',
          text: 'Otorgar `roles/artifactregistry.admin` y `roles/bigquery.admin` a la cuenta de servicio de los workers de Dataflow en ambos proyectos para que IAM invalide la restricción del perímetro.',
        },
        {
          label: 'D',
          text: 'Habilitar Private Google Access en la subred de Dataflow y configurar zonas privadas de Cloud DNS y rutas VPC para dirigir el tráfico de `*.googleapis.com` y `*.pkg.dev` a la VIP `restricted.googleapis.com` (`199.36.153.4/30`).',
        },
        {
          label: 'E',
          text: 'Cambiar las rutas VPC hacia `private.googleapis.com` (`199.36.153.8/30`) porque omite la validación de perímetros VPC-SC para Artifact Registry y BigQuery.',
        },
      ],
      explanation:
        'VPC Service Controls aplica perímetros de servicio independientes de IAM. Para que Dataflow en `df-prod` lea una imagen de Artifact Registry en `shared-ci` y escriba en BigQuery en `warehouse-prod`, debes autorizar explícitamente las llamadas entre perímetros mediante **reglas de egress e ingress de VPC-SC** (o incluir los proyectos con el mismo nivel de confianza en el mismo perímetro). Además, para workers sin IP pública dentro de VPC-SC, debes habilitar Private Google Access y enrutar los dominios de APIs (`*.googleapis.com`, `*.pkg.dev`) a la VIP **`restricted.googleapis.com` (`199.36.153.4/30`)**, que limita el acceso exclusivamente a APIs compatibles con VPC-SC.',
      examTip:
        'Memoriza ambas VIPs: `restricted.googleapis.com` es `199.36.153.4/30` (solo APIs compatibles con VPC-SC) y `private.googleapis.com` es `199.36.153.8/30` (todas las APIs de Google, también sujetas a VPC-SC). Ni IAM ni Cloud NAT evitan un bloqueo de VPC-SC.',
      distractors: {
        B: 'Asignar IPs públicas o usar Cloud NAT rompe la postura de red privada y NO evita los bloqueos de VPC-SC, que se evalúan a nivel de API y perímetro.',
        C: 'IAM y VPC-SC son capas ortogonales: ambas deben permitir la operación. Ni siquiera roles `admin` o `owner` pueden saltarse un perímetro de VPC-SC.',
        E: '`private.googleapis.com` (`199.36.153.8/30`) NO omite las comprobaciones de VPC-SC; además permite alcanzar APIs no protegidas por VPC-SC, debilitando la prevención de exfiltración frente a `restricted.googleapis.com`.',
      },
    },
  },
  {
    id: 'exam3-03',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Authorized Views', 'IAM', 'Troubleshooting'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/authorized-views',
    codeSnippet: `-- View created in analytics_project.analytics_ds.v_regional_orders
CREATE OR REPLACE VIEW \`analytics_project.analytics_ds.v_regional_orders\` AS
SELECT o.order_id, o.region, o.amount_local * r.usd_rate AS amount_usd
FROM \`raw_project.raw_ds.orders\` AS o
JOIN \`raw_project.fx_ds.currency_rates\` AS r
  ON o.currency = r.currency AND DATE(o.order_ts) = r.rate_date
WHERE o.is_deleted = FALSE;

-- Error received by analyst running SELECT * FROM analytics_project.analytics_ds.v_regional_orders:
-- Access Denied: Table raw_project:fx_ds.currency_rates:
-- User does not have permission to query table raw_project:fx_ds.currency_rates.`,
    correctAnswers: ['C'],
    en: {
      question:
        'A data governance team created an Authorized View `analytics_project.analytics_ds.v_regional_orders` so regional analysts can query normalized order totals without direct access to underlying source datasets in `raw_project`. The analysts were granted `roles/bigquery.jobUser` on `analytics_project` and `roles/bigquery.dataViewer` on `analytics_ds`. The governance engineer added `v_regional_orders` to the Authorized Views list of `raw_project.raw_ds`, yet analysts still receive the `Access Denied` error shown above. What is the minimal, least-privilege fix?',
      options: [
        {
          label: 'A',
          text: 'Grant the analysts `roles/bigquery.dataViewer` on `raw_project.fx_ds` so BigQuery can execute the join against `currency_rates`.',
        },
        {
          label: 'B',
          text: 'Add `v_regional_orders` to the Authorized Views list of `analytics_project.analytics_ds` so the view inherits cross-project query privileges.',
        },
        {
          label: 'C',
          text: 'Add `analytics_project.analytics_ds.v_regional_orders` to the Authorized Views ACL of `raw_project.fx_ds` as well, because every source dataset referenced by an Authorized View must independently authorize it.',
        },
        {
          label: 'D',
          text: 'Recreate the view inside `raw_project.raw_ds` because Authorized Views cannot join tables across multiple datasets in a different GCP project.',
        },
      ],
      explanation:
        'BigQuery Authorized Views work by delegating dataset-level read access from each *source* dataset to a specific view object in a separate presentation dataset. When a view joins tables from multiple source datasets (`raw_ds` and `fx_ds`), **every single referenced source dataset** must explicitly list that view in its Authorized Views access entries (or authorize the entire `analytics_ds` via an Authorized Dataset). Because only `raw_ds` authorized the view, BigQuery denied access to `raw_project.fx_ds.currency_rates`.',
      examTip:
        'Trace the exact table named in the `Access Denied` error! In multi-table Authorized Views, missing authorization on even one secondary lookup dataset (or authorizing the *view’s* dataset instead of the *source* dataset) causes an immediate `Access Denied`.',
      distractors: {
        A: 'Granting analysts direct `roles/bigquery.dataViewer` on `fx_ds` violates the requirement to hide underlying source datasets from analysts and exposes all other tables in `fx_ds`.',
        B: 'Adding a view to its own containing dataset (`analytics_ds`) does nothing to grant read access to source datasets in `raw_project`.',
        D: 'Authorized Views are specifically designed to live in a *separate* dataset (and optionally a separate project) from the source data, and they fully support multi-dataset joins as long as all source datasets authorize the view.',
      },
    },
    es: {
      question:
        'Un equipo de gobierno de datos creó una Authorized View `analytics_project.analytics_ds.v_regional_orders` para que los analistas regionales consulten totales normalizados de pedidos sin acceso directo a los datasets origen en `raw_project`. A los analistas se les otorgó `roles/bigquery.jobUser` en `analytics_project` y `roles/bigquery.dataViewer` en `analytics_ds`. El ingeniero agregó `v_regional_orders` a la lista de Authorized Views de `raw_project.raw_ds`, pero los analistas siguen recibiendo el error `Access Denied` mostrado arriba. ¿Cuál es la corrección mínima con principio de mínimo privilegio?',
      options: [
        {
          label: 'A',
          text: 'Otorgar a los analistas `roles/bigquery.dataViewer` en `raw_project.fx_ds` para que BigQuery pueda ejecutar el join con `currency_rates`.',
        },
        {
          label: 'B',
          text: 'Agregar `v_regional_orders` a la lista de Authorized Views de `analytics_project.analytics_ds` para que la vista herede privilegios de consulta entre proyectos.',
        },
        {
          label: 'C',
          text: 'Agregar `analytics_project.analytics_ds.v_regional_orders` también a la lista de Authorized Views de `raw_project.fx_ds`, ya que cada dataset origen referenciado por una Authorized View debe autorizarla de forma independiente.',
        },
        {
          label: 'D',
          text: 'Recrear la vista dentro de `raw_project.raw_ds` porque las Authorized Views no pueden hacer join entre múltiples datasets de un proyecto GCP diferente.',
        },
      ],
      explanation:
        'Las Authorized Views de BigQuery delegan permisos de lectura desde cada dataset *origen* hacia un objeto vista específico ubicado en un dataset de presentación separado. Cuando una vista hace join entre tablas de varios datasets origen (`raw_ds` y `fx_ds`), **cada uno de los datasets origen referenciados** debe incluir explícitamente la vista en su lista de Authorized Views (o autorizar todo `analytics_ds` como Authorized Dataset). Como solo `raw_ds` autorizó la vista, BigQuery denegó el acceso a `raw_project.fx_ds.currency_rates`.',
      examTip:
        'Lee siempre el nombre exacto de la tabla en el error `Access Denied`. En vistas autorizadas multitabla, olvidar autorizar incluso un único dataset auxiliar de referencia (o autorizar el dataset de la vista en lugar del dataset origen) produce un `Access Denied` inmediato.',
      distractors: {
        A: 'Dar a los analistas `roles/bigquery.dataViewer` directo en `fx_ds` incumple el requisito de no dar acceso directo a datasets origen y expone todas las demás tablas de `fx_ds`.',
        B: 'Autorizar una vista dentro de su propio dataset contenedor (`analytics_ds`) no otorga ningún permiso sobre los datasets origen en `raw_project`.',
        D: 'Las Authorized Views están diseñadas precisamente para residir en un dataset (y opcionalmente proyecto) distinto al origen, y soportan joins entre múltiples datasets siempre que todos los datasets origen autoricen la vista.',
      },
    },
  },
  {
    id: 'exam3-04',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Column-Level Security', 'Data Masking', 'Policy Tags'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/column-data-masking-intro',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'Your enterprise CRM table `prod.customers` has 45 columns, and the `email` and `phone_number` columns are protected by a Dataplex/Data Catalog Policy Tag (`PII_Contact`) with Column-Level Access Control enforced. A marketing analyst team has `roles/bigquery.dataViewer` on `prod`, but every time their self-service BI tool executes `SELECT * FROM prod.customers`, queries fail with `Access Denied: User does not have permission to access policy tag PII_Contact`. Management forbids exposing raw emails or phone numbers to the marketing team, and rewriting hundreds of legacy BI queries to exclude those columns is not feasible. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Attach a BigQuery Data Masking policy (such as `EMAIL_MASK` or `DEFAULT_MASKING_VALUE` / `NULLIFY`) to the `PII_Contact` Policy Tag and grant the marketing team `roles/bigquerydatapolicy.maskedReader` on that Policy Tag.',
        },
        {
          label: 'B',
          text: 'Grant the marketing team `roles/datacatalog.categoryFineGrainedReader` on the `PII_Contact` Policy Tag and add a BigQuery Row-Level Access Policy filtering out rows where `email IS NOT NULL`.',
        },
        {
          label: 'C',
          text: 'Disable `enforce_access_control` on the Policy Tag taxonomy and rely on Cloud Audit Logs to detect when analysts query the `email` column.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery Materialized View over `prod.customers` that hashes `email` with `SHA256`, and grant the marketing team access to the Materialized View.',
        },
      ],
      explanation:
        'Without a masking rule, BigQuery Column-Level Access Control rejects any query—including `SELECT *`—that touches a policy-tagged column unless the caller has `roles/datacatalog.categoryFineGrainedReader`. By attaching a **Data Masking rule** (e.g., `DEFAULT_MASKING_VALUE`, `NULLIFY`, `SHA256`, or `EMAIL_MASK`) to the `PII_Contact` Policy Tag and granting the marketing team **`roles/bigquerydatapolicy.maskedReader`**, `SELECT * FROM prod.customers` succeeds seamlessly while dynamically returning masked values instead of raw PII.',
      examTip:
        'Know the exact BigQuery Policy Tag role distinction: `roles/datacatalog.categoryFineGrainedReader` sees **cleartext** values; `roles/bigquerydatapolicy.maskedReader` sees **masked** values and allows `SELECT *` without throwing `Access Denied`!',
      distractors: {
        B: 'Granting `categoryFineGrainedReader` exposes unmasked cleartext PII, and a row-level access policy filtering out non-null emails would hide almost every customer row from marketing.',
        C: 'Disabling access control enforcement completely removes preventive PII protection and violates management’s prohibition on exposing raw contact data.',
        D: 'A Materialized View cannot bypass the requirement to avoid rewriting legacy BI queries pointing to `prod.customers`, and Materialized Views in BigQuery have strict SQL limitations and do not act as a security boundary like Authorized Views or Policy Tags.',
      },
    },
    es: {
      question:
        'Tu tabla corporativa de CRM `prod.customers` tiene 45 columnas, y las columnas `email` y `phone_number` están protegidas por una Policy Tag de Dataplex/Data Catalog (`PII_Contact`) con Column-Level Access Control aplicado. El equipo de analistas de marketing tiene `roles/bigquery.dataViewer` en `prod`, pero cada vez que su herramienta de BI ejecuta `SELECT * FROM prod.customers`, las consultas fallan con `Access Denied: User does not have permission to access policy tag PII_Contact`. La dirección prohíbe exponer correos o teléfonos reales a marketing, y no es viable reescribir cientos de consultas heredadas de BI para excluir esas columnas. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Asociar una política de Data Masking de BigQuery (como `EMAIL_MASK` o `DEFAULT_MASKING_VALUE` / `NULLIFY`) a la Policy Tag `PII_Contact` y otorgar al equipo de marketing el rol `roles/bigquerydatapolicy.maskedReader` sobre esa Policy Tag.',
        },
        {
          label: 'B',
          text: 'Otorgar al equipo de marketing `roles/datacatalog.categoryFineGrainedReader` sobre la Policy Tag `PII_Contact` y añadir una Row-Level Access Policy que filtre las filas donde `email IS NOT NULL`.',
        },
        {
          label: 'C',
          text: 'Desactivar `enforce_access_control` en la taxonomía de Policy Tags y apoyarse en Cloud Audit Logs para detectar cuándo los analistas consultan la columna `email`.',
        },
        {
          label: 'D',
          text: 'Crear una Materialized View sobre `prod.customers` que aplique `SHA256` a `email` y dar al equipo de marketing acceso a la Materialized View.',
        },
      ],
      explanation:
        'Sin una regla de enmascaramiento, Column-Level Access Control en BigQuery rechaza cualquier consulta —incluido `SELECT *`— que toque una columna protegida salvo que el usuario tenga `roles/datacatalog.categoryFineGrainedReader`. Al adjuntar una **regla de Data Masking** (como `DEFAULT_MASKING_VALUE`, `NULLIFY`, `SHA256` o `EMAIL_MASK`) a la Policy Tag `PII_Contact` y otorgar **`roles/bigquerydatapolicy.maskedReader`**, las consultas `SELECT * FROM prod.customers` se ejecutan sin error devolviendo dinámicamente valores enmascarados en lugar de PII real.',
      examTip:
        'Domina la diferencia exacta entre roles de Policy Tag: `roles/datacatalog.categoryFineGrainedReader` lee valores **en claro**; `roles/bigquerydatapolicy.maskedReader` lee valores **enmascarados** y permite ejecutar `SELECT *` sin recibir `Access Denied`.',
      distractors: {
        B: 'Otorgar `categoryFineGrainedReader` expone el PII sin enmascarar, y una política de nivel de fila que excluya `email IS NOT NULL` ocultaría casi todos los clientes a marketing.',
        C: 'Desactivar la aplicación del control de acceso elimina la protección preventiva de PII e incumple la prohibición de exponer datos reales de contacto.',
        D: 'Una Materialized View no evita tener que cambiar las consultas existentes que apuntan a `prod.customers`, además de tener restricciones SQL y no servir como frontera de seguridad independiente.',
      },
    },
  },
  {
    id: 'exam3-05',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Partitioning', 'Idempotency', 'Data Quality'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/partitioned-tables',
    codeSnippet: `-- Current table DDL (ingestion-time partitioned)
CREATE TABLE finance.transactions (
  tx_id STRING,
  event_timestamp TIMESTAMP,
  amount NUMERIC
)
PARTITION BY DATE(_PARTITIONTIME);

-- Nightly Airflow task runs on 2026-03-12 for a delayed upstream batch from 2026-03-10:
-- bq load --replace --source_format=PARQUET 'finance.transactions$20260312' gs://raw/late_20260310/*.parquet`,
    correctAnswers: ['D'],
    en: {
      question:
        'A finance analytics team discovers silent data corruption in their BigQuery table `finance.transactions`: all transaction rows from `2026-03-12` vanished, and querying `WHERE DATE(_PARTITIONTIME) = "2026-03-12"` returns only rows whose `event_timestamp` is `2026-03-10`. Investigation shows that an upstream partner delivered a late-arriving batch for `2026-03-10` on `2026-03-12`, and the Airflow DAG executed a `WRITE_TRUNCATE` (`--replace`) load targeting the run-date ingestion partition decorator `$20260312`. You need to prevent late-arriving files from ever corrupting another day’s data and ensure retries are strictly idempotent. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Keep ingestion-time partitioning (`_PARTITIONTIME`), change the load job to `WRITE_APPEND`, and create a scheduled view using `SELECT DISTINCT *` over the table.',
        },
        {
          label: 'B',
          text: 'Enable `require_partition_filter = TRUE` on `finance.transactions` and continue loading with `WRITE_TRUNCATE` into `$20260312` so BigQuery validates timestamps on load.',
        },
        {
          label: 'C',
          text: 'Switch the table to integer-range partitioning on `FARM_FINGERPRINT(tx_id)` and continue using `WRITE_TRUNCATE` for each incoming batch.',
        },
        {
          label: 'D',
          text: 'Recreate the table partitioned by the business event column (`PARTITION BY DATE(event_timestamp)`), load incoming batches into a staging table, and run an idempotent `MERGE` (or overwrite only the specific event-date partition decorator matching the batch’s `event_timestamp` date).',
        },
      ],
      explanation:
        'Ingestion-time partitioning (`_PARTITIONTIME`) groups rows by *when* they were loaded into BigQuery, not *when the business event occurred*. Running `WRITE_TRUNCATE` (`--replace`) against today’s ingestion partition `$20260312` with a late `2026-03-10` file wiped out all valid `2026-03-12` records! Partitioning by **`DATE(event_timestamp)`** aligns physical partitions with business time, and loading into a staging table followed by an idempotent **`MERGE`** (keyed on `tx_id` and `DATE(event_timestamp)`)—or targeting only the exact event-date partition decorator (`$20260310`) when batches are strictly single-day—guarantees that late data updates the right date safely and retries never duplicate or wipe unrelated days.',
      examTip:
        'Ingestion-time partitioning (`_PARTITIONTIME`) + late-arriving data + `WRITE_TRUNCATE` is a classic silent-corruption trap. Always use **time-unit column partitioning** (`event_timestamp`) + staging `MERGE` (or exact event-date partition replacement) for idempotent backfills.',
      distractors: {
        A: 'Using `WRITE_APPEND` on `_PARTITIONTIME` still stores `2026-03-10` rows inside the `2026-03-12` partition (breaking partition pruning by business date), bloats storage on retries, and `SELECT DISTINCT *` fails if updated/corrected rows arrive for the same `tx_id`.',
        B: '`require_partition_filter = TRUE` only forces `SELECT` queries to include a `WHERE` filter on the partition column; it does NOT validate `event_timestamp` during `bq load` or prevent `WRITE_TRUNCATE` from wiping `$20260312`.',
        C: 'Integer-range partitioning on a hash of `tx_id` destroys date-based partition pruning and makes `WRITE_TRUNCATE` on a batch overwrite entire hash buckets spanning all dates.',
      },
    },
    es: {
      question:
        'Un equipo de analítica financiera descubre corrupción silenciosa de datos en su tabla de BigQuery `finance.transactions`: todas las transacciones del `2026-03-12` desaparecieron, y al consultar `WHERE DATE(_PARTITIONTIME) = "2026-03-12"` solo aparecen filas cuyo `event_timestamp` es `2026-03-10`. La investigación revela que un socio externo entregó el `2026-03-12` un lote tardío correspondiente al `2026-03-10`, y el DAG de Airflow ejecutó una carga `WRITE_TRUNCATE` (`--replace`) sobre el decorador de partición de la fecha de ejecución `$20260312`. Debes evitar que archivos tardíos corrompan datos de otro día y garantizar reintentos estrictamente idempotentes. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Mantener el particionado por tiempo de ingesta (`_PARTITIONTIME`), cambiar la carga a `WRITE_APPEND` y crear una vista con `SELECT DISTINCT *` sobre la tabla.',
        },
        {
          label: 'B',
          text: 'Habilitar `require_partition_filter = TRUE` en `finance.transactions` y seguir cargando con `WRITE_TRUNCATE` en `$20260312` para que BigQuery valide los timestamps al cargar.',
        },
        {
          label: 'C',
          text: 'Cambiar la tabla a particionado por rango de enteros sobre `FARM_FINGERPRINT(tx_id)` y seguir usando `WRITE_TRUNCATE` por cada lote entrante.',
        },
        {
          label: 'D',
          text: 'Recrear la tabla particionada por la columna de fecha del evento (`PARTITION BY DATE(event_timestamp)`), cargar los lotes entrantes en una tabla staging y ejecutar un `MERGE` idempotente (o sobrescribir únicamente el decorador de partición correspondiente a la fecha de `event_timestamp` del lote).',
        },
      ],
      explanation:
        'El particionado por tiempo de ingesta (`_PARTITIONTIME`) agrupa las filas según *cuándo se cargaron*, no según *cuándo ocurrió el evento de negocio*. Ejecutar `WRITE_TRUNCATE` (`--replace`) sobre la partición de hoy `$20260312` con un archivo tardío del `2026-03-10` borró todos los registros válidos del `2026-03-12`. Particionar por **`DATE(event_timestamp)`** alinea las particiones físicas con el tiempo del evento, y cargar en staging seguido de un **`MERGE`** idempotente (o sobrescribir exclusivamente el decorador de la fecha del evento `$20260310` si el lote es de un solo día) garantiza que los datos tardíos actualicen el día correcto sin dañar otras particiones ni duplicar en reintentos.',
      examTip:
        'Particionado por tiempo de ingesta (`_PARTITIONTIME`) + datos tardíos + `WRITE_TRUNCATE` es una trampa clásica de pérdida silenciosa. Usa siempre **particionado por columna temporal de evento** + `MERGE` desde staging para idempotencia.',
      distractors: {
        A: 'Usar `WRITE_APPEND` sobre `_PARTITIONTIME` sigue guardando filas del `2026-03-10` en la partición `2026-03-12` (rompiendo el partition pruning por fecha de negocio), acumula duplicados físicos en reintentos y `SELECT DISTINCT *` no resuelve correcciones sobre un mismo `tx_id`.',
        B: '`require_partition_filter = TRUE` solo exige un filtro `WHERE` en consultas de lectura; NO valida `event_timestamp` en cargas ni impide que `WRITE_TRUNCATE` borre `$20260312`.',
        C: 'Particionar por rango entero del hash de `tx_id` destruye la poda por fechas y hace que un `WRITE_TRUNCATE` borre rangos enteros con datos de todas las fechas.',
      },
    },
  },
  {
    id: 'exam3-06',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Datastream', 'BigQuery', 'CDC', 'Schema Evolution'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/datastream/docs/destination-bigquery',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A team replicates 15 operational MySQL tables into BigQuery using Datastream in CDC merge mode (`max_staleness = 15 MINUTES`). Overnight, an upstream application deployment applies two DDL changes to `order_adjustments`: it adds a `tax_rate DECIMAL(38, 12)` column and drops an unused `legacy_note` column. The next morning, analysts verify that `tax_rate` appeared automatically in BigQuery as `BIGNUMERIC` and `legacy_note` became `NULL` for new rows—yet downstream financial totals for `order_adjustments` are suddenly inflated with duplicate rows after every MySQL `UPDATE`, whereas the other 14 tables deduplicate updates cleanly. Inspection of MySQL reveals `order_adjustments` was recently recreated without a `PRIMARY KEY`. Why is this happening and how should you resolve it?',
      options: [
        {
          label: 'A',
          text: 'Datastream cannot execute BigQuery `MERGE` UPSERTs on tables containing `BIGNUMERIC` columns; cast `tax_rate` to `FLOAT64` in MySQL and restart the stream.',
        },
        {
          label: 'B',
          text: 'Datastream requires a Primary Key on the source table to perform BigQuery Storage Write API UPSERTs (`MERGE`); without a Primary Key, Datastream falls back to append-only writes. Add a Primary Key to `order_adjustments` in MySQL and re-sync/recreate the BigQuery destination table.',
        },
        {
          label: 'C',
          text: 'Dropping `legacy_note` broke Datastream’s binlog position tracking, causing it to replay the full backfill on top of existing rows; pause the stream and manually drop `legacy_note` from BigQuery.',
        },
        {
          label: 'D',
          text: 'The `max_staleness` value of 15 minutes prevents BigQuery from merging updates until 15 minutes after each DDL change; reduce `max_staleness` to `0 SECONDS` so duplicates disappear.',
        },
      ],
      explanation:
        'Datastream handles additive and subtractive MySQL schema evolution into BigQuery automatically: `DECIMAL(38, 12)` exceeds BigQuery `NUMERIC`’s 9-digit fractional scale limit so Datastream maps it to `BIGNUMERIC`, and dropped source columns remain in BigQuery populated with `NULL` for subsequent events. However, BigQuery CDC **UPSERT** (`MERGE`) requires a **Primary Key** on the source table to identify matching rows. When a source table lacks a Primary Key, Datastream replicates it in **append-only** mode, inserting a new row on every `UPDATE` instead of deduplicating! Adding a Primary Key to the MySQL table (and recreating/backfilling the destination table with the PK enforced) restores true CDC UPSERT behavior.',
      examTip:
        'Remember two Datastream-to-BigQuery edge cases: (1) BigQuery CDC UPSERT strictly requires a **Primary Key** on the source table (no PK = append-only duplicates!), and (2) `max_staleness` trades query cost vs. freshness by controlling how often BigQuery reads unmerged CDC deltas on-the-fly—it does NOT fix missing Primary Keys.',
      distractors: {
        A: 'BigQuery Storage Write API and Datastream CDC UPSERTs fully support `BIGNUMERIC`; converting financial tax rates to `FLOAT64` would also introduce floating-point precision loss.',
        C: 'Dropping a column in MySQL does not break binlog tracking or trigger a duplicate backfill; Datastream simply leaves the dropped column in BigQuery as `NULL` for new events.',
        D: 'Reducing `max_staleness` to `0 SECONDS` forces BigQuery to apply pending CDC deltas on every query (increasing slot cost), but if the table has no Primary Key, Datastream is appending rows rather than emitting UPSERTs, so duplicates persist.',
      },
    },
    es: {
      question:
        'Un equipo replica 15 tablas operacionales de MySQL a BigQuery usando Datastream en modo CDC merge (`max_staleness = 15 MINUTES`). Durante la noche, un despliegue aplica dos cambios DDL a `order_adjustments`: añade una columna `tax_rate DECIMAL(38, 12)` y elimina la columna sin uso `legacy_note`. A la mañana siguiente, los analistas confirman que `tax_rate` apareció automáticamente en BigQuery como `BIGNUMERIC` y `legacy_note` queda en `NULL` para filas nuevas; sin embargo, los totales financieros de `order_adjustments` aparecen inflados con filas duplicadas tras cada `UPDATE` en MySQL, mientras las otras 14 tablas deduplican correctamente. Al revisar MySQL descubren que `order_adjustments` se recreó sin `PRIMARY KEY`. ¿Por qué ocurre esto y cómo debes resolverlo?',
      options: [
        {
          label: 'A',
          text: 'Datastream no puede ejecutar UPSERTs `MERGE` en BigQuery sobre tablas con columnas `BIGNUMERIC`; convierte `tax_rate` a `FLOAT64` en MySQL y reinicia el stream.',
        },
        {
          label: 'B',
          text: 'Datastream requiere una Primary Key en la tabla origen para ejecutar UPSERTs (`MERGE`) mediante Storage Write API en BigQuery; sin Primary Key, Datastream pasa a modo append-only. Añade una Primary Key a `order_adjustments` en MySQL y resincroniza/recrea la tabla destino en BigQuery.',
        },
        {
          label: 'C',
          text: 'Eliminar `legacy_note` rompió el seguimiento de posición del binlog en Datastream, provocando un backfill completo duplicado; pausa el stream y elimina manualmente `legacy_note` en BigQuery.',
        },
        {
          label: 'D',
          text: 'El parámetro `max_staleness` de 15 minutos impide a BigQuery fusionar actualizaciones tras un cambio DDL; reduce `max_staleness` a `0 SECONDS` para que desaparezcan los duplicados.',
        },
      ],
      explanation:
        'Datastream gestiona automáticamente la evolución de esquema de MySQL a BigQuery: `DECIMAL(38, 12)` supera los 9 decimales de `NUMERIC`, por lo que se mapea a `BIGNUMERIC`, y las columnas eliminadas se conservan en BigQuery con `NULL` en los nuevos eventos. Sin embargo, el **UPSERT** CDC de BigQuery exige una **Primary Key** en la tabla origen para identificar filas coincidentes. Cuando falta la Primary Key, Datastream replica en modo **append-only**, insertando una fila nueva en cada `UPDATE` en lugar de deduplicar. Añadir una Primary Key en MySQL y recrear/resincronizar la tabla destino restaura el comportamiento real de UPSERT.',
      examTip:
        'Recuerda dos casos límite clave de Datastream hacia BigQuery: (1) el modo UPSERT CDC exige estrictamente **Primary Key** en el origen (sin PK = append-only con duplicados), y (2) `max_staleness` solo regula el equilibrio entre frescura y coste de slots al leer deltas, nunca suple la ausencia de Primary Key.',
      distractors: {
        A: 'BigQuery Storage Write API y los UPSERTs de Datastream soportan `BIGNUMERIC` sin problemas; además, pasar tasas fiscales a `FLOAT64` introduciría pérdida de precisión.',
        C: 'Eliminar una columna en MySQL no rompe el binlog ni dispara un backfill duplicado; Datastream simplemente deja esa columna como `NULL` en los nuevos eventos.',
        D: 'Bajar `max_staleness` a `0 SECONDS` fuerza a BigQuery a aplicar deltas CDC en tiempo de consulta (subiendo el coste), pero sin Primary Key Datastream opera en modo append-only y los duplicados seguirán existiendo.',
      },
    },
  },
  {
    id: 'exam3-07',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataform', 'BigQuery', 'Assertions', 'Data Quality'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataform/docs/assertions',
    codeSnippet: `-- definitions/staging/stg_orders.sqlx
config {
  type: "table",
  assertions: {
    uniqueKey: ["order_id"],
    rowConditions: ["amount_usd >= 0"]
  }
}
SELECT order_id, customer_id, amount_usd FROM \${ref("raw_orders")}

-- definitions/marts/fct_revenue.sqlx
config {
  type: "table"
}
SELECT customer_id, SUM(amount_usd) AS total_usd
FROM \${ref("stg_orders")}
GROUP BY 1`,
    correctAnswers: ['C'],
    en: {
      question:
        'A data engineering team uses BigQuery Dataform to build a staging table `stg_orders` with built-in `rowConditions` and `uniqueKey` assertions, followed by an executive mart `fct_revenue`. During last night’s workflow execution, a corrupt upstream feed introduced negative `amount_usd` values, causing the `stg_orders` assertion to fail as expected. However, the team is shocked to find that `fct_revenue` STILL ran and published negative revenue figures to executive dashboards! Based on the SQLX code above, why did `fct_revenue` still build, and how should you prevent downstream tables from running when an assertion fails?',
      options: [
        {
          label: 'A',
          text: 'Built-in `assertions` blocks in Dataform run in advisory mode only; you must enable `strictAssertions: true` in `workflow_settings.yaml` to halt the workflow.',
        },
        {
          label: 'B',
          text: 'Dataform assertions cannot check negative numeric values via `rowConditions`; move the check into a BigQuery `CHECK` constraint on `stg_orders`.',
        },
        {
          label: 'C',
          text: 'In Dataform, an assertion runs *after* its target table is built and does NOT automatically block downstream tables referencing that table. Explicitly declare the generated assertion name (e.g., `stg_orders_assertions_rowConditions` and `stg_orders_assertions_uniqueKey`, or a custom assertion file) inside `fct_revenue.sqlx`’s `config { dependencies: [...] }` block.',
        },
        {
          label: 'D',
          text: 'Change `fct_revenue` from `type: "table"` to `type: "incremental"` because only incremental models respect upstream assertion failures in Dataform.',
        },
      ],
      explanation:
        'This is one of the most notorious Dataform DAG behaviors: in Dataform’s dependency graph, built-in assertions (and standalone `type: "assertion"` files) depend *on* `stg_orders`, and `fct_revenue` also depends *on* `stg_orders`—making the assertion and `fct_revenue` **siblings** in the DAG! Therefore, `fct_revenue` runs in parallel with the assertion and succeeds even if the assertion fails. To make an assertion act as a true circuit breaker that blocks downstream builds, you must explicitly list the assertion name in the downstream model’s **`config { dependencies: ["stg_orders_assertions_rowConditions", ...] }`** (or reference a standalone assertion such as `dependencies: ["assert_valid_orders"]`).',
      examTip:
        'In Dataform, `ref("stg_orders")` does NOT wait for `stg_orders`’s assertions! Assertions are sibling nodes unless explicitly added to the downstream table’s `config { dependencies: [...] }`.',
      distractors: {
        A: 'There is no `strictAssertions: true` setting in `workflow_settings.yaml` that retroactively turns sibling assertions into upstream blockers for downstream tables.',
        B: '`rowConditions` supports any valid BigQuery boolean SQL expression including `amount_usd >= 0`, and BigQuery does not enforce traditional OLTP `CHECK` constraints on tables.',
        D: 'Table materialization type (`table` vs `incremental`) has no effect on whether a model waits for a sibling assertion node in the Dataform DAG.',
      },
    },
    es: {
      question:
        'Un equipo de ingeniería de datos usa BigQuery Dataform para construir la tabla staging `stg_orders` con assertions integradas (`rowConditions` y `uniqueKey`), seguida del mart ejecutivo `fct_revenue`. Durante la ejecución nocturna, un archivo corrupto introdujo importes `amount_usd` negativos, haciendo fallar la assertion de `stg_orders` como era esperado. Sin embargo, el equipo descubre alarmado que `fct_revenue` IGUALMENTE se ejecutó y publicó ingresos negativos en los dashboards ejecutivos. Según el código SQLX mostrado arriba, ¿por qué se construyó `fct_revenue` y cómo debes impedir que las tablas downstream se ejecuten cuando falla una assertion?',
      options: [
        {
          label: 'A',
          text: 'Los bloques integrados `assertions` de Dataform funcionan solo en modo informativo; debes activar `strictAssertions: true` en `workflow_settings.yaml` para detener el workflow.',
        },
        {
          label: 'B',
          text: 'Las assertions de Dataform no pueden validar valores numéricos negativos mediante `rowConditions`; traslada la validación a una restricción `CHECK` en BigQuery sobre `stg_orders`.',
        },
        {
          label: 'C',
          text: 'En Dataform, una assertion se ejecuta *después* de construir su tabla objetivo y NO bloquea automáticamente las tablas downstream que referencian esa tabla. Debes declarar explícitamente el nombre de la assertion generada (p. ej., `stg_orders_assertions_rowConditions` y `stg_orders_assertions_uniqueKey`, o un archivo de assertion propio) dentro del bloque `config { dependencies: [...] }` de `fct_revenue.sqlx`.',
        },
        {
          label: 'D',
          text: 'Cambiar `fct_revenue` de `type: "table"` a `type: "incremental"`, porque solo los modelos incrementales respetan los fallos de assertions upstream en Dataform.',
        },
      ],
      explanation:
        'Este es uno de los comportamientos más tramposos del grafo de Dataform: tanto las assertions integradas (o archivos `type: "assertion"`) como `fct_revenue` dependen de `stg_orders`, convirtiendo a la assertion y a `fct_revenue` en nodos **hermanos** dentro del DAG. Por ello, `fct_revenue` se ejecuta en paralelo a la assertion y termina con éxito aunque esta falle. Para que una assertion actúe como cortafuegos bloqueando tablas downstream, debes declararla explícitamente en el **`config { dependencies: [...] }`** del modelo downstream (por ejemplo `dependencies: ["stg_orders_assertions_rowConditions"]` o el nombre de una assertion personalizada).',
      examTip:
        'En Dataform, `${ref("stg_orders")}` NO espera a las assertions de `stg_orders`. Las assertions son nodos hermanos salvo que las añadas explícitamente a `config { dependencies: [...] }` en el modelo downstream.',
      distractors: {
        A: 'No existe una propiedad `strictAssertions: true` en `workflow_settings.yaml` que convierta automáticamente assertions hermanas en dependencias bloqueantes.',
        B: '`rowConditions` admite cualquier expresión booleana válida de BigQuery, incluido `amount_usd >= 0`, y BigQuery no aplica restricciones `CHECK` tradicionales de bases OLTP.',
        D: 'El tipo de materialización (`table` vs `incremental`) no cambia el grafo de dependencias ni hace que un modelo espere a nodos hermanos de assertion.',
      },
    },
  },
  {
    id: 'exam3-08',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['DMS', 'AlloyDB', 'Cloud SQL', 'Migration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/database-migration/docs/postgres-to-alloydb/overview',
    codeSnippet: null,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'A SaaS company must migrate a mission-critical 12 TB Cloud SQL for PostgreSQL 15 database to AlloyDB for PostgreSQL with near-zero downtime (< 2 minutes cutover window) to accelerate mixed OLTP and operational reporting queries. Before executing the final production cutover, engineering leadership also requires empirical validation that p99 read-query latencies on AlloyDB meet or beat Cloud SQL using realistic production read workloads without affecting the live Cloud SQL primary. Which TWO steps should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Export the 12 TB Cloud SQL database with `pg_dump` into Cloud Storage, import it into AlloyDB via `pg_restore`, and replay application logs during a 6-hour maintenance window.',
        },
        {
          label: 'B',
          text: 'Configure a Database Migration Service (DMS) continuous migration job from Cloud SQL for PostgreSQL to AlloyDB using `pglogical` logical replication to perform the initial dump and continuously stream CDC changes until cutover.',
        },
        {
          label: 'C',
          text: 'Use Datastream to replicate Cloud SQL for PostgreSQL directly into AlloyDB for PostgreSQL because Datastream supports AlloyDB as a native managed destination.',
        },
        {
          label: 'D',
          text: 'Point production write traffic to both Cloud SQL and AlloyDB simultaneously via dual-writes while DMS is actively replicating so you can benchmark write latency before promotion.',
        },
        {
          label: 'E',
          text: 'Provision AlloyDB read pool instances on the destination AlloyDB cluster (or replay captured read-only query workloads against AlloyDB read pool nodes once initial sync completes) to benchmark p99 read-query latency parity and verify columnar engine/index tuning prior to promoting the cluster.',
        },
      ],
      explanation:
        'For a 12 TB homogeneous PostgreSQL-to-AlloyDB migration requiring near-zero downtime, **Database Migration Service (DMS)** in **continuous** migration mode (using the `pglogical` extension on Cloud SQL for PostgreSQL) performs the full initial load and streams continuous CDC changes until you promote the destination AlloyDB cluster in a brief cutover window. Second, once the initial dump completes and replication lag is minimal, you can attach **AlloyDB read pool instances** and run read-only shadow/replay benchmark queries against them to validate p99 latency parity, index behavior, and AlloyDB’s columnar engine—all without touching the live Cloud SQL primary or corrupting replication.',
      examTip:
        'Know the exact GCP migration tool boundaries: **DMS** migrates OLTP databases into Cloud SQL / AlloyDB / Spanner; **Datastream** replicates CDC into **BigQuery** and **Cloud Storage** (not AlloyDB!). Never dual-write to a DMS destination before promotion.',
      distractors: {
        A: 'A `pg_dump` / `pg_restore` of 12 TB takes many hours and violates the < 2 minute near-zero-downtime requirement.',
        C: 'Datastream does NOT support AlloyDB for PostgreSQL as a destination; Datastream targets BigQuery and Cloud Storage.',
        D: 'A DMS continuous migration destination is kept read-only until promotion; writing to it directly causes replication conflicts, primary key collisions, and data divergence.',
      },
    },
    es: {
      question:
        'Una empresa SaaS debe migrar una base de datos crítica de 12 TB en Cloud SQL for PostgreSQL 15 hacia AlloyDB for PostgreSQL con tiempo de inactividad casi cero (ventana de cutover < 2 minutos) para acelerar cargas mixtas de OLTP y reportes operacionales. Antes de ejecutar el cutover final a producción, la dirección de ingeniería exige validar empíricamente que las latencias p99 de lectura en AlloyDB igualan o mejoran a Cloud SQL usando cargas reales de lectura sin afectar al primario en vivo de Cloud SQL. ¿Qué DOS pasos debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Exportar la base de datos de 12 TB de Cloud SQL con `pg_dump` a Cloud Storage, importarla en AlloyDB mediante `pg_restore` y reproducir los logs de aplicación durante una ventana de mantenimiento de 6 horas.',
        },
        {
          label: 'B',
          text: 'Configurar un trabajo de migración continua en Database Migration Service (DMS) desde Cloud SQL for PostgreSQL hacia AlloyDB usando replicación lógica `pglogical` para realizar la carga inicial y replicar cambios CDC continuamente hasta el cutover.',
        },
        {
          label: 'C',
          text: 'Usar Datastream para replicar Cloud SQL for PostgreSQL directamente hacia AlloyDB for PostgreSQL porque Datastream soporta AlloyDB como destino nativo gestionado.',
        },
        {
          label: 'D',
          text: 'Dirigir el tráfico de escritura de producción simultáneamente a Cloud SQL y AlloyDB mediante dual-writes mientras DMS replica activamente para medir la latencia de escritura antes de la promoción.',
        },
        {
          label: 'E',
          text: 'Aprovisionar instancias de read pool en el clúster destino de AlloyDB (y reproducir cargas de consultas de solo lectura capturadas contra los nodos del read pool una vez completada la sincronización inicial) para validar la paridad de latencia p99 y el ajuste del motor columnar/índices antes de promover el clúster.',
        },
      ],
      explanation:
        'Para una migración homogénea de 12 TB desde PostgreSQL hacia AlloyDB con corte casi cero, **Database Migration Service (DMS)** en modo **continuo** (usando la extensión `pglogical` en Cloud SQL for PostgreSQL) ejecuta el volcado inicial y transmite cambios CDC continuamente hasta el breve cutover de promoción. En segundo lugar, una vez terminada la sincronización inicial, aprovisionar **instancias de read pool en AlloyDB** permite ejecutar cargas de solo lectura (shadow/replay) para comprobar la paridad de latencia p99, índices y motor columnar sin afectar al primario en producción de Cloud SQL ni interferir con la replicación.',
      examTip:
        'Distingue claramente los límites de cada herramienta: **DMS** migra bases OLTP hacia Cloud SQL / AlloyDB / Spanner; **Datastream** replica CDC hacia **BigQuery** y **Cloud Storage** (¡no AlloyDB!). Nunca hagas dual-write sobre un destino DMS antes de promocionarlo.',
      distractors: {
        A: 'Un `pg_dump` / `pg_restore` de 12 TB tarda muchas horas e incumple el requisito de ventana de corte inferior a 2 minutos.',
        C: 'Datastream NO soporta AlloyDB for PostgreSQL como destino; sus destinos son BigQuery y Cloud Storage.',
        D: 'Un destino de migración continua de DMS permanece en modo solo lectura hasta la promoción; escribir directamente en él provocaría conflictos de replicación y divergencia de datos.',
      },
    },
  },
  {
    id: 'exam3-09',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'VPC-SC', 'Org Policies', 'Data Exfiltration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/vpc-service-controls/docs/overview',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'During a security audit, your incident response team discovers that an analyst who only holds `roles/bigquery.dataViewer` on dataset `corp-prod.confidential_ds` (and does NOT have `roles/bigquery.jobUser` on any corporate project) successfully copied an entire 50 GB customer table into their personal `@gmail.com` GCP project by running `CREATE TABLE personal-proj.stolen.customers AS SELECT * FROM corp-prod.confidential_ds.customers` billed to their personal project. Additionally, another engineer accidentally granted `roles/bigquery.dataViewer` to an external contractor’s personal Gmail account. What combination of Google Cloud controls prevents BOTH cross-project data exfiltration by authorized insiders and accidental sharing with external personal accounts?',
      options: [
        {
          label: 'A',
          text: 'Enclose `corp-prod` inside a VPC Service Controls perimeter protecting `bigquery.googleapis.com` to block cross-perimeter queries/copies, AND enforce the `constraints/iam.allowedPolicyMemberDomains` Organization Policy restricting IAM principals to your corporate Cloud Identity customer ID.',
        },
        {
          label: 'B',
          text: 'Replace `roles/bigquery.dataViewer` with `roles/bigquery.metadataViewer` on `confidential_ds` and enable CMEK encryption on the dataset so queries from external projects cannot decrypt the data.',
        },
        {
          label: 'C',
          text: 'Create a VPC firewall egress deny rule blocking port `443` to `bigquery.googleapis.com` and enable BigQuery Data Access Audit Logs to automatically abort external copy jobs.',
        },
        {
          label: 'D',
          text: 'Apply a BigQuery Row-Level Access Policy filtering on `SESSION_USER()` domain and disable BigQuery table export (`bigquery.tables.export`) in a custom IAM role.',
        },
      ],
      explanation:
        'Standard IAM (`roles/bigquery.dataViewer`) grants `bigquery.tables.getData`, which permits a user to run a query job *billed to any external project* and write the result there—IAM alone cannot stop authorized-insider exfiltration to an outside GCP project! Placing `corp-prod` inside a **VPC Service Controls** perimeter protecting `bigquery.googleapis.com` blocks any BigQuery query, copy, or export crossing the perimeter boundary to an untrusted project (like a personal Gmail project). Pairing VPC-SC with the **Domain Restricted Sharing** Organization Policy (`constraints/iam.allowedPolicyMemberDomains`) prevents anyone from binding IAM roles to external identities outside your Cloud Identity/Workspace domain.',
      examTip:
        'Whenever an exam scenario says an authorized user with `dataViewer` copied BigQuery or GCS data to a **personal/external GCP project**, the answer is ALWAYS **VPC Service Controls**—never IAM alone and never CMEK (because BigQuery decrypts transparently for authorized readers!).',
      distractors: {
        B: '`roles/bigquery.metadataViewer` prevents analysts from querying the table at all (breaking legitimate work), and CMEK does NOT block exfiltration because BigQuery’s encryption service agent transparently decrypts data for any principal with `dataViewer`.',
        C: 'VPC firewall rules only govern Compute Engine VM network traffic—they do not block a user calling the BigQuery API from their browser or Cloud Shell in a personal project—and Audit Logs are detective, not preventive.',
        D: 'A `SESSION_USER()` row filter still permits an employee using their corporate identity to query and copy rows into a personal project where their corporate email was added as an owner, and removing `bigquery.tables.export` does not stop `CREATE TABLE ... AS SELECT` queries.',
      },
    },
    es: {
      question:
        'Durante una auditoría de seguridad, tu equipo descubre que un analista que solo posee `roles/bigquery.dataViewer` en el dataset `corp-prod.confidential_ds` (y NO tiene `roles/bigquery.jobUser` en ningún proyecto corporativo) copió exitosamente una tabla confidencial de 50 GB a su proyecto personal de GCP `@gmail.com` ejecutando `CREATE TABLE personal-proj.stolen.customers AS SELECT * FROM corp-prod.confidential_ds.customers` facturado a su proyecto personal. Además, otro ingeniero otorgó por error `roles/bigquery.dataViewer` a la cuenta Gmail personal de un contratista externo. ¿Qué combinación de controles de Google Cloud previene AMBOS riesgos: la exfiltración entre proyectos por usuarios autorizados y compartir permisos con cuentas externas?',
      options: [
        {
          label: 'A',
          text: 'Encerrar `corp-prod` dentro de un perímetro de VPC Service Controls que proteja `bigquery.googleapis.com` para bloquear consultas/copias fuera del perímetro, Y aplicar la Organization Policy `constraints/iam.allowedPolicyMemberDomains` restringiendo identidades IAM al customer ID corporativo de Cloud Identity.',
        },
        {
          label: 'B',
          text: 'Reemplazar `roles/bigquery.dataViewer` por `roles/bigquery.metadataViewer` en `confidential_ds` y habilitar cifrado CMEK en el dataset para que las consultas desde proyectos externos no puedan descifrar los datos.',
        },
        {
          label: 'C',
          text: 'Crear una regla de firewall VPC de egress bloqueando el puerto `443` hacia `bigquery.googleapis.com` y habilitar BigQuery Data Access Audit Logs para cancelar automáticamente trabajos de copia externos.',
        },
        {
          label: 'D',
          text: 'Aplicar una Row-Level Access Policy filtrando por el dominio de `SESSION_USER()` y deshabilitar `bigquery.tables.export` en un rol personalizado de IAM.',
        },
      ],
      explanation:
        'IAM estándar (`roles/bigquery.dataViewer`) otorga `bigquery.tables.getData`, permitiendo a un usuario ejecutar un job de consulta *facturado a cualquier proyecto externo* y guardar allí el resultado; IAM por sí solo no detiene la exfiltración de un usuario interno autorizado hacia un proyecto externo. Colocar `corp-prod` en un perímetro de **VPC Service Controls** protegiendo `bigquery.googleapis.com` bloquea cualquier consulta, copia o exportación que cruce el perímetro hacia proyectos no confiables. Combinarlo con la Organization Policy de **Domain Restricted Sharing** (`constraints/iam.allowedPolicyMemberDomains`) impide otorgar roles IAM a identidades fuera del dominio corporativo.',
      examTip:
        'Si un escenario de examen describe a un usuario autorizado con `dataViewer` copiando datos de BigQuery o GCS a un **proyecto personal/externo**, la solución siempre es **VPC Service Controls**, nunca solo IAM ni CMEK (BigQuery descifra transparentemente para lectores autorizados).',
      distractors: {
        B: '`roles/bigquery.metadataViewer` impide a los analistas consultar la tabla (rompiendo su trabajo legítimo), y CMEK NO impide la exfiltración porque el service agent de BigQuery descifra automáticamente los datos para cualquier lector autorizado.',
        C: 'Las reglas de firewall VPC solo controlan tráfico de VMs de Compute Engine —no bloquean llamadas a la API de BigQuery desde un navegador o proyecto personal— y los Audit Logs son detectivos, no preventivos.',
        D: 'Un filtro por `SESSION_USER()` sigue permitiendo que el empleado use su identidad corporativa para copiar filas a un proyecto personal donde añadió su correo corporativo, y quitar `bigquery.tables.export` no impide `CREATE TABLE ... AS SELECT`.',
      },
    },
  },
  {
    id: 'exam3-10',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Cloud DLP', 'Sensitive Data Protection', 'Quotas'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/sensitive-data-protection/docs/best-practices-dataflow',
    codeSnippet: `class DeidentifyRow(beam.DoFn):
    def setup(self):
        self.dlp = dlp_v2.DlpServiceClient()

    def process(self, record):
        # record is ~400 bytes JSON dict; 2,500 events/sec incoming
        item = {"value": json.dumps(record)}
        resp = self.dlp.deidentify_content(
            request={"parent": self.parent, "deidentify_config": self.cfg, "item": item}
        )
        yield json.loads(resp.item.value)

# Worker Error Log:
# google.api_core.exceptions.ResourceExhausted: 429 Quota exceeded for quota metric
# 'Content requests' and limit 'Content requests per minute' of service 'dlp.googleapis.com'`,
    correctAnswers: ['D'],
    en: {
      question:
        'A streaming Dataflow pipeline ingests 2,500 customer-support messages per second (~400 bytes each) from Pub/Sub, redacts PII using Sensitive Data Protection (Cloud DLP) `deidentify_content`, and writes results to BigQuery. Shortly after launch, worker logs flood with HTTP `429 ResourceExhausted` quota errors on `dlp.googleapis.com`, causing Pub/Sub backlog to grow uncontrollably. Even after scaling Dataflow to 80 workers, the pipeline stalls further. Reviewing the Python Beam code above, what is the most effective architectural fix?',
      options: [
        {
          label: 'A',
          text: 'Increase `max_num_workers` to 200 and add `time.sleep(0.5)` inside `DeidentifyRow.process()` to spread out DLP API calls across more VMs.',
        },
        {
          label: 'B',
          text: 'Switch from `deidentify_content` to creating an asynchronous DLP `DlpJob` (`create_dlp_job`) for every 1-minute window directly on Pub/Sub messages.',
        },
        {
          label: 'C',
          text: 'Instantiate a fresh `dlp_v2.DlpServiceClient()` inside `process()` instead of `setup()` so each request opens a separate gRPC channel with an independent quota bucket.',
        },
        {
          label: 'D',
          text: 'Insert `beam.BatchElements` (or a stateful buffering `DoFn` with size/time timers) upstream and submit hundreds of rows together as a structured `ContentItem.table` payload (staying under the ~512 KB per-request limit) in a single `deidentify_content` API call.',
        },
      ],
      explanation:
        'Cloud DLP enforces strict **requests-per-minute (RPM)** quotas (by default ~600 RPM per project unless increased) and charges per GB inspected, NOT per API call. Calling `deidentify_content` once per 400-byte event generates `150,000 requests/minute`, immediately exhausting RPM quota—and adding more Dataflow workers only makes the quota storm worse! By batching records via **`beam.BatchElements`** (or a stateful `DoFn` with byte-size and processing-time flushes) into a single structured **`ContentItem.table`** (up to ~500 KB, well under the 512 KB API payload limit), ~1,000 rows fit into ONE request, cutting API calls from 150,000 RPM to ~150 RPM while also enabling column-level transformations.',
      examTip:
        'Cloud DLP inside Dataflow + HTTP `429` = **Batch rows into `ContentItem.table`** (staying under 512 KB per call)! Never call DLP 1-to-1 per streaming message, and remember scaling workers up worsens project-level API quota exhaustion.',
      distractors: {
        A: 'Cloud DLP quotas are enforced at the GCP project level, not per VM; scaling to 200 workers does not increase RPM quota, and `time.sleep()` blocks worker threads while barely reducing total request volume.',
        B: 'Asynchronous `DlpJob` storage inspection jobs operate on Cloud Storage, BigQuery, or Datastore at rest—they cannot inspect in-flight Pub/Sub streaming messages directly.',
        C: 'Creating a new gRPC client per element adds massive connection overhead and memory churn without increasing the project’s `dlp.googleapis.com` quota bucket.',
      },
    },
    es: {
      question:
        'Un pipeline de streaming en Dataflow ingiere 2.500 mensajes de soporte al cliente por segundo (~400 bytes cada uno) desde Pub/Sub, anonimiza PII usando Sensitive Data Protection (Cloud DLP) `deidentify_content` y escribe el resultado en BigQuery. Poco después de arrancar, los logs se inundan con errores HTTP `429 ResourceExhausted` en `dlp.googleapis.com` y el backlog de Pub/Sub crece sin control. Incluso tras escalar Dataflow a 80 workers, el pipeline se atasca aún más. Revisando el código Python Beam anterior, ¿cuál es la solución arquitectónica más efectiva?',
      options: [
        {
          label: 'A',
          text: 'Aumentar `max_num_workers` a 200 y añadir `time.sleep(0.5)` dentro de `DeidentifyRow.process()` para repartir las llamadas a la API de DLP entre más VMs.',
        },
        {
          label: 'B',
          text: 'Cambiar `deidentify_content` por la creación de un `DlpJob` asíncrono (`create_dlp_job`) cada ventana de 1 minuto directamente sobre los mensajes de Pub/Sub.',
        },
        {
          label: 'C',
          text: 'Instanciar un nuevo `dlp_v2.DlpServiceClient()` dentro de `process()` en lugar de `setup()` para que cada petición abra un canal gRPC distinto con cuota independiente.',
        },
        {
          label: 'D',
          text: 'Insertar `beam.BatchElements` (o un `DoFn` con estado y temporizadores de tamaño/tiempo) aguas arriba y enviar cientos de filas juntas en un único payload estructurado `ContentItem.table` (por debajo del límite de ~512 KB por solicitud) en una sola llamada a `deidentify_content`.',
        },
      ],
      explanation:
        'Cloud DLP aplica cuotas estrictas de **solicitudes por minuto (RPM)** por proyecto. Invocar `deidentify_content` una vez por cada evento de 400 bytes genera `150.000 peticiones/minuto`, agotando inmediatamente la cuota RPM —y añadir más workers en Dataflow solo empeora el bombardeo de peticiones—. Agrupar registros mediante **`beam.BatchElements`** (o un `DoFn` stateful con límites de bytes y tiempo) dentro de un único **`ContentItem.table`** (hasta ~500 KB, bajo el límite de 512 KB por llamada) permite procesar ~1.000 filas por solicitud, reduciendo las llamadas de 150.000 RPM a ~150 RPM y habilitando transformaciones por columna.',
      examTip:
        'Cloud DLP en Dataflow + HTTP `429` = **Agrupar filas en `ContentItem.table`** (< 512 KB por llamada). Nunca llames a DLP 1 a 1 por evento, y recuerda que escalar más workers empeora los límites de cuota a nivel de proyecto.',
      distractors: {
        A: 'Las cuotas de Cloud DLP se aplican a nivel de proyecto GCP, no por VM; escalar a 200 workers no aumenta la cuota RPM y `time.sleep()` bloquea hilos sin reducir el volumen de llamadas.',
        B: 'Los `DlpJob` asíncronos inspeccionan repositorios en reposo (Cloud Storage, BigQuery, Datastore); no pueden operar directamente sobre mensajes en vuelo de Pub/Sub.',
        C: 'Crear un cliente gRPC por elemento introduce una gran sobrecarga de conexiones y memoria sin crear cuotas independientes en `dlp.googleapis.com`.',
      },
    },
  },
  {
    id: 'exam3-11',
    examId: 'mock-3',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Storage Transfer Service', 'Cloud Storage', 'Interconnect', 'Migration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage-transfer/docs/on-prem-agents',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A media company is migrating 200 TB of Parquet archives from an on-premises POSIX/HDFS gateway to Cloud Storage using Storage Transfer Service (STS) for on-premises data over a dedicated 10 Gbps Cloud Interconnect link. Network telemetry confirms the Interconnect link is 95% idle, yet transfer throughput is stubbornly capped at ~200 Mbps (~25 MB/s)—meaning the migration would take over 90 days instead of the planned 3 days. You check the on-premises setup and see a single STS Docker agent container running on a 4-vCPU VM inside the default agent pool. What should you do to saturate the 10 Gbps link?',
      options: [
        {
          label: 'A',
          text: 'Switch the destination Cloud Storage bucket storage class from `STANDARD` to `NEARLINE` to unlock higher write ingestion bandwidth per bucket.',
        },
        {
          label: 'B',
          text: 'Replace Storage Transfer Service with a single `gcloud storage cp -r` command running on the same 4-vCPU VM so it bypasses STS control-plane polling.',
        },
        {
          label: 'C',
          text: 'Scale out horizontally by deploying multiple Storage Transfer Service agent containers across multiple high-throughput on-premises hosts within the same agent pool, and verify that the agent pool’s `bandwidthLimit` setting is not capping throughput.',
        },
        {
          label: 'D',
          text: 'Order two Transfer Appliances instead because Storage Transfer Service for on-premises data has a hard architectural limit of 250 Mbps per agent pool.',
        },
      ],
      explanation:
        'Storage Transfer Service for on-premises data scales throughput **horizontally** through **agent pools**. A single agent container on a small 4-vCPU VM is bottlenecked by local CPU (for checksumming/TLS encryption), disk/NFS read concurrency, and per-agent socket threads—often topping out around a few hundred Mbps. Deploying **multiple transfer agents across multiple physical/virtual machines** joined to the same agent pool allows STS to coordinate parallel file discovery and concurrent uploads across all agents, easily saturating a 10 Gbps (or 100 Gbps) Interconnect link—provided the agent pool’s optional `bandwidthLimit` cap is unset or raised appropriately.',
      examTip:
        'Slow on-prem Storage Transfer Service over a fast Interconnect = **add more transfer agents across multiple hosts in the agent pool** + check the agent pool `bandwidthLimit`. Do not pivot to Transfer Appliance when you already have an idle 10 Gbps Interconnect (200 TB at ~8 Gbps takes ~2.5 days!).',
      distractors: {
        A: 'Cloud Storage bucket classes (`STANDARD`, `NEARLINE`, `COLDLINE`, `ARCHIVE`) have identical write throughput and latency characteristics; storage class only affects pricing and minimum storage duration.',
        B: '`gcloud storage cp -r` on the same 4-vCPU VM still suffers the exact same single-host CPU/IO bottleneck and loses STS’s managed retries, resume capability, and centralized progress auditing.',
        D: 'STS agent pools have no 250 Mbps cap—they scale to tens of Gbps by adding agents. Ordering physical Transfer Appliances adds weeks of shipping/ingestion turnaround when an idle 10 Gbps Interconnect can finish 200 TB in ~3 days.',
      },
    },
    es: {
      question:
        'Una empresa de medios está migrando 200 TB de archivos Parquet desde un gateway POSIX/HDFS on-premises hacia Cloud Storage usando Storage Transfer Service (STS) for on-premises data a través de un enlace dedicado Cloud Interconnect de 10 Gbps. La telemetría de red confirma que el Interconnect está libre al 95 %, pero el rendimiento de la transferencia permanece estancado en ~200 Mbps (~25 MB/s), lo que alargaría la migración a más de 90 días en lugar de los 3 planeados. Al revisar la configuración on-premises observas un único contenedor Docker del agente STS ejecutándose en una VM de 4 vCPU dentro del agent pool. ¿Qué debes hacer para saturar el enlace de 10 Gbps?',
      options: [
        {
          label: 'A',
          text: 'Cambiar la clase de almacenamiento del bucket destino en Cloud Storage de `STANDARD` a `NEARLINE` para desbloquear mayor ancho de banda de escritura.',
        },
        {
          label: 'B',
          text: 'Reemplazar Storage Transfer Service por un único comando `gcloud storage cp -r` en la misma VM de 4 vCPU para evitar el polling del plano de control de STS.',
        },
        {
          label: 'C',
          text: 'Escalar horizontalmente desplegando múltiples contenedores de agentes de Storage Transfer Service en varios hosts on-premises de alto rendimiento dentro del mismo agent pool, y verificar que la configuración `bandwidthLimit` del agent pool no esté limitando el caudal.',
        },
        {
          label: 'D',
          text: 'Solicitar dos Transfer Appliances porque Storage Transfer Service for on-premises tiene un límite arquitectónico fijo de 250 Mbps por agent pool.',
        },
      ],
      explanation:
        'Storage Transfer Service for on-premises escala su rendimiento **horizontalmente** mediante **agent pools**. Un único agente en una VM pequeña de 4 vCPU queda limitado por CPU local (cálculo de checksums y cifrado TLS), concurrencia de lectura en disco/NFS e hilos por agente. Desplegar **múltiples agentes en varias máquinas** dentro del mismo agent pool permite a STS paralelizar el listado y las subidas concurrentes, saturando fácilmente un Interconnect de 10 Gbps (200 TB a ~8 Gbps tardan ~2,5 días), siempre que el parámetro opcional `bandwidthLimit` del pool no esté restringiendo el ancho de banda.',
      examTip:
        'STS on-premises lento sobre un Interconnect rápido = **escalar horizontalmente añadiendo agentes en múltiples hosts dentro del agent pool** + revisar `bandwidthLimit`. No cambies a Transfer Appliance si ya tienes 10 Gbps ociosos.',
      distractors: {
        A: 'Todas las clases de almacenamiento de Cloud Storage (`STANDARD`, `NEARLINE`, `COLDLINE`, `ARCHIVE`) ofrecen exactamente el mismo rendimiento y ancho de banda; solo cambian precios y duración mínima.',
        B: '`gcloud storage cp -r` en la misma VM de 4 vCPU mantiene el mismo cuello de botella de host único y pierde la gestión centralizada, reanudación automática y auditoría de STS.',
        D: 'Los agent pools de STS no tienen un tope de 250 Mbps y escalan a decenas de Gbps añadiendo agentes. Pedir Transfer Appliances añade semanas de logística física cuando el Interconnect de 10 Gbps ya disponible puede completar 200 TB en ~3 días.',
      },
    },
  },
  {
    id: 'exam3-12',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Watermarks', 'Streaming'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/troubleshooting-your-pipeline',
    codeSnippet: `class ParseAndAssignTimestamp(beam.DoFn):
    def process(self, raw_msg):
        payload = json.loads(raw_msg.decode("utf-8"))
        # Upstream bug occasionally sends "event_ts": null
        ts_epoch = payload.get("event_ts") or 0
        yield beam.window.TimestampedValue(payload, ts_epoch)

# Pipeline snippet:
(p
 | "ReadPubSub" >> beam.io.ReadFromPubSub(subscription=sub)
 | "AssignTS"   >> beam.ParDo(ParseAndAssignTimestamp())
 | "Window5m"   >> beam.WindowInto(beam.window.FixedWindows(300))
 | "SumByUser"  >> beam.CombinePerKey(sum)
 | "WriteBQ"    >> beam.io.WriteToBigQuery(table))`,
    correctAnswers: ['B'],
    en: {
      question:
        'A Dataflow streaming pipeline aggregating 5-minute fixed windows stops emitting ANY results to BigQuery at 02:14 UTC. In Cloud Monitoring, `data_watermark_age` has climbed linearly for 6 hours while `system_lag` stays near 1 second, worker CPU utilization is 4%, and Pub/Sub messages continue streaming into `ReadPubSub` with zero exceptions logged. Examining the Beam code above, what is the root cause and proper fix?',
      options: [
        {
          label: 'A',
          text: 'The `CombinePerKey(sum)` transform cannot emit outputs when CPU utilization is below 10%; enable Streaming Engine and set a minimum of 10 workers.',
        },
        {
          label: 'B',
          text: 'When an upstream message has `"event_ts": null`, `ts_epoch` defaults to `0` (`1970-01-01T00:00:00Z`), causing `TimestampedValue` to emit an element decades in the past that pins/holds back the output watermark indefinitely (or violates timestamp skew limits). Validate `event_ts`, route null/invalid timestamps to a dead-letter side output (or fall back to the Pub/Sub publish timestamp), and never emit epoch `0`.',
        },
        {
          label: 'C',
          text: '`FixedWindows(300)` expects milliseconds rather than seconds, so windows are actually 300 milliseconds long and silently dropped as late data.',
        },
        {
          label: 'D',
          text: 'Pub/Sub subscriptions freeze their watermark whenever `ReadFromPubSub` does not specify `id_label`; add `id_label="msg_id"` to unfreeze the watermark.',
        },
      ],
      explanation:
        'In Apache Beam / Dataflow, the **output watermark** of a stage represents the minimum event timestamp of all currently buffered/in-flight elements (and holds). When `payload.get("event_ts") or 0` silently converts a `null` timestamp to epoch `0` (`1970-01-01`), `TimestampedValue` stamps the element 56+ years in the past. In Dataflow, shifting timestamps arbitrarily backward (or holding a `1970` element in state/buffers) either pins the downstream watermark far in the past—causing `data_watermark_age` to climb forever while `FixedWindows` wait for the watermark to pass each window’s end—or causes extreme watermark skew. The fix is to validate timestamps explicitly, routing malformed/null records to a dead-letter side output (or retaining the default Pub/Sub message timestamp).',
      examTip:
        'Low CPU + low `system_lag` + **climbing `data_watermark_age`** + zero window output = a **watermark hold / ancient timestamp** (classic `1970-01-01` null-parse bug or a stalled custom timestamp/source partition).',
      distractors: {
        A: 'Dataflow triggers depend on the watermark passing the end of a window, not on worker CPU utilization. Adding workers or Streaming Engine will not advance a pinned watermark.',
        C: 'In the Python Apache Beam SDK, `beam.window.FixedWindows(size)` takes **seconds** (`300` = 5 minutes), not milliseconds.',
        D: '`id_label` is used for Pub/Sub deduplication, not watermark advancement; omitting `id_label` never freezes a Pub/Sub watermark.',
      },
    },
    es: {
      question:
        'Un pipeline de streaming en Dataflow que agrega ventanas fijas de 5 minutos deja de emitir CUALQUIER resultado a BigQuery a las 02:14 UTC. En Cloud Monitoring, `data_watermark_age` crece linealmente durante 6 horas mientras `system_lag` permanece cerca de 1 segundo, el uso de CPU de los workers es del 4 % y los mensajes de Pub/Sub siguen entrando en `ReadPubSub` sin ninguna excepción en los logs. Analizando el código Beam anterior, ¿cuál es la causa raíz y la solución adecuada?',
      options: [
        {
          label: 'A',
          text: 'La transformación `CombinePerKey(sum)` no puede emitir salidas cuando la CPU está por debajo del 10 %; habilita Streaming Engine y configura un mínimo de 10 workers.',
        },
        {
          label: 'B',
          text: 'Cuando un mensaje upstream trae `"event_ts": null`, `ts_epoch` toma por defecto `0` (`1970-01-01T00:00:00Z`), provocando que `TimestampedValue` emita un elemento décadas en el pasado que retiene/congela el watermark de salida indefinidamente. Valida `event_ts`, desvía los timestamps nulos o inválidos a un side output de dead-letter (o usa el publish timestamp de Pub/Sub) y nunca emitas epoch `0`.',
        },
        {
          label: 'C',
          text: '`FixedWindows(300)` espera milisegundos en lugar de segundos, por lo que las ventanas duran 300 ms y los eventos se descartan silenciosamente como datos tardíos.',
        },
        {
          label: 'D',
          text: 'Las suscripciones de Pub/Sub congelan el watermark si `ReadFromPubSub` no especifica `id_label`; añade `id_label="msg_id"` para desbloquearlo.',
        },
      ],
      explanation:
        'En Apache Beam / Dataflow, el **watermark de salida** de una etapa representa el timestamp mínimo de evento entre todos los elementos en vuelo o retenidos en estado. Cuando `payload.get("event_ts") or 0` convierte silenciosamente un `null` en epoch `0` (`1970-01-01`), `TimestampedValue` etiqueta el registro décadas atrás, bloqueando el avance del watermark (`data_watermark_age` sube sin parar) e impidiendo que `FixedWindows` cierre y emita ventanas. La solución es validar el timestamp antes de asignarlo y enviar los registros con `event_ts` nulo o corrupto a un dead-letter side output (o conservar el timestamp de publicación de Pub/Sub).',
      examTip:
        'CPU baja + `system_lag` bajo + **`data_watermark_age` creciendo indefinidamente** + sin salida en ventanas = **watermark retenido por timestamp antiguo** (típico bug de fecha nula parseada a `1970-01-01`).',
      distractors: {
        A: 'El disparo de ventanas depende de que el watermark supere el fin de la ventana, no del porcentaje de CPU. Añadir workers o Streaming Engine no destraba un watermark congelado.',
        C: 'En el SDK de Python de Apache Beam, `beam.window.FixedWindows(size)` recibe **segundos** (`300` = 5 minutos), no milisegundos.',
        D: '`id_label` sirve para deduplicación de mensajes en Pub/Sub, no para el avance del watermark.',
      },
    },
  },
  {
    id: 'exam3-13',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'BigQuery', 'Storage Write API', 'Exactly-Once'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/write-api-streaming',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A high-volume payment telemetry pipeline in Dataflow streams 80 TB/month from Pub/Sub into BigQuery using `WriteToBigQuery` configured with `method="STREAMING_INSERTS"` and `insert_ids` enabled. Finance auditors report two critical issues: (1) BigQuery streaming ingestion costs exceed $4,000/month ($0.05/GB), and (2) during worker preemptions or transient network retries lasting more than 2 minutes, duplicate payment rows occasionally appear in BigQuery despite setting deterministic `insertId` values. What single sink migration solves BOTH the duplicate rows and cuts BigQuery streaming ingestion cost roughly in half?',
      options: [
        {
          label: 'A',
          text: 'Migrate the Dataflow sink to BigQuery Storage Write API (`method="STORAGE_WRITE_API"`) with `EXACTLY_ONCE` semantics, which replaces best-effort 1-minute `insertId` deduplication with protocol-level exactly-once stream offsets and reduces ingestion pricing to $0.025/GB (plus a 2 TB/month free tier).',
        },
        {
          label: 'B',
          text: 'Switch to `method="STORAGE_WRITE_API"` using the BigQuery **default stream** (`STORAGE_API_AT_LEAST_ONCE`), because the default stream automatically guarantees exactly-once deduplication with zero latency.',
        },
        {
          label: 'C',
          text: 'Keep `STREAMING_INSERTS` and set `ignore_insert_ids=True` on the Dataflow sink to cut BigQuery streaming pricing by 50% and let BigQuery deduplicate rows via primary keys.',
        },
        {
          label: 'D',
          text: 'Replace `WriteToBigQuery` with `method="FILE_LOADS"` triggered every 2 seconds so each micro-batch loads for free with zero BigQuery quota issues.',
        },
      ],
      explanation:
        'Legacy BigQuery Streaming Inserts (`tabledata.insertAll` / `STREAMING_INSERTS`) cost **$0.05/GB** and only provide **best-effort deduplication** for roughly **1 minute** via `insertId`—so retries occurring after >1 minute (e.g., during worker restarts or backpressure) produce duplicates! Migrating the Dataflow sink to **`STORAGE_WRITE_API`** with **`EXACTLY_ONCE`** semantics uses committed/buffered stream offsets managed by BigQuery’s gRPC Storage Write API, delivering true exactly-once writes while halving ingestion cost to **$0.025/GB** (with 2 TB/month free).',
      examTip:
        'Know the Storage Write API stream nuances: `STORAGE_WRITE_API` (committed streams with offsets) = **exactly-once**; `STORAGE_API_AT_LEAST_ONCE` (default stream) = **at-least-once** (higher throughput/lower Dataflow shuffle, no exactly-once!). Both cost $0.025/GB (half of legacy $0.05/GB).',
      distractors: {
        B: 'The BigQuery Storage Write API **default stream** (`STORAGE_API_AT_LEAST_ONCE`) explicitly provides *at-least-once* delivery, NOT exactly-once—duplicates can still occur on retries.',
        C: 'Setting `ignore_insert_ids=True` disables even best-effort deduplication, does NOT lower the $0.05/GB legacy streaming price, and BigQuery does not enforce unique primary key constraints on `insertAll`.',
        D: 'Triggering `FILE_LOADS` every 2 seconds would execute 43,200 load jobs/day per table, immediately smashing BigQuery’s per-table load job quota (1,500 load jobs per table per day)!',
      },
    },
    es: {
      question:
        'Un pipeline de telemetría de pagos en Dataflow transmite 80 TB/mes desde Pub/Sub hacia BigQuery usando `WriteToBigQuery` configurado con `method="STREAMING_INSERTS"` y `insert_ids` habilitados. Los auditores financieros reportan dos problemas críticos: (1) los costes de ingesta streaming en BigQuery superan los 4.000 USD/mes (0,05 USD/GB), y (2) durante reinicios de workers o reintentos de red superiores a 2 minutos aparecen filas duplicadas de pagos pese a usar `insertId` deterministas. ¿Qué migración única del sink resuelve AMBOS problemas y reduce aproximadamente a la mitad el coste de ingesta streaming?',
      options: [
        {
          label: 'A',
          text: 'Migrar el sink de Dataflow a BigQuery Storage Write API (`method="STORAGE_WRITE_API"`) con semántica `EXACTLY_ONCE`, que sustituye la deduplicación best-effort de 1 minuto de `insertId` por offsets de stream exactamente-una-vez a nivel de protocolo y reduce el precio de ingesta a 0,025 USD/GB (más 2 TB/mes gratuitos).',
        },
        {
          label: 'B',
          text: 'Cambiar a `method="STORAGE_WRITE_API"` usando el **default stream** de BigQuery (`STORAGE_API_AT_LEAST_ONCE`), porque el default stream garantiza automáticamente deduplicación exactly-once sin latencia.',
        },
        {
          label: 'C',
          text: 'Mantener `STREAMING_INSERTS` y activar `ignore_insert_ids=True` en Dataflow para bajar un 50 % el coste de streaming y dejar que BigQuery deduplice por clave primaria.',
        },
        {
          label: 'D',
          text: 'Reemplazar `WriteToBigQuery` por `method="FILE_LOADS"` disparado cada 2 segundos para cargar cada microlote gratis sin problemas de cuotas en BigQuery.',
        },
      ],
      explanation:
        'Las inserciones streaming heredadas (`tabledata.insertAll` / `STREAMING_INSERTS`) cuestan **0,05 USD/GB** y solo ofrecen deduplicación **best-effort durante ~1 minuto** mediante `insertId`; cualquier reintento posterior a 1 minuto puede introducir duplicados. Migrar el sink a **`STORAGE_WRITE_API`** con semántica **`EXACTLY_ONCE`** utiliza offsets de stream gestionados sobre gRPC por BigQuery, garantizando escritura exactamente-una-vez y reduciendo el coste a la mitad (**0,025 USD/GB**, con 2 TB/mes gratis).',
      examTip:
        'Distingue bien los modos de Storage Write API: `STORAGE_WRITE_API` (streams con offset) = **exactly-once**; `STORAGE_API_AT_LEAST_ONCE` (default stream) = **at-least-once** (sin garantía de deduplicación). Ambos cuestan la mitad que legacy streaming.',
      distractors: {
        B: 'El **default stream** (`STORAGE_API_AT_LEAST_ONCE`) solo proporciona entrega *at-least-once*, NO *exactly-once*; los reintentos aún pueden generar filas duplicadas.',
        C: 'Activar `ignore_insert_ids=True` desactiva incluso la deduplicación best-effort, no reduce el precio de 0,05 USD/GB y BigQuery no aplica unicidad de clave primaria en `insertAll`.',
        D: 'Ejecutar `FILE_LOADS` cada 2 segundos lanzaría 43.200 load jobs diarios por tabla, superando inmediatamente la cuota de BigQuery (1.500 load jobs por tabla y día).',
      },
    },
  },
  {
    id: 'exam3-14',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Python', 'OOM'],
    source: 'blueprint-scenario',
    docUrl: 'https://beam.apache.org/documentation/patterns/shared-class/',
    codeSnippet: `class EnrichWithModel(beam.DoFn):
    def setup(self):
        # Loads a 4 GB read-only NLP lookup dictionary from GCS into RAM
        self.vocab = load_4gb_dictionary("gs://ml-assets/vocab_v4.pkl")

    def process(self, element):
        yield score_text(element, self.vocab)

# Launched on n2-standard-8 workers (8 vCPU, 32 GB RAM):
# Error: Work item failed; Worker lost contact with the service.
# dmesg: Out of memory: Killed process (python3) total-vm:31940212kB`,
    correctAnswers: ['D'],
    en: {
      question:
        'A Python Apache Beam pipeline runs on Dataflow using `n2-standard-8` workers (8 vCPUs, 32 GB RAM). To avoid reloading a 4 GB read-only lookup dictionary on every record, the engineer moved `load_4gb_dictionary()` from `process()` into `DoFn.setup()`. Despite only needing 4 GB for the dictionary on a 32 GB VM, every worker crashes within 90 seconds with `Worker lost contact with the service` and Linux OOM killer logs. Why did `setup()` still trigger an OOM crash, and what is the most cost-effective fix without switching to massive memory-optimized VMs?',
      options: [
        {
          label: 'A',
          text: 'Move `load_4gb_dictionary()` into `start_bundle()` instead of `setup()` so Python’s garbage collector frees memory between bundles.',
        },
        {
          label: 'B',
          text: 'Pass the 4 GB dictionary as an Apache Beam `AsDict()` side input to every `ParDo` so Dataflow stores it in Cloud Storage rather than worker RAM.',
        },
        {
          label: 'C',
          text: 'Enable Dataflow Shuffle Service; Shuffle Service offloads `DoFn` instance attributes from worker RAM to managed backend memory.',
        },
        {
          label: 'D',
          text: 'Because Dataflow’s Python SDK launches one separate Python worker process per vCPU by default (8 processes × 4 GB = 32 GB+ RAM), wrap the dictionary loader in `apache_beam.utils.shared.Shared` AND launch with `--experiments=no_use_multiple_sdk_containers` (or configure a single SDK worker process with multi-threading via `--number_of_worker_harness_threads`) so only ONE 4 GB copy is loaded per worker VM.',
        },
      ],
      explanation:
        'In Dataflow for **Python**, to work around Python’s Global Interpreter Lock (GIL), Dataflow spawns **1 Python SDK worker container/process per vCPU** by default. On an `n2-standard-8` (8 vCPUs), 8 independent Python processes each call `DoFn.setup()` and load their own private 4 GB copy (`8 × 4 GB = 32 GB` plus OS/SDK overhead → instant OOM!). Wrapping the read-only object in **`apache_beam.utils.shared.Shared`** allows all threads inside a Python process to share a single in-memory instance, and disabling per-vCPU Python containers via **`--experiments=no_use_multiple_sdk_containers`** (running a single SDK process with multiple worker threads) reduces memory usage from 32+ GB down to **4 GB per VM**!',
      examTip:
        'Python Dataflow OOM with a large model/lookup table in `setup()` = **1 Python process per vCPU** multiplying memory by vCPU count! Fix: **`apache_beam.utils.shared.Shared`** + single SDK container (`--experiments=no_use_multiple_sdk_containers`) or high-memory machine type with fewer vCPUs.',
      distractors: {
        A: '`start_bundle()` runs repeatedly on every bundle across all 8 Python processes, still allocating 8 × 4 GB concurrently while destroying throughput with constant 4 GB GCS reloads.',
        B: 'A 4 GB `AsDict()` side input is materialized in memory on workers (and exceeds practical broadcast side-input efficiency), worsening memory pressure and serialization overhead.',
        C: 'Dataflow Shuffle Service offloads `GroupByKey`/shuffle buffers, NOT Python `DoFn` heap attributes loaded in `setup()`.',
      },
    },
    es: {
      question:
        'Un pipeline de Apache Beam en Python se ejecuta en Dataflow sobre workers `n2-standard-8` (8 vCPU, 32 GB RAM). Para evitar recargar un diccionario de consulta de solo lectura de 4 GB en cada registro, el ingeniero movió `load_4gb_dictionary()` de `process()` a `DoFn.setup()`. A pesar de necesitar solo 4 GB en una VM de 32 GB, todos los workers fallan en menos de 90 segundos con `Worker lost contact with the service` y registros del OOM killer de Linux. ¿Por qué `setup()` siguió causando OOM y cuál es la solución más rentable sin migrar a VMs masivas de alta memoria?',
      options: [
        {
          label: 'A',
          text: 'Mover `load_4gb_dictionary()` a `start_bundle()` en lugar de `setup()` para que el recolector de basura de Python libere memoria entre bundles.',
        },
        {
          label: 'B',
          text: 'Pasar el diccionario de 4 GB como side input `AsDict()` de Apache Beam a cada `ParDo` para que Dataflow lo mantenga en Cloud Storage en lugar de la RAM del worker.',
        },
        {
          label: 'C',
          text: 'Habilitar Dataflow Shuffle Service, ya que descarga los atributos de instancia de los `DoFn` desde la RAM del worker hacia memoria gestionada del backend.',
        },
        {
          label: 'D',
          text: 'Dado que el SDK de Python en Dataflow lanza por defecto un proceso worker de Python independiente por cada vCPU (8 procesos × 4 GB = 32 GB+ de RAM), envolver la carga del diccionario con `apache_beam.utils.shared.Shared` Y lanzar el job con `--experiments=no_use_multiple_sdk_containers` (o configurar un único proceso SDK multihilo con `--number_of_worker_harness_threads`) para cargar solo UNA copia de 4 GB por VM.',
        },
      ],
      explanation:
        'En Dataflow para **Python**, para sortear el GIL de Python, Dataflow arranca por defecto **1 contenedor/proceso SDK de Python por vCPU**. En una `n2-standard-8` (8 vCPU), 8 procesos independientes ejecutan `DoFn.setup()` y cargan cada uno su propia copia de 4 GB (`8 × 4 GB = 32 GB` más overhead → OOM inmediato). Usar **`apache_beam.utils.shared.Shared`** comparte una única instancia en memoria entre todos los hilos del proceso, y añadir **`--experiments=no_use_multiple_sdk_containers`** evita multiplicar procesos por vCPU, reduciendo el consumo de 32+ GB a **4 GB por VM**.',
      examTip:
        'OOM en Dataflow Python al cargar modelos/diccionarios grandes en `setup()` = **1 proceso Python por vCPU** multiplicando la RAM. Solución: **`apache_beam.utils.shared.Shared`** + un único contenedor SDK (`--experiments=no_use_multiple_sdk_containers`).',
      distractors: {
        A: '`start_bundle()` se ejecuta en cada bundle en los 8 procesos simultáneamente, manteniendo el pico de 8 × 4 GB y destruyendo el rendimiento al recargar 4 GB desde GCS constantemente.',
        B: 'Un side input `AsDict()` de 4 GB se materializa igualmente en la memoria de los workers y añade fuerte sobrecarga de serialización.',
        C: 'Dataflow Shuffle Service descarga buffers de `GroupByKey`/shuffle, NO los objetos de heap cargados en `setup()` de un `DoFn`.',
      },
    },
  },
  {
    id: 'exam3-15',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['Pub/Sub', 'Ack Deadline', 'Dead-Letter Topic', 'Troubleshooting'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/lease-management',
    codeSnippet: null,
    correctAnswers: ['A', 'C'],
    en: {
      question:
        'A fleet of GKE microservices pulls PDF-rendering tasks from a Pub/Sub Pull subscription configured with default settings. Each valid message takes ~45 seconds to render and acknowledge. Operations engineers observe two severe problems: (1) valid tasks are repeatedly redelivered and rendered 3–5 times concurrently across pods before the first pod finishes, and (2) roughly 0.1% of messages contain corrupt PDFs that crash the parser every time, looping infinitely and wasting cluster CPU. Which TWO actions directly solve both issues? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Increase the subscription’s `ack_deadline_seconds` above the typical processing time (e.g., to 120 seconds, up from the 10-second default) and configure client-library lease management (`max_duration_per_lease_extension` / `max_lease_duration`) so the SDK automatically extends ack deadlines while rendering is in progress.',
        },
        {
          label: 'B',
          text: 'Enable Pub/Sub Exactly-Once Delivery on the subscription so Pub/Sub automatically waits forever for slow consumers without ever redelivering unacknowledged messages.',
        },
        {
          label: 'C',
          text: 'Configure a Dead-Letter Topic (`--dead-letter-topic`) with `--max-delivery-attempts=5` on the subscription (and grant the Pub/Sub service agent Publisher on the DLT and Subscriber on the source subscription) so corrupt messages are quarantined out of the main processing loop.',
        },
        {
          label: 'D',
          text: 'Reduce `message_retention_duration` on the subscription to 30 seconds so Pub/Sub deletes slow and corrupt messages before they can be redelivered.',
        },
        {
          label: 'E',
          text: 'Switch the subscription from Pull to Push with a 10-second Cloud Run timeout so Pub/Sub handles concurrency natively.',
        },
      ],
      explanation:
        'By default, a Pub/Sub subscription has an **`ack_deadline_seconds` of only 10 seconds**. Because rendering takes 45 seconds, Pub/Sub assumes the consumer died after 10 seconds and redelivers the same message to another pod over and over! Increasing `ack_deadline_seconds` (up to 600s) and configuring the official Pub/Sub client library’s **automatic lease extension** (`modifyAckDeadline` / `max_lease_duration`) prevents premature redeliveries during long-running jobs. Second, attaching a **Dead-Letter Topic (DLT)** with `max_delivery_attempts` (minimum 5, max 100) ensures corrupt poison-pill messages are forwarded out of the main subscription after 5 failed attempts instead of looping for the entire 7-day retention window.',
      examTip:
        'Remember the default Pub/Sub `ack_deadline_seconds` is **10 seconds** (max 600s). Also remember the sneaky IAM requirement for Pub/Sub DLTs: the **Pub/Sub service agent** (`service-<PROJECT_NUM>@gcp-sa-pubsub.iam.gserviceaccount.com`) needs `roles/pubsub.publisher` on the DLT and `roles/pubsub.subscriber` on the source subscription!',
      distractors: {
        B: 'Pub/Sub Exactly-Once Delivery prevents *concurrent* redelivery only while the **ack deadline has not expired**; once the 10-second ack deadline expires, Pub/Sub STILL redelivers the message! It also does not stop corrupt messages from looping.',
        D: 'Minimum `message_retention_duration` is 10 minutes (not 30 seconds), and shortening retention would cause catastrophic data loss for legitimate messages during traffic spikes.',
        E: 'A Push subscription with a 10-second timeout would fail 100% of 45-second rendering tasks immediately.',
      },
    },
    es: {
      question:
        'Una flota de microservicios en GKE consume tareas de renderizado de PDF desde una suscripción Pull de Pub/Sub con configuración predeterminada. Cada mensaje válido tarda ~45 segundos en renderizarse y confirmarse (`ack`). El equipo de operaciones observa dos problemas graves: (1) las tareas válidas se reentregan repetidamente y se procesan de 3 a 5 veces en paralelo en distintos pods antes de que termine el primero, y (2) alrededor del 0,1 % de los mensajes contienen PDFs corruptos que hacen fallar al parser en bucle infinito consumiendo CPU. ¿Qué DOS acciones resuelven directamente ambos problemas? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Aumentar `ack_deadline_seconds` de la suscripción por encima del tiempo habitual de procesamiento (p. ej., a 120 segundos frente a los 10 segundos por defecto) y configurar la gestión de leases de la librería cliente (`max_duration_per_lease_extension` / `max_lease_duration`) para extender automáticamente el plazo mientras el renderizado sigue activo.',
        },
        {
          label: 'B',
          text: 'Habilitar Exactly-Once Delivery en la suscripción para que Pub/Sub espere indefinidamente a consumidores lentos sin volver a entregar nunca mensajes sin confirmar.',
        },
        {
          label: 'C',
          text: 'Configurar un Dead-Letter Topic (`--dead-letter-topic`) con `--max-delivery-attempts=5` en la suscripción (otorgando al service agent de Pub/Sub el rol Publisher en el DLT y Subscriber en la suscripción origen) para aislar los mensajes corruptos fuera del bucle principal.',
        },
        {
          label: 'D',
          text: 'Reducir `message_retention_duration` en la suscripción a 30 segundos para que Pub/Sub borre los mensajes lentos y corruptos antes de reentregarlos.',
        },
        {
          label: 'E',
          text: 'Cambiar la suscripción de Pull a Push con un timeout de 10 segundos en Cloud Run para que Pub/Sub gestione la concurrencia de forma nativa.',
        },
      ],
      explanation:
        'Por defecto, una suscripción de Pub/Sub tiene un **`ack_deadline_seconds` de solo 10 segundos**. Como el renderizado dura 45 segundos, Pub/Sub asume a los 10 segundos que el pod falló y reentrega el mensaje a otro pod una y otra vez. Subir `ack_deadline_seconds` (hasta 600 s) y habilitar la **extensión automática de lease** del SDK cliente evita reentregas prematuras. Además, configurar un **Dead-Letter Topic (DLT)** con `max_delivery_attempts` (entre 5 y 100) desvía los mensajes corruptos tras 5 intentos fallidos en lugar de repetirlos durante los 7 días de retención.',
      examTip:
        'Recuerda: `ack_deadline_seconds` por defecto es **10 segundos** (máx. 600 s). Y no olvides el detalle IAM del DLT en Pub/Sub: el **service agent de Pub/Sub** necesita `roles/pubsub.publisher` en el DLT y `roles/pubsub.subscriber` en la suscripción origen.',
      distractors: {
        B: 'Exactly-Once Delivery evita reentregas concurrentes solo mientras el **ack deadline esté vigente**; al vencer los 10 segundos, Pub/Sub igualmente reentrega el mensaje, y tampoco resuelve mensajes corruptos.',
        D: 'El mínimo de `message_retention_duration` es de 10 minutos (no 30 segundos), y reducirlo causaría pérdida de mensajes legítimos ante picos de carga.',
        E: 'Una suscripción Push con timeout de 10 segundos haría fallar el 100 % de las tareas que tardan 45 segundos.',
      },
    },
  },
  {
    id: 'exam3-16',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Message Ordering', 'Head-of-Line Blocking', 'DLT'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/ordering',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'An event-driven banking ledger publishes account balance updates to Pub/Sub using `ordering_key = account_id` (e.g., `"acct-99"`), and the consumer subscription has `enable_message_ordering = true` with exponential retry backoff (`min_backoff=10s`, `max_backoff=600s`). Suddenly, monitoring alerts that ALL balance updates for `"acct-99"` have stalled for over 3 hours—hundreds of valid messages are queued behind one message—while updates for `"acct-100"` and `"acct-101"` continue processing normally in real time. Consumer logs show one malformed `"acct-99"` message throwing an unhandled `JSONDecodeError` and being repeatedly `nack()`-ed. Why did this happen and how do you prevent a single corrupt event from halting an entire account?',
      options: [
        {
          label: 'A',
          text: 'Pub/Sub throttles any `ordering_key` that exceeds 1 MB/s per key; split `"acct-99"` into random suffixed ordering keys (`acct-99-1`, `acct-99-2`) to restore throughput.',
        },
        {
          label: 'B',
          text: 'Exponential retry backoff pauses the entire subscription whenever any message is `nack()`-ed; disable retry policy backoff so newer `"acct-99"` messages overtake the failing one.',
        },
        {
          label: 'C',
          text: 'Ordered delivery enforces strict FIFO per `ordering_key`, so a single unacknowledged poison-pill message causes head-of-line blocking for all subsequent messages with `"acct-99"`. Attach a Dead-Letter Topic with `max_delivery_attempts` (and/or catch non-retryable deserialization errors in the consumer, log/publish to an error topic, and explicitly `ack()` the poison pill).',
        },
        {
          label: 'D',
          text: 'Enable `enable_exactly_once_delivery = true` on the subscription because exactly-once mode automatically skips messages that fail deserialization more than three times.',
        },
      ],
      explanation:
        'When `enable_message_ordering = true`, Pub/Sub guarantees in-order delivery for every message sharing the same `ordering_key` within a region. If message #1 for `"acct-99"` is repeatedly `nack()`-ed or fails to ack, Pub/Sub **cannot** deliver message #2 for `"acct-99"` without violating FIFO order—creating classic **head-of-line blocking** isolated strictly to `"acct-99"` while other keys proceed normally. Attaching a **Dead-Letter Topic** with `max_delivery_attempts` (or explicitly catching non-retryable poison-pill errors in consumer code, routing them to a quarantine topic, and calling `ack()`) unblocks the ordering key cleanly.',
      examTip:
        'Pub/Sub `enable_message_ordering = true` + one key completely frozen while other keys flow = **poison-pill head-of-line blocking**! Always pair ordered subscriptions with a **Dead-Letter Topic** or explicit poison-pill error handling.',
      distractors: {
        A: 'Although Pub/Sub does have a 1 MB/s per ordering key publish limit, the logs clearly point to a `JSONDecodeError` poison pill, and adding random suffixes to `ordering_key` destroys per-account FIFO ordering!',
        B: 'Disabling retry backoff only makes Pub/Sub redeliver the same poison pill *faster*—it will NEVER let subsequent `"acct-99"` messages overtake an unacknowledged earlier message while ordering is enabled.',
        D: '`enable_exactly_once_delivery` does NOT skip failing messages; without a DLT or explicit `ack()`, the poison pill still blocks the ordering key indefinitely.',
      },
    },
    es: {
      question:
        'Un libro mayor bancario basado en eventos publica actualizaciones de saldo en Pub/Sub usando `ordering_key = account_id` (p. ej., `"acct-99"`), y la suscripción consumidora tiene `enable_message_ordering = true` con retry backoff exponencial (`min_backoff=10s`, `max_backoff=600s`). De repente, la monitorización alerta de que TODAS las actualizaciones de `"acct-99"` llevan detenidas más de 3 horas —cientos de mensajes válidos encolados tras uno solo— mientras `"acct-100"` y `"acct-101"` se procesan en tiempo real con normalidad. Los logs muestran un mensaje malformado de `"acct-99"` lanzando `JSONDecodeError` y recibiendo `nack()` repetidamente. ¿Por qué ocurrió esto y cómo evitas que un solo evento corrupto bloquee toda una cuenta?',
      options: [
        {
          label: 'A',
          text: 'Pub/Sub limita cualquier `ordering_key` que supere 1 MB/s por clave; divide `"acct-99"` en claves con sufijos aleatorios (`acct-99-1`, `acct-99-2`) para restaurar el caudal.',
        },
        {
          label: 'B',
          text: 'El retry backoff exponencial pausa toda la suscripción cuando un mensaje recibe `nack()`; desactiva la política de backoff para que los mensajes nuevos de `"acct-99"` adelanten al mensaje fallido.',
        },
        {
          label: 'C',
          text: 'La entrega ordenada impone FIFO estricto por `ordering_key`, por lo que un único mensaje poison-pill sin confirmar provoca head-of-line blocking para todos los mensajes posteriores de `"acct-99"`. Adjunta un Dead-Letter Topic con `max_delivery_attempts` (y/o captura errores no recuperables de deserialización en el consumidor, envíalos a un tópico de cuarentena y haz `ack()` explícito del poison pill).',
        },
        {
          label: 'D',
          text: 'Activa `enable_exactly_once_delivery = true` en la suscripción porque el modo exactly-once omite automáticamente mensajes que fallan más de tres veces al deserializarse.',
        },
      ],
      explanation:
        'Con `enable_message_ordering = true`, Pub/Sub garantiza entrega en orden para los mensajes que comparten el mismo `ordering_key`. Si el mensaje #1 de `"acct-99"` recibe `nack()` repetidamente, Pub/Sub **no puede** entregar el mensaje #2 de `"acct-99"` sin violar FIFO, generando un **head-of-line blocking** aislado únicamente en `"acct-99"` mientras otras claves avanzan con normalidad. Configurar un **Dead-Letter Topic** con `max_delivery_attempts` (o capturar excepciones no recuperables, publicarlas en cuarentena y confirmar con `ack()`) desbloquea la clave ordenada.',
      examTip:
        'Pub/Sub `enable_message_ordering = true` + una sola clave atascada mientras las demás fluyen = **head-of-line blocking por poison pill**. Combina siempre suscripciones ordenadas con un **Dead-Letter Topic**.',
      distractors: {
        A: 'Aunque existe un límite de 1 MB/s por `ordering_key`, el log muestra claramente un poison pill (`JSONDecodeError`), y añadir sufijos aleatorios rompería la garantía de orden FIFO por cuenta.',
        B: 'Desactivar el backoff solo acelera el reintento del mismo poison pill; nunca permitirá que mensajes posteriores de `"acct-99"` adelanten a uno anterior sin confirmar.',
        D: '`enable_exactly_once_delivery` no salta mensajes fallidos; sin DLT ni `ack()` explícito, el poison pill seguirá bloqueando la clave indefinidamente.',
      },
    },
  },
  {
    id: 'exam3-17',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'CombinePerKey', 'Performance'],
    source: 'blueprint-scenario',
    docUrl: 'https://beam.apache.org/documentation/programming-guide/#combine',
    codeSnippet: `# Pipeline A (Slow, high shuffle cost, hot-key OOMs):
totals_a = (
    events
    | "Group" >> beam.GroupByKey()
    | "Sum"   >> beam.ParDo(SumIterableDoFn())
)

# Pipeline B (5x faster, 98% less Dataflow Shuffle data):
totals_b = (
    events
    | "Combine" >> beam.CombinePerKey(sum)
)`,
    correctAnswers: ['B'],
    en: {
      question:
        'An IoT telemetry batch pipeline on Dataflow aggregates 800 million sensor readings per hour across just 250 `region_id` keys (one hot region alone holds 40% of all readings). Pipeline A (`GroupByKey` followed by `SumIterableDoFn`) takes 42 minutes, incurs heavy Dataflow Shuffle charges, and frequently fails with worker OOMs on the hot key. When rewritten as Pipeline B (`CombinePerKey(sum)`), runtime drops to 7 minutes, Shuffle I/O falls by 98%, and OOMs vanish completely. What Apache Beam / Dataflow execution optimization explains this dramatic difference?',
      options: [
        {
          label: 'A',
          text: '`CombinePerKey` bypasses the shuffle phase completely and writes partial sums directly to BigQuery without grouping keys across workers.',
        },
        {
          label: 'B',
          text: '`CombinePerKey` enables **combiner lifting** (partial pre-aggregation on mapper workers *before* shuffling across the network), collapsing millions of raw values per key on each worker into a single compact accumulator before the shuffle and eliminating massive `GroupByKey` value-list materialization.',
        },
        {
          label: 'C',
          text: '`CombinePerKey` automatically converts the pipeline from batch mode to Streaming Engine mode so hot keys are processed in Redis-backed memory.',
        },
        {
          label: 'D',
          text: '`GroupByKey` executes single-threaded on the Dataflow master VM, whereas `CombinePerKey` distributes work across worker VMs.',
        },
      ],
      explanation:
        'In Pipeline A, `GroupByKey()` must serialize and shuffle all 800 million raw `(region_id, value)` records across the network so that every reading for the hot key lands on a single worker before `SumIterableDoFn` can sum them. In Pipeline B, because `sum` is associative and commutative, Dataflow applies **combiner lifting**: each upstream worker locally pre-aggregates its local elements per key into ONE partial sum accumulator *before* the shuffle. Instead of shuffling 320 million values for the hot region, only 1 partial accumulator per worker/bundle crosses the shuffle boundary, drastically cutting network I/O, Dataflow Shuffle billing, and memory pressure (and for extreme skew, `.with_hot_key_fanout()` can split the final merge even further!).',
      examTip:
        'Always replace `GroupByKey() + reducing ParDo` with **`Combine.perKey()` / `CombinePerKey()`** for associative/commutative aggregations (`sum`, `min`, `max`, `count`, `mean`). Keyword to recognize on the exam: **combiner lifting** / **pre-aggregation before shuffle**.',
      distractors: {
        A: '`CombinePerKey` still performs a final shuffle/merge of the partial accumulators across workers to produce one global total per key—it dramatically shrinks shuffle volume rather than eliminating the shuffle entirely.',
        C: '`CombinePerKey` does not switch a batch pipeline to Streaming Engine or use Redis.',
        D: '`GroupByKey` is distributed across worker VMs (partitioned by key), not executed on a master VM; the bottleneck is shuffling every raw element for a low-cardinality hot key.',
      },
    },
    es: {
      question:
        'Un pipeline batch de telemetría IoT en Dataflow agrega 800 millones de lecturas por hora entre solo 250 claves `region_id` (una sola región caliente concentra el 40 % de las lecturas). El Pipeline A (`GroupByKey` seguido de `SumIterableDoFn`) tarda 42 minutos, genera altos costes de Dataflow Shuffle y sufre OOM frecuentes en la clave caliente. Al reescribirlo como Pipeline B (`CombinePerKey(sum)`), el tiempo cae a 7 minutos, el volumen de Shuffle baja un 98 % y desaparecen los OOM. ¿Qué optimización de ejecución de Apache Beam / Dataflow explica esta diferencia?',
      options: [
        {
          label: 'A',
          text: '`CombinePerKey` elimina por completo la fase de shuffle y escribe sumas parciales directamente en BigQuery sin agrupar claves entre workers.',
        },
        {
          label: 'B',
          text: '`CombinePerKey` habilita **combiner lifting** (preagregación parcial en los workers mapeadores *antes* de enviar datos por el shuffle de red), colapsando millones de valores crudos por clave en un único acumulador compacto por worker antes del shuffle y evitando materializar listas masivas en `GroupByKey`.',
        },
        {
          label: 'C',
          text: '`CombinePerKey` convierte automáticamente el pipeline batch a modo Streaming Engine para procesar claves calientes en memoria gestionada.',
        },
        {
          label: 'D',
          text: '`GroupByKey` se ejecuta en un solo hilo en la VM maestra de Dataflow, mientras que `CombinePerKey` distribuye la carga entre las VMs worker.',
        },
      ],
      explanation:
        'En el Pipeline A, `GroupByKey()` debe serializar y transmitir los 800 millones de registros crudos `(region_id, value)` a través del shuffle hasta concentrar toda la clave caliente en un único worker antes de sumar. En el Pipeline B, al ser `sum` asociativa y conmutativa, Dataflow aplica **combiner lifting**: cada worker preagrega localmente los valores de cada clave en un solo acumulador parcial *antes* del shuffle. En lugar de mover 320 millones de valores de la región caliente, solo viaja un acumulador parcial por worker/bundle, desplomando la E/S de red, el coste de Shuffle y el uso de memoria (y ante sesgos extremos se puede añadir `.with_hot_key_fanout()`).',
      examTip:
        'Sustituye siempre `GroupByKey() + ParDo reductor` por **`Combine.perKey()` / `CombinePerKey()`** para agregaciones asociativas/conmutativas. Concepto clave de examen: **combiner lifting / preagregación antes del shuffle**.',
      distractors: {
        A: '`CombinePerKey` sí realiza un shuffle final para fusionar los acumuladores parciales de cada worker en un total único por clave; lo que hace es reducir drásticamente el volumen movido.',
        C: '`CombinePerKey` no convierte un job batch en Streaming Engine.',
        D: '`GroupByKey` se ejecuta de forma distribuida en los workers (particionado por clave), no en una VM maestra; el problema es mover todos los valores crudos de una clave caliente.',
      },
    },
  },
  {
    id: 'exam3-18',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'BigQuery Subscription', 'Schema Evolution', 'DLT'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/bigquery',
    codeSnippet: `$ gcloud pubsub subscriptions describe clickstream-bq-sub
bigqueryConfig:
  dropUnknownFields: false
  state: ACTIVE
  table: analytics-prod:web.click_events
  useTableSchema: true
deadLetterPolicy:
  deadLetterTopic: projects/analytics-prod/topics/clickstream-dlq
  maxDeliveryAttempts: 5

# Dead-letter attribute on rejected messages:
# CloudPubSubDeadLetterSourceDeliveryCount: 5
# Reason: JSON field 'device_os' does not exist in BigQuery table schema.`,
    correctAnswers: ['D'],
    en: {
      question:
        'A team streams web clickstream JSON events directly into BigQuery using a serverless Pub/Sub BigQuery Subscription (`useTableSchema: true`, no Dataflow). After a mobile app release adds a new optional JSON property `"device_os": "iOS 19"` to every event, ingestion into `web.click_events` drops to zero and 100% of messages are diverted to `clickstream-dlq`. The analytics team does NOT need `device_os` in `web.click_events` and wants to make sure future non-breaking optional JSON properties added by frontend teams NEVER stall ingestion again, with zero additional infrastructure cost. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Switch the BigQuery subscription from `useTableSchema: true` to `writeMetadata: true` so Pub/Sub automatically appends new columns to the BigQuery table.',
        },
        {
          label: 'B',
          text: 'Replace the Pub/Sub BigQuery Subscription with a continuous Dataflow streaming job using `SCHEMA_UPDATE_OPTION=ALLOW_FIELD_ADDITION` so unknown fields are ignored.',
        },
        {
          label: 'C',
          text: 'Disable the Dead-Letter Topic on `clickstream-bq-sub` so Pub/Sub ignores validation errors and inserts the matching columns anyway.',
        },
        {
          label: 'D',
          text: 'Update the Pub/Sub BigQuery Subscription to set `dropUnknownFields: true` (`gcloud pubsub subscriptions update clickstream-bq-sub --drop-unknown-fields`), allowing Pub/Sub to silently discard unrecognized JSON fields while continuing to write all schema-matched columns.',
        },
      ],
      explanation:
        'When a Pub/Sub BigQuery Subscription uses `useTableSchema: true` (or `useTopicSchema: true`), **`dropUnknownFields` defaults to `false`**. That means ANY extra JSON field not declared in the destination BigQuery table causes Pub/Sub to reject the message and route it to the Dead-Letter Topic! Setting **`--drop-unknown-fields` (`dropUnknownFields: true`)** instructs Pub/Sub to ignore any incoming fields absent from the BigQuery schema, restoring ingestion immediately and protecting the pipeline against future optional fields added by upstream producers—with zero extra infrastructure. (Conversely, if the team *did* want to store `device_os`, they would add the `device_os` column to the BigQuery table schema.)',
      examTip:
        'Pub/Sub BigQuery Subscription dropping messages after an upstream JSON field is added = check **`dropUnknownFields`** (default `false`!). If you want to ignore extra fields → `dropUnknownFields: true`; if you want to keep them → add the column to the BigQuery table.',
      distractors: {
        A: '`writeMetadata: true` writes Pub/Sub metadata columns (`subscription_name`, `message_id`, `publish_time`, `attributes`) into BigQuery—it does NOT auto-evolve schema or ignore unknown JSON payload fields.',
        B: 'Deploying a 24/7 Dataflow cluster violates the zero-additional-infrastructure-cost requirement and `ALLOW_FIELD_ADDITION` would add unwanted columns rather than ignoring them.',
        C: 'Removing the Dead-Letter Topic does not make Pub/Sub accept unknown fields; instead, rejected messages remain unacknowledged and stall the subscription until they expire.',
      },
    },
    es: {
      question:
        'Un equipo ingiere eventos JSON de clickstream directamente en BigQuery usando una BigQuery Subscription serverless de Pub/Sub (`useTableSchema: true`, sin Dataflow). Tras el despliegue de una nueva versión móvil que añade una propiedad JSON opcional `"device_os": "iOS 19"` a cada evento, la ingesta en `web.click_events` cae a cero y el 100 % de los mensajes acaban en `clickstream-dlq`. El equipo de analítica NO necesita `device_os` en `web.click_events` y quiere asegurar que futuras propiedades opcionales añadidas por los equipos frontend NUNCA vuelvan a detener la ingesta, sin costes adicionales de infraestructura. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Cambiar la suscripción de BigQuery de `useTableSchema: true` a `writeMetadata: true` para que Pub/Sub añada automáticamente nuevas columnas a la tabla de BigQuery.',
        },
        {
          label: 'B',
          text: 'Reemplazar la BigQuery Subscription de Pub/Sub por un job continuo de Dataflow con `SCHEMA_UPDATE_OPTION=ALLOW_FIELD_ADDITION` para ignorar campos desconocidos.',
        },
        {
          label: 'C',
          text: 'Desactivar el Dead-Letter Topic en `clickstream-bq-sub` para que Pub/Sub omita los errores de validación e inserte igualmente las columnas coincidentes.',
        },
        {
          label: 'D',
          text: 'Actualizar la BigQuery Subscription de Pub/Sub para activar `dropUnknownFields: true` (`gcloud pubsub subscriptions update clickstream-bq-sub --drop-unknown-fields`), permitiendo a Pub/Sub descartar silenciosamente campos JSON no reconocidos mientras escribe todas las columnas que coinciden con el esquema.',
        },
      ],
      explanation:
        'Cuando una BigQuery Subscription de Pub/Sub usa `useTableSchema: true` (o `useTopicSchema: true`), **`dropUnknownFields` vale `false` por defecto**. Por ello, cualquier campo JSON adicional ausente en la tabla destino provoca el rechazo del mensaje hacia el Dead-Letter Topic. Activar **`--drop-unknown-fields` (`dropUnknownFields: true`)** hace que Pub/Sub descarte los campos desconocidos sin fallar, restaurando la ingesta al instante y blindando el flujo ante futuros campos opcionales sin coste extra. (Si por el contrario el equipo quisiera conservar `device_os`, habría que añadir esa columna al esquema de la tabla en BigQuery.)',
      examTip:
        'BigQuery Subscription de Pub/Sub rechazando mensajes tras añadir un campo JSON upstream = revisa **`dropUnknownFields`** (por defecto `false`). Para ignorar campos nuevos → `dropUnknownFields: true`; para guardarlos → actualiza el esquema de BigQuery.',
      distractors: {
        A: '`writeMetadata: true` guarda columnas de metadatos de Pub/Sub (`message_id`, `publish_time`, `attributes`), NO evoluciona el esquema ni ignora campos JSON desconocidos.',
        B: 'Levantar un job continuo de Dataflow incumple el requisito de coste cero adicional y `ALLOW_FIELD_ADDITION` añadiría columnas no deseadas en lugar de ignorarlas.',
        C: 'Quitar el Dead-Letter Topic no hace que Pub/Sub acepte campos desconocidos; los mensajes rechazados quedan atascados reintentándose hasta expirar.',
      },
    },
  },
  {
    id: 'exam3-19',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Spark', 'EFM', 'Spot VMs'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/flex',
    codeSnippet: `# Cluster: 4 primary workers (n2-standard-16) + 40 Spot secondary workers (n2-standard-16)
# Spark job fails during 20 TB wide join after 2 hours:
org.apache.spark.shuffle.FetchFailedException:
  Failed to connect to dataproc-w-27.c.analytics.internal:7337
org.apache.spark.SparkException: Job aborted due to stage failure:
  ShuffleMapStage 14 failed 4 times, most recent failure:
  Lost task 1842.3 in stage 14.0: FetchFailed(null, shuffleId=6, mapIndex=912)
  Missing an output location for shuffle 6`,
    correctAnswers: ['A'],
    en: {
      question:
        'A data engineering team runs a nightly 20 TB Apache Spark ETL join on a Dataproc on Compute Engine cluster configured with 4 on-demand primary workers and 40 Spot (preemptible) secondary workers to save compute costs. Whenever Compute Engine preempts even 2–3 Spot secondary workers during the heavy shuffle phase, the job suffers cascading `FetchFailedException: Missing an output location for shuffle` errors, recomputes entire stages, and aborts after 4 stage failures. The team must retain Spot VMs for cost efficiency while making shuffles resilient to secondary-worker preemptions on Dataproc on GCE. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Enable Dataproc Enhanced Flexibility Mode (EFM) with primary-worker shuffle (`--properties=dataproc:efm.spark.shuffle=primary-worker`) and scale primary workers appropriately to hold intermediate shuffle data, keeping Spot secondary workers purely stateless for compute.',
        },
        {
          label: 'B',
          text: 'Increase `spark.stage.maxConsecutiveAttempts` to `20` and store HDFS data on the Spot secondary workers’ local SSDs so shuffle blocks replicate 3× across Spot VMs.',
        },
        {
          label: 'C',
          text: 'Change the 40 Spot secondary workers into Spot *primary* workers so YARN’s NodeManager restarts shuffle services automatically before preemption.',
        },
        {
          label: 'D',
          text: 'Attach larger Persistent Disks to the Spot secondary workers so their intermediate shuffle files survive VM preemption automatically.',
        },
      ],
      explanation:
        'By default on Dataproc, Spark stores intermediate shuffle blocks on the local disk of whichever executor produced them—including Spot secondary workers! When a Spot VM is preempted, those shuffle files disappear, forcing `FetchFailedException` and cascading stage retries. Enabling **Dataproc Enhanced Flexibility Mode (EFM)** with **`dataproc:efm.spark.shuffle=primary-worker`** decouples shuffle storage from Spot secondary workers by writing all intermediate shuffle data strictly to the non-preemptible **primary workers** (or, alternatively, running the job on Dataproc Serverless where shuffle is managed). Secondary Spot workers become completely stateless compute accelerators!',
      examTip:
        'Dataproc + Spot/Preemptible secondary workers + **`FetchFailedException` / lost shuffle blocks** = **Enhanced Flexibility Mode (EFM)** (`dataproc:efm.spark.shuffle=primary-worker`) or Dataproc Serverless! Remember secondary workers in Dataproc never run HDFS DataNodes, only YARN NodeManagers.',
      distractors: {
        B: 'Dataproc secondary workers do NOT store HDFS data blocks (they only run compute/NodeManager), and raising `maxConsecutiveAttempts` to 20 just wastes hours recomputing lost shuffle stages over and over.',
        C: 'Dataproc primary workers cannot be Spot/preemptible VMs (primary workers host HDFS DataNodes and stable YARN state).',
        D: 'Even with Persistent Disks, when a Spot secondary worker is preempted and removed/replaced by Dataproc, the Spark shuffle service on that dead host (`:7337`) is unreachable and its ephemeral shuffle directory is lost to the running Spark job.',
      },
    },
    es: {
      question:
        'Un equipo de ingeniería ejecuta un join nocturno de 20 TB en Apache Spark sobre un clúster de Dataproc en Compute Engine configurado con 4 primary workers on-demand y 40 secondary workers Spot (preemptibles) para ahorrar costes. Cada vez que Compute Engine desaloja aunque sea 2 o 3 workers Spot durante la fase intensiva de shuffle, el trabajo sufre errores en cascada `FetchFailedException: Missing an output location for shuffle`, recalcula etapas completas y aborta tras 4 fallos de etapa. El equipo debe mantener VMs Spot por eficiencia de costes haciendo el shuffle resiliente a desalojos en Dataproc sobre GCE. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Dataproc Enhanced Flexibility Mode (EFM) con shuffle en primary workers (`--properties=dataproc:efm.spark.shuffle=primary-worker`) y dimensionar adecuadamente los primary workers para alojar los datos intermedios de shuffle, dejando los secondary workers Spot como cómputo puramente sin estado.',
        },
        {
          label: 'B',
          text: 'Aumentar `spark.stage.maxConsecutiveAttempts` a `20` y almacenar datos HDFS en los SSD locales de los secondary workers Spot para replicar bloques de shuffle 3× entre VMs Spot.',
        },
        {
          label: 'C',
          text: 'Convertir los 40 secondary workers Spot en *primary* workers Spot para que el NodeManager de YARN reinicie el servicio de shuffle automáticamente antes del desalojo.',
        },
        {
          label: 'D',
          text: 'Adjuntar Persistent Disks más grandes a los secondary workers Spot para que sus archivos intermedios de shuffle sobrevivan automáticamente al desalojo de la VM.',
        },
      ],
      explanation:
        'Por defecto en Dataproc, Spark guarda los archivos intermedios de shuffle en el disco local del executor que los produjo, incluidos los secondary workers Spot. Al desalojarse una VM Spot, esos bloques desaparecen, disparando `FetchFailedException` y recomputaciones en cascada. Activar **Dataproc Enhanced Flexibility Mode (EFM)** con **`dataproc:efm.spark.shuffle=primary-worker`** desacopla el almacenamiento de shuffle de los workers Spot escribiendo todos los datos de shuffle exclusivamente en los **primary workers** no preemptibles (o bien migrar a Dataproc Serverless). Así, los workers Spot pasan a ser nodos de cómputo totalmente sin estado.',
      examTip:
        'Dataproc + secondary workers Spot/Preemptible + **`FetchFailedException` / pérdida de shuffle** = **Enhanced Flexibility Mode (EFM)** (`dataproc:efm.spark.shuffle=primary-worker`). Recuerda que los secondary workers de Dataproc nunca alojan DataNodes de HDFS.',
      distractors: {
        B: 'Los secondary workers de Dataproc NO almacenan bloques HDFS (solo ejecutan cómputo/NodeManager), y subir `maxConsecutiveAttempts` a 20 solo desperdicia horas recalculando etapas perdidas.',
        C: 'Los primary workers de Dataproc no pueden ser VMs Spot/preemptibles porque alojan DataNodes de HDFS y el estado estable de YARN.',
        D: 'Incluso con Persistent Disks, al desalojarse un worker Spot el servicio de shuffle de ese host (`:7337`) deja de responder y el job en ejecución pierde igualmente el acceso a sus bloques locales.',
      },
    },
  },
  {
    id: 'exam3-20',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Spark', 'Cloud Storage', 'Small Files'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc/docs/concepts/connectors/cloud-storage',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A Dataproc Spark job runs daily aggregations over `gs://telemetry-lake/events/dt=2026-03-14/`, which totals only 5 GB of Parquet data. Surprisingly, the Spark job takes 48 minutes on a 16-worker cluster, and the Spark UI reveals that 85% of the runtime is spent inside the driver listing files, reading Parquet footers, and scheduling 100,000 tiny tasks—because an upstream micro-batch writer flushed 100,000 individual 50 KB Parquet objects into GCS. What is the most effective architectural fix to eliminate this bottleneck?',
      options: [
        {
          label: 'A',
          text: 'Convert the GCS bucket to Dual-Region with Turbo Replication enabled so the Cloud Storage connector lists objects twice as fast.',
        },
        {
          label: 'B',
          text: 'Enable GCS Object Versioning and set `fs.gs.block.size` to `50 KB` in the Dataproc Cloud Storage connector so block size matches each file.',
        },
        {
          label: 'C',
          text: 'Eliminate the small-files anti-pattern by compacting the 50 KB Parquet files into larger ~128 MB–1 GB Parquet files (e.g., increasing upstream flush windows/buffers or running a scheduled Spark `coalesce`/`repartition` or BigLake Iceberg compaction job).',
        },
        {
          label: 'D',
          text: 'Scale the Dataproc cluster from 16 workers to 128 workers so all 100,000 files are read in parallel without changing the file layout.',
        },
      ],
      explanation:
        'Cloud Storage is an HTTP-based object store, not a local POSIX filesystem. Reading 100,000 tiny 50 KB Parquet files requires hundreds of thousands of metadata listing RPCs, object opens, and individual Parquet footer reads—creating massive driver and scheduler overhead while starving columnar compression/encoding efficiency. **Compacting small files** into optimally sized **128 MB–1 GB Parquet files** (either at write time by batching/coalescing or via a periodic compaction pipeline / Apache Iceberg table maintenance) reduces 100,000 objects down to ~10–40 files, turning a 48-minute metadata-bound job into a ~1-minute compute job.',
      examTip:
        'Tens of thousands of KB-sized Parquet/ORC/Avro files in GCS + slow Spark/BigLake/BigQuery external queries = **Small-File Anti-Pattern**! Always fix by **compacting into 128 MB–1 GB files** (and increasing upstream writer flush sizes).',
      distractors: {
        A: 'Dual-Region Turbo Replication accelerates cross-region disaster-recovery replication RPO; it does not speed up single-region GCS object listing or Parquet footer reads.',
        B: 'Object Versioning adds metadata overhead (especially if old versions accumulate), and shrinking `fs.gs.block.size` to 50 KB cannot reduce the number of GCS object-open RPCs.',
        D: 'Adding 128 workers does not fix single-driver file listing/schema-discovery overhead and dramatically increases cluster cost while each executor still stalls on tiny HTTP RPCs.',
      },
    },
    es: {
      question:
        'Un job de Spark en Dataproc ejecuta agregaciones diarias sobre `gs://telemetry-lake/events/dt=2026-03-14/`, que suma apenas 5 GB en formato Parquet. Sorprendentemente, el job tarda 48 minutos en un clúster de 16 workers, y la interfaz de Spark revela que el 85 % del tiempo se consume en el driver listando archivos, leyendo footers de Parquet y planificando 100.000 tareas diminutas, porque un escritor micro-batch upstream volcó 100.000 objetos Parquet individuales de 50 KB en GCS. ¿Cuál es la solución arquitectónica más efectiva para eliminar este cuello de botella?',
      options: [
        {
          label: 'A',
          text: 'Convertir el bucket de GCS a Dual-Region con Turbo Replication habilitado para que el conector de Cloud Storage liste objetos el doble de rápido.',
        },
        {
          label: 'B',
          text: 'Activar Object Versioning en GCS y ajustar `fs.gs.block.size` a `50 KB` en el conector de Cloud Storage de Dataproc para igualar el tamaño de bloque con cada archivo.',
        },
        {
          label: 'C',
          text: 'Eliminar el antipatrón de archivos pequeños compactando los archivos Parquet de 50 KB en archivos más grandes de ~128 MB–1 GB (aumentando las ventanas/buffers de escritura upstream o ejecutando una compactación periódica con Spark `coalesce`/`repartition` o mantenimiento de tablas BigLake Iceberg).',
        },
        {
          label: 'D',
          text: 'Escalar el clúster de Dataproc de 16 a 128 workers para leer los 100.000 archivos en paralelo sin cambiar la distribución de ficheros.',
        },
      ],
      explanation:
        'Cloud Storage es un almacenamiento de objetos sobre HTTP, no un sistema de archivos POSIX local. Leer 100.000 archivos Parquet de 50 KB exige cientos de miles de llamadas RPC de listado, apertura de objetos y lectura de footers individuales, saturando al driver y desaprovechando la compresión columnar. **Compactar los archivos pequeños** en objetos Parquet de **128 MB–1 GB** (mediante buffers más grandes al escribir o un job de compactación/Iceberg) reduce 100.000 objetos a unos ~10–40 archivos, bajando la ejecución de 48 minutos a ~1 minuto.',
      examTip:
        'Decenas de miles de archivos Parquet/ORC/Avro de pocos KB en GCS + lectura lenta en Spark/BigLake = **antipatrón de small files**. La solución siempre es **compactar a 128 MB–1 GB**.',
      distractors: {
        A: 'Turbo Replication en Dual-Region mejora el RPO de replicación entre regiones, no acelera el listado de objetos ni las lecturas de footers en una región.',
        B: 'Object Versioning añade sobrecarga de metadatos y bajar `fs.gs.block.size` a 50 KB no reduce la cantidad de RPCs HTTP por archivo.',
        D: 'Escalar a 128 workers no alivia el cuello de botella del driver único listando metadatos y multiplica el coste del clúster.',
      },
    },
  },
  {
    id: 'exam3-21',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Networking', 'Quotas', 'Private Google Access'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/routes-firewall',
    codeSnippet: `$ python pipeline.py --runner=DataflowRunner --region=us-central1 \\
  --subnetwork=regions/us-central1/subnetworks/data-subnet \\
  --num_workers=50 --max_num_workers=200

Workflow failed. Causes:
Startup of the worker pool in zone us-central1-a failed to bring up any of
the desired 50 workers.
QUOTA_EXCEEDED: Quota 'IN_USE_ADDRESSES' exceeded. Limit: 32.0 in region us-central1.`,
    correctAnswers: ['B'],
    en: {
      question:
        'A Dataflow pipeline that reads from Pub/Sub and writes exclusively to BigQuery and Cloud Storage fails to launch in `us-central1` with the `QUOTA_EXCEEDED: Quota \'IN_USE_ADDRESSES\' exceeded` error shown above. Security policy also prohibits assigning public internet IP addresses to data processing workers, and you need the job to scale cleanly up to 200 workers right away without waiting for a public IP quota increase. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Reserve 200 static regional external IP addresses in `us-central1` and pass them via `--worker_ip_pool` so Dataflow avoids ephemeral IP quota limits.',
        },
        {
          label: 'B',
          text: 'Enable Private Google Access on `data-subnet` and relaunch the Dataflow job with `--no_use_public_ips` (disabling external IP addresses on workers so `IN_USE_ADDRESSES` quota is no longer consumed).',
        },
        {
          label: 'C',
          text: 'Switch the Dataflow job from `--region=us-central1` to `--worker_zone=us-central1-b` because `IN_USE_ADDRESSES` is a per-zone quota rather than a regional quota.',
        },
        {
          label: 'D',
          text: 'Enable Dataflow Prime with `--no_use_public_ips` and disable Private Google Access on `data-subnet` because Dataflow Prime communicates with BigQuery over an internal host agent.',
        },
      ],
      explanation:
        'By default, Dataflow assigns an **external (public) IP address** to every worker VM, consuming Compute Engine’s regional **`IN_USE_ADDRESSES`** quota (here capped at 32!). Passing **`--no_use_public_ips`** (or `--use_public_ips=false` / `ipConfiguration=WORKER_IP_PRIVATE`) stops Dataflow from allocating external IPs—instantly eliminating `IN_USE_ADDRESSES` consumption AND complying with security policy. Because workers without external IPs must still reach Google Cloud APIs (Dataflow service, Pub/Sub, BigQuery, GCS, Artifact Registry), **Private Google Access** must be enabled on `data-subnet` (and Cloud NAT would only be needed if workers also called external third-party internet endpoints).',
      examTip:
        'Dataflow `QUOTA_EXCEEDED: IN_USE_ADDRESSES` = workers are consuming **external public IPs**! Fix: **`--no_use_public_ips`** + **Private Google Access** on the subnet (plus Cloud NAT *only* if calling external non-Google URLs).',
      distractors: {
        A: 'Static external IPs still violate the security policy prohibiting public IPs and consume separate regional static-IP quotas (and `--worker_ip_pool` does not exist).',
        C: 'As the error explicitly states (`Limit: 32.0 in region us-central1`), `IN_USE_ADDRESSES` is a **regional** quota, so changing zones within `us-central1` will hit the exact same 32-IP limit.',
        D: 'Even with Dataflow Prime, workers without public IPs STILL require Private Google Access (or Private Service Connect) on their subnet to reach Google APIs like Pub/Sub, GCS, and BigQuery.',
      },
    },
    es: {
      question:
        'Un pipeline de Dataflow que lee de Pub/Sub y escribe exclusivamente en BigQuery y Cloud Storage falla al arrancar en `us-central1` con el error `QUOTA_EXCEEDED: Quota \'IN_USE_ADDRESSES\' exceeded` mostrado arriba. Además, la política de seguridad prohíbe asignar direcciones IP públicas de internet a los workers de procesamiento de datos, y necesitas que el job escale hasta 200 workers de inmediato sin esperar una ampliación de cuota de IPs públicas. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Reservar 200 direcciones IP externas regionales estáticas en `us-central1` y pasarlas mediante `--worker_ip_pool` para evitar los límites de IPs efímeras.',
        },
        {
          label: 'B',
          text: 'Habilitar Private Google Access en `data-subnet` y relanzar el job de Dataflow con `--no_use_public_ips` (deshabilitando las direcciones IP externas en los workers para dejar de consumir la cuota `IN_USE_ADDRESSES`).',
        },
        {
          label: 'C',
          text: 'Cambiar el job de `--region=us-central1` a `--worker_zone=us-central1-b` porque `IN_USE_ADDRESSES` es una cuota por zona y no regional.',
        },
        {
          label: 'D',
          text: 'Habilitar Dataflow Prime con `--no_use_public_ips` y desactivar Private Google Access en `data-subnet` porque Dataflow Prime se comunica con BigQuery mediante un agente interno del host.',
        },
      ],
      explanation:
        'Por defecto, Dataflow asigna una **dirección IP externa (pública)** a cada VM worker, consumiendo la cuota regional **`IN_USE_ADDRESSES`** de Compute Engine (aquí limitada a 32). Lanzar el job con **`--no_use_public_ips`** (`WORKER_IP_PRIVATE`) impide que los workers soliciten IPs externas, eliminando al instante el consumo de `IN_USE_ADDRESSES` y cumpliendo la política de seguridad. Para que esos workers sin IP pública puedan conectarse a las APIs de Google Cloud (Dataflow, Pub/Sub, BigQuery, GCS), se debe habilitar **Private Google Access** en `data-subnet` (y Cloud NAT solo sería necesario si invocaran APIs externas de internet).',
      examTip:
        'Dataflow `QUOTA_EXCEEDED: IN_USE_ADDRESSES` = los workers están consumiendo **IPs públicas externas**. Solución: **`--no_use_public_ips`** + **Private Google Access** en la subred (y Cloud NAT solo si hay tráfico a internet externo).',
      distractors: {
        A: 'Las IPs externas estáticas siguen infringiendo la política de seguridad que prohíbe IPs públicas, consumen cuotas propias de IPs estáticas y el flag `--worker_ip_pool` no existe.',
        C: 'Como indica el error (`Limit: 32.0 in region us-central1`), `IN_USE_ADDRESSES` es una cuota **regional**; cambiar de zona dentro de `us-central1` choca con el mismo límite.',
        D: 'Incluso usando Dataflow Prime, los workers sin IP pública siguen necesitando Private Google Access (o Private Service Connect) en su subred para alcanzar APIs de Google.',
      },
    },
  },
  {
    id: 'exam3-22',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'hardcore',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataflow', 'Stage Fusion', 'Reshuffle', 'Autoscaling'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/pipeline-lifecycle#fusion_optimization',
    codeSnippet: `# Only 4 small manifest files in GCS; each lists 125,000 image URLs (500,000 total)
(p
 | "ReadManifests" >> beam.io.ReadFromText("gs://media-in/manifests/*.txt")
 | "FanOutURLs"    >> beam.ParDo(ExpandManifestToUrlsDoFn())  # 1 input -> 125,000 outputs
 | "EmbedImages"   >> beam.ParDo(DownloadAndEmbedImageDoFn()) # heavy CPU per URL
 | "WriteBQ"       >> beam.io.WriteToBigQuery(dest_table))`,
    correctAnswers: ['C', 'E'],
    en: {
      question:
        'A Dataflow pipeline reads 4 manifest files from GCS, fans out each manifest into 125,000 image URLs (500,000 total URLs), and runs a heavy CPU image-embedding `ParDo` (`DownloadAndEmbedImageDoFn`) on each URL. Even though the job was launched with `n2-standard-8` workers, you inspect the Dataflow execution graph and discover that `ReadManifests`, `FanOutURLs`, and `EmbedImages` were collapsed into a single fused stage running on only 1–2 workers at 100% CPU for over 6 hours, refusing to parallelize across the cluster. Which TWO steps should you take to unlock full horizontal parallelism? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Replace `beam.io.ReadFromText` with `beam.Create()` to force Dataflow to split the 4 manifest lines across 500 workers automatically.',
        },
        {
          label: 'B',
          text: 'Add `beam.WindowInto(beam.window.FixedWindows(60))` between `FanOutURLs` and `EmbedImages` because windowing always forces a network shuffle barrier in Apache Beam.',
        },
        {
          label: 'C',
          text: 'Insert `beam.Reshuffle()` (preventing fusion via a key-redistribution barrier) immediately between `FanOutURLs` and `EmbedImages` so the 500,000 fanned-out URLs are redistributed across all available workers.',
        },
        {
          label: 'D',
          text: 'Switch the pipeline from `DataflowRunner` to `DirectRunner` with `--direct_num_workers=0` because `DataflowRunner` does not support parallelizing `ParDo` transforms after a fan-out.',
        },
        {
          label: 'E',
          text: 'Verify that horizontal autoscaling is enabled (`--autoscaling_algorithm=THROUGHPUT_BASED`) with an appropriate `--max_num_workers` limit (and sufficient Compute Engine vCPU quota) so Dataflow can actually scale out workers once fusion is broken.',
        },
      ],
      explanation:
        'Dataflow’s **Stage Fusion** optimization normally improves efficiency by chaining consecutive `ParDo` transforms in memory on the same worker without serialization. However, when a **high fan-out** transform (`FanOutURLs`: 4 inputs → 500,000 outputs) is fused with a CPU-heavy downstream transform (`EmbedImages`), all 125,000 URLs from a single manifest are trapped sequentially on the single worker thread that read that manifest! Inserting **`beam.Reshuffle()`** between `FanOutURLs` and `EmbedImages` injects a fusion-breaking shuffle barrier that spreads all 500,000 URLs evenly across workers. Second, breaking fusion only accelerates the job if the worker pool can scale out—so you must verify **`--autoscaling_algorithm=THROUGHPUT_BASED`** (the default, not `NONE`) and an adequate **`--max_num_workers`** ceiling with regional CPU quota.',
      examTip:
        'High fan-out `ParDo` (1 → 100,000) followed by heavy `ParDo` stuck on 1–2 workers at 100% CPU = **Dataflow Stage Fusion bottleneck**! Break fusion with **`beam.Reshuffle()`** (or a `GroupByKey` barrier) and verify `--max_num_workers` autoscaling.',
      distractors: {
        A: 'Using `beam.Create()` on 4 manifest paths still only starts with 4 elements and remains subject to stage fusion with `FanOutURLs` and `EmbedImages`.',
        B: '`WindowInto` only assigns window metadata to each element in-place; it does NOT trigger a shuffle or break stage fusion until a `GroupByKey` or `Combine` occurs.',
        D: '`DirectRunner` runs locally on a single machine for development/testing, not distributed across GCP workers; `DataflowRunner` fully supports parallelizing after fan-out once fusion is broken.',
      },
    },
    es: {
      question:
        'Un pipeline de Dataflow lee 4 archivos de manifiesto desde GCS, expande cada manifiesto en 125.000 URLs de imágenes (500.000 URLs en total) y ejecuta un `ParDo` intensivo en CPU (`DownloadAndEmbedImageDoFn`) sobre cada URL. Aunque el job se lanzó con workers `n2-standard-8`, al revisar el grafo de ejecución de Dataflow descubres que `ReadManifests`, `FanOutURLs` y `EmbedImages` quedaron colapsados en una sola etapa fusionada ejecutándose en apenas 1–2 workers al 100 % de CPU durante más de 6 horas, sin paralelizar en el clúster. ¿Qué DOS pasos debes tomar para desbloquear el paralelismo horizontal completo? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Reemplazar `beam.io.ReadFromText` por `beam.Create()` para forzar a Dataflow a dividir las 4 líneas de manifiesto entre 500 workers automáticamente.',
        },
        {
          label: 'B',
          text: 'Añadir `beam.WindowInto(beam.window.FixedWindows(60))` entre `FanOutURLs` y `EmbedImages` porque el windowing siempre fuerza una barrera de shuffle de red en Apache Beam.',
        },
        {
          label: 'C',
          text: 'Insertar `beam.Reshuffle()` (rompiendo la fusión mediante una barrera de redistribución por clave) justo entre `FanOutURLs` y `EmbedImages` para repartir las 500.000 URLs expandidas entre todos los workers disponibles.',
        },
        {
          label: 'D',
          text: 'Cambiar el pipeline de `DataflowRunner` a `DirectRunner` con `--direct_num_workers=0` porque `DataflowRunner` no soporta paralelizar transformaciones `ParDo` tras un fan-out.',
        },
        {
          label: 'E',
          text: 'Verificar que el autoescalado horizontal esté habilitado (`--autoscaling_algorithm=THROUGHPUT_BASED`) con un límite `--max_num_workers` adecuado (y cuota de vCPU suficiente en Compute Engine) para que Dataflow pueda escalar workers una vez rota la fusión.',
        },
      ],
      explanation:
        'La optimización de **Stage Fusion** en Dataflow encadena `ParDo` consecutivos en memoria dentro del mismo worker para evitar serialización. Sin embargo, cuando un `ParDo` de **alto fan-out** (4 entradas → 500.000 salidas) se fusiona con un `ParDo` pesado en CPU (`EmbedImages`), las 125.000 URLs de cada manifiesto quedan atrapadas secuencialmente en el único hilo/worker que leyó ese manifiesto. Insertar **`beam.Reshuffle()`** entre `FanOutURLs` y `EmbedImages` introduce una barrera de shuffle que rompe la fusión y redistribuye las 500.000 URLs entre todos los workers. Además, debes asegurar que el autoescalado horizontal (`THROUGHPUT_BASED`) y `--max_num_workers` permitan al clúster crecer.',
      examTip:
        'Un `ParDo` con alto fan-out (1 → 100.000) seguido de un `ParDo` costoso atascado en 1–2 workers al 100 % de CPU = **cuello de botella por Stage Fusion**. Rómpelo con **`beam.Reshuffle()`** y comprueba `--max_num_workers`.',
      distractors: {
        A: '`beam.Create()` con 4 rutas sigue arrancando con solo 4 elementos y sigue fusionándose con `FanOutURLs` y `EmbedImages`.',
        B: '`WindowInto` solo adjunta metadatos de ventana a cada elemento en memoria; NO produce un shuffle ni rompe Stage Fusion hasta que exista un `GroupByKey` o `Combine`.',
        D: '`DirectRunner` corre localmente en una sola máquina para desarrollo/pruebas, no distribuido en GCP.',
      },
    },
  },
  {
    id: 'exam3-23',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Streaming Buffer', 'Storage Write API', 'Export'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/write-api',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A compliance pipeline streams trade executions into BigQuery using the legacy `tabledata.insertAll` streaming API. Every 5 minutes, a downstream reconciliation workflow runs `bq extract` (to export the table partition to Avro in Cloud Storage) and `bq cp` (to create a point-in-time table copy for an external auditor). Auditors raise a critical defect: rows written within the last 10–90 seconds are consistently visible to `SELECT COUNT(*)` queries and even modifiable by `UPDATE` DML statements, yet those exact same rows are **missing** from the `bq extract` Avro files and `bq cp` table copies! What explains this discrepancy, and what is the recommended Google Cloud architectural fix?',
      options: [
        {
          label: 'A',
          text: 'BigQuery `bq extract` ignores rows modified by recent DML `UPDATE` statements until the table’s 7-day Time Travel window expires; replace `bq extract` with BigQuery Data Transfer Service.',
        },
        {
          label: 'B',
          text: 'Legacy `tabledata.insertAll` writes rows into BigQuery BI Engine memory first, which `bq extract` cannot read; disable BI Engine reservations on the project.',
        },
        {
          label: 'C',
          text: 'Avro exports skip rows that lack a clustering key; cluster the table by `trade_id` so `bq extract` flushes buffered rows immediately.',
        },
        {
          label: 'D',
          text: 'Rows buffered in the legacy `insertAll` streaming buffer are immediately visible to SQL queries and DML, but are NOT included in `bq extract` (export) or `bq cp` (table copy) jobs until flushed to managed columnar storage. Migrate the ingestion pipeline to the **BigQuery Storage Write API** (committed/default stream), whose committed rows are immediately available for exports, table copies, and queries with no legacy streaming buffer lag.',
        },
      ],
      explanation:
        'A subtle, frequently misunderstood BigQuery edge case: while BigQuery *removed* the old restriction blocking DML (`UPDATE`/`DELETE`) over the legacy streaming buffer years ago, rows residing in the **legacy `insertAll` streaming buffer** are STILL excluded from **export jobs (`bq extract`)**, **table copy jobs (`bq cp`)**, and **table snapshots** until BigQuery asynchronously flushes the buffer to columnar storage (which can take up to 90 minutes). Migrating ingestion from legacy `insertAll` to the **BigQuery Storage Write API** eliminates the legacy streaming buffer entirely—rows committed via Storage Write API are immediately materialized and visible to `bq extract`, `bq cp`, snapshots, and SQL queries alike! (As an immediate workaround prior to migration, SQL `EXPORT DATA` queries *do* read the streaming buffer, unlike `bq extract`.)',
      examTip:
        'Do NOT fall for the outdated myth that DML fails on the BigQuery streaming buffer (DML works on it now!). The REAL modern limitation of legacy `insertAll` streaming buffers is that **`bq extract` and `bq cp` miss buffered rows**—which **Storage Write API** solves completely!',
      distractors: {
        A: 'DML updates are immediately visible to subsequent `bq extract` jobs; Time Travel retention has nothing to do with hiding newly updated rows from exports.',
        B: 'BI Engine is an optional in-memory read-acceleration cache for BI queries; `insertAll` writes to BigQuery’s legacy streaming buffer, not BI Engine.',
        C: 'Clustering improves query pruning and scan cost, but does not force the legacy `insertAll` streaming buffer to flush before `bq extract`.',
      },
    },
    es: {
      question:
        'Un pipeline de cumplimiento transmite ejecuciones bursátiles a BigQuery mediante la API heredada `tabledata.insertAll`. Cada 5 minutos, un flujo de reconciliación ejecuta `bq extract` (para exportar la partición a Avro en Cloud Storage) y `bq cp` (para crear una copia puntual para un auditor externo). Los auditores reportan un fallo crítico: las filas insertadas en los últimos 10–90 segundos son visibles inmediatamente con `SELECT COUNT(*)` e incluso modificables mediante sentencias DML `UPDATE`, pero esas mismas filas **faltan** en los archivos Avro de `bq extract` y en las copias de `bq cp`. ¿Qué explica esta discrepancia y cuál es la solución arquitectónica recomendada en Google Cloud?',
      options: [
        {
          label: 'A',
          text: '`bq extract` ignora las filas modificadas por sentencias DML `UPDATE` recientes hasta que expira la ventana de 7 días de Time Travel; sustituye `bq extract` por BigQuery Data Transfer Service.',
        },
        {
          label: 'B',
          text: 'La API heredada `tabledata.insertAll` escribe primero las filas en memoria de BI Engine, que `bq extract` no puede leer; desactiva las reservas de BI Engine en el proyecto.',
        },
        {
          label: 'C',
          text: 'Las exportaciones Avro omiten filas sin clave de clustering; aplica clustering por `trade_id` para que `bq extract` vacíe inmediatamente el buffer.',
        },
        {
          label: 'D',
          text: 'Las filas retenidas en el streaming buffer heredado de `insertAll` son visibles al instante para consultas SQL y DML, pero NO se incluyen en trabajos de exportación (`bq extract`) ni copia de tablas (`bq cp`) hasta que se vuelcan al almacenamiento columnar gestionado. Migra la ingesta a **BigQuery Storage Write API** (stream committed/default), cuyos datos confirmados quedan disponibles inmediatamente para exportaciones, copias y consultas sin retardo de streaming buffer heredado.',
        },
      ],
      explanation:
        'Un caso límite sutil de BigQuery moderno: aunque BigQuery eliminó hace años la antigua restricción que impedía ejecutar DML (`UPDATE`/`DELETE`) sobre el streaming buffer, las filas en el **streaming buffer heredado de `insertAll`** siguen quedando excluidas de **exportaciones (`bq extract`)**, **copias de tabla (`bq cp`)** y **snapshots** hasta que BigQuery las vuelca de forma asíncrona al almacenamiento columnar (hasta 90 minutos). Migrar la ingesta a **BigQuery Storage Write API** elimina por completo ese streaming buffer heredado: los registros confirmados son visibles al instante tanto para SQL como para `bq extract` y `bq cp`. (Como alternativa temporal en SQL, `EXPORT DATA` sí lee el streaming buffer.)',
      examTip:
        'No caigas en el mito obsoleto de que DML falla sobre el streaming buffer (hoy DML funciona). La limitación real y actual del streaming buffer heredado de `insertAll` es que **`bq extract` y `bq cp` omiten filas aún en buffer**, lo cual se resuelve migrando a **Storage Write API**.',
      distractors: {
        A: 'Las modificaciones DML se reflejan inmediatamente en `bq extract`; la ventana de Time Travel no oculta filas actualizadas a las exportaciones.',
        B: 'BI Engine es una caché opcional de aceleración de lectura; `insertAll` escribe en el streaming buffer heredado de BigQuery, no en BI Engine.',
        C: 'El clustering optimiza el escaneo de consultas, pero no fuerza el vaciado del streaming buffer heredado antes de un `bq extract`.',
      },
    },
  },
  {
    id: 'exam3-24',
    examId: 'mock-3',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'hardcore',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'GlobalWindow', 'Triggers'],
    source: 'blueprint-scenario',
    docUrl: 'https://beam.apache.org/documentation/programming-guide/#setting-your-pcollections-windowing-function',
    codeSnippet: `(events
 | "GlobalWin" >> beam.WindowInto(
       beam.window.GlobalWindows(),
       trigger=beam.trigger.Repeatedly(
           beam.trigger.AfterProcessingTime(60)
       ),
       accumulation_mode=beam.trigger.AccumulationMode.ACCUMULATING,
   )
 | "CollectPerSession" >> beam.GroupByKey()
 | "ScoreFraud"        >> beam.ParDo(ComputeFraudMetricsDoFn()))`,
    correctAnswers: ['A'],
    en: {
      question:
        'A real-time fraud-detection pipeline on Dataflow computes per-session metrics every 60 seconds using the Apache Beam windowing code shown above. Each day brings 2 million brand-new unique `session_id` keys. The job runs smoothly for 14 days, then Streaming Engine state storage grows into terabytes, worker memory climbs monotonically, and workers begin crashing with `OutOfMemoryError` and stalled checkpointing. Why did this pipeline only fail after 14 days, and how should you fix it?',
      options: [
        {
          label: 'A',
          text: 'Because `GlobalWindows()` never closes or expires and `AccumulationMode.ACCUMULATING` retains every element for every `session_id` ever seen across all firings, state grows without bound until workers OOM. Replace `GlobalWindows()` with time-bounded windows (e.g., `FixedWindows` or `Sessions` with bounded `allowed_lateness`) so expired window state is garbage-collected—or switch to `AccumulationMode.DISCARDING` (and `CombinePerKey` instead of `GroupByKey`) if only 60-second incremental panes are required.',
        },
        {
          label: 'B',
          text: 'Dataflow Streaming Engine automatically purges `GlobalWindows()` state every 14 days, causing `ComputeFraudMetricsDoFn` to throw a null-pointer/OOM exception; switch to `AfterWatermark()` without changing the window.',
        },
        {
          label: 'C',
          text: '`AfterProcessingTime(60)` leaks memory in `Repeatedly()` triggers; replace `AfterProcessingTime(60)` with `AfterCount(100)` while keeping `GlobalWindows()` and `ACCUMULATING` mode.',
        },
        {
          label: 'D',
          text: 'Disable Streaming Engine and attach 10 TB persistent disks to every worker VM so `GlobalWindows()` can store `ACCUMULATING` state permanently without running out of memory.',
        },
      ],
      explanation:
        'A **`GlobalWindow`** spans from negative infinity to positive infinity—the watermark **never** passes the end of a `GlobalWindow` in an unbounded streaming pipeline! Combining `GlobalWindows()` + `GroupByKey()` + **`AccumulationMode.ACCUMULATING`** instructs Dataflow to keep *every single historical event for every `session_id` ever processed* in persistent state forever and re-emit the entire growing list every 60 seconds. After 14 days (~28 million unique sessions), state balloons until workers crash with OOM! The fix is to bound state lifetime either by using time-bounded windows (**`FixedWindows`** or **`Sessions`** with finite `allowed_lateness`, allowing Dataflow to garbage-collect expired windows) or, if incremental deltas per 60 seconds suffice, switching to **`AccumulationMode.DISCARDING`** (ideally paired with `CombinePerKey` rather than buffering raw lists in `GroupByKey`).',
      examTip:
        'Dataflow job healthy for days/weeks then slow OOM + ever-growing Streaming Engine state = **`GlobalWindows` + `ACCUMULATING` unbounded state leak**! Remember: `GlobalWindows` NEVER expires; use **`FixedWindows`/`Sessions`** or **`DISCARDING`** panes.',
      distractors: {
        B: 'Streaming Engine does NOT purge `GlobalWindows()` after 14 days—the problem is the exact opposite (state is NEVER garbage-collected!), and `AfterWatermark()` on a `GlobalWindow` never fires because the watermark never reaches the end of time.',
        C: 'Switching to `AfterCount(100)` inside `GlobalWindows()` with `ACCUMULATING` mode still retains all historical elements for every session key forever, producing the exact same unbounded state leak.',
        D: 'Disabling Streaming Engine and attaching huge worker disks only delays the inevitable crash while dramatically worsening storage costs, autoscaling speed, and worker OOMs when `GroupByKey` loads accumulated iterables.',
      },
    },
    es: {
      question:
        'Un pipeline de detección de fraude en tiempo real en Dataflow calcula métricas por sesión cada 60 segundos usando la configuración de ventanas de Apache Beam mostrada arriba. Cada día llegan 2 millones de nuevas claves `session_id` únicas. El job funciona sin incidencias durante 14 días, pero luego el almacenamiento de estado de Streaming Engine crece a terabytes, la memoria de los workers sube de forma monotónica y los workers comienzan a caer con `OutOfMemoryError` y checkpoints atascados. ¿Por qué falló recién a los 14 días y cómo debes solucionarlo?',
      options: [
        {
          label: 'A',
          text: 'Porque `GlobalWindows()` nunca se cierra ni expira y `AccumulationMode.ACCUMULATING` retiene cada elemento de todos los `session_id` vistos a lo largo de todos los disparos, haciendo crecer el estado sin límite hasta provocar OOM. Sustituye `GlobalWindows()` por ventanas acotadas en el tiempo (p. ej., `FixedWindows` o `Sessions` con `allowed_lateness` finito) para que el estado expirado se recolecte, o cambia a `AccumulationMode.DISCARDING` (y `CombinePerKey` en lugar de `GroupByKey`) si solo necesitas deltas incrementales cada 60 segundos.',
        },
        {
          label: 'B',
          text: 'Dataflow Streaming Engine purga automáticamente el estado de `GlobalWindows()` cada 14 días provocando el fallo; cambia el trigger a `AfterWatermark()` sin modificar la ventana.',
        },
        {
          label: 'C',
          text: '`AfterProcessingTime(60)` tiene fuga de memoria dentro de `Repeatedly()`; sustitúyelo por `AfterCount(100)` manteniendo `GlobalWindows()` y modo `ACCUMULATING`.',
        },
        {
          label: 'D',
          text: 'Desactiva Streaming Engine y adjunta discos persistentes de 10 TB a cada VM worker para que `GlobalWindows()` almacene el estado `ACCUMULATING` de forma indefinida sin quedarse sin memoria.',
        },
      ],
      explanation:
        'Una **`GlobalWindow`** abarca desde infinito negativo hasta infinito positivo: el watermark **nunca** supera el fin de una `GlobalWindow` en un stream no acotado. Combinar `GlobalWindows()` + `GroupByKey()` + **`AccumulationMode.ACCUMULATING`** obliga a Dataflow a retener *para siempre* todos los eventos históricos de cada `session_id` jamás visto y reemitir la lista creciente cada 60 segundos. Al cabo de 14 días (~28 millones de sesiones), el estado explota provocando OOM. La solución es acotar el ciclo de vida del estado usando ventanas temporales (**`FixedWindows`** o **`Sessions`** con `allowed_lateness` acotado para habilitar garbage collection) o cambiar a **`AccumulationMode.DISCARDING`** (preferiblemente con `CombinePerKey`).',
      examTip:
        'Job de Dataflow estable durante días/semanas y luego OOM + estado creciente en Streaming Engine = **fuga de estado no acotado por `GlobalWindows` + `ACCUMULATING`**. `GlobalWindows` nunca expira; usa **`FixedWindows`/`Sessions`** o modo **`DISCARDING`**.',
      distractors: {
        B: 'Streaming Engine NO purga `GlobalWindows()` a los 14 días —el problema es justo que nunca se libera estado—, y `AfterWatermark()` en una `GlobalWindow` nunca llega a dispararse.',
        C: 'Cambiar a `AfterCount(100)` manteniendo `GlobalWindows()` y `ACCUMULATING` sigue reteniendo todos los elementos históricos por clave para siempre, sufriendo la misma fuga.',
        D: 'Desactivar Streaming Engine y añadir discos enormes solo pospone el fallo, empeora el autoescalado y dispara los costes y los OOM al materializar listas acumuladas.',
      },
    },
  },
];
