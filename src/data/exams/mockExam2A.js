/**
 * Mock Exam 2: Advanced Architecture & Migrations — Part A (Domains 1 & 2, 24 Questions)
 * Google Cloud Professional Data Engineer (GCP PDE) Exam Simulator
 *
 * Domain 1 (Designing Data Processing Systems): exam2-01 through exam2-11 (11 questions)
 * Domain 2 (Ingesting and Processing the Data): exam2-12 through exam2-24 (13 questions)
 * Multi-select questions (Choose TWO): exam2-03, exam2-14, exam2-21
 */

export const mockExam2AQuestions = [
  // ============================================================================
  // DOMAIN 1: Designing Data Processing Systems (exam2-01 through exam2-11)
  // ============================================================================
  {
    id: 'exam2-01',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Dynamic Data Masking', 'Policy Tags', 'Data Governance'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/column-data-masking-intro',
    codeSnippet: `-- Table schema with Policy Tag attached to sensitive PII column
CREATE TABLE finance.customers (
  customer_id STRING NOT NULL,
  full_name   STRING,
  ssn         STRING OPTIONS (
    description = "Policy tag: projects/corp-gov/locations/us/taxonomies/101/policyTags/ssn_restricted"
  )
);

-- Desired query output for SELECT customer_id, ssn FROM finance.customers:
--   Compliance Analysts -> "123-45-6789"   (unmasked)
--   Customer Support    -> "XXXXX6789"     (last 4 visible)
--   Data Engineers      -> NULL            (no value exposed)`,
    correctAnswers: ['C'],
    en: {
      question:
        'A financial services firm stores customer Social Security Numbers in a `STRING` column named `ssn` in BigQuery. Compliance analysts must see the full unmasked `ssn`, customer support agents must see only the last four characters to verify callers, and data engineers must see `NULL` whenever they query the table for schema debugging. All three teams must query the same base table without maintaining separate views or duplicate datasets. How should you configure BigQuery Dynamic Data Masking on the `ssn` policy tag?',
      options: [
        {
          label: 'A',
          text: 'Attach a single data policy using `DEFAULT_MASKING_VALUE` to the `ssn` policy tag for data engineers, create an Authorized View using `RIGHT(ssn, 4)` for customer support, and grant `roles/datacatalog.categoryFineGrainedReader` to compliance analysts.',
        },
        {
          label: 'B',
          text: 'Create two data policies on the `ssn` policy tag: assign `LAST_FOUR_CHARACTERS` to customer support and `DEFAULT_MASKING_VALUE` to data engineers via `roles/bigquerydatapolicy.maskedReader`, and grant `roles/datacatalog.categoryFineGrainedReader` to compliance analysts.',
        },
        {
          label: 'C',
          text: 'Create two data policies on the `ssn` policy tag: assign `LAST_FOUR_CHARACTERS` to customer support and `ALWAYS_NULL` to data engineers via `roles/bigquerydatapolicy.maskedReader`, and grant `roles/datacatalog.categoryFineGrainedReader` to compliance analysts.',
        },
        {
          label: 'D',
          text: 'Create three data policies on the `ssn` policy tag using `SHA256` for data engineers, `LAST_FOUR_CHARACTERS` for customer support, and `DEFAULT_MASKING_VALUE` for compliance analysts, granting `roles/bigquery.dataViewer` to all groups.',
        },
      ],
      explanation:
        'BigQuery Dynamic Data Masking lets you attach multiple data policies to the same Policy Tag and bind different principals to each policy via `roles/bigquerydatapolicy.maskedReader`. For a `STRING` column, `LAST_FOUR_CHARACTERS` reveals only the final four characters (masking the prefix with `XXXXX`), while `ALWAYS_NULL` strictly returns `NULL` for data engineers. Granting `roles/datacatalog.categoryFineGrainedReader` on the policy tag gives compliance analysts full unmasked read access, which always takes precedence over masking rules—all on a single base table.',
      examTip:
        'Memorize the exact behavior of BigQuery predefined masking rules for `STRING`: `DEFAULT_MASKING_VALUE` returns an empty string `""` (not `NULL`), `ALWAYS_NULL` returns `NULL`, `SHA256` returns a deterministic hash (useful for joins without exposing plaintext), and `Fine-Grained Reader` always overrides `Masked Reader`.',
      distractors: {
        A: 'Violates the requirement to avoid maintaining separate views for each team, and `DEFAULT_MASKING_VALUE` on a `STRING` column returns `""` (empty string) rather than `NULL`.',
        B: 'For a `STRING` column, `DEFAULT_MASKING_VALUE` returns an empty string (`""`), not `NULL`. Only the `ALWAYS_NULL` masking rule guarantees `NULL` values.',
        D: '`SHA256` returns a 64-character hex digest rather than `NULL` for data engineers, and `DEFAULT_MASKING_VALUE` masks values for compliance analysts instead of granting unmasked access via `roles/datacatalog.categoryFineGrainedReader`.',
      },
    },
    es: {
      question:
        'Una empresa de servicios financieros almacena los números de Seguridad Social de sus clientes en una columna `STRING` llamada `ssn` en BigQuery. Los analistas de cumplimiento deben ver el `ssn` completo sin enmascarar, los agentes de soporte al cliente solo deben ver los últimos cuatro caracteres para verificar llamadas y los ingenieros de datos deben ver `NULL` cuando consultan la tabla para depurar esquemas. Los tres equipos deben consultar la misma tabla base sin mantener vistas separadas ni datasets duplicados. ¿Cómo debes configurar BigQuery Dynamic Data Masking en el policy tag de `ssn`?',
      options: [
        {
          label: 'A',
          text: 'Adjuntar una única data policy con `DEFAULT_MASKING_VALUE` al policy tag de `ssn` para ingenieros de datos, crear una Authorized View usando `RIGHT(ssn, 4)` para soporte al cliente y otorgar `roles/datacatalog.categoryFineGrainedReader` a los analistas de cumplimiento.',
        },
        {
          label: 'B',
          text: 'Crear dos data policies en el policy tag de `ssn`: asignar `LAST_FOUR_CHARACTERS` a soporte al cliente y `DEFAULT_MASKING_VALUE` a los ingenieros de datos mediante `roles/bigquerydatapolicy.maskedReader`, y otorgar `roles/datacatalog.categoryFineGrainedReader` a los analistas de cumplimiento.',
        },
        {
          label: 'C',
          text: 'Crear dos data policies en el policy tag de `ssn`: asignar `LAST_FOUR_CHARACTERS` a soporte al cliente y `ALWAYS_NULL` a los ingenieros de datos mediante `roles/bigquerydatapolicy.maskedReader`, y otorgar `roles/datacatalog.categoryFineGrainedReader` a los analistas de cumplimiento.',
        },
        {
          label: 'D',
          text: 'Crear tres data policies en el policy tag de `ssn` usando `SHA256` para ingenieros de datos, `LAST_FOUR_CHARACTERS` para soporte al cliente y `DEFAULT_MASKING_VALUE` para analistas de cumplimiento, otorgando `roles/bigquery.dataViewer` a todos los grupos.',
        },
      ],
      explanation:
        'BigQuery Dynamic Data Masking permite adjuntar múltiples data policies al mismo Policy Tag y vincular distintos principales a cada política mediante `roles/bigquerydatapolicy.maskedReader`. Para una columna `STRING`, `LAST_FOUR_CHARACTERS` muestra solo los últimos cuatro caracteres (enmascarando el resto con `XXXXX`), mientras que `ALWAYS_NULL` devuelve estrictamente `NULL` para los ingenieros de datos. Otorgar `roles/datacatalog.categoryFineGrainedReader` en el policy tag da a los analistas de cumplimiento lectura sin enmascarar, con prioridad sobre cualquier regla de enmascaramiento, todo sobre una única tabla base.',
      examTip:
        'Recuerda el comportamiento exacto de las reglas predefinidas de BigQuery para `STRING`: `DEFAULT_MASKING_VALUE` devuelve cadena vacía `""` (no `NULL`), `ALWAYS_NULL` devuelve `NULL`, `SHA256` devuelve un hash determinístico (útil para joins sin exponer texto plano) y `Fine-Grained Reader` siempre prevalece sobre `Masked Reader`.',
      distractors: {
        A: 'Incumple el requisito de no mantener vistas separadas por equipo, y además `DEFAULT_MASKING_VALUE` en una columna `STRING` devuelve `""` en lugar de `NULL`.',
        B: 'En una columna `STRING`, `DEFAULT_MASKING_VALUE` devuelve una cadena vacía (`""`), no `NULL`. Solo la regla `ALWAYS_NULL` garantiza valores `NULL`.',
        D: '`SHA256` devuelve un hash hexadecimal en lugar de `NULL` para los ingenieros de datos, y `DEFAULT_MASKING_VALUE` enmascara los datos para cumplimiento en vez de otorgar acceso sin enmascarar con `roles/datacatalog.categoryFineGrainedReader`.',
      },
    },
  },

  {
    id: 'exam2-02',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud DLP', 'Sensitive Data Protection', 'Date Shifting', 'Healthcare'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/sensitive-data-protection/docs/concepts-date-shifting',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A hospital network is sharing 10 years of longitudinal clinical records stored in BigQuery with an external medical research consortium. To prevent re-identification under HIPAA Safe Harbor, exact `birth_date`, `admission_date`, and `discharge_date` values must be obfuscated across all tables. However, researchers must still calculate the exact number of days between a patient’s consecutive admissions and length of stay, while different patients must receive different random offsets. How should you configure Sensitive Data Protection (Cloud DLP) de-identification?',
      options: [
        {
          label: 'A',
          text: 'Apply a `date_shift_config` transformation with `lower_bound_days: -365` and `upper_bound_days: 365` without a `context` field or `crypto_key` so each date value is independently randomized.',
        },
        {
          label: 'B',
          text: 'Apply a `date_shift_config` transformation with `lower_bound_days`, `upper_bound_days`, a `crypto_key` (KMS-wrapped), and set `context` (`entity_id_field`) to `patient_id` so every date for a given patient is shifted by the same deterministic offset.',
        },
        {
          label: 'C',
          text: 'Apply a `time_part_config` transformation truncated to `YEAR` across `birth_date`, `admission_date`, and `discharge_date` while tokenizing `patient_id` with `crypto_deterministic_config`.',
        },
        {
          label: 'D',
          text: 'Apply `crypto_replace_ffx_fpe_config` (Format-Preserving Encryption) to the `admission_date` and `discharge_date` columns using `patient_id` as the tweak so dates remain syntactically valid.',
        },
      ],
      explanation:
        'Cloud DLP `date_shift_config` shifts dates by a random number of days within `[lower_bound_days, upper_bound_days]`. When you supply both a `crypto_key` (e.g., KMS-wrapped key) and a `context` field referencing `patient_id` (often referred to as `entity_id_field`), DLP derives a deterministic shift per unique `patient_id`. Consequently, every date belonging to the same patient across rows and tables moves by the exact same number of days—preserving exact intervals like length of stay and time between visits—while different patients receive distinct offsets.',
      examTip:
        'On the PDE exam, "preserve time intervals per entity while preventing date re-identification" is the signature trigger for Cloud DLP `date_shift_config` + `context` (entity ID field) + `crypto_key`. Without `context`, every cell gets an independent random shift and intervals break.',
      distractors: {
        A: 'Omitting `context` and `crypto_key` causes DLP to generate an independent random shift for every individual date cell, destroying both length-of-stay and inter-visit interval accuracy.',
        C: 'Truncating dates to `YEAR` loses day-level granularity, making it impossible for researchers to compute exact days between admissions or length of stay.',
        D: 'Format-Preserving Encryption (FFX-FPE) encrypts character strings preserving alphabet/length, not calendar date arithmetic—it can produce invalid calendar dates (e.g., month 99) and does not preserve intervals between dates.',
      },
    },
    es: {
      question:
        'Una red hospitalaria comparte 10 años de historiales clínicos longitudinales almacenados en BigQuery con un consorcio externo de investigación médica. Para evitar la reidentificación bajo HIPAA Safe Harbor, los valores exactos de `birth_date`, `admission_date` y `discharge_date` deben ofuscarse en todas las tablas. Sin embargo, los investigadores aún necesitan calcular el número exacto de días entre ingresos consecutivos de un mismo paciente y la duración de su estancia, mientras que distintos pacientes deben recibir desplazamientos aleatorios diferentes. ¿Cómo debes configurar la desidentificación en Sensitive Data Protection (Cloud DLP)?',
      options: [
        {
          label: 'A',
          text: 'Aplicar una transformación `date_shift_config` con `lower_bound_days: -365` y `upper_bound_days: 365` sin campo `context` ni `crypto_key` para aleatorizar cada fecha de forma independiente.',
        },
        {
          label: 'B',
          text: 'Aplicar una transformación `date_shift_config` con `lower_bound_days`, `upper_bound_days`, una `crypto_key` (envuelta en KMS) y configurar `context` (`entity_id_field`) con `patient_id` para que todas las fechas de un mismo paciente se desplacen por el mismo intervalo determinístico.',
        },
        {
          label: 'C',
          text: 'Aplicar una transformación `time_part_config` truncada a `YEAR` en `birth_date`, `admission_date` y `discharge_date` mientras se tokeniza `patient_id` con `crypto_deterministic_config`.',
        },
        {
          label: 'D',
          text: 'Aplicar `crypto_replace_ffx_fpe_config` (Format-Preserving Encryption) a las columnas `admission_date` y `discharge_date` usando `patient_id` como tweak para mantener fechas sintácticamente válidas.',
        },
      ],
      explanation:
        'La transformación `date_shift_config` de Cloud DLP desplaza fechas por un número aleatorio de días dentro del rango `[lower_bound_days, upper_bound_days]`. Al proporcionar tanto una `crypto_key` (por ejemplo, envuelta con Cloud KMS) como un campo `context` que apunta a `patient_id` (`entity_id_field`), DLP deriva un desplazamiento determinístico único por paciente. Así, todas las fechas del mismo paciente en múltiples filas y tablas se mueven exactamente los mismos días—conservando intervalos exactos entre ingresos y duración de estancia—mientras distintos pacientes obtienen desplazamientos distintos.',
      examTip:
        'En el examen PDE, "preservar intervalos temporales por entidad evitando reidentificación por fechas" apunta directamente a Cloud DLP `date_shift_config` + `context` (ID de entidad) + `crypto_key`. Sin `context`, cada celda recibe un desplazamiento distinto y se pierden los intervalos.',
      distractors: {
        A: 'Omitir `context` y `crypto_key` hace que DLP genere un desplazamiento aleatorio independiente por cada celda de fecha, destruyendo la exactitud de la duración de estancia y los intervalos entre visitas.',
        C: 'Truncar las fechas a `YEAR` elimina la granularidad diaria, haciendo imposible calcular el número exacto de días entre ingresos o la duración de cada estancia.',
        D: 'Format-Preserving Encryption (FFX-FPE) cifra cadenas conservando alfabeto y longitud, pero no respeta la aritmética ni validez del calendario ni preserva las diferencias en días entre dos fechas.',
      },
    },
  },

  {
    id: 'exam2-03',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataflow', 'VPC Service Controls', 'Private Google Access', 'Exfiltration'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/configure-vpc-sc',
    codeSnippet: null,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'A defense contractor runs streaming Dataflow pipelines that read classified telemetry from Cloud Storage buckets and write aggregated metrics to BigQuery. Security auditors require defense-in-depth controls ensuring that even if a third-party Python dependency inside a Dataflow worker VM is compromised, the worker cannot connect to arbitrary public internet endpoints AND cannot copy sensitive Cloud Storage objects to an attacker-controlled Google Cloud project. Which TWO configurations should you implement together? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Configure Cloud NAT on the Dataflow subnet and restrict egress firewall rules to allow only port 443 to `0.0.0.0/0`.',
        },
        {
          label: 'B',
          text: 'Launch Dataflow jobs with `--no_use_public_ips` (`usePublicIps=false`) on a subnet with Private Google Access enabled so worker VMs have no external IP addresses while still reaching Google APIs privately.',
        },
        {
          label: 'C',
          text: 'Enable Uniform Bucket-Level Access and Customer-Managed Encryption Keys (CMEK) on the Cloud Storage buckets to block outbound worker network connections.',
        },
        {
          label: 'D',
          text: 'Assign the `roles/storage.objectViewer` role to the Dataflow worker service account at the organization level so workers do not need internet access to authenticate.',
        },
        {
          label: 'E',
          text: 'Place the project—protecting the Cloud Storage, BigQuery, and Dataflow APIs—inside a VPC Service Controls perimeter and route Google API traffic through `restricted.googleapis.com`.',
        },
      ],
      explanation:
        'Stopping both arbitrary public internet egress and cross-project Google API data exfiltration requires two complementary layers. First, launching Dataflow with `--no_use_public_ips` on a Private Google Access (PGA)–enabled subnet removes external IPs from worker VMs so they cannot reach public internet hosts. However, PGA alone still permits a compromised VM to call `storage.googleapis.com` and copy data into an external attacker-owned GCP bucket. Adding a VPC Service Controls perimeter (with `restricted.googleapis.com`) enforces context-aware API boundaries that block data movement to any project outside the perimeter.',
      examTip:
        'Remember the classic Google Cloud security distinction: `--no_use_public_ips` + Private Google Access blocks the *public internet*, whereas VPC Service Controls (VPC-SC) blocks *cross-project exfiltration via Google APIs* (like `gsutil cp` to an attacker’s bucket).',
      distractors: {
        A: 'Cloud NAT with egress to `0.0.0.0/0` on port 443 explicitly allows compromised workers to exfiltrate data over HTTPS to any attacker server on the public internet.',
        C: 'UBLA and CMEK strengthen IAM and encryption-at-rest governance, but they do not prevent a compromised worker that already has authorized read access from copying decrypted bytes to an external bucket or internet host.',
        D: 'Granting `roles/storage.objectViewer` at the organization level severely violates least privilege by exposing every bucket in the organization and does nothing to block internet or cross-project exfiltration.',
      },
    },
    es: {
      question:
        'Un contratista de defensa ejecuta pipelines streaming en Dataflow que leen telemetría clasificada desde buckets de Cloud Storage y escriben métricas agregadas en BigQuery. Los auditores de seguridad exigen controles de defensa en profundidad que garanticen que, incluso si una dependencia de Python de terceros dentro de una VM worker de Dataflow resulta comprometida, el worker no pueda conectarse a endpoints arbitrarios de internet público Y no pueda copiar objetos sensibles de Cloud Storage a un proyecto de Google Cloud controlado por un atacante. ¿Qué DOS configuraciones debes implementar en conjunto? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Configurar Cloud NAT en la subred de Dataflow y restringir las reglas de firewall de salida para permitir solo el puerto 443 hacia `0.0.0.0/0`.',
        },
        {
          label: 'B',
          text: 'Lanzar los jobs de Dataflow con `--no_use_public_ips` (`usePublicIps=false`) en una subred con Private Google Access habilitado para que las VMs worker no tengan IPs externas y accedan a las APIs de Google de forma privada.',
        },
        {
          label: 'C',
          text: 'Habilitar Uniform Bucket-Level Access y Customer-Managed Encryption Keys (CMEK) en los buckets de Cloud Storage para bloquear las conexiones de red salientes de los workers.',
        },
        {
          label: 'D',
          text: 'Asignar el rol `roles/storage.objectViewer` a la cuenta de servicio de los workers de Dataflow a nivel de organización para que no necesiten acceso a internet al autenticarse.',
        },
        {
          label: 'E',
          text: 'Incluir el proyecto—protegiendo las APIs de Cloud Storage, BigQuery y Dataflow—dentro de un perímetro de VPC Service Controls y enrutar el tráfico de APIs de Google a través de `restricted.googleapis.com`.',
        },
      ],
      explanation:
        'Impedir tanto la salida a internet público como la exfiltración entre proyectos a través de APIs de Google requiere dos capas complementarias. Primero, ejecutar Dataflow con `--no_use_public_ips` en una subred con Private Google Access (PGA) elimina las IPs públicas de las VMs worker para que no puedan alcanzar hosts de internet. Sin embargo, PGA por sí solo aún permite llamar a `storage.googleapis.com` y copiar datos a un bucket externo de otro proyecto. Añadir un perímetro de VPC Service Controls (con `restricted.googleapis.com`) aplica fronteras de API que bloquean la transferencia de datos fuera del perímetro.',
      examTip:
        'Recuerda esta distinción clásica de seguridad en GCP: `--no_use_public_ips` + Private Google Access bloquea *internet público*, mientras que VPC Service Controls (VPC-SC) bloquea la *exfiltración entre proyectos vía APIs de Google* (como copiar a un bucket del atacante).',
      distractors: {
        A: 'Cloud NAT con salida permitida hacia `0.0.0.0/0` en el puerto 443 permite explícitamente que un worker comprometido exfiltre datos por HTTPS a cualquier servidor en internet.',
        C: 'UBLA y CMEK refuerzan IAM y el cifrado en reposo, pero no impiden que un worker comprometido que ya tiene permiso de lectura copie los datos descifrados a un bucket externo o a internet.',
        D: 'Otorgar `roles/storage.objectViewer` a nivel de organización viola gravemente el principio de mínimo privilegio al exponer todos los buckets de la empresa y no bloquea la exfiltración.',
      },
    },
  },

  {
    id: 'exam2-04',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Storage', 'IAM Conditions', 'UBLA', 'Access Control'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/storage/docs/using-iam-conditions',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'Your enterprise data lake bucket `gs://corp-lake` currently uses fine-grained access control, and inconsistent legacy object ACLs have caused accidental over-exposure of financial extracts. External auditors now require read-only access strictly to objects under `gs://corp-lake/audit-2026/` for exactly 48 hours, with access expiring automatically without manual cleanup. Which approach cleanly satisfies both security governance and temporary scoped access?',
      options: [
        {
          label: 'A',
          text: 'Enable Uniform Bucket-Level Access (UBLA) on `gs://corp-lake`, and grant the auditors’ Google Group `roles/storage.objectViewer` with an IAM Condition restricting both `request.time < timestamp("<48h-expiry>")` and `resource.name.startsWith("projects/_/buckets/corp-lake/objects/audit-2026/")`.',
        },
        {
          label: 'B',
          text: 'Keep fine-grained access control enabled so you can apply `gsutil acl ch` recursively to every object under `gs://corp-lake/audit-2026/`, and schedule a Cloud Function to remove the ACLs after 48 hours.',
        },
        {
          label: 'C',
          text: 'Generate individual V4 Signed URLs with a 48-hour expiration for every object under `gs://corp-lake/audit-2026/` and email the manifest to the auditors while leaving legacy ACLs unchanged.',
        },
        {
          label: 'D',
          text: 'Enable Uniform Bucket-Level Access (UBLA) on `gs://corp-lake` and bind `roles/storage.objectViewer` directly on the `audit-2026/` folder resource using standard IAM without conditions.',
        },
      ],
      explanation:
        'Enabling Uniform Bucket-Level Access (UBLA) disables legacy object ACLs across the entire bucket so IAM is the sole source of truth—eliminating ACL drift. Combining UBLA with a single Cloud IAM Condition on `roles/storage.objectViewer` enforces both prefix-based access (`resource.name.startsWith("projects/_/buckets/corp-lake/objects/audit-2026/")`) and automatic time-bound expiration (`request.time < timestamp(...)`) natively at the control plane, with zero custom cleanup scripts.',
      examTip:
        'Cloud IAM Conditions on Cloud Storage support both `request.time` (temporary/JIT access) and `resource.name.startsWith("projects/_/buckets/<BUCKET>/objects/<PREFIX>")` (prefix-level authorization), and UBLA is the Google-recommended way to eliminate conflicting legacy object ACLs.',
      distractors: {
        B: 'Retaining fine-grained ACLs fails to eliminate conflicting legacy object ACLs, requires brittle custom automation to revoke access after 48 hours, and will not automatically cover new objects written under `audit-2026/` during the audit window.',
        C: 'Signed URLs are per-object bearer tokens (not scoped to a dynamic prefix or auditable per user identity in the group), do not fix the legacy ACL problem, and become unmanageable at scale.',
        D: 'Standard flat Cloud Storage buckets do not have real IAM-bindable directory resources (unless Managed Folders are explicitly created), and omitting an IAM Condition fails the 48-hour automatic expiration requirement.',
      },
    },
    es: {
      question:
        'El bucket del data lake corporativo `gs://corp-lake` usa actualmente control de acceso granular (fine-grained), y las ACLs heredadas inconsistentes a nivel de objeto han provocado exposiciones accidentales de extractos financieros. Ahora unos auditores externos necesitan acceso de solo lectura estrictamente a los objetos bajo `gs://corp-lake/audit-2026/` durante exactamente 48 horas, con expiración automática sin limpieza manual. ¿Qué enfoque cumple limpiamente con la gobernanza de seguridad y el acceso temporal acotado?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Uniform Bucket-Level Access (UBLA) en `gs://corp-lake` y otorgar al Google Group de los auditores `roles/storage.objectViewer` con una IAM Condition que restrinja tanto `request.time < timestamp("<expiración-48h>")` como `resource.name.startsWith("projects/_/buckets/corp-lake/objects/audit-2026/")`.',
        },
        {
          label: 'B',
          text: 'Mantener el control de acceso granular para aplicar `gsutil acl ch` recursivamente a cada objeto bajo `gs://corp-lake/audit-2026/` y programar una Cloud Function que elimine las ACLs tras 48 horas.',
        },
        {
          label: 'C',
          text: 'Generar V4 Signed URLs individuales con expiración de 48 horas para cada objeto bajo `gs://corp-lake/audit-2026/` y enviar el listado a los auditores manteniendo las ACLs heredadas sin cambios.',
        },
        {
          label: 'D',
          text: 'Habilitar Uniform Bucket-Level Access (UBLA) en `gs://corp-lake` y vincular `roles/storage.objectViewer` directamente sobre el recurso carpeta `audit-2026/` usando IAM estándar sin condiciones.',
        },
      ],
      explanation:
        'Habilitar Uniform Bucket-Level Access (UBLA) desactiva las ACLs heredadas a nivel de objeto en todo el bucket, dejando IAM como única fuente de verdad y eliminando inconsistencias. Combinar UBLA con una única IAM Condition sobre `roles/storage.objectViewer` aplica de forma nativa tanto el alcance por prefijo (`resource.name.startsWith("projects/_/buckets/corp-lake/objects/audit-2026/")`) como la expiración automática (`request.time < timestamp(...)`) sin necesidad de scripts de revocación.',
      examTip:
        'Las IAM Conditions en Cloud Storage admiten tanto `request.time` (acceso temporal/JIT) como `resource.name.startsWith("projects/_/buckets/<BUCKET>/objects/<PREFIJO>")` (autorización por prefijo), y UBLA es la práctica recomendada por Google para erradicar conflictos de ACLs heredadas.',
      distractors: {
        B: 'Mantener ACLs granulares no resuelve el problema de las ACLs heredadas conflictivas, depende de automatización personalizada frágil para revocar permisos y no cubre automáticamente objetos nuevos escritos durante las 48 horas.',
        C: 'Las Signed URLs son tokens al portador por objeto individual (no ligados a identidades del grupo ni a un prefijo dinámico), no resuelven las ACLs heredadas y no escalan bien.',
        D: 'Los buckets estándar de Cloud Storage no tienen directorios reales vinculables por IAM (salvo que se creen Managed Folders explícitamente), y omitir una IAM Condition incumple la expiración automática a las 48 horas.',
      },
    },
  },

  {
    id: 'exam2-05',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'ACID Transactions', 'Multi-Statement', 'Consistency'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/transactions',
    codeSnippet: `BEGIN TRANSACTION;

  INSERT INTO ledger.fact_transfers (transfer_id, account_id, amount, ts)
  SELECT transfer_id, account_id, amount, ts
  FROM ledger.staging_transfers
  WHERE batch_id = @batch_id;

  MERGE ledger.account_balances AS T
  USING (
    SELECT account_id, SUM(amount) AS delta
    FROM ledger.staging_transfers
    WHERE batch_id = @batch_id
    GROUP BY account_id
  ) AS S
  ON T.account_id = S.account_id
  WHEN MATCHED THEN
    UPDATE SET balance = T.balance + S.delta, updated_at = CURRENT_TIMESTAMP()
  WHEN NOT MATCHED THEN
    INSERT (account_id, balance, updated_at) VALUES (S.account_id, S.delta, CURRENT_TIMESTAMP());

COMMIT TRANSACTION;`,
    correctAnswers: ['D'],
    en: {
      question:
        'A treasury analytics pipeline runs hourly in BigQuery to append settled wire transfers into `ledger.fact_transfers` and simultaneously update each account’s running total in `ledger.account_balances`. Recently, a transient quota error caused the second `MERGE` statement to fail after the `INSERT` had already succeeded, leaving downstream Looker dashboards showing mismatched totals and transaction histories. You need atomic, all-or-nothing consistency across both BigQuery tables with minimal operational overhead. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Migrate both `ledger.fact_transfers` and `ledger.account_balances` to Cloud Spanner and query them from BigQuery using federated external queries.',
        },
        {
          label: 'B',
          text: 'Execute the `INSERT` and `MERGE` statements inside a single BigQuery Stored Procedure without explicit transaction statements so BigQuery automatically rolls back the procedure on failure.',
        },
        {
          label: 'C',
          text: 'Use Cloud Composer with two sequential `BigQueryInsertJobOperator` tasks and configure `trigger_rule="all_success"` so the DAG halts if either statement fails.',
        },
        {
          label: 'D',
          text: 'Wrap the `INSERT` and `MERGE` statements inside a BigQuery multi-statement transaction (`BEGIN TRANSACTION ... COMMIT TRANSACTION;`) with an exception handler calling `ROLLBACK TRANSACTION` on error.',
        },
      ],
      explanation:
        'BigQuery natively supports ACID multi-statement transactions (`BEGIN TRANSACTION`, `COMMIT TRANSACTION`, `ROLLBACK TRANSACTION`) with snapshot isolation across multiple DML statements and multiple tables within the same region. Wrapping both the `INSERT` into `ledger.fact_transfers` and the `MERGE` into `ledger.account_balances` guarantees that either both mutations become visible atomically upon `COMMIT`, or neither persists if an error occurs—eliminating partial state without migrating off BigQuery.',
      examTip:
        'BigQuery supports ACID multi-statement transactions across multiple tables (in the same region) for DML (`INSERT`, `UPDATE`, `DELETE`, `MERGE`) and temp tables. Stored procedures and scripts do NOT provide automatic multi-statement rollback unless wrapped in `BEGIN TRANSACTION ... COMMIT TRANSACTION`.',
      distractors: {
        A: 'Migrating an analytical warehouse ledger to Cloud Spanner solely for hourly batch consistency adds massive cost, operational overhead, and federated query latency when BigQuery natively supports multi-statement ACID transactions.',
        B: 'By default, each DML statement inside a BigQuery script or Stored Procedure commits independently. Without `BEGIN TRANSACTION`, a failure in statement 2 does not roll back statement 1.',
        C: 'Halting a Cloud Composer DAG on task 2 failure does not undo task 1’s already-committed `INSERT` in BigQuery; the two tables remain out of sync.',
      },
    },
    es: {
      question:
        'Un pipeline de analítica de tesorería se ejecuta cada hora en BigQuery para insertar transferencias liquidadas en `ledger.fact_transfers` y actualizar simultáneamente el saldo acumulado de cada cuenta en `ledger.account_balances`. Recientemente, un error transitorio de cuota provocó que la segunda sentencia `MERGE` fallara después de que el `INSERT` ya se hubiera completado, dejando los paneles de Looker con totales e historiales inconsistentes. Necesitas consistencia atómica de todo o nada entre ambas tablas de BigQuery con la mínima sobrecarga operativa. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Migrar tanto `ledger.fact_transfers` como `ledger.account_balances` a Cloud Spanner y consultarlas desde BigQuery mediante consultas federadas externas.',
        },
        {
          label: 'B',
          text: 'Ejecutar las sentencias `INSERT` y `MERGE` dentro de un único Stored Procedure de BigQuery sin sentencias explícitas de transacción para que BigQuery revierta automáticamente el procedimiento si falla.',
        },
        {
          label: 'C',
          text: 'Usar Cloud Composer con dos tareas secuenciales `BigQueryInsertJobOperator` y configurar `trigger_rule="all_success"` para que el DAG se detenga si alguna sentencia falla.',
        },
        {
          label: 'D',
          text: 'Envolver las sentencias `INSERT` y `MERGE` dentro de una transacción multi-sentencia de BigQuery (`BEGIN TRANSACTION ... COMMIT TRANSACTION;`) con un manejador de excepciones que ejecute `ROLLBACK TRANSACTION` ante errores.',
        },
      ],
      explanation:
        'BigQuery admite de forma nativa transacciones ACID multi-sentencia (`BEGIN TRANSACTION`, `COMMIT TRANSACTION`, `ROLLBACK TRANSACTION`) con aislamiento por snapshot entre múltiples sentencias DML y múltiples tablas dentro de la misma región. Envolver tanto el `INSERT` en `ledger.fact_transfers` como el `MERGE` en `ledger.account_balances` garantiza que ambos cambios sean visibles atómicamente al hacer `COMMIT` o ninguno se aplique en caso de error, sin migrar fuera de BigQuery.',
      examTip:
        'BigQuery soporta transacciones ACID multi-sentencia entre múltiples tablas (de la misma región) para DML (`INSERT`, `UPDATE`, `DELETE`, `MERGE`) y tablas temporales. Los scripts y Stored Procedures NO hacen rollback automático entre sentencias salvo que usen `BEGIN TRANSACTION ... COMMIT TRANSACTION`.',
      distractors: {
        A: 'Migrar tablas analíticas a Cloud Spanner solo para consistencia batch horaria añade gran costo, complejidad operativa y latencia por consultas federadas cuando BigQuery ya soporta transacciones ACID multi-sentencia.',
        B: 'Por defecto, cada sentencia DML dentro de un script o Stored Procedure de BigQuery hace commit de forma independiente. Sin `BEGIN TRANSACTION`, un fallo en la segunda sentencia no revierte la primera.',
        C: 'Detener un DAG de Cloud Composer cuando falla la tarea 2 no deshace el `INSERT` ya confirmado por la tarea 1 en BigQuery; ambas tablas quedan desincronizadas.',
      },
    },
  },

  {
    id: 'exam2-06',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Data Validation Tool', 'BigQuery', 'Teradata Migration', 'Data Quality'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/migration/teradata#validation',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'You are leading the final cutover phase of migrating 2,000 tables (180 TB total) from an on-premises Teradata warehouse to BigQuery. Before decommissioning Teradata, internal audit requires automated, repeatable validation comparing source and target schemas, row counts, column-level numeric aggregates (`SUM`, `MIN`, `MAX`, `AVG`), and primary-key-aligned row hashes on regulated financial tables, with all validation results persisted to BigQuery for Looker Studio sign-off dashboards. Which tool should you use?',
      options: [
        {
          label: 'A',
          text: 'Dataplex Auto Data Quality rules configured directly on the destination BigQuery tables.',
        },
        {
          label: 'B',
          text: 'BigQuery Data Transfer Service with the Teradata connector’s built-in checksum verification flag.',
        },
        {
          label: 'C',
          text: 'Google Cloud Data Validation Tool (DVT) configured with Teradata and BigQuery connections to execute schema, column-aggregate, and row-hash validations and write results to a BigQuery results table.',
        },
        {
          label: 'D',
          text: 'Cloud Data Fusion Wrangler pipelines that pull full tables from Teradata and BigQuery into memory and perform full outer joins.',
        },
      ],
      explanation:
        'Google Cloud’s open-source Data Validation Tool (DVT) is purpose-built for cross-platform data warehouse migration validation (supporting Teradata, Oracle, Netezza, Snowflake, Hive, Redshift, and BigQuery). It pushes down schema checks, column-level aggregate comparisons (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), and primary-key row-level hash comparisons directly to each engine, and writes standardized validation reports straight into BigQuery for audit dashboards and CI/CD pipelines.',
      examTip:
        'Whenever a PDE question asks to validate parity *across two different database engines* during a migration (e.g., Teradata/Oracle/Snowflake vs. BigQuery) using row counts, aggregates, and row hashes, the answer is Google Cloud Data Validation Tool (DVT). Dataplex Auto Data Quality validates rules *within* BigQuery/GCS, not cross-engine parity against on-prem Teradata.',
      distractors: {
        A: 'Dataplex Auto Data Quality evaluates intra-table quality rules (nulls, ranges, uniqueness) on BigQuery or Cloud Storage data; it cannot connect to on-premises Teradata to perform cross-engine reconciliation.',
        B: 'BigQuery Data Transfer Service orchestrates extraction and loading, but it does not provide a comprehensive cross-engine validation suite with column aggregates, row-level hash comparisons, and Looker-ready audit tables.',
        D: 'Pulling 180 TB from both Teradata and BigQuery into Cloud Data Fusion for full outer joins is prohibitively slow, expensive, and unnecessary when DVT pushes down aggregations and hashes directly to both databases.',
      },
    },
    es: {
      question:
        'Lideras la fase final de corte al migrar 2.000 tablas (180 TB en total) desde un almacén Teradata on-premises hacia BigQuery. Antes de desmantelar Teradata, auditoría interna exige una validación automatizada y repetible que compare esquemas origen y destino, conteos de filas, agregaciones numéricas por columna (`SUM`, `MIN`, `MAX`, `AVG`) y hashes por fila alineados por clave primaria en tablas financieras reguladas, persistiendo todos los resultados en BigQuery para paneles de aprobación en Looker Studio. ¿Qué herramienta debes usar?',
      options: [
        {
          label: 'A',
          text: 'Reglas de Dataplex Auto Data Quality configuradas directamente sobre las tablas destino en BigQuery.',
        },
        {
          label: 'B',
          text: 'BigQuery Data Transfer Service con el indicador integrado de verificación por checksum del conector de Teradata.',
        },
        {
          label: 'C',
          text: 'Google Cloud Data Validation Tool (DVT) configurado con conexiones a Teradata y BigQuery para ejecutar validaciones de esquema, agregaciones por columna y hashes por fila, escribiendo los resultados en una tabla de BigQuery.',
        },
        {
          label: 'D',
          text: 'Pipelines de Cloud Data Fusion Wrangler que extraen las tablas completas desde Teradata y BigQuery en memoria para ejecutar full outer joins.',
        },
      ],
      explanation:
        'Google Cloud Data Validation Tool (DVT) es una herramienta open-source diseñada específicamente para validar migraciones entre distintos motores de data warehouse (como Teradata, Oracle, Netezza, Snowflake, Hive y BigQuery). Ejecuta mediante push-down validaciones de esquema, agregaciones por columna (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) y comparaciones de hash por fila directamente en cada motor, y guarda los reportes directamente en BigQuery para paneles de auditoría y CI/CD.',
      examTip:
        'Siempre que una pregunta PDE pida validar paridad *entre dos motores de bases de datos distintos* durante una migración (Teradata/Oracle/Snowflake vs. BigQuery) con conteos, agregados y hashes por fila, la respuesta es Data Validation Tool (DVT). Dataplex Auto Data Quality valida reglas *dentro* de BigQuery/GCS, no contra Teradata on-prem.',
      distractors: {
        A: 'Dataplex Auto Data Quality evalúa reglas de calidad sobre datos ya presentes en BigQuery o Cloud Storage; no se conecta a Teradata on-premises para reconciliación cruzada entre motores.',
        B: 'BigQuery Data Transfer Service orquesta la extracción y carga de datos, pero no ofrece un framework completo de validación cruzada con agregaciones por columna, hashes por fila y tablas de auditoría.',
        D: 'Extraer 180 TB desde Teradata y BigQuery en Cloud Data Fusion para hacer full outer joins es inviable en costo y rendimiento frente al enfoque push-down de DVT.',
      },
    },
  },

  {
    id: 'exam2-07',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Migration Service', 'SQL Translator', 'Teradata', 'Assessment'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/migration-intro',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A retail conglomerate plans to retire its legacy Teradata and Netezza data warehouses and consolidate onto BigQuery. The existing estate includes over 15,000 SQL scripts, BTEQ workflows, macros, and stored procedures accumulated over 15 years. Leadership needs an automated inventory of workload complexity and projected BigQuery consumption first, followed by bulk automated conversion of the legacy SQL dialect into idiomatic GoogleSQL with custom schema-name remapping. Which Google Cloud service combination should you use?',
      options: [
        {
          label: 'A',
          text: 'Use BigQuery Migration Assessment to analyze metadata and query logs for sizing and complexity, then run the BigQuery Migration Service Batch SQL Translator with a YAML object name mapping configuration stored in Cloud Storage.',
        },
        {
          label: 'B',
          text: 'Export all 15,000 scripts into Dataform repositories and use Dataform’s built-in dialect transpiler to convert Teradata BTEQ and Netezza stored procedures into BigQuery SQLX.',
        },
        {
          label: 'C',
          text: 'Use Database Migration Service (DMS) continuous migration jobs to automatically convert Teradata BTEQ scripts and Netezza stored procedures into BigQuery stored procedures.',
        },
        {
          label: 'D',
          text: 'Load all legacy scripts into Cloud Storage and run a Dataproc Spark job with custom regular expressions to translate Teradata and Netezza syntax into GoogleSQL.',
        },
      ],
      explanation:
        'BigQuery Migration Service provides an end-to-end suite purpose-built for legacy enterprise data warehouse migrations. BigQuery Migration Assessment inspects source system metadata and query logs to produce workload complexity, sizing, and cost reports. Then, the Batch SQL Translator bulk-converts thousands of Teradata (including BTEQ/FastLoad/stored procedures), Netezza, Snowflake, Redshift, or Oracle SQL files in Cloud Storage into GoogleSQL, supporting YAML configuration files for object-name mapping and custom translation rules.',
      examTip:
        'Distinguish **BigQuery Migration Service** (EDW migrations: Assessment + Batch/Interactive SQL Translator for Teradata, Netezza, Snowflake, Redshift, Hive) from **Database Migration Service (DMS)** (OLTP relational migrations to Cloud SQL, AlloyDB, and Spanner).',
      distractors: {
        B: 'Dataform orchestrates SQLX transformations written in GoogleSQL within BigQuery; it does not include a dialect transpiler for Teradata BTEQ or Netezza stored procedures.',
        C: 'Database Migration Service (DMS) migrates operational relational databases (Oracle, PostgreSQL, MySQL, SQL Server) to Cloud SQL or AlloyDB, not enterprise data warehouse scripts to BigQuery.',
        D: 'Building regex-based SQL translators on Dataproc is notoriously fragile for complex procedural dialects like BTEQ and NZPLSQL and reinvents a free, managed Google Cloud service.',
      },
    },
    es: {
      question:
        'Un conglomerado minorista planea retirar sus data warehouses heredados de Teradata y Netezza para consolidarlos en BigQuery. El entorno actual incluye más de 15.000 scripts SQL, flujos BTEQ, macros y procedimientos almacenados acumulados durante 15 años. La dirección necesita primero un inventario automatizado de complejidad y consumo estimado en BigQuery, seguido de la conversión masiva automatizada del dialecto heredado a GoogleSQL idiomático con remapeo personalizado de nombres de esquemas. ¿Qué combinación de servicios de Google Cloud debes usar?',
      options: [
        {
          label: 'A',
          text: 'Usar BigQuery Migration Assessment para analizar metadatos y logs de consultas para dimensionamiento y complejidad, y luego ejecutar BigQuery Migration Service Batch SQL Translator con una configuración YAML de mapeo de nombres de objetos en Cloud Storage.',
        },
        {
          label: 'B',
          text: 'Exportar los 15.000 scripts a repositorios de Dataform y usar el transpilador integrado de dialectos de Dataform para convertir Teradata BTEQ y procedimientos de Netezza a SQLX de BigQuery.',
        },
        {
          label: 'C',
          text: 'Usar jobs continuos de Database Migration Service (DMS) para convertir automáticamente scripts BTEQ de Teradata y procedimientos de Netezza en stored procedures de BigQuery.',
        },
        {
          label: 'D',
          text: 'Cargar todos los scripts heredados en Cloud Storage y ejecutar un job de Dataproc Spark con expresiones regulares personalizadas para traducir sintaxis de Teradata y Netezza a GoogleSQL.',
        },
      ],
      explanation:
        'BigQuery Migration Service ofrece una suite integral diseñada para migraciones de data warehouses empresariales. BigQuery Migration Assessment analiza metadatos y logs del sistema origen para estimar complejidad, dimensionamiento y costos. A continuación, Batch SQL Translator convierte masivamente miles de archivos de Teradata (incluyendo BTEQ y stored procedures), Netezza, Snowflake o Redshift almacenados en Cloud Storage hacia GoogleSQL, admitiendo archivos YAML para mapeo de nombres de objetos y reglas personalizadas.',
      examTip:
        'Diferencia claramente **BigQuery Migration Service** (migraciones EDW: Assessment + Batch/Interactive SQL Translator para Teradata, Netezza, Snowflake, Redshift, Hive) de **Database Migration Service (DMS)** (migraciones OLTP relacionales hacia Cloud SQL y AlloyDB).',
      distractors: {
        B: 'Dataform orquesta transformaciones SQLX escritas en GoogleSQL dentro de BigQuery; no incluye un transpilador de dialectos para Teradata BTEQ ni Netezza.',
        C: 'Database Migration Service (DMS) migra bases de datos relacionales operacionales (Oracle, PostgreSQL, MySQL, SQL Server) hacia Cloud SQL o AlloyDB, no scripts de data warehouses hacia BigQuery.',
        D: 'Construir traductores SQL con expresiones regulares en Dataproc es sumamente frágil para dialectos procedimentales como BTEQ y reinventa un servicio gestionado gratuito de Google Cloud.',
      },
    },
  },

  {
    id: 'exam2-08',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigLake', 'Apache Iceberg', 'Lakehouse', 'Open Table Formats'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/iceberg-tables',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A media company is designing a Bronze/Silver/Gold medallion lakehouse on Google Cloud. Data engineers use Spark on Dataproc for Bronze-to-Silver ingestion, BI analysts query Gold tables in BigQuery, and an external partner analytics team runs Trino clusters that must read the exact same Silver and Gold tables with ACID snapshot isolation, schema evolution, and zero duplicated copies of the underlying Parquet files. Column-level security must also be enforced consistently from BigQuery. Which storage architecture should you choose?',
      options: [
        {
          label: 'A',
          text: 'Store all Bronze, Silver, and Gold tiers in BigQuery native storage and export nightly Parquet snapshots to Cloud Storage for Spark and Trino.',
        },
        {
          label: 'B',
          text: 'Store the Silver and Gold tiers as BigLake tables for Apache Iceberg on Cloud Storage backed by BigLake Metastore, storing open Parquet files with Iceberg metadata accessible from BigQuery, Spark on Dataproc, and Trino.',
        },
        {
          label: 'C',
          text: 'Create standard Hive-partitioned BigQuery External Tables over raw Parquet files in Cloud Storage without an open table format catalog.',
        },
        {
          label: 'D',
          text: 'Deploy HDFS on a persistent Dataproc cluster to host Hive ACID tables and connect BigQuery to the cluster via a Cloud Composer synchronization pipeline.',
        },
      ],
      explanation:
        'BigLake tables for Apache Iceberg (BigLake Managed Tables / Iceberg on Cloud Storage with BigLake Metastore) store open Parquet data files and Apache Iceberg metadata in your own Cloud Storage buckets. This enables BigQuery to perform native ACID DML, automatic storage optimization, and fine-grained governance (row/column security via BigLake), while open-source engines like Apache Spark on Dataproc and Trino read and write the exact same Iceberg tables via standard catalog APIs—with full ACID snapshot isolation, schema evolution, and zero data duplication.',
      examTip:
        'When a question demands multi-engine interoperability (BigQuery + Spark + Trino/Flink) over a single copy of data in Cloud Storage with ACID transactions and schema evolution, choose **BigLake + Apache Iceberg** (and BigLake Metastore). Standard external tables over raw Parquet lack ACID transactions and concurrent multi-engine mutation safety.',
      distractors: {
        A: 'Exporting nightly Parquet snapshots creates duplicate copies of the data, introduces up to 24 hours of staleness for Spark/Trino, and increases storage and egress/export management overhead.',
        C: 'Standard BigQuery External Tables over raw Hive-partitioned Parquet files do not provide ACID snapshot isolation, safe concurrent updates/deletes, or Iceberg schema evolution across engines, nor do they enforce BigLake column-level security.',
        D: 'Running persistent HDFS on Dataproc couples compute and storage, increases operational costs, and prevents direct serverless access from BigQuery and Trino.',
      },
    },
    es: {
      question:
        'Una empresa de medios está diseñando un lakehouse con arquitectura medallion (Bronze/Silver/Gold) en Google Cloud. Los ingenieros de datos usan Spark en Dataproc para la ingesta de Bronze a Silver, los analistas de BI consultan las tablas Gold en BigQuery y un equipo externo ejecuta clústeres de Trino que deben leer exactamente las mismas tablas Silver y Gold con aislamiento ACID por snapshot, evolución de esquemas y cero copias duplicadas de los archivos Parquet subyacentes. Además, debe aplicarse seguridad a nivel de columna de forma consistente desde BigQuery. ¿Qué arquitectura de almacenamiento debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Almacenar todas las capas Bronze, Silver y Gold en almacenamiento nativo de BigQuery y exportar snapshots Parquet nocturnos a Cloud Storage para Spark y Trino.',
        },
        {
          label: 'B',
          text: 'Almacenar las capas Silver y Gold como tablas BigLake para Apache Iceberg en Cloud Storage respaldadas por BigLake Metastore, guardando archivos Parquet abiertos con metadatos Iceberg accesibles desde BigQuery, Spark en Dataproc y Trino.',
        },
        {
          label: 'C',
          text: 'Crear BigQuery External Tables estándar con particionado Hive sobre archivos Parquet en crudo en Cloud Storage sin un catálogo de formato de tabla abierto.',
        },
        {
          label: 'D',
          text: 'Desplegar HDFS en un clúster persistente de Dataproc para alojar tablas Hive ACID y conectar BigQuery al clúster mediante un pipeline de sincronización en Cloud Composer.',
        },
      ],
      explanation:
        'Las tablas BigLake para Apache Iceberg en Cloud Storage (respaldadas por BigLake Metastore) guardan archivos Parquet abiertos y metadatos de Apache Iceberg en tus propios buckets de Cloud Storage. Esto permite que BigQuery ejecute DML ACID nativo, optimización automática de almacenamiento y gobernanza granular (seguridad por fila/columna vía BigLake), mientras motores abiertos como Apache Spark en Dataproc y Trino acceden a las mismas tablas Iceberg mediante APIs estándar del catálogo—con aislamiento ACID por snapshot, evolución de esquemas y sin duplicar datos.',
      examTip:
        'Cuando una pregunta exija interoperabilidad multimotor (BigQuery + Spark + Trino/Flink) sobre una sola copia en Cloud Storage con transacciones ACID y evolución de esquemas, elige **BigLake + Apache Iceberg** (con BigLake Metastore). Las tablas externas estándar sobre Parquet carecen de transacciones ACID.',
      distractors: {
        A: 'Exportar snapshots nocturnos en Parquet duplica los datos, introduce hasta 24 horas de desfase para Spark y Trino e incrementa los costos de almacenamiento y mantenimiento.',
        C: 'Las BigQuery External Tables estándar sobre Parquet particionado estilo Hive no ofrecen aislamiento ACID por snapshot, actualizaciones concurrentes seguras ni evolución de esquemas tipo Iceberg, ni aplican seguridad de columna de BigLake.',
        D: 'Mantener HDFS persistente en Dataproc acopla cómputo y almacenamiento, eleva costos operativos e impide el acceso serverless directo desde BigQuery y Trino.',
      },
    },
  },

  {
    id: 'exam2-09',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Cassandra Migration', 'Dataflow', 'Zero Downtime'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigtable/docs/cassandra-client',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'An ad-tech company operates a 40 TB on-premises Apache Cassandra cluster serving 150,000 reads and writes per second at sub-10 ms P99 latency. The team wants to migrate to Cloud Bigtable to eliminate Cassandra compaction tuning and node maintenance, while achieving near-zero downtime and avoiding a full rewrite of dozens of Java microservices that currently use CQL and the DataStax Cassandra driver. What is the recommended migration strategy?',
      options: [
        {
          label: 'A',
          text: 'Use Database Migration Service (DMS) to establish continuous replication from Apache Cassandra to Cloud Bigtable and switch DNS endpoints once caught up.',
        },
        {
          label: 'B',
          text: 'Export Cassandra SSTables to Cloud Storage using `nodetool snapshot`, load them into Cloud Spanner using Dataflow, and rewrite the microservices to use the Spanner JDBC driver.',
        },
        {
          label: 'C',
          text: 'Rewrite all Java microservices to use the native Cloud Bigtable HBase client, take a 12-hour maintenance window, and bulk-copy the 40 TB dataset with `cbt import`.',
        },
        {
          label: 'D',
          text: 'Adopt the Cloud Bigtable Cassandra-compatible client (`cassandra-bigtable-java-client`) or proxy so existing CQL applications work with minimal code changes, implement dual-writes with shadow read validation, and backfill historical 40 TB data using the Dataflow Cassandra-to-Bigtable template.',
        },
      ],
      explanation:
        'Cloud Bigtable provides an official Cassandra-compatible Java client (`cassandra-bigtable-java-client` / Cassandra-to-Bigtable adapter) that translates CQL operations from existing Cassandra drivers to Bigtable with minimal or zero application logic rewrites. For a 40 TB near-zero-downtime migration, you enable dual-writes from the application (or CDC proxy) to both Cassandra and Bigtable, run the Dataflow Cassandra-to-Bigtable template to bulk-backfill historical data without overwriting newer timestamps, verify parity with shadow reads, and then cut over traffic cleanly.',
      examTip:
        'Remember the three pillars of a zero-downtime 40 TB Cassandra-to-Bigtable migration: (1) Bigtable’s **Cassandra-compatible client** to avoid app rewrites, (2) **Dataflow Cassandra-to-Bigtable template** for scalable historical backfill, and (3) **dual-write + shadow read validation** before cutover.',
      distractors: {
        A: 'Database Migration Service (DMS) supports relational databases (MySQL, PostgreSQL, SQL Server, Oracle), not Apache Cassandra or Cloud Bigtable.',
        B: 'Cloud Spanner is a relational SQL database rather than a wide-column NoSQL store, and rewriting all microservices to JDBC directly violates the minimal-rewrite requirement.',
        C: 'Rewriting dozens of microservices to the HBase client and taking a 12-hour outage violates both the minimal-rewrite and near-zero-downtime requirements, and `cbt import` is unsuitable for 40 TB live migrations.',
      },
    },
    es: {
      question:
        'Una empresa de ad-tech opera un clúster Apache Cassandra on-premises de 40 TB que atiende 150.000 lecturas y escrituras por segundo con latencia P99 inferior a 10 ms. El equipo quiere migrar a Cloud Bigtable para eliminar el ajuste de compactaciones y el mantenimiento de nodos de Cassandra, logrando casi cero tiempo de inactividad y evitando reescribir docenas de microservicios Java que actualmente usan CQL y el driver DataStax de Cassandra. ¿Cuál es la estrategia de migración recomendada?',
      options: [
        {
          label: 'A',
          text: 'Usar Database Migration Service (DMS) para establecer replicación continua desde Apache Cassandra hacia Cloud Bigtable y cambiar los endpoints DNS al sincronizarse.',
        },
        {
          label: 'B',
          text: 'Exportar SSTables de Cassandra a Cloud Storage con `nodetool snapshot`, cargarlas en Cloud Spanner con Dataflow y reescribir los microservicios para usar el driver JDBC de Spanner.',
        },
        {
          label: 'C',
          text: 'Reescribir todos los microservicios Java para usar el cliente nativo HBase de Cloud Bigtable, abrir una ventana de mantenimiento de 12 horas y copiar los 40 TB con `cbt import`.',
        },
        {
          label: 'D',
          text: 'Adoptar el cliente compatible con Cassandra de Cloud Bigtable (`cassandra-bigtable-java-client`) o proxy para que las aplicaciones CQL funcionen con cambios mínimos, implementar escrituras duales con validación por lecturas en sombra y rellenar los 40 TB históricos con la plantilla Dataflow Cassandra-to-Bigtable.',
        },
      ],
      explanation:
        'Cloud Bigtable ofrece un cliente Java oficial compatible con Cassandra (`cassandra-bigtable-java-client` / adaptador Cassandra-Bigtable) que traduce operaciones CQL de los drivers de Cassandra a Bigtable con cambios mínimos o nulos en la lógica de negocio. Para migrar 40 TB con casi cero inactividad, se activan escrituras duales (dual-writes) hacia Cassandra y Bigtable, se ejecuta la plantilla de Dataflow Cassandra-to-Bigtable para cargar el histórico respetando timestamps, se valida la paridad con lecturas en sombra y finalmente se conmuta el tráfico.',
      examTip:
        'Recuerda los tres pilares de una migración sin caída de Cassandra a Bigtable: (1) **cliente compatible con Cassandra** de Bigtable para evitar reescrituras, (2) **plantilla Dataflow Cassandra-to-Bigtable** para el backfill masivo y (3) **dual-write + validación en sombra** antes del corte.',
      distractors: {
        A: 'Database Migration Service (DMS) soporta bases de datos relacionales (MySQL, PostgreSQL, SQL Server, Oracle), no Apache Cassandra ni Cloud Bigtable.',
        B: 'Cloud Spanner es una base relacional SQL en vez de un almacén NoSQL de columnas anchas, y reescribir todos los microservicios a JDBC incumple el requisito de evitar reescrituras.',
        C: 'Reescribir decenas de microservicios al cliente HBase y asumir una caída de 12 horas incumple tanto el requisito de cero reescritura como el de alta disponibilidad, y `cbt import` no escala para 40 TB en vivo.',
      },
    },
  },

  {
    id: 'exam2-10',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dedicated Interconnect', 'Datastream', 'Private Connectivity', 'Oracle RAC'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/datastream/docs/network-connectivity-options',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A telecommunications carrier must continuously replicate 5 Gbps of change-data-capture (CDC) redo logs from an on-premises Oracle RAC database in its colocation facility into Google Cloud using Datastream for BigQuery. Corporate security mandates that database traffic must never traverse the public internet, and operations requires predictable low latency backed by an enterprise SLA without relying on a third-party service provider’s shared network. Which network connectivity architecture should you implement?',
      options: [
        {
          label: 'A',
          text: 'Configure Datastream IP allowlisting over the public internet secured with an SSH bastion tunnel hosted on Compute Engine.',
        },
        {
          label: 'B',
          text: 'Deploy an HA Cloud VPN with two tunnels over the public internet and configure Datastream Private Connectivity across the VPN.',
        },
        {
          label: 'C',
          text: 'Provision redundant 10 Gbps Dedicated Interconnect links between the colocation facility and Google Cloud, paired with a Datastream Private Connectivity configuration (Private IP / Private Service Connect routing) into your VPC.',
        },
        {
          label: 'D',
          text: 'Use Storage Transfer Service agents with Transfer Appliance shipments every evening to move Oracle redo log archives into Cloud Storage for Datastream ingestion.',
        },
      ],
      explanation:
        'Continuous 5 Gbps CDC replication with strict private routing (zero public internet traversal), predictable low latency, an enterprise SLA, and no third-party carrier hop directly maps to **Dedicated Interconnect** (available in 10 Gbps or 100 Gbps links, provisioned in redundant pairs for 99.9% or 99.99% SLA). Pairing Dedicated Interconnect with a **Datastream Private Connectivity** configuration ensures Datastream reaches the on-premises Oracle RAC database exclusively over private RFC 1918 IP routes through your VPC.',
      examTip:
        'Hybrid networking decision rule for PDE: < 3 Gbps bursty/cost-sensitive over internet = HA Cloud VPN; private link via carrier / < 10 Gbps or no direct Google PoP presence = Partner Interconnect; private ≥ 5–10 Gbps direct from colo with lowest latency and no third-party carrier = **Dedicated Interconnect**.',
      distractors: {
        A: 'IP allowlisting and SSH bastion tunnels traverse the public internet, violating the security mandate and introducing a single-VM bottleneck for 5 Gbps continuous traffic.',
        B: 'HA Cloud VPN traverses the public internet (violating the private-only mandate), offers unpredictable internet latency, and a single tunnel maxes out around 3 Gbps.',
        D: 'Transfer Appliance is for one-time offline bulk migrations (hundreds of TB/PB), not continuous real-time CDC streaming.',
      },
    },
    es: {
      question:
        'Una operadora de telecomunicaciones debe replicar continuamente 5 Gbps de logs redo de captura de datos de cambio (CDC) desde una base de datos Oracle RAC on-premises en su centro de colocation hacia Google Cloud usando Datastream para BigQuery. Seguridad corporativa prohíbe que el tráfico de base de datos atraviese internet público, y operaciones exige baja latencia predecible con SLA empresarial sin depender de la red compartida de un proveedor tercero. ¿Qué arquitectura de conectividad de red debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Configurar IP allowlisting en Datastream sobre internet público asegurado mediante un túnel SSH bastión alojado en Compute Engine.',
        },
        {
          label: 'B',
          text: 'Desplegar una HA Cloud VPN con dos túneles sobre internet público y configurar Datastream Private Connectivity a través de la VPN.',
        },
        {
          label: 'C',
          text: 'Aprovisionar enlaces redundantes de Dedicated Interconnect de 10 Gbps entre el centro de colocation y Google Cloud, combinados con una configuración de Datastream Private Connectivity (enrutamiento Private IP / Private Service Connect) hacia tu VPC.',
        },
        {
          label: 'D',
          text: 'Usar agentes de Storage Transfer Service con envíos nocturnos de Transfer Appliance para trasladar archivos de redo logs de Oracle a Cloud Storage para su ingesta con Datastream.',
        },
      ],
      explanation:
        'Una replicación CDC continua de 5 Gbps con enrutamiento estrictamente privado (sin atravesar internet público), baja latencia predecible, SLA empresarial y sin intermediario de red tercero corresponde directamente a **Dedicated Interconnect** (disponible en enlaces de 10 Gbps o 100 Gbps, aprovisionados en pares redundantes para SLA de 99,9% o 99,99%). Combinarlo con **Datastream Private Connectivity** garantiza que Datastream se comunique con Oracle RAC on-premises exclusivamente por rutas IP privadas a través de tu VPC.',
      examTip:
        'Regla de redes híbridas para PDE: < 3 Gbps sobre internet y bajo costo = HA Cloud VPN; enlace privado vía carrier / < 10 Gbps sin presencia directa en PoP de Google = Partner Interconnect; enlace privado ≥ 5–10 Gbps directo desde colocation con mínima latencia y sin carrier tercero = **Dedicated Interconnect**.',
      distractors: {
        A: 'IP allowlisting y túneles SSH atraviesan internet público, incumpliendo el mandato de seguridad y creando un cuello de botella en una VM para 5 Gbps continuos.',
        B: 'HA Cloud VPN viaja sobre internet público (incumpliendo el mandato de tráfico privado), sufre latencia variable de internet y cada túnel se limita a ~3 Gbps.',
        D: 'Transfer Appliance sirve para migraciones offline masivas puntuales (cientos de TB o PB), no para replicación CDC continua en tiempo real.',
      },
    },
  },

  {
    id: 'exam2-11',
    examId: 'mock-2',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'AEAD Encryption', 'Crypto-Shredding', 'GDPR'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/aead-encryption-concepts',
    codeSnippet: `-- 1. Store one AEAD keyset per customer in a dedicated keyset table
INSERT INTO privacy.customer_keysets (customer_id, keyset)
VALUES ('cust_88421', KEYS.NEW_KEYSET('AEAD_AES_GCM_256'));

-- 2. Encrypt PII columns when writing to petabyte-scale historical tables
INSERT INTO analytics.orders_history (order_id, customer_id, encrypted_email, order_total)
SELECT o.order_id, o.customer_id,
       AEAD.ENCRYPT(k.keyset, o.email, CAST(o.customer_id AS BYTES)),
       o.order_total
FROM staging.orders o
JOIN privacy.customer_keysets k USING (customer_id);

-- 3. Execute GDPR Right to be Forgotten (RTBF) instantaneously
DELETE FROM privacy.customer_keysets WHERE customer_id = 'cust_88421';`,
    correctAnswers: ['A'],
    en: {
      question:
        'A European e-commerce platform retains 4 PB of immutable, append-only customer transaction history across hundreds of partitioned BigQuery tables and historical table snapshots for 7-year financial compliance. Under GDPR Article 17 ("Right to be Forgotten"), the platform receives thousands of erasure requests per week and must render a requesting user’s PII permanently irrecoverable within 24 hours without running prohibitively expensive petabyte-scale `DELETE` or `UPDATE` scans or invalidating archived financial totals. Which design should you implement?',
      options: [
        {
          label: 'A',
          text: 'Implement crypto-shredding using BigQuery AEAD encryption (`AEAD.ENCRYPT` / `AEAD.DECRYPT_STRING`) with a unique keyset per `customer_id` stored in a separate keyset table (optionally KMS-wrapped), so deleting the user’s row in the keyset table permanently renders their historical PII unreadable across all tables and snapshots.',
        },
        {
          label: 'B',
          text: 'Encrypt all BigQuery datasets using a single Customer-Managed Encryption Key (CMEK) in Cloud KMS and rotate the key version every 24 hours when GDPR requests arrive.',
        },
        {
          label: 'C',
          text: 'Create a BigQuery Row-Level Access Policy that filters out `customer_id` values listed in a GDPR opt-out table so analysts can no longer query erased users.',
        },
        {
          label: 'D',
          text: 'Schedule a nightly Dataform incremental workflow that executes `UPDATE ... SET email = NULL` across every partitioned historical table and re-creates all table snapshots.',
        },
      ],
      explanation:
        'Crypto-shredding with BigQuery AEAD encryption solves GDPR Right to be Forgotten at petabyte scale without rewriting historical tables or immutable snapshots. Each `customer_id` receives its own unique AEAD keyset (which can itself be wrapped with Cloud KMS via `KEYS.NEW_WRAPPED_KEYSET`) stored in a small `customer_keysets` table. All PII columns in historical tables are encrypted using that customer’s keyset while non-PII financial metrics remain queryable in plaintext. Deleting the single row for that `customer_id` from `customer_keysets` immediately and permanently renders all of that customer’s historical PII—even inside immutable snapshots—cryptographically irrecoverable.',
      examTip:
        'On the PDE exam, **GDPR Right to be Forgotten (RTBF) across petabytes or immutable backups/snapshots without expensive `DELETE` rewrites** = **Crypto-shredding with BigQuery AEAD encryption** (`AEAD.ENCRYPT` / `AEAD.DECRYPT_STRING` + per-user keyset table). Note that CMEK is per-table/dataset, NOT per-user!',
      distractors: {
        B: 'CMEK encrypts entire tables or datasets with a shared key, not individual customers. Rotating a CMEK key version does not destroy old versions (which remain decryptable), and destroying a shared key would wipe out all 4 PB of every customer’s data.',
        C: 'Row-Level Access Policies only hide rows from query results; the plaintext PII still physically exists in storage and snapshots, failing GDPR erasure compliance, and it hides non-PII financial totals needed for 7-year accounting.',
        D: 'Running nightly `UPDATE` DML across 4 PB of historical partitions and recreating immutable snapshots is prohibitively slow, costly, and destroys the immutability of financial audit snapshots.',
      },
    },
    es: {
      question:
        'Una plataforma europea de comercio electrónico conserva 4 PB de historial inmutable de transacciones de clientes en cientos de tablas particionadas de BigQuery y snapshots históricos durante 7 años por cumplimiento financiero. Bajo el Artículo 17 del GDPR ("Derecho al Olvido"), recibe miles de solicitudes de borrado semanales y debe volver irrecuperable de forma permanente la PII del usuario solicitante en menos de 24 horas sin ejecutar costosos escaneos `DELETE`/`UPDATE` a escala petabyte ni invalidar los totales financieros archivados. ¿Qué diseño debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Implementar crypto-shredding usando cifrado AEAD de BigQuery (`AEAD.ENCRYPT` / `AEAD.DECRYPT_STRING`) con un keyset único por `customer_id` guardado en una tabla separada de keysets (opcionalmente envuelto con KMS), de modo que eliminar la fila del usuario en la tabla de keysets vuelva su PII histórica permanentemente ilegible en todas las tablas y snapshots.',
        },
        {
          label: 'B',
          text: 'Cifrar todos los datasets de BigQuery usando una única Customer-Managed Encryption Key (CMEK) en Cloud KMS y rotar la versión de la clave cada 24 horas cuando lleguen solicitudes GDPR.',
        },
        {
          label: 'C',
          text: 'Crear una Row-Level Access Policy en BigQuery que filtre los `customer_id` listados en una tabla de exclusión GDPR para que los analistas ya no puedan consultar usuarios borrados.',
        },
        {
          label: 'D',
          text: 'Programar un flujo incremental nocturno en Dataform que ejecute `UPDATE ... SET email = NULL` en todas las tablas históricas particionadas y vuelva a crear todos los snapshots.',
        },
      ],
      explanation:
        'El crypto-shredding con cifrado AEAD de BigQuery resuelve el Derecho al Olvido (GDPR RTBF) a escala petabyte sin reescribir tablas históricas ni snapshots inmutables. Cada `customer_id` obtiene su propio keyset AEAD único (que puede envolverse con Cloud KMS mediante `KEYS.NEW_WRAPPED_KEYSET`) en una tabla pequeña `customer_keysets`. Las columnas PII se cifran con ese keyset mientras las métricas financieras no sensibles siguen consultables. Al borrar la única fila del usuario en `customer_keysets`, toda su PII histórica—incluso en snapshots inmutables—queda criptográficamente irrecuperable al instante.',
      examTip:
        'En el examen PDE, **GDPR Derecho al Olvido en petabytes o snapshots inmutables sin reescribir tablas con `DELETE`** = **Crypto-shredding con BigQuery AEAD** (`AEAD.ENCRYPT` / `AEAD.DECRYPT_STRING` + tabla de keysets por usuario). Recuerda que CMEK es por tabla/dataset, NO por usuario.',
      distractors: {
        B: 'CMEK cifra tablas o datasets completos con una clave compartida, no usuarios individuales. Rotar una clave CMEK no destruye versiones antiguas y destruir la clave compartida inutilizaría los 4 PB de todos los clientes.',
        C: 'Las Row-Level Access Policies solo ocultan filas en consultas; la PII sigue almacenada en texto plano incumpliendo el borrado GDPR y además oculta los totales financieros requeridos por contabilidad.',
        D: 'Ejecutar `UPDATE` nocturnos sobre 4 PB de particiones históricas y recrear snapshots inmutables es sumamente lento, costoso y rompe la inmutabilidad de los archivos de auditoría.',
      },
    },
  },

  // ============================================================================
  // DOMAIN 2: Ingesting and Processing the Data (exam2-12 through exam2-24)
  // ============================================================================
  {
    id: 'exam2-12',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Managed Service for Apache Kafka', 'Pub/Sub', 'Streaming Migration', 'Log Compaction'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/managed-service-for-apache-kafka/docs/overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A fintech enterprise is migrating 40 latency-sensitive payment microservices from an on-premises self-managed Apache Kafka cluster to Google Cloud. The microservices rely heavily on Kafka Streams stateful topologies, manual consumer group offset commits, and Kafka log compaction (`cleanup.policy=compact`) to maintain latest-state lookup tables. Leadership requires a fully managed Google Cloud service that eliminates broker ZooKeeper/KRaft operations while requiring minimal application refactoring. Which service should you choose?',
      options: [
        {
          label: 'A',
          text: 'Cloud Pub/Sub with ordering keys enabled and a 31-day topic message retention policy.',
        },
        {
          label: 'B',
          text: 'Google Cloud Managed Service for Apache Kafka integrated with your VPC via Private Service Connect.',
        },
        {
          label: 'C',
          text: 'Pub/Sub Lite zonal topics using the Kafka-to-Pub/Sub Lite shim library.',
        },
        {
          label: 'D',
          text: 'Eventarc with Cloud Storage triggers forwarding JSON payloads to Cloud Run microservices.',
        },
      ],
      explanation:
        'Google Cloud Managed Service for Apache Kafka provides a fully managed, Kafka-protocol-compatible streaming platform that natively supports Kafka Streams, consumer group offset management, partition semantics, and log compaction (`cleanup.policy=compact`). Existing Kafka clients connect with minimal configuration changes (bootstrap server + IAM/mTLS auth) while Google Cloud manages broker provisioning, patching, replication, and scaling.',
      examTip:
        'Choose **Cloud Pub/Sub** for greenfield, globally scalable serverless messaging and GCP-native integrations. Choose **Google Cloud Managed Service for Apache Kafka** when migrating existing workloads tightly coupled to Kafka APIs, Kafka Streams, consumer offsets, or log compaction (note: Pub/Sub Lite is deprecated in favor of Managed Service for Apache Kafka).',
      distractors: {
        A: 'Cloud Pub/Sub does not support the Kafka wire protocol, Kafka Streams topologies, manual partition offset management, or key-based log compaction, which would force a massive rewrite of all 40 microservices.',
        C: 'Pub/Sub Lite is deprecated/retiring on Google Cloud, lacks native Kafka log compaction and full Kafka Streams compatibility, and requires manual partition capacity management.',
        D: 'Eventarc is an event-routing service for CloudEvents and GCP audit/service triggers, not a high-throughput compacted Kafka broker replacement.',
      },
    },
    es: {
      question:
        'Una empresa fintech está migrando 40 microservicios de pagos sensibles a la latencia desde un clúster Apache Kafka autogestionado on-premises hacia Google Cloud. Los microservicios dependen estrechamente de topologías con estado en Kafka Streams, commits manuales de offsets de grupos de consumidores y compactación de logs de Kafka (`cleanup.policy=compact`) para mantener tablas de estado más reciente. La dirección exige un servicio totalmente gestionado en Google Cloud que elimine la operación de brokers y KRaft/ZooKeeper con una refactorización mínima de las aplicaciones. ¿Qué servicio debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Cloud Pub/Sub con ordering keys habilitadas y una política de retención de mensajes en el tópico de 31 días.',
        },
        {
          label: 'B',
          text: 'Google Cloud Managed Service for Apache Kafka integrado con tu VPC mediante Private Service Connect.',
        },
        {
          label: 'C',
          text: 'Tópicos zonales de Pub/Sub Lite usando la librería shim Kafka-to-Pub/Sub Lite.',
        },
        {
          label: 'D',
          text: 'Eventarc con disparadores de Cloud Storage reenviando cargas JSON a microservicios en Cloud Run.',
        },
      ],
      explanation:
        'Google Cloud Managed Service for Apache Kafka ofrece una plataforma de streaming totalmente gestionada y 100% compatible con el protocolo de Apache Kafka, admitiendo de forma nativa Kafka Streams, gestión de offsets de consumer groups, semántica de particiones y compactación de logs (`cleanup.policy=compact`). Los microservicios se conectan con cambios mínimos de configuración mientras Google Cloud gestiona brokers, parches, replicación y escalado.',
      examTip:
        'Elige **Cloud Pub/Sub** para arquitecturas nuevas serverless de escala global e integración nativa con GCP. Elige **Google Cloud Managed Service for Apache Kafka** al migrar cargas acopladas a APIs de Kafka, Kafka Streams, offsets o log compaction (recuerda que Pub/Sub Lite está en proceso de retiro en favor de Managed Service for Apache Kafka).',
      distractors: {
        A: 'Cloud Pub/Sub no soporta el protocolo nativo de Kafka, topologías Kafka Streams, control manual de offsets por partición ni compactación de logs por clave, obligando a reescribir los 40 microservicios.',
        C: 'Pub/Sub Lite está deprecado en Google Cloud, no ofrece compactación de logs nativa de Kafka ni compatibilidad completa con Kafka Streams, y requiere gestión manual de capacidad.',
        D: 'Eventarc es un servicio de enrutamiento de eventos CloudEvents y disparadores de GCP, no un sustituto de brokers Kafka con log compaction.',
      },
    },
  },

  {
    id: 'exam2-13',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.1',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Single Message Transforms', 'BigQuery Subscription', 'Serverless'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/smts/smts-overview',
    codeSnippet: `// Pub/Sub Single Message Transform (JavaScript UDF)
function flattenAndFilter(message, metadata) {
  const payload = JSON.parse(message.data);
  if (payload.event_type === "HEARTBEAT") {
    return null; // Drop noise inline before BigQuery ingestion
  }
  const flat = {
    device_id: payload.meta.device_id,
    region: payload.meta.region,
    celsius: payload.readings.temp_c,
    event_ts: payload.timestamp
  };
  message.data = JSON.stringify(flat);
  return message;
}`,
    correctAnswers: ['D'],
    en: {
      question:
        'An IoT fleet publishes 50,000 nested JSON telemetry events per second to a Cloud Pub/Sub topic. Before landing into a flat BigQuery destination table, you only need to perform two lightweight stateless operations per message: drop `HEARTBEAT` messages and flatten three nested JSON fields (`meta.device_id`, `meta.region`, `readings.temp_c`) to match the BigQuery table schema. Currently, a streaming Dataflow job handles this trivial formatting and accounts for 80% of your pipeline cost. How can you eliminate Dataflow while keeping latency under one second?',
      options: [
        {
          label: 'A',
          text: 'Attach a Pub/Sub Cloud Storage subscription to write raw JSON files every minute and schedule a BigQuery recurring query to parse and delete heartbeat rows.',
        },
        {
          label: 'B',
          text: 'Configure a Pub/Sub Push subscription pointing to a Cloud Run service that transforms each JSON payload and inserts rows via BigQuery legacy `tabledata.insertAll`.',
        },
        {
          label: 'C',
          text: 'Use a Pub/Sub BigQuery subscription with `write_metadata=true` and run a BigQuery Materialized View over the raw JSON `data` string to filter heartbeats.',
        },
        {
          label: 'D',
          text: 'Attach a Pub/Sub Single Message Transform (SMT) with a JavaScript UDF to filter out `HEARTBEAT` events and flatten the JSON fields inline, delivering directly to BigQuery via a Pub/Sub BigQuery subscription with `use_table_schema=true`.',
        },
      ],
      explanation:
        'Pub/Sub Single Message Transforms (SMTs) let you execute lightweight, stateless per-message transformations—such as JavaScript UDFs—directly inside Pub/Sub before delivery. Returning `null` from a JS UDF filters out `HEARTBEAT` messages inline, while reshaping the JSON object aligns it directly with the target BigQuery schema. Pairing an SMT with a native Pub/Sub BigQuery subscription (`use_table_schema=true`) streams directly into BigQuery via the Storage Write API with sub-second latency and zero Dataflow workers to manage or pay for.',
      examTip:
        'Know when to replace Dataflow with **Pub/Sub BigQuery Subscriptions + Single Message Transforms (SMTs)**: stateless per-message JSON flattening, field masking/redaction, or filtering. Keep Dataflow when you need stateful windowing, joins across streams, external API enrichment, or complex deduplication.',
      distractors: {
        A: 'Batching into Cloud Storage every minute violates the sub-second latency requirement and wastes BigQuery compute scanning and filtering unwanted `HEARTBEAT` records.',
        B: 'Building a custom Cloud Run bridge using the legacy `tabledata.insertAll` API adds custom infrastructure to maintain, incurs higher streaming insert costs than Storage Write API, and is unnecessary when Pub/Sub SMTs + BigQuery subscriptions are built in.',
        C: 'Storing raw unparsed JSON strings including `HEARTBEAT` noise wastes BigQuery storage and ingestion throughput, and Materialized Views cannot parse arbitrary nested `JSON_VALUE` expressions with full incremental refresh efficiency as cleanly as filtering before landing.',
      },
    },
    es: {
      question:
        'Una flota IoT publica 50.000 eventos JSON anidados por segundo en un tópico de Cloud Pub/Sub. Antes de aterrizar en una tabla plana de BigQuery, solo necesitas ejecutar dos operaciones ligeras sin estado por mensaje: descartar mensajes `HEARTBEAT` y aplanar tres campos JSON anidados (`meta.device_id`, `meta.region`, `readings.temp_c`) para ajustarlos al esquema de BigQuery. Actualmente, un job streaming de Dataflow realiza este formateo trivial y consume el 80% del costo del pipeline. ¿Cómo puedes eliminar Dataflow manteniendo la latencia por debajo de un segundo?',
      options: [
        {
          label: 'A',
          text: 'Adjuntar una suscripción Cloud Storage de Pub/Sub para escribir archivos JSON cada minuto y programar una consulta recurrente en BigQuery para parsear y eliminar filas heartbeat.',
        },
        {
          label: 'B',
          text: 'Configurar una suscripción Push de Pub/Sub hacia un servicio Cloud Run que transforme cada JSON e inserte filas mediante la API heredada `tabledata.insertAll` de BigQuery.',
        },
        {
          label: 'C',
          text: 'Usar una suscripción BigQuery de Pub/Sub con `write_metadata=true` y ejecutar una BigQuery Materialized View sobre la cadena JSON cruda `data` para filtrar heartbeats.',
        },
        {
          label: 'D',
          text: 'Adjuntar una Pub/Sub Single Message Transform (SMT) con una UDF en JavaScript para filtrar eventos `HEARTBEAT` y aplanar los campos JSON en línea, entregando directamente a BigQuery mediante una suscripción BigQuery de Pub/Sub con `use_table_schema=true`.',
        },
      ],
      explanation:
        'Pub/Sub Single Message Transforms (SMTs) permiten ejecutar transformaciones ligeras sin estado por mensaje—como UDFs en JavaScript—directamente dentro de Pub/Sub antes de la entrega. Devolver `null` en la UDF descarta los eventos `HEARTBEAT` en línea y reestructurar el JSON lo alinea con el esquema destino de BigQuery. Combinarlo con una suscripción BigQuery nativa de Pub/Sub (`use_table_schema=true`) ingesta directamente mediante Storage Write API con latencia sub-segundo y sin workers de Dataflow.',
      examTip:
        'Identifica cuándo reemplazar Dataflow por **Pub/Sub BigQuery Subscriptions + Single Message Transforms (SMTs)**: aplanado JSON sin estado, filtrado ligero o enmascaramiento por mensaje. Mantén Dataflow cuando necesites ventanas con estado, joins entre streams o enriquecimiento externo.',
      distractors: {
        A: 'Agrupar archivos en Cloud Storage cada minuto incumple el requisito de latencia inferior a un segundo y desperdicia cómputo en BigQuery procesando ruido `HEARTBEAT`.',
        B: 'Mantener un puente personalizado en Cloud Run con la API heredada `tabledata.insertAll` añade infraestructura operativa y mayores costos de inserción frente a las SMTs y suscripciones BigQuery nativas.',
        C: 'Ingestar ruido `HEARTBEAT` en crudo desperdicia capacidad y almacenamiento en BigQuery, y no aprovecha el filtrado en línea antes de escribir.',
      },
    },
  },

  {
    id: 'exam2-14',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataflow', 'Apache Beam', 'Shuffle Service', 'BigQuery FILE_LOADS'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/deploying-a-pipeline#dataflow-shuffle',
    codeSnippet: null,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'A nightly batch Apache Beam pipeline on Dataflow reads 500,000 small 2 KB newline-delimited JSON files from Cloud Storage, groups records by `session_id` to compute daily aggregations, and writes the final results to BigQuery. Currently, the batch job suffers from heavy worker Persistent Disk I/O bottlenecks during `GroupByKey`, runs slowly, and incurs unexpectedly high BigQuery ingestion charges. Which TWO optimizations should you apply to reduce both runtime and BigQuery cost? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Ensure Dataflow Shuffle Service (`--experiments=shuffle_mode=service`) is enabled so `GroupByKey` shuffle operations are offloaded from worker Persistent Disks to the managed Dataflow backend.',
        },
        {
          label: 'B',
          text: 'Enable Dataflow Streaming Engine (`--enable_streaming_engine`) on the batch job to offload worker disk state.',
        },
        {
          label: 'C',
          text: 'Switch the BigQuery sink to `WriteToBigQuery.Method.STREAMING_INSERTS` so records are flushed immediately without staging files.',
        },
        {
          label: 'D',
          text: 'Configure the BigQuery sink to use batch file loads (`WriteToBigQuery.Method.FILE_LOADS`) so Beam stages aggregated output into Cloud Storage and loads it into BigQuery via free batch load jobs.',
        },
        {
          label: 'E',
          text: 'Increase each worker’s attached Persistent Disk size to 4 TB SSD and disable Dataflow horizontal autoscaling so workers keep shuffle data locally.',
        },
      ],
      explanation:
        'For batch Dataflow pipelines with heavy `GroupByKey` shuffles, **Dataflow Shuffle Service** moves shuffle execution off worker VMs and Persistent Disks onto Google’s managed distributed shuffle backend—drastically cutting disk I/O bottlenecks, reducing worker PD requirements, and accelerating job completion. Simultaneously, switching the BigQuery sink to **`FILE_LOADS`** stages the batch output in GCS and triggers BigQuery batch load jobs, which use the shared slot pool at **$0 ingestion cost**, eliminating the per-GB ingestion fees charged by streaming inserts or the Storage Write API.',
      examTip:
        'Keep the two Dataflow backend offload services straight: **Dataflow Shuffle Service** is for **Batch** pipelines (`GroupByKey`/`CoGroupByKey`), while **Streaming Engine** is for **Streaming** pipelines. For cost-effective bulk BigQuery batch writes in Beam, always pick `FILE_LOADS` (free batch loads) over `STREAMING_INSERTS`.',
      distractors: {
        B: 'Dataflow Streaming Engine applies exclusively to streaming pipelines, not batch pipelines; batch pipelines use Dataflow Shuffle Service.',
        C: '`STREAMING_INSERTS` incurs per-GB BigQuery streaming ingestion fees and is the exact reason a batch pipeline would incur unexpectedly high BigQuery ingestion charges.',
        E: 'Attaching huge 4 TB SSD Persistent Disks and disabling autoscaling dramatically inflates Compute Engine disk and VM costs instead of offloading shuffle to the managed Shuffle Service.',
      },
    },
    es: {
      question:
        'Un pipeline batch nocturno de Apache Beam en Dataflow lee 500.000 archivos JSON pequeños de 2 KB desde Cloud Storage, agrupa registros por `session_id` para calcular agregaciones diarias y escribe los resultados finales en BigQuery. Actualmente, el job batch sufre fuertes cuellos de botella de E/S en los Persistent Disks de los workers durante `GroupByKey`, tarda demasiado y genera cargos inesperadamente altos de ingesta en BigQuery. ¿Qué DOS optimizaciones debes aplicar para reducir tanto el tiempo de ejecución como el costo en BigQuery? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Asegurar que Dataflow Shuffle Service (`--experiments=shuffle_mode=service`) esté habilitado para descargar las operaciones de shuffle de `GroupByKey` desde los Persistent Disks de los workers hacia el backend gestionado de Dataflow.',
        },
        {
          label: 'B',
          text: 'Habilitar Dataflow Streaming Engine (`--enable_streaming_engine`) en el job batch para descargar el estado de disco de los workers.',
        },
        {
          label: 'C',
          text: 'Cambiar el sink de BigQuery a `WriteToBigQuery.Method.STREAMING_INSERTS` para escribir los registros inmediatamente sin archivos intermedios.',
        },
        {
          label: 'D',
          text: 'Configurar el sink de BigQuery para usar cargas batch por archivo (`WriteToBigQuery.Method.FILE_LOADS`) de modo que Beam almacene temporalmente la salida en Cloud Storage y la cargue en BigQuery mediante load jobs gratuitos.',
        },
        {
          label: 'E',
          text: 'Aumentar el Persistent Disk de cada worker a 4 TB SSD y desactivar el autoescalado horizontal de Dataflow para que los workers conserven el shuffle en disco local.',
        },
      ],
      explanation:
        'En pipelines batch de Dataflow con `GroupByKey` intensivos, **Dataflow Shuffle Service** mueve la ejecución del shuffle fuera de los Persistent Disks de las VMs hacia el backend gestionado de Google, eliminando cuellos de botella de E/S y reduciendo el tiempo de ejecución. Al mismo tiempo, configurar el sink de BigQuery con **`FILE_LOADS`** utiliza cargas batch desde Cloud Storage usando el pool compartido de slots de BigQuery a **$0 de costo de ingesta**, eliminando los cargos por GB de las inserciones en streaming.',
      examTip:
        'No confundas los dos backends gestionados de Dataflow: **Dataflow Shuffle Service** es para pipelines **Batch**, mientras que **Streaming Engine** es para pipelines **Streaming**. Para cargas batch masivas económicas en BigQuery con Beam, elige siempre `FILE_LOADS`.',
      distractors: {
        B: 'Dataflow Streaming Engine aplica únicamente a pipelines streaming, no a jobs batch; los jobs batch usan Dataflow Shuffle Service.',
        C: '`STREAMING_INSERTS` cobra por GB ingestado en BigQuery y es precisamente lo que genera cargos inesperadamente altos en una carga batch.',
        E: 'Adjuntar discos SSD de 4 TB y desactivar el autoescalado dispara los costos de VM y disco en lugar de descargar el shuffle al servicio gestionado.',
      },
    },
  },

  {
    id: 'exam2-15',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Apache Beam', 'Windowing', 'Triggers', 'AccumulatingFiredPanes'],
    source: 'blueprint-scenario',
    docUrl: 'https://beam.apache.org/documentation/programming-guide/#triggers',
    codeSnippet: `events_by_hour = (
    p
    | "ReadEvents" >> beam.io.ReadFromPubSub(subscription=SUB)
    | "WindowAndTrigger" >> beam.WindowInto(
        beam.window.FixedWindows(60 * 60),
        trigger=trigger.AfterWatermark(
            early=trigger.AfterProcessingTime(5 * 60),
            late=trigger.AfterCount(1),
        ),
        allowed_lateness=2 * 60 * 60,
        accumulation_mode=trigger.AccumulationMode.ACCUMULATING,
    )
    | "SumRevenue" >> beam.CombinePerKey(sum)
)`,
    correctAnswers: ['C'],
    en: {
      question:
        'You are building a real-time revenue dashboard fed by an Apache Beam streaming pipeline on Dataflow. Business stakeholders require hourly revenue totals grouped by event time (`FixedWindows` of 1 hour). Because executives monitor live sales mid-hour, the pipeline must emit speculative early updates every 5 minutes of processing time, emit an on-time result when the watermark passes the end of the hour, and continue updating the hour’s total for late-arriving mobile events up to 2 hours past the window close. Downstream consumers overwrite each hour’s metric with the latest emitted value, so every firing must contain the full cumulative sum for that hour rather than only the incremental delta. Which windowing configuration meets all requirements?',
      options: [
        {
          label: 'A',
          text: '`FixedWindows(3600)` with `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))`, `allowed_lateness=7200`, and `AccumulationMode.DISCARDING`.',
        },
        {
          label: 'B',
          text: '`SlidingWindows(size=3600, period=300)` with default `AfterWatermark()` trigger, `allowed_lateness=7200`, and `AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'C',
          text: '`FixedWindows(3600)` with `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))`, `allowed_lateness=7200`, and `AccumulationMode.ACCUMULATING` (`AccumulatingFiredPanes`).',
        },
        {
          label: 'D',
          text: '`FixedWindows(3600)` with `Repeatedly(AfterProcessingTime(300))`, `allowed_lateness=0`, and `AccumulationMode.ACCUMULATING`.',
        },
      ],
      explanation:
        'To get hourly event-time buckets with early speculative updates, an on-time watermark firing, and late refinements up to 2 hours late, use `FixedWindows(3600)` with `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))` and `allowed_lateness=7200` (2 hours in seconds). Because downstream consumers overwrite the hourly total with each firing, you must use `AccumulationMode.ACCUMULATING` (`AccumulatingFiredPanes`) so every early, on-time, and late pane emits the complete cumulative aggregate for the entire window.',
      examTip:
        'In Apache Beam triggers: **`ACCUMULATING`** emits the full running total across firings (required when downstream overwrites/upserts the window value); **`DISCARDING`** emits only the delta since the previous firing (required when downstream sums/appends panes).',
      distractors: {
        A: '`AccumulationMode.DISCARDING` resets the window state after each firing and emits only the incremental delta since the last pane. When downstream consumers overwrite the metric, prior revenue from earlier in the hour is lost.',
        B: '`SlidingWindows(3600, 300)` creates 12 overlapping rolling 1-hour windows per hour (e.g., 10:05–11:05) instead of discrete calendar hours, and the default `AfterWatermark()` trigger emits neither early mid-hour updates nor late-data updates.',
        D: '`Repeatedly(AfterProcessingTime(300))` does not guarantee an on-time watermark pane, and `allowed_lateness=0` drops all late-arriving mobile events after the watermark passes.',
      },
    },
    es: {
      question:
        'Estás construyendo un panel de ingresos en tiempo real alimentado por un pipeline streaming de Apache Beam en Dataflow. Negocio requiere totales horarios de ingresos agrupados por event time (`FixedWindows` de 1 hora). Como los ejecutivos supervisan ventas en vivo durante la hora, el pipeline debe emitir actualizaciones especulativas tempranas cada 5 minutos de processing time, emitir un resultado puntual cuando el watermark supere el cierre de la hora y seguir actualizando el total para eventos móviles tardíos hasta 2 horas después del cierre de la ventana. Los consumidores sobrescriben la métrica de cada hora con el último valor emitido, por lo que cada disparo debe contener la suma acumulada completa de esa hora y no solo el delta incremental. ¿Qué configuración cumple todos los requisitos?',
      options: [
        {
          label: 'A',
          text: '`FixedWindows(3600)` con `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))`, `allowed_lateness=7200` y `AccumulationMode.DISCARDING`.',
        },
        {
          label: 'B',
          text: '`SlidingWindows(size=3600, period=300)` con trigger `AfterWatermark()` por defecto, `allowed_lateness=7200` y `AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'C',
          text: '`FixedWindows(3600)` con `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))`, `allowed_lateness=7200` y `AccumulationMode.ACCUMULATING` (`AccumulatingFiredPanes`).',
        },
        {
          label: 'D',
          text: '`FixedWindows(3600)` con `Repeatedly(AfterProcessingTime(300))`, `allowed_lateness=0` y `AccumulationMode.ACCUMULATING`.',
        },
      ],
      explanation:
        'Para obtener bloques horarios de event time con actualizaciones tempranas, un disparo puntual en el watermark y correcciones por datos tardíos hasta 2 horas después, se configura `FixedWindows(3600)` con `AfterWatermark(early=AfterProcessingTime(300), late=AfterCount(1))` y `allowed_lateness=7200`. Como los consumidores sobrescriben el valor horario con cada emisión, es imprescindible `AccumulationMode.ACCUMULATING` (`AccumulatingFiredPanes`) para que cada pane emita el total acumulado completo de la ventana.',
      examTip:
        'En triggers de Apache Beam: **`ACCUMULATING`** emite el total acumulado completo en cada disparo (útil cuando el destino sobrescribe/hace upsert); **`DISCARDING`** emite solo el delta desde el disparo anterior (útil cuando el destino suma cada emisión).',
      distractors: {
        A: '`AccumulationMode.DISCARDING` reinicia el estado de la ventana tras cada disparo y emite solo el delta incremental. Al sobrescribir la métrica en destino, se pierden los ingresos previos de la misma hora.',
        B: '`SlidingWindows(3600, 300)` crea 12 ventanas solapadas por hora en vez de horas fijas, y `AfterWatermark()` por defecto no emite panes tempranos ni tardíos.',
        D: '`Repeatedly(AfterProcessingTime(300))` no dispara un pane puntual al watermark y `allowed_lateness=0` descarta todos los eventos tardíos tras el paso del watermark.',
      },
    },
  },

  {
    id: 'exam2-16',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Apache Beam', 'RunInference', 'Dataflow GPU', 'Streaming ML'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/machine-learning/runinference',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A social media safety team runs a streaming Apache Beam pipeline on Dataflow that inspects 10,000 user-uploaded text comments per second from Pub/Sub using a fine-tuned PyTorch transformer model. Previously, developers instantiated the model inside a custom `DoFn.process()` method on CPU workers, causing severe latency spikes, out-of-memory errors, and underutilized hardware. You need to maximize GPU throughput with automatic dynamic micro-batching and shared model memory across worker threads while staying inside Dataflow. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Use the Apache Beam `RunInference` transform with a `PyTorchModelHandlerTensor` (or `VertexAIModelHandler`) and deploy the pipeline on Dataflow GPU workers configured with `--worker_accelerator` and a custom GPU-enabled container image.',
        },
        {
          label: 'B',
          text: 'Keep the custom `DoFn.process()` model loading logic, increase the CPU machine type to `n2-highmem-64`, and set `--max_num_workers=200`.',
        },
        {
          label: 'C',
          text: 'Write every incoming comment from Pub/Sub directly to BigQuery and run a BigQuery ML `ML.PREDICT` batch query every 5 minutes.',
        },
        {
          label: 'D',
          text: 'Deploy the PyTorch model in a Cloud Function triggered directly by Pub/Sub messages so each comment invokes an independent serverless container.',
        },
      ],
      explanation:
        'Apache Beam’s built-in **`RunInference`** transform is engineered specifically for production ML inference in Dataflow. It loads the model once per worker process (sharing memory safely across threads via Beam’s `Shared` handle), automatically applies dynamic micro-batching (`BatchElements`) to saturate GPU parallelism, and supports local PyTorch/ONNX/TensorFlow handlers as well as remote Vertex AI endpoints. Deploying on Dataflow GPU workers with `--worker_accelerator` (e.g., NVIDIA T4 or L4) and a custom container eliminates both OOMs and single-element inference bottlenecks.',
      examTip:
        'In Apache Beam on Dataflow, NEVER load ML models inside `DoFn.process()` (runs per element!). Use **`RunInference`** for automatic model sharing across threads, automatic dynamic batching, and seamless GPU worker (`--worker_accelerator`) or Vertex AI integration.',
      distractors: {
        B: 'Loading a PyTorch transformer inside `DoFn.process()` reloads gigabytes of weights on every single element; scaling up CPU RAM and worker count wastes massive budget without fixing the fundamental bottleneck or leveraging GPUs.',
        C: 'Running a batch query every 5 minutes violates real-time content moderation requirements and BigQuery ML cannot natively host arbitrary custom PyTorch architectures directly inside SQL without remote endpoints/ONNX limits.',
        D: 'Cloud Functions do not support attached GPUs for high-throughput PyTorch transformer inference and invoking 10,000 individual per-message requests loses the massive efficiency of GPU micro-batching.',
      },
    },
    es: {
      question:
        'Un equipo de seguridad en redes sociales ejecuta un pipeline streaming de Apache Beam en Dataflow que inspecciona 10.000 comentarios de texto por segundo desde Pub/Sub utilizando un modelo transformer de PyTorch ajustado. Anteriormente, los desarrolladores instanciaban el modelo dentro del método `DoFn.process()` en workers con CPU, provocando picos severos de latencia, errores OOM y hardware desaprovechado. Necesitas maximizar el rendimiento en GPU con micro-batching dinámico automático y memoria de modelo compartida entre hilos del worker dentro de Dataflow. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Usar la transformación `RunInference` de Apache Beam con `PyTorchModelHandlerTensor` (o `VertexAIModelHandler`) y desplegar el pipeline en workers con GPU de Dataflow configurados con `--worker_accelerator` y una imagen de contenedor personalizada con soporte GPU.',
        },
        {
          label: 'B',
          text: 'Mantener la carga del modelo en `DoFn.process()`, aumentar el tipo de máquina CPU a `n2-highmem-64` y configurar `--max_num_workers=200`.',
        },
        {
          label: 'C',
          text: 'Escribir cada comentario desde Pub/Sub directamente en BigQuery y ejecutar una consulta batch `ML.PREDICT` de BigQuery ML cada 5 minutos.',
        },
        {
          label: 'D',
          text: 'Desplegar el modelo PyTorch en una Cloud Function disparada directamente por mensajes de Pub/Sub para que cada comentario invoque un contenedor serverless independiente.',
        },
      ],
      explanation:
        'La transformación nativa **`RunInference`** de Apache Beam está diseñada para inferencia ML en producción en Dataflow. Carga el modelo una sola vez por proceso worker (compartiendo memoria entre hilos), aplica micro-batching dinámico automático para saturar la paralelización de GPU y soporta handlers locales (PyTorch, ONNX, TensorFlow) o endpoints de Vertex AI. Desplegarlo en workers GPU de Dataflow con `--worker_accelerator` y contenedor personalizado elimina los OOM y maximiza el throughput.',
      examTip:
        'En Apache Beam sobre Dataflow, NUNCA cargues modelos ML dentro de `DoFn.process()` (se ejecuta por elemento). Usa **`RunInference`** para compartir el modelo en memoria, habilitar micro-batching automático y aprovechar GPUs con `--worker_accelerator`.',
      distractors: {
        B: 'Cargar un transformer de PyTorch dentro de `DoFn.process()` recarga gigabytes de pesos por cada elemento; escalar CPU y workers desperdicia presupuesto sin corregir el error ni aprovechar GPUs.',
        C: 'Ejecutar inferencias batch cada 5 minutos incumple la moderación en tiempo real y BigQuery ML no ejecuta directamente modelos PyTorch arbitrarios dentro del motor SQL sin endpoints remotos.',
        D: 'Cloud Functions no soporta GPUs dedicadas para inferencia transformer de alto volumen y procesar 10.000 invocaciones individuales por segundo pierde la eficiencia del micro-batching en GPU.',
      },
    },
  },

  {
    id: 'exam2-17',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Apache Beam', 'Stateful DoFn', 'Timers', 'Anomaly Detection'],
    source: 'blueprint-scenario',
    docUrl: 'https://beam.apache.org/blog/stateful-processing/',
    codeSnippet: `class BruteForceDetectorFn(beam.DoFn):
    FAIL_COUNT = ReadModifyWriteStateSpec('fail_count', VarIntCoder())
    RESET_TIMER = TimerSpec('reset_timer', TimeDomain.WATERMARK)

    def process(self, element, ts=beam.DoFn.TimestampParam,
                fail_count=beam.DoFn.StateParam(FAIL_COUNT),
                reset_timer=beam.DoFn.TimerParam(RESET_TIMER)):
        user_id, status = element
        if status == 'SUCCESS':
            fail_count.clear()
            return
        count = (fail_count.read() or 0) + 1
        if count == 1:
            reset_timer.set(ts + 60)
        fail_count.write(count)
        if count >= 5:
            yield (user_id, 'ALERT_BRUTE_FORCE', ts)
            fail_count.clear()

    @on_timer(RESET_TIMER)
    def expire(self, fail_count=beam.DoFn.StateParam(FAIL_COUNT)):
        fail_count.clear()`,
    correctAnswers: ['B'],
    en: {
      question:
        'A cybersecurity platform ingests authentication events `(user_id, status)` from Pub/Sub into Dataflow. You must immediately emit a brute-force alert the exact instant any user experiences 5 consecutive `FAILED` login attempts within a 60-second event-time span without an intervening `SUCCESS` login, and automatically reset the counter if 60 seconds elapse or a `SUCCESS` occurs. Standard `FixedWindows` cannot detect 5 consecutive failures that straddle a window boundary or reset immediately on an interleaved `SUCCESS`. How should you implement this in Apache Beam?',
      options: [
        {
          label: 'A',
          text: 'Apply a 60-second `SessionWindows` transform followed by `CombinePerKey(CountCombineFn())` and filter for counts greater than or equal to 5.',
        },
        {
          label: 'B',
          text: 'Implement a per-key Stateful `DoFn` on `(user_id, status)` using a `ReadModifyWriteStateSpec` (or `BagStateSpec`) to maintain per-user consecutive failure counts and an event-time `TimerSpec(TimeDomain.WATERMARK)` to expire state after 60 seconds.',
        },
        {
          label: 'C',
          text: 'Store a Python `dict` inside the `DoFn.__init__()` constructor to track failed logins per `user_id` in worker RAM and periodically flush expired keys in `finish_bundle()`.',
        },
        {
          label: 'D',
          text: 'Use a `SideInput` backed by a BigQuery table that is queried on every incoming login event to count failed attempts over the previous 60 seconds.',
        },
      ],
      explanation:
        'Apache Beam’s **Stateful and Timely Processing API** (`StateSpec` such as `ReadModifyWriteStateSpec` / `BagStateSpec` combined with `TimerSpec` in `TimeDomain.WATERMARK`) provides fault-tolerant, per-key persistent state managed by Dataflow Streaming Engine. Each `user_id` key is routed consistently so you can increment on `FAILED`, immediately emit an alert on the 5th consecutive failure, clear state instantly on `SUCCESS`, and automatically expire stale counters after 60 seconds of event time using an event-time timer.',
      examTip:
        'Whenever a Beam question requires **per-key state machines, consecutive sequence detection, custom timeouts, or immediate state resets** (which standard windows + `CombinePerKey` cannot express), choose a **Stateful `DoFn` with `StateSpec` + `TimerSpec`**—and NEVER use in-memory Python dicts/instance variables inside a `DoFn` (they are neither fault-tolerant nor synchronized across workers).',
      distractors: {
        A: '`SessionWindows` with `CountCombineFn` counts total events in a session (cannot reset cleanly on an interleaved `SUCCESS` without emitting false positives) and only fires after a full 60-second inactivity gap, failing the immediate-alert requirement.',
        C: 'An in-memory Python `dict` inside `DoFn.__init__()` is not fault-tolerant, loses all state on worker restart or autoscaling, and breaks correctness because different workers hold separate unshared dictionaries for the same key.',
        D: 'Querying BigQuery via a `SideInput` per login event introduces unacceptable latency, breaks streaming throughput, and cannot reflect sub-second consecutive login attempts.',
      },
    },
    es: {
      question:
        'Una plataforma de ciberseguridad ingesta eventos de autenticación `(user_id, status)` desde Pub/Sub en Dataflow. Debes emitir inmediatamente una alerta de fuerza bruta en el instante exacto en que un usuario acumule 5 intentos `FAILED` consecutivos dentro de un lapso de 60 segundos de event time sin un inicio `SUCCESS` intermedio, y reiniciar automáticamente el contador si transcurren 60 segundos o ocurre un `SUCCESS`. Las `FixedWindows` estándar no detectan 5 fallos consecutivos que crucen un límite de ventana ni reinician el conteo al recibir un `SUCCESS` intercalado. ¿Cómo debes implementarlo en Apache Beam?',
      options: [
        {
          label: 'A',
          text: 'Aplicar una transformación `SessionWindows` de 60 segundos seguida de `CombinePerKey(CountCombineFn())` y filtrar conteos mayores o iguales a 5.',
        },
        {
          label: 'B',
          text: 'Implementar un Stateful `DoFn` por clave sobre `(user_id, status)` usando `ReadModifyWriteStateSpec` (o `BagStateSpec`) para mantener el contador consecutivo por usuario y un `TimerSpec(TimeDomain.WATERMARK)` en event time para expirar el estado a los 60 segundos.',
        },
        {
          label: 'C',
          text: 'Guardar un `dict` de Python dentro del constructor `DoFn.__init__()` para rastrear los fallos por `user_id` en la RAM del worker y purgar claves expiradas en `finish_bundle()`.',
        },
        {
          label: 'D',
          text: 'Usar un `SideInput` respaldado por una tabla de BigQuery consultada en cada evento entrante para contar intentos fallidos en los últimos 60 segundos.',
        },
      ],
      explanation:
        'La **API de procesamiento con estado y temporizadores de Apache Beam** (`StateSpec` como `ReadModifyWriteStateSpec`/`BagStateSpec` junto con `TimerSpec` en `TimeDomain.WATERMARK`) ofrece estado persistente por clave tolerante a fallos gestionado por Dataflow Streaming Engine. Cada `user_id` se enruta consistentemente, permitiendo incrementar en `FAILED`, disparar la alerta al instante en el quinto fallo consecutivo, limpiar el estado inmediatamente al recibir `SUCCESS` y expirarlo a los 60 segundos de event time.',
      examTip:
        'Siempre que una pregunta de Beam requiera **máquinas de estado por clave, detección de secuencias consecutivas, timeouts personalizados o reinicios inmediatos de estado**, elige **Stateful `DoFn` con `StateSpec` + `TimerSpec`** y NUNCA diccionarios en memoria dentro de un `DoFn`.',
      distractors: {
        A: '`SessionWindows` con `CountCombineFn` cuenta eventos totales de una sesión (no reinicia ante un `SUCCESS` intercalado) y espera a que cierre el hueco de inactividad de 60 segundos, incumpliendo la alerta inmediata.',
        C: 'Un `dict` de Python en memoria dentro de `DoFn.__init__()` no es tolerante a fallos, pierde estado al reiniciar o escalar workers y falla porque distintos workers mantienen diccionarios aislados.',
        D: 'Consultar BigQuery mediante un `SideInput` por evento añade latencia inaceptable, limita el throughput de streaming y no refleja intentos consecutivos sub-segundo.',
      },
    },
  },

  {
    id: 'exam2-18',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Schema Registry', 'Avro', 'Schema Evolution'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/schemas',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'Multiple upstream engineering teams publish order events to a central Cloud Pub/Sub topic consumed by five downstream Dataflow pipelines and BigQuery subscriptions. Twice this quarter, an upstream team deployed a breaking schema change (renaming a required field and changing a numeric field to a string), crashing downstream consumers and polluting dead-letter queues. You want Google Cloud to validate every event at publish time against an Avro or Protocol Buffers contract, reject malformed messages before they enter the topic, and support controlled backward-compatible schema revisions. What should you configure?',
      options: [
        {
          label: 'A',
          text: 'Enable Pub/Sub Dead-Letter Topics on every downstream subscription so malformed messages are automatically rejected at publish time.',
        },
        {
          label: 'B',
          text: 'Enable schema auto-detection (`autodetect=true`) on the downstream BigQuery subscriptions so BigQuery automatically accommodates breaking type changes.',
        },
        {
          label: 'C',
          text: 'Deploy a Cloud Armor WAF policy in front of the Pub/Sub endpoint to inspect JSON bodies and reject invalid field names.',
        },
        {
          label: 'D',
          text: 'Define an Avro or Protocol Buffers schema in the Pub/Sub Schema Registry, attach it to the topic with a valid revision range, and enforce backward-compatible schema revisions (such as adding only optional fields with defaults) so Pub/Sub rejects non-conforming messages at publish time.',
        },
      ],
      explanation:
        'Attaching an Avro or Protocol Buffers schema from the **Pub/Sub Schema Registry** directly to a topic causes Pub/Sub itself to validate every message payload synchronously during the `Publish` API call. Any message violating the schema contract is immediately rejected with an `INVALID_ARGUMENT` error before it ever enters the topic or reaches downstream consumers. Using schema revisions (`commit-schema` and topic `first_revision_id` / `last_revision_id`) lets teams evolve schemas safely in a backward-compatible manner (e.g., adding new optional fields with default values) without breaking existing subscribers.',
      examTip:
        'Pub/Sub Schema Registry validates **at publish time** (fail-fast for producers) and supports **Avro** and **Protocol Buffers** (not JSON Schema). Dead-Letter Topics handle *delivery/processing* failures *after* messages are already in the topic.',
      distractors: {
        A: 'Dead-Letter Topics operate at the subscription delivery layer after a message has already been published and repeatedly NACKed by subscribers; they do not validate or reject messages at publish time.',
        B: 'BigQuery schema auto-detection cannot safely change an existing column’s data type from numeric to string or rename columns in place, and does nothing to protect the other five Dataflow pipelines.',
        C: 'Cloud Armor protects HTTP(S) Load Balancers against web attacks (DDoS, SQLi, XSS), not Google Cloud Pub/Sub gRPC/API schema contracts.',
      },
    },
    es: {
      question:
        'Varios equipos upstream publican eventos de pedidos en un tópico central de Cloud Pub/Sub consumido por cinco pipelines de Dataflow y suscripciones de BigQuery. Dos veces este trimestre, un equipo upstream desplegó un cambio incompatible de esquema (renombrando un campo obligatorio y cambiando un campo numérico a texto), provocando caídas en los consumidores y saturando las colas dead-letter. Deseas que Google Cloud valide cada evento en el momento de publicación frente a un contrato Avro o Protocol Buffers, rechace mensajes malformados antes de que entren al tópico y soporte revisiones compatibles hacia atrás. ¿Qué debes configurar?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Pub/Sub Dead-Letter Topics en cada suscripción downstream para que los mensajes malformados sean rechazados automáticamente al publicarse.',
        },
        {
          label: 'B',
          text: 'Habilitar detección automática de esquema (`autodetect=true`) en las suscripciones de BigQuery para que BigQuery absorba automáticamente cambios incompatibles de tipo.',
        },
        {
          label: 'C',
          text: 'Desplegar una política WAF de Cloud Armor delante del endpoint de Pub/Sub para inspeccionar cuerpos JSON y rechazar nombres de campo inválidos.',
        },
        {
          label: 'D',
          text: 'Definir un esquema Avro o Protocol Buffers en el Pub/Sub Schema Registry, adjuntarlo al tópico con un rango de revisiones válido y exigir revisiones compatibles hacia atrás (como añadir solo campos opcionales con valores por defecto) para que Pub/Sub rechace mensajes inválidos al publicarse.',
        },
      ],
      explanation:
        'Adjuntar un esquema Avro o Protocol Buffers desde el **Pub/Sub Schema Registry** directamente a un tópico hace que Pub/Sub valide cada carga útil de forma síncrona durante la llamada `Publish`. Cualquier mensaje que incumpla el contrato es rechazado al instante con error `INVALID_ARGUMENT` antes de entrar al tópico o afectar a los consumidores. Las revisiones de esquema (`commit-schema` y rango `first_revision_id` / `last_revision_id`) permiten evolucionar contratos de manera compatible hacia atrás sin romper suscriptores.',
      examTip:
        'Pub/Sub Schema Registry valida **en tiempo de publicación** (fail-fast para productores) y soporta **Avro** y **Protocol Buffers** (no JSON Schema). Los Dead-Letter Topics actúan después en la fase de entrega.',
      distractors: {
        A: 'Los Dead-Letter Topics actúan en la suscripción después de que el mensaje ya entró al tópico y falló repetidamente su entrega; no rechazan mensajes en tiempo de publicación.',
        B: 'La autodetección de esquema en BigQuery no puede cambiar el tipo de una columna existente de numérico a texto ni proteger a los otros cinco pipelines de Dataflow.',
        C: 'Cloud Armor protege balanceadores HTTP(S) frente a ataques web (DDoS, SQLi, XSS), no valida contratos de esquema en APIs de Pub/Sub.',
      },
    },
  },

  {
    id: 'exam2-19',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Subscription Filters', 'Message Attributes', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/filtering',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A global logistics platform publishes 200,000 shipment status events per second to a single Pub/Sub topic `global-shipments`, tagging each message with an attribute `region` (`"US"`, `"EU"`, or `"APAC"`). Only 15% of events originate from Europe, yet the European analytics service currently pulls all 200,000 events per second and discards 85% in application code—wasting worker CPU and cross-region network egress. You must ensure the European consumer receives only EU events without modifying producers to publish to separate topics or deploying a routing Dataflow pipeline. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Create a dedicated European subscription with a filter expression that inspects the JSON message body `data.region = "EU"`.',
        },
        {
          label: 'B',
          text: 'Enable message ordering with `ordering_key = "EU"` on the European subscription so non-EU messages are dropped automatically.',
        },
        {
          label: 'C',
          text: 'Create a European Pub/Sub subscription with a subscription filter `attributes.region = "EU"` so Pub/Sub automatically acknowledges and drops non-EU messages server-side before delivery.',
        },
        {
          label: 'D',
          text: 'Attach a Cloud Functions router on the `global-shipments` topic that republishes EU messages into a secondary `eu-shipments` topic.',
        },
      ],
      explanation:
        'Pub/Sub **Subscription Filters** evaluate boolean expressions against message **attributes** (`attributes.region = "EU"`) on the server side before delivering messages to the subscriber. Pub/Sub automatically acknowledges and discards non-matching messages for that subscription, eliminating wasted consumer compute and network egress without changing producers or operating an intermediate routing pipeline.',
      examTip:
        'Critical exam trap: Pub/Sub Subscription Filters can filter ONLY on **message attributes** (`attributes.key`), NEVER on the opaque message payload (`data`)! Also, remember that a subscription’s filter is immutable after creation (you must recreate the subscription to change it).',
      distractors: {
        A: 'Pub/Sub subscription filters cannot inspect the message body (`data`); they operate exclusively on message attributes (`attributes.*`).',
        B: 'Ordering keys preserve delivery order for messages sharing the same key; they do not filter or drop messages with other keys.',
        D: 'Deploying a Cloud Functions fan-out router at 200,000 messages/second adds unnecessary compute cost, latency, and operational overhead when native Pub/Sub subscription filtering solves it server-side.',
      },
    },
    es: {
      question:
        'Una plataforma global de logística publica 200.000 eventos de estado de envíos por segundo en un único tópico de Pub/Sub `global-shipments`, etiquetando cada mensaje con el atributo `region` (`"US"`, `"EU"` o `"APAC"`). Solo el 15% de los eventos provienen de Europa, pero el servicio analítico europeo actualmente extrae los 200.000 eventos por segundo y descarta el 85% en su código—desperdiciando CPU y salida de red entre regiones. Debes asegurar que el consumidor europeo reciba solo eventos EU sin modificar a los productores ni desplegar un pipeline de enrutamiento en Dataflow. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Crear una suscripción europea dedicada con una expresión de filtro que inspeccione el cuerpo JSON del mensaje `data.region = "EU"`.',
        },
        {
          label: 'B',
          text: 'Habilitar ordenamiento de mensajes con `ordering_key = "EU"` en la suscripción europea para descartar automáticamente mensajes que no sean de EU.',
        },
        {
          label: 'C',
          text: 'Crear una suscripción europea de Pub/Sub con el filtro de suscripción `attributes.region = "EU"` para que Pub/Sub confirme y descarte automáticamente del lado del servidor los mensajes que no sean de EU antes de entregarlos.',
        },
        {
          label: 'D',
          text: 'Adjuntar un enrutador en Cloud Functions sobre el tópico `global-shipments` que republique los mensajes EU en un tópico secundario `eu-shipments`.',
        },
      ],
      explanation:
        'Los **Subscription Filters** de Pub/Sub evalúan expresiones booleanas sobre los **atributos** del mensaje (`attributes.region = "EU"`) en el servidor antes de la entrega. Pub/Sub hace acknowledge automático y descarta los mensajes que no coinciden para esa suscripción, ahorrando cómputo y tráfico de red en el consumidor sin tocar a los productores ni operar un pipeline intermedio.',
      examTip:
        'Trampa clásica del examen: los filtros de suscripción de Pub/Sub SOLO pueden evaluar **atributos del mensaje** (`attributes.clave`), NUNCA el cuerpo opaco (`data`). Además, el filtro es inmutable una vez creada la suscripción.',
      distractors: {
        A: 'Los filtros de suscripción de Pub/Sub no pueden inspeccionar el cuerpo del mensaje (`data`); solo funcionan sobre atributos (`attributes.*`).',
        B: 'Las ordering keys garantizan orden de entrega por clave, pero no filtran ni descartan mensajes con otras claves.',
        D: 'Un enrutador en Cloud Functions a 200.000 mensajes/segundo añade costos de cómputo, latencia y mantenimiento innecesarios frente al filtrado nativo de Pub/Sub.',
      },
    },
  },

  {
    id: 'exam2-20',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery Continuous Queries', 'Reverse ETL', 'Pub/Sub', 'Bigtable'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/bigquery/docs/continuous-queries-introduction',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'A digital banking team already streams all card authorization events into a BigQuery table in real time via the Storage Write API. The SQL-only analytics engineering team now needs to detect suspicious high-velocity transactions continuously—enriching them with a BigQuery lookup table and calling a Vertex AI remote model via `ML.PREDICT`—and immediately push flagged alerts straight into a Pub/Sub topic and a Cloud Bigtable feature table for real-time card blocking. The team wants to avoid building, deploying, and maintaining an Apache Beam/Dataflow codebase. Which Google Cloud capability should they use?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Continuous Queries (`EXPORT DATA` targeting Cloud Pub/Sub and Cloud Bigtable) running on an Enterprise or Enterprise Plus reservation with a `CONTINUOUS` assignment.',
        },
        {
          label: 'B',
          text: 'BigQuery Scheduled Queries executed every 15 minutes using `EXPORT DATA` to Cloud Storage followed by a Cloud Function.',
        },
        {
          label: 'C',
          text: 'BigQuery Materialized Views configured with `enable_refresh = true` to push new rows directly to Cloud Pub/Sub.',
        },
        {
          label: 'D',
          text: 'Dataplex Data Lineage webhooks triggered whenever new streaming rows are appended to the BigQuery table.',
        },
      ],
      explanation:
        '**BigQuery Continuous Queries** continuously process incoming rows appended to BigQuery tables using pure GoogleSQL—supporting stateless filtering, joins with reference tables, BigQuery ML / Vertex AI inference (`ML.PREDICT` / `AI.GENERATE_TEXT`), and native real-time reverse ETL via `EXPORT DATA` straight into **Cloud Pub/Sub** or **Cloud Bigtable** (or `INSERT INTO` another BigQuery table). Running on an Enterprise/Enterprise Plus reservation with a `CONTINUOUS` job assignment lets a SQL-only team deliver sub-second event-driven actions with zero Dataflow code.',
      examTip:
        'Recognize **BigQuery Continuous Queries**: SQL-only real-time event processing and **reverse ETL directly from BigQuery into Pub/Sub or Bigtable** (requiring an Enterprise/Enterprise Plus `CONTINUOUS` slot assignment)—ideal when data already lands in BigQuery and the team wants no Dataflow/Beam code.',
      distractors: {
        B: 'Scheduled Queries have a minimum scheduling granularity of minutes and rely on periodic batch polling, failing real-time card-blocking latency requirements.',
        C: 'BigQuery Materialized Views precompute aggregations within BigQuery for faster reads; they cannot export or push streaming events to Pub/Sub or Bigtable.',
        D: 'Dataplex Data Lineage tracks metadata and dataset provenance asynchronously; it is not a row-level streaming execution or reverse-ETL engine.',
      },
    },
    es: {
      question:
        'Un equipo de banca digital ya ingesta en tiempo real todos los eventos de autorización de tarjetas en una tabla de BigQuery mediante la Storage Write API. El equipo de analytics engineering, que trabaja únicamente con SQL, ahora necesita detectar transacciones sospechosas de forma continua—enriqueciéndolas con una tabla de referencia de BigQuery e invocando un modelo remoto de Vertex AI con `ML.PREDICT`—y enviar inmediatamente las alertas a un tópico de Pub/Sub y a una tabla de Cloud Bigtable para bloqueo en tiempo real. El equipo quiere evitar desarrollar y mantener código en Apache Beam/Dataflow. ¿Qué capacidad de Google Cloud debe usar?',
      options: [
        {
          label: 'A',
          text: 'BigQuery Continuous Queries (`EXPORT DATA` hacia Cloud Pub/Sub y Cloud Bigtable) ejecutándose sobre una reserva Enterprise o Enterprise Plus con asignación `CONTINUOUS`.',
        },
        {
          label: 'B',
          text: 'BigQuery Scheduled Queries ejecutadas cada 15 minutos usando `EXPORT DATA` hacia Cloud Storage seguido de una Cloud Function.',
        },
        {
          label: 'C',
          text: 'BigQuery Materialized Views configuradas con `enable_refresh = true` para empujar filas nuevas directamente a Cloud Pub/Sub.',
        },
        {
          label: 'D',
          text: 'Webhooks de Dataplex Data Lineage disparados cada vez que se insertan filas en streaming en la tabla de BigQuery.',
        },
      ],
      explanation:
        '**BigQuery Continuous Queries** procesa continuamente las filas nuevas que llegan a BigQuery usando únicamente GoogleSQL—admitiendo filtrado, joins con tablas de referencia, inferencia ML (`ML.PREDICT` / `AI.GENERATE_TEXT`) y reverse ETL nativo en tiempo real mediante `EXPORT DATA` directamente hacia **Cloud Pub/Sub** o **Cloud Bigtable**. Al ejecutarse sobre una reserva Enterprise/Enterprise Plus con asignación `CONTINUOUS`, permite a un equipo SQL accionar eventos en tiempo real sin mantener código Dataflow.',
      examTip:
        'Identifica **BigQuery Continuous Queries**: procesamiento en tiempo real solo con SQL y **reverse ETL directo desde BigQuery hacia Pub/Sub o Bigtable** (requiere reserva Enterprise/Enterprise Plus con asignación `CONTINUOUS`).',
      distractors: {
        B: 'Las Scheduled Queries se ejecutan por intervalos de minutos en modo batch periódico, incumpliendo la latencia de bloqueo de tarjetas en tiempo real.',
        C: 'Las BigQuery Materialized Views precalculan agregaciones internas para acelerar lecturas; no pueden empujar eventos en streaming a Pub/Sub ni a Bigtable.',
        D: 'Dataplex Data Lineage rastrea metadatos y linaje de tablas de forma asíncrona; no es un motor de procesamiento de filas en streaming ni de reverse ETL.',
      },
    },
  },

  {
    id: 'exam2-21',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'multi',
    selectCount: 2,
    tags: ['Dataproc', 'Custom Images', 'Kerberos', 'Least Privilege'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataproc/docs/guides/dataproc-images',
    codeSnippet: null,
    correctAnswers: ['C', 'E'],
    en: {
      question:
        'A data science team spins up ephemeral Dataproc clusters from Cloud Composer dozens of times per day to run repeatable PySpark ML feature-engineering pipelines. Currently, cluster creation takes 11 minutes because initialization actions download and compile `scikit-learn`, `xgboost`, and system libraries from public repositories at every boot—occasionally failing when upstream PyPI mirrors time out. Additionally, security auditors flagged that clusters run under the overly permissive default Compute Engine service account without strong Hadoop authentication or user-scoped authorization. Which TWO improvements should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Convert the ephemeral clusters into a single permanent 24/7 Dataproc cluster shared by all teams using the default Compute Engine service account so packages only install once.',
        },
        {
          label: 'B',
          text: 'Replace initialization actions with a `spark.submit.pyFiles` flag that downloads and compiles C++ extensions on every Spark executor at task runtime.',
        },
        {
          label: 'C',
          text: 'Pre-bake all Python ML libraries and OS dependencies into a versioned Dataproc Custom Image so ephemeral clusters boot rapidly and deterministically without external repository downloads.',
        },
        {
          label: 'D',
          text: 'Grant `roles/editor` directly to each data scientist’s personal account and disable Dataproc IAM checks to simplify job submission.',
        },
        {
          label: 'E',
          text: 'Assign a dedicated, least-privilege custom IAM service account to the Dataproc VM nodes and enable Kerberos (or Personal Cluster Authentication for single-user interactive sessions) to enforce strong authentication and scoped access.',
        },
      ],
      explanation:
        'Replacing slow, network-dependent initialization actions with **Dataproc Custom Images** (built via `generate_custom_image.py` or Packer) bakes all Python/C++ ML packages into the VM boot image, slashing cluster startup from ~11 minutes to ~90 seconds while guaranteeing deterministic, air-gapped reproducibility. To resolve the security audit findings, you replace the overly broad default Compute Engine service account with a **dedicated least-privilege IAM service account** scoped strictly to required GCS/BigQuery resources and enable **Kerberos** (for multi-tenant/cluster-wide Hadoop authentication) or **Personal Cluster Authentication** (to propagate individual user identity on single-user clusters).',
      examTip:
        'Dataproc best practices frequently tested together on PDE: (1) **Custom Images** beat heavy initialization actions for fast, reliable ephemeral cluster startups; (2) NEVER use the default Compute Engine service account (`roles/editor`)—use a **scoped custom service account** plus **Kerberos** / **Personal Cluster Authentication**.',
      distractors: {
        A: 'Switching to a permanent 24/7 cluster wastes substantial compute cost compared to ephemeral job-scoped clusters and fails to fix the default Compute Engine service account security finding.',
        B: 'Compiling C++ libraries at Spark task runtime delays every job execution, still depends on external network repositories, and degrades executor stability.',
        D: 'Granting `roles/editor` violates least privilege and directly worsens the security audit findings.',
      },
    },
    es: {
      question:
        'Un equipo de ciencia de datos crea clústeres efímeros de Dataproc desde Cloud Composer docenas de veces al día para ejecutar pipelines repetibles de ingeniería de características en PySpark ML. Actualmente, la creación de cada clúster tarda 11 minutos porque las initialization actions descargan y compilan `scikit-learn`, `xgboost` y librerías del sistema desde repositorios públicos en cada arranque—fallando ocasionalmente cuando los espejos de PyPI caducan. Además, los auditores señalaron que los clústeres se ejecutan con la cuenta de servicio por defecto de Compute Engine (demasiado permisiva) y sin autenticación fuerte en Hadoop ni autorización acotada. ¿Qué DOS mejoras debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Convertir los clústeres efímeros en un único clúster Dataproc permanente 24/7 compartido por todos los equipos usando la cuenta de servicio por defecto de Compute Engine para instalar paquetes solo una vez.',
        },
        {
          label: 'B',
          text: 'Reemplazar las initialization actions por el parámetro `spark.submit.pyFiles` para descargar y compilar extensiones C++ en cada ejecutor de Spark durante el tiempo de ejecución.',
        },
        {
          label: 'C',
          text: 'Preinstalar todas las librerías Python de ML y dependencias del sistema operativo en una Dataproc Custom Image versionada para que los clústeres efímeros arranquen rápida y determinísticamente sin descargas externas.',
        },
        {
          label: 'D',
          text: 'Otorgar `roles/editor` directamente a la cuenta personal de cada científico de datos y deshabilitar validaciones IAM de Dataproc para simplificar el envío de jobs.',
        },
        {
          label: 'E',
          text: 'Asignar una cuenta de servicio IAM personalizada con mínimo privilegio a los nodos VM de Dataproc y habilitar Kerberos (o Personal Cluster Authentication en sesiones interactivas monousuario) para aplicar autenticación fuerte y acceso acotado.',
        },
      ],
      explanation:
        'Reemplazar initialization actions lentas y dependientes de red por **Dataproc Custom Images** (creadas con `generate_custom_image.py` o Packer) empaqueta las dependencias Python/C++ en la imagen base, reduciendo el arranque de ~11 minutos a ~90 segundos y asegurando reproducibilidad determinista. Para resolver la auditoría de seguridad, se sustituye la cuenta de servicio por defecto de Compute Engine por una **cuenta de servicio IAM dedicada con mínimo privilegio** y se habilita **Kerberos** (o **Personal Cluster Authentication** en clústeres monousuario).',
      examTip:
        'Dos prácticas clave de Dataproc evaluadas a menudo juntas en el PDE: (1) **Custom Images** en vez de initialization actions pesadas para arranques rápidos y fiables; (2) NUNCA usar la cuenta por defecto de Compute Engine—usar **Service Account con mínimo privilegio** + **Kerberos** / **Personal Cluster Authentication**.',
      distractors: {
        A: 'Pasar a un clúster permanente 24/7 desperdicia costos frente a clústeres efímeros y mantiene la vulnerabilidad de la cuenta de servicio por defecto.',
        B: 'Compilar librerías C++ en cada ejecutor durante el runtime ralentiza todos los jobs y mantiene la dependencia de repositorios externos.',
        D: 'Otorgar `roles/editor` viola gravemente el principio de mínimo privilegio y empeora los hallazgos de auditoría.',
      },
    },
  },

  {
    id: 'exam2-22',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'Snapshots', 'Seek', 'Message Replay'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/pubsub/docs/replay-overview',
    codeSnippet: `# Prerequisite: subscription retains acknowledged messages (e.g., 7 days)
gcloud pubsub subscriptions update orders-sub \\
  --retain-acked-messages \\
  --message-retention-duration=7d

# After deploying the fixed Dataflow pipeline, rewind cursor by 6 hours:
gcloud pubsub subscriptions seek orders-sub \\
  --time="2026-05-14T08:00:00Z"`,
    correctAnswers: ['B'],
    en: {
      question:
        'Six hours ago, a faulty currency-conversion deployment in your streaming Dataflow pipeline began writing corrupted `usd_amount` values to BigQuery while still acknowledging every incoming message on the `orders-sub` Pub/Sub subscription. The subscription was configured in advance with `--retain-acked-messages` and a 7-day retention duration. You have deployed the fixed Dataflow pipeline and deleted the corrupted 6-hour partition slice in BigQuery. How should you replay the exact last 6 hours of events with minimal operational effort?',
      options: [
        {
          label: 'A',
          text: 'Ask all upstream order microservices to re-query their operational databases and republish the last 6 hours of orders to the Pub/Sub topic.',
        },
        {
          label: 'B',
          text: 'Run `gcloud pubsub subscriptions seek orders-sub --time=<6-hours-ago-RFC3339>` to rewind the subscription cursor so Pub/Sub redelivers all retained messages published since that timestamp.',
        },
        {
          label: 'C',
          text: 'Create a brand-new subscription on the same topic; Pub/Sub will automatically replay the last 7 days of historical topic messages into the new subscription.',
        },
        {
          label: 'D',
          text: 'Take a Pub/Sub Snapshot of `orders-sub` right now and immediately seek the subscription to that snapshot.',
        },
      ],
      explanation:
        'Because `orders-sub` has `--retain-acked-messages` enabled (or topic-level message retention), Pub/Sub retains acknowledged messages for the configured retention window (up to 31 days). Running **`gcloud pubsub subscriptions seek orders-sub --time=<timestamp>`** rewinds the subscription’s acknowledgment cursor back 6 hours so the fixed Dataflow pipeline automatically reprocesses every message published since that timestamp—no upstream publisher involvement required.',
      examTip:
        'Master Pub/Sub Replay mechanics: (1) Seeking to a **`--time`** requires `--retain-acked-messages` on the subscription (or topic retention); (2) Seeking to a **`--snapshot`** replays messages unacknowledged *at the time the snapshot was created* (taking a snapshot *after* the bug already ACKed messages won’t help!); (3) A brand-new subscription only receives messages published *after* creation unless you explicitly seek it against topic-retained history.',
      distractors: {
        A: 'Coordinating upstream microservices to re-extract and republish 6 hours of orders is slow, error-prone, and risks duplicating messages for all other healthy subscriptions attached to the same topic.',
        C: 'A newly created subscription only receives messages published *after* its creation timestamp by default; it does not automatically replay historical messages without topic retention and an explicit seek.',
        D: 'A Pub/Sub Snapshot captures the acknowledgment state *at the moment the snapshot is taken*. Since the last 6 hours of messages are already acknowledged right now, seeking to a newly created snapshot would not redeliver them.',
      },
    },
    es: {
      question:
        'Hace seis horas, un despliegue defectuoso de conversión de divisas en tu pipeline streaming de Dataflow comenzó a escribir valores `usd_amount` corruptos en BigQuery mientras seguía confirmando (ACK) cada mensaje entrante en la suscripción de Pub/Sub `orders-sub`. La suscripción se configuró previamente con `--retain-acked-messages` y una retención de 7 días. Ya desplegaste el pipeline corregido de Dataflow y eliminaste la franja corrupta de 6 horas en BigQuery. ¿Cómo debes reproducir exactamente las últimas 6 horas de eventos con el mínimo esfuerzo operativo?',
      options: [
        {
          label: 'A',
          text: 'Pedir a todos los microservicios upstream de pedidos que vuelvan a consultar sus bases de datos operacionales y republiquen las últimas 6 horas en el tópico de Pub/Sub.',
        },
        {
          label: 'B',
          text: 'Ejecutar `gcloud pubsub subscriptions seek orders-sub --time=<hace-6-horas-RFC3339>` para retroceder el cursor de la suscripción y que Pub/Sub reentregue todos los mensajes retenidos publicados desde esa marca de tiempo.',
        },
        {
          label: 'C',
          text: 'Crear una suscripción completamente nueva en el mismo tópico; Pub/Sub reproducirá automáticamente los últimos 7 días de historial del tópico en la nueva suscripción.',
        },
        {
          label: 'D',
          text: 'Tomar un Pub/Sub Snapshot de `orders-sub` en este momento y ejecutar inmediatamente un seek hacia ese snapshot.',
        },
      ],
      explanation:
        'Dado que `orders-sub` tiene `--retain-acked-messages` habilitado (o retención a nivel de tópico), Pub/Sub conserva los mensajes confirmados durante la ventana configurada. Ejecutar **`gcloud pubsub subscriptions seek orders-sub --time=<timestamp>`** retrocede el cursor de confirmación 6 horas para que el pipeline corregido de Dataflow reprocese automáticamente todos los mensajes publicados desde esa marca temporal, sin involucrar a los productores.',
      examTip:
        'Domina las reglas de replay en Pub/Sub: (1) Seek por **`--time`** requiere `--retain-acked-messages` (o retención en el tópico); (2) Seek por **`--snapshot`** reproduce mensajes que estaban sin confirmar *cuando se tomó el snapshot* (tomarlo *después* del fallo no sirve); (3) Una suscripción nueva solo recibe mensajes publicados *después* de crearse salvo que hagas seek explícito.',
      distractors: {
        A: 'Coordinar a todos los productores upstream para republicar 6 horas es lento, propenso a errores y duplicaría mensajes en las demás suscripciones sanas del mismo tópico.',
        C: 'Una suscripción nueva solo recibe mensajes publicados tras su creación por defecto; no reproduce automáticamente el historial sin retención en tópico y un seek explícito.',
        D: 'Un Pub/Sub Snapshot captura el estado de confirmación *en el instante en que se crea*. Como los mensajes de las últimas 6 horas ya fueron confirmados, volver a un snapshot recién tomado no los reentregará.',
      },
    },
  },

  {
    id: 'exam2-23',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow Prime', 'Right Fitting', 'Vertical Autoscaling', 'Cost Optimization'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/dataflow-prime',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A Python Apache Beam pipeline on Dataflow performs three stages: (1) reading millions of small clickstream records from Pub/Sub, (2) enriching records via lightweight JSON parsing, and (3) running a memory-intensive Pandas/PyArrow transformation that occasionally peaks at 48 GB RAM per worker during traffic bursts. On standard Dataflow, provisioning `n2-highmem-8` VMs for the entire pipeline wastes 65% of memory spend on the lightweight I/O stages, while smaller VMs crash with out-of-memory (OOM) errors during Stage 3. How can you optimize cost and stability without splitting the pipeline into two separate Dataflow jobs?',
      options: [
        {
          label: 'A',
          text: 'Enable Dataflow FlexRS (Flexible Resource Scheduling) so the streaming pipeline uses preemptible VMs for Stage 3.',
        },
        {
          label: 'B',
          text: 'Attach a 2 TB SSD Persistent Disk to `n2-standard-2` workers and configure Linux swap space inside a custom container to absorb the 48 GB RAM spikes.',
        },
        {
          label: 'C',
          text: 'Enable `--enable_streaming_engine` on standard Dataflow and set `--worker_machine_type=n2-standard-2`; Streaming Engine will automatically resize worker VM memory when OOMs occur.',
        },
        {
          label: 'D',
          text: 'Enable Dataflow Prime (`--dataflow_service_options=enable_prime`) to leverage Right Fitting (applying `min_ram` resource hints strictly to Stage 3 so heterogeneous stages use separate worker pools) and Vertical Autoscaling to dynamically scale memory on OOM pressure.',
        },
      ],
      explanation:
        '**Dataflow Prime** directly solves heterogeneous stage sizing and unpredictable memory spikes inside a single pipeline. **Right Fitting** lets you attach `resource_hints` (such as `min_ram="32GB"` or GPU hints) specifically to the memory-heavy Pandas/PyArrow transform, causing Dataflow Prime to schedule separate, right-sized worker pools per stage instead of over-provisioning the entire job. Simultaneously, **Vertical Autoscaling** automatically detects worker memory pressure/OOMs and dynamically scales up worker memory without manual intervention.',
      examTip:
        'Associate **Dataflow Prime** with two signature features on the PDE exam: (1) **Right Fitting** (heterogeneous worker pools per stage via `resource_hints`, e.g., high-RAM or GPU only on one ML/Pandas stage) and (2) **Vertical Autoscaling** (automatic memory scaling up/down for OOM resilience).',
      distractors: {
        A: 'Dataflow FlexRS is strictly for cost-reduced, delay-tolerant **batch** pipelines (up to 6-hour start delay), not streaming Pub/Sub pipelines, and does not provide per-stage right-sizing.',
        B: 'Relying on disk swap space on tiny VMs causes catastrophic thrashing and latency spikes in streaming Dataflow pipelines.',
        C: 'Standard Dataflow with Streaming Engine supports *horizontal* autoscaling (adding more VMs of the same fixed machine type), NOT Vertical Autoscaling or per-stage Right Fitting; `n2-standard-2` workers will still OOM in Stage 3.',
      },
    },
    es: {
      question:
        'Un pipeline de Apache Beam en Python sobre Dataflow ejecuta tres etapas: (1) lectura de millones de pequeños registros clickstream desde Pub/Sub, (2) enriquecimiento mediante parseo JSON ligero y (3) una transformación intensiva en memoria con Pandas/PyArrow que ocasionalmente alcanza picos de 48 GB de RAM por worker durante ráfagas de tráfico. En Dataflow estándar, aprovisionar VMs `n2-highmem-8` para todo el pipeline desperdicia el 65% del gasto en memoria en las etapas ligeras de E/S, mientras que VMs más pequeñas fallan con errores out-of-memory (OOM) en la Etapa 3. ¿Cómo puedes optimizar costo y estabilidad sin dividir el pipeline en dos jobs de Dataflow separados?',
      options: [
        {
          label: 'A',
          text: 'Habilitar Dataflow FlexRS (Flexible Resource Scheduling) para que el pipeline streaming utilice VMs preemptible en la Etapa 3.',
        },
        {
          label: 'B',
          text: 'Adjuntar un Persistent Disk SSD de 2 TB a workers `n2-standard-2` y configurar espacio swap de Linux dentro de un contenedor personalizado para absorber los picos de 48 GB de RAM.',
        },
        {
          label: 'C',
          text: 'Habilitar `--enable_streaming_engine` en Dataflow estándar y fijar `--worker_machine_type=n2-standard-2`; Streaming Engine redimensionará automáticamente la memoria de las VMs cuando ocurran OOMs.',
        },
        {
          label: 'D',
          text: 'Habilitar Dataflow Prime (`--dataflow_service_options=enable_prime`) para aprovechar Right Fitting (aplicando `resource_hints` como `min_ram` estrictamente en la Etapa 3 para asignar pools de workers separados) y Vertical Autoscaling para escalar memoria dinámicamente ante presión OOM.',
        },
      ],
      explanation:
        '**Dataflow Prime** resuelve directamente pipelines con etapas heterogéneas y picos impredecibles de memoria dentro de un mismo job. **Right Fitting** permite aplicar `resource_hints` (como `min_ram` o GPU) exclusivamente a la transformación pesada de Pandas/PyArrow, creando pools de workers independientes y ajustados por etapa. Además, **Vertical Autoscaling** detecta automáticamente presión de memoria/OOM y escala la RAM de los workers dinámicamente sin intervención manual.',
      examTip:
        'Asocia **Dataflow Prime** con dos características clave en el examen PDE: (1) **Right Fitting** (pools heterogéneos por etapa mediante `resource_hints`) y (2) **Vertical Autoscaling** (escalado automático de memoria ante OOMs).',
      distractors: {
        A: 'Dataflow FlexRS aplica exclusivamente a pipelines **batch** tolerantes a demoras en el inicio (hasta 6 horas), no a pipelines streaming de Pub/Sub, y no ofrece dimensionamiento por etapa.',
        B: 'Usar memoria swap en disco en VMs pequeñas provoca degradación extrema (thrashing) y picos severos de latencia en pipelines streaming.',
        C: 'Dataflow estándar con Streaming Engine realiza autoescalado *horizontal* (más VMs del mismo tipo fijo), NO Vertical Autoscaling ni Right Fitting por etapa; las `n2-standard-2` seguirán sufriendo OOM en la Etapa 3.',
      },
    },
  },

  {
    id: 'exam2-24',
    examId: 'mock-2',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'exam',
    type: 'single',
    selectCount: 1,
    tags: ['Datastream', 'Dataflow', 'CDC', 'SCD Type 2', 'Cloud DLP'],
    source: 'blueprint-scenario',
    docUrl: 'https://cloud.google.com/architecture/streaming-cdc-data-from-mysql-to-bigquery',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A healthcare insurer must replicate real-time CDC events from a production MySQL 8 database into BigQuery. For most tables, replicating current state directly into BigQuery is sufficient. However, for three regulated member-claims tables, compliance mandates that sensitive PII fields be tokenized via Cloud DLP *before* ever landing in BigQuery, enriched against a live Pub/Sub fraud-score stream, and written as Slowly Changing Dimension (SCD) Type 2 history tables preserving `valid_from` and `valid_to` timestamps for every change. Which architecture should you choose for those three regulated tables?',
      options: [
        {
          label: 'A',
          text: 'Use Datastream directly to BigQuery (`Datastream for BigQuery`) because it natively invokes Cloud DLP tokenization, joins Pub/Sub streams, and maintains SCD Type 2 history tables automatically.',
        },
        {
          label: 'B',
          text: 'Use BigQuery Federated Queries (`EXTERNAL_QUERY`) against Cloud SQL for MySQL so analysts query live claims directly without replicating data.',
        },
        {
          label: 'C',
          text: 'Configure Datastream to stream MySQL CDC files (Avro/JSON) into Cloud Storage, and run a Dataflow streaming pipeline (extending the `Datastream to BigQuery` template) to apply Cloud DLP tokenization, join the Pub/Sub fraud-score stream, and perform deduplicated SCD Type 2 merges into BigQuery.',
        },
        {
          label: 'D',
          text: 'Run nightly `mysqldump` exports into Cloud Storage and load them into BigQuery with `WRITE_TRUNCATE` to capture every historical claim state change.',
        },
      ],
      explanation:
        'Native **Datastream for BigQuery** is ideal for zero-pipeline, current-state CDC replication into BigQuery via the Storage Write API. However, native Datastream for BigQuery does NOT support inline Cloud DLP PII tokenization prior to landing, multi-stream joins with Pub/Sub, or custom SCD Type 2 (`valid_from`/`valid_to`) historical modeling. In those scenarios, the recommended Google Cloud pattern is **Datastream -> Cloud Storage -> Dataflow** (customizing the `Datastream to BigQuery` template or Apache Beam pipeline) to redact PII via DLP, enrich with Pub/Sub, and apply SCD Type 2 upserts cleanly into BigQuery.',
      examTip:
        'Know the exact architectural boundary between **Datastream direct-to-BigQuery** (simple low-ops CDC current-state replication) and **Datastream -> GCS -> Dataflow -> BigQuery** (required whenever you need pre-landing PII DLP transformation, multi-stream enrichment, or custom SCD Type 2 history logic).',
      distractors: {
        A: 'Native Datastream for BigQuery replicates raw current-state rows directly into BigQuery; it cannot call Cloud DLP inline before landing, join external Pub/Sub streams, or build custom SCD Type 2 tables.',
        B: 'Federated `EXTERNAL_QUERY` adds analytical query load to the production MySQL OLTP database, does not tokenize PII via DLP, and cannot preserve historical SCD Type 2 changes that MySQL has already overwritten.',
        D: 'Nightly `mysqldump` with `WRITE_TRUNCATE` violates real-time CDC requirements, loses all intra-day intermediate state changes needed for SCD Type 2, and lands raw PII directly in BigQuery.',
      },
    },
    es: {
      question:
        'Una aseguradora de salud debe replicar eventos CDC en tiempo real desde una base de datos MySQL 8 en producción hacia BigQuery. Para la mayoría de las tablas basta con replicar el estado actual directamente en BigQuery. Sin embargo, para tres tablas reguladas de reclamaciones de afiliados, cumplimiento exige tokenizar campos PII mediante Cloud DLP *antes* de que aterricen en BigQuery, enriquecerlos con un stream en vivo de puntuaciones de fraude en Pub/Sub y escribirlos como tablas históricas Slowly Changing Dimension (SCD) Tipo 2 preservando marcas `valid_from` y `valid_to` por cada cambio. ¿Qué arquitectura debes elegir para esas tres tablas reguladas?',
      options: [
        {
          label: 'A',
          text: 'Usar Datastream directamente hacia BigQuery (`Datastream for BigQuery`) porque invoca nativamente la tokenización de Cloud DLP, cruza streams de Pub/Sub y mantiene tablas históricas SCD Tipo 2 automáticamente.',
        },
        {
          label: 'B',
          text: 'Usar consultas federadas de BigQuery (`EXTERNAL_QUERY`) contra Cloud SQL para MySQL para que los analistas consulten las reclamaciones en vivo sin replicar datos.',
        },
        {
          label: 'C',
          text: 'Configurar Datastream para escribir archivos CDC de MySQL (Avro/JSON) en Cloud Storage y ejecutar un pipeline streaming en Dataflow (extendiendo la plantilla `Datastream to BigQuery`) para aplicar tokenización Cloud DLP, cruzar el stream de Pub/Sub y ejecutar merges deduplicados SCD Tipo 2 en BigQuery.',
        },
        {
          label: 'D',
          text: 'Ejecutar exportaciones nocturnas con `mysqldump` hacia Cloud Storage y cargarlas en BigQuery con `WRITE_TRUNCATE` para capturar cada cambio histórico de estado.',
        },
      ],
      explanation:
        '**Datastream for BigQuery** nativo es ideal para replicación CDC de estado actual con mínima operación. Sin embargo, no soporta tokenización PII en línea con Cloud DLP antes de aterrizar, joins con streams de Pub/Sub ni modelado histórico personalizado SCD Tipo 2 (`valid_from`/`valid_to`). Para esos casos, el patrón recomendado en Google Cloud es **Datastream -> Cloud Storage -> Dataflow** (extendiendo la plantilla `Datastream to BigQuery` o un pipeline Beam personalizado) para transformar PII con DLP, enriquecer con Pub/Sub y aplicar merges SCD Tipo 2 en BigQuery.',
      examTip:
        'Conoce la frontera arquitectónica exacta entre **Datastream directo a BigQuery** (replicación CDC simple de estado actual) y **Datastream -> GCS -> Dataflow -> BigQuery** (necesario cuando requieres enmascaramiento/tokenización DLP previo, enriquecimiento multi-stream o historial SCD Tipo 2 personalizado).',
      distractors: {
        A: 'Datastream nativo para BigQuery replica filas de estado actual directamente; no puede invocar Cloud DLP antes de escribir, cruzar streams de Pub/Sub ni construir tablas SCD Tipo 2.',
        B: '`EXTERNAL_QUERY` sobrecarga la base OLTP MySQL de producción, no tokeniza PII con DLP y no puede conservar cambios históricos SCD Tipo 2 ya sobrescritos en MySQL.',
        D: '`mysqldump` nocturno con `WRITE_TRUNCATE` incumple el requisito de tiempo real, pierde todos los cambios intermedios intradía necesarios para SCD Tipo 2 e ingesta PII sin tokenizar en BigQuery.',
      },
    },
  },
];
