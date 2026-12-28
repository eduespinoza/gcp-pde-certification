/**
 * Official-Style Diagnostic Exam (20 Questions)
 * Modeled directly on Google Cloud Professional Data Engineer (GCP PDE)
 * official sample questions and Exam Guide core competencies (4 questions per domain).
 */

export const officialDiagnosticQuestions = [
  // =========================================================================
  // DOMAIN 1: Designing Data Processing Systems (diag-01 to diag-04)
  // =========================================================================
  {
    id: 'diag-01',
    examId: 'official-diagnostic',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Policy Tags', 'Data Masking', 'IAM'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/column-level-security-intro',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'Your enterprise stores employee payroll and personal data in a central BigQuery table (`hr_core.employees`) containing columns such as `employee_id`, `department`, `ssn`, and `annual_salary`. HR specialists must view all columns in plaintext, Finance auditors must view `annual_salary` in plaintext but see only the last four digits of `ssn`, and General Analysts must query `employee_id` and `department` while seeing `ssn` masked to a default value and having no access to `annual_salary`. You must enforce these controls across dozens of similar tables with minimal operational overhead and zero data duplication. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Create three separate BigQuery Authorized Views per table—one each for HR, Finance, and General Analysts—using SQL `CASE` expressions to mask or omit restricted columns, and grant each group access only to its dedicated view dataset.',
        },
        {
          label: 'B',
          text: 'Create BigQuery Row-Level Access Policies on `hr_core.employees` using `SESSION_USER()` predicates to filter which columns are returned to HR, Finance, and General Analysts.',
        },
        {
          label: 'C',
          text: 'Define a Dataplex/Data Catalog taxonomy with Policy Tags (`ssn_tag`, `salary_tag`), attach them to the sensitive columns, configure BigQuery Data Masking rules (`LAST_FOUR_CHARACTERS` for Finance and `DEFAULT_MASKING_VALUE` for Analysts on `ssn_tag`), and grant the Fine-Grained Reader role only to authorized principals.',
        },
        {
          label: 'D',
          text: 'Encrypt the `ssn` and `annual_salary` columns with separate Cloud KMS Customer-Managed Encryption Keys (CMEK) and grant `roles/cloudkms.cryptoKeyDecrypter` to HR and Finance accordingly.',
        },
      ],
      explanation:
        'BigQuery Column-Level Access Control combined with Dynamic Data Masking via Policy Tags is purpose-built for centralized, role-based visibility and partial masking (such as `LAST_FOUR_CHARACTERS` or `DEFAULT_MASKING_VALUE`) on sensitive columns without duplicating data. Once the taxonomy and Policy Tags are configured, applying the same tags across dozens of tables automatically enforces identical Fine-Grained Reader and Masked Reader rules, minimizing administrative overhead.',
      examTip:
        'When a scenario needs role-dependent partial masking or hiding of specific columns across many BigQuery tables with minimal maintenance, choose Policy Tags + Dynamic Data Masking over Authorized Views.',
      distractors: {
        A: 'Authorized Views can hide or transform columns, but maintaining three separate views for every table across dozens of tables creates severe view sprawl and ongoing schema-sync overhead.',
        B: 'Row-Level Access Policies restrict which rows a principal can read, not which individual columns are visible or dynamically masked.',
        D: 'BigQuery CMEK operates at the table or dataset level rather than per-column, and Cloud KMS encryption cannot return format-specific partial masks like the last four digits of an SSN.',
      },
    },
    es: {
      question:
        'Tu empresa almacena nóminas y datos personales de empleados en una tabla central de BigQuery (`hr_core.employees`) con columnas como `employee_id`, `department`, `ssn` y `annual_salary`. Los especialistas de RR. HH. deben ver todas las columnas en texto claro, los auditores de Finanzas deben ver `annual_salary` en texto claro pero solo los últimos cuatro dígitos de `ssn`, y los Analistas Generales deben consultar `employee_id` y `department` viendo `ssn` enmascarado con un valor por defecto y sin acceso a `annual_salary`. Debes aplicar estos controles en docenas de tablas similares con mínima carga operativa y sin duplicar datos. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Crear tres Authorized Views de BigQuery por cada tabla —una para RR. HH., otra para Finanzas y otra para Analistas Generales— usando expresiones SQL `CASE` para enmascarar u omitir columnas restringidas, y otorgar a cada grupo acceso solo a su dataset de vistas.',
        },
        {
          label: 'B',
          text: 'Crear Row-Level Access Policies en BigQuery sobre `hr_core.employees` usando predicados con `SESSION_USER()` para filtrar qué columnas se devuelven a RR. HH., Finanzas y Analistas Generales.',
        },
        {
          label: 'C',
          text: 'Definir una taxonomía en Dataplex/Data Catalog con Policy Tags (`ssn_tag`, `salary_tag`), asociarlos a las columnas sensibles, configurar reglas de BigQuery Data Masking (`LAST_FOUR_CHARACTERS` para Finanzas y `DEFAULT_MASKING_VALUE` para Analistas en `ssn_tag`) y otorgar el rol Fine-Grained Reader solo a las identidades autorizadas.',
        },
        {
          label: 'D',
          text: 'Cifrar las columnas `ssn` y `annual_salary` con claves CMEK distintas de Cloud KMS y otorgar `roles/cloudkms.cryptoKeyDecrypter` a RR. HH. y Finanzas según corresponda.',
        },
      ],
      explanation:
        'El control de acceso a nivel de columna en BigQuery combinado con Dynamic Data Masking mediante Policy Tags está diseñado específicamente para visibilidad basada en roles y enmascaramiento parcial (`LAST_FOUR_CHARACTERS`, `DEFAULT_MASKING_VALUE`) sin duplicar datos. Al reutilizar la misma taxonomía y etiquetas en docenas de tablas, las políticas se aplican de forma centralizada con mínimo mantenimiento.',
      examTip:
        'Cuando un escenario exija ocultar o enmascarar parcialmente columnas según el rol en muchas tablas de BigQuery con bajo mantenimiento, elige Policy Tags + Dynamic Data Masking en lugar de Authorized Views.',
      distractors: {
        A: 'Las Authorized Views pueden ocultar o transformar columnas, pero mantener tres vistas por cada tabla en docenas de tablas genera proliferación de vistas y alto coste de mantenimiento cuando cambian los esquemas.',
        B: 'Las Row-Level Access Policies filtran qué filas puede leer un usuario, no qué columnas individuales son visibles ni su enmascaramiento.',
        D: 'CMEK en BigQuery se aplica a nivel de tabla o dataset, no por columna, y Cloud KMS no proporciona enmascaramiento parcial como mostrar los últimos cuatro dígitos.',
      },
    },
  },

  {
    id: 'diag-02',
    examId: 'official-diagnostic',
    domain: 1,
    subdomain: '1.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud DLP', 'Tokenization', 'FPE', 'Dataflow'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/sensitive-data-protection/docs/pseudonymization',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A healthcare analytics platform ingests patient claims and pharmacy records from two separate upstream systems into BigQuery via Dataflow. Compliance mandates that plaintext 9-digit patient National IDs never be stored in BigQuery. However, data analysts must still be able to perform exact `JOIN` operations across both tables on the patient ID, legacy BI validation rules require the tokenized ID to remain a 9-digit numeric string, and authorized compliance officers must be able to re-identify specific patients during legal audits. Which Sensitive Data Protection (Cloud DLP) transformation should you configure in the ingestion pipeline?',
      options: [
        {
          label: 'A',
          text: 'Apply cryptographic hashing (`CRYPTO_HASH`) using a Cloud KMS-wrapped key so the same National ID always hashes to the same digest across both tables.',
        },
        {
          label: 'B',
          text: 'Apply Format-Preserving Encryption (`CRYPTO_REPLACE_FFX_FPE`) using a Cloud KMS-wrapped key and a numeric common alphabet (`NUMERIC`) before writing records to BigQuery.',
        },
        {
          label: 'C',
          text: 'Apply character masking (`CHARACTER_MASKING`) to replace the first five digits of the National ID with zeros while leaving the last four digits intact.',
        },
        {
          label: 'D',
          text: 'Apply deterministic encryption (`CRYPTO_DETERMINISTIC_CONFIG` using AES-SIV) with a Cloud KMS-wrapped key and a custom surrogate infoType.',
        },
      ],
      explanation:
        'Format-Preserving Encryption (`CRYPTO_REPLACE_FFX_FPE`) in Sensitive Data Protection (Cloud DLP) satisfies every requirement simultaneously: it is deterministic (identical National IDs produce identical tokens so `JOIN`s work across tables), reversible (authorized auditors with key access can re-identify records via `reidentifyContent`), and format-preserving (with `NUMERIC` alphabet, a 9-digit number transforms into a 9-digit numeric token compatible with legacy validation rules).',
      examTip:
        'Remember the Cloud DLP tokenization matrix: deterministic + reversible + format-preserving = `CRYPTO_REPLACE_FFX_FPE`; deterministic + reversible + arbitrary base64 string = `CRYPTO_DETERMINISTIC_CONFIG`; deterministic + irreversible = `CRYPTO_HASH`.',
      distractors: {
        A: '`CRYPTO_HASH` (HMAC-SHA256) is one-way/irreversible—breaking the legal audit re-identification requirement—and outputs a fixed-length hash string rather than a 9-digit numeric string.',
        C: '`CHARACTER_MASKING` is destructive/irreversible and causes collisions between different patients sharing the same last four digits, corrupting cross-table `JOIN`s.',
        D: '`CRYPTO_DETERMINISTIC_CONFIG` (AES-SIV) is deterministic and reversible, but it outputs a base64-encoded ciphertext string (optionally prefixed by a surrogate infoType), which violates the legacy 9-digit numeric format constraint.',
      },
    },
    es: {
      question:
        'Una plataforma de analítica sanitaria ingesta reclamaciones de pacientes y registros de farmacia desde dos sistemas distintos hacia BigQuery mediante Dataflow. La normativa exige que los identificadores nacionales de 9 dígitos nunca se almacenen en texto claro en BigQuery. Sin embargo, los analistas deben poder hacer `JOIN` exactos entre ambas tablas por el ID del paciente, las reglas heredadas de BI exigen que el ID tokenizado siga siendo una cadena numérica de 9 dígitos y los oficiales de cumplimiento autorizados deben poder reidentificar pacientes específicos en auditorías legales. ¿Qué transformación de Sensitive Data Protection (Cloud DLP) debes configurar en el pipeline de ingesta?',
      options: [
        {
          label: 'A',
          text: 'Aplicar hash criptográfico (`CRYPTO_HASH`) con una clave envuelta en Cloud KMS para que el mismo ID nacional genere siempre el mismo digest en ambas tablas.',
        },
        {
          label: 'B',
          text: 'Aplicar cifrado con preservación de formato (`CRYPTO_REPLACE_FFX_FPE`) usando una clave envuelta en Cloud KMS y el alfabeto común `NUMERIC` antes de escribir los registros en BigQuery.',
        },
        {
          label: 'C',
          text: 'Aplicar enmascaramiento de caracteres (`CHARACTER_MASKING`) para sustituir los primeros cinco dígitos por ceros y mantener intactos los últimos cuatro dígitos.',
        },
        {
          label: 'D',
          text: 'Aplicar cifrado determinista (`CRYPTO_DETERMINISTIC_CONFIG` con AES-SIV) usando una clave envuelta en Cloud KMS y un infoType sustituto personalizado.',
        },
      ],
      explanation:
        '`CRYPTO_REPLACE_FFX_FPE` (Format-Preserving Encryption) en Sensitive Data Protection cumple los tres requisitos a la vez: es determinista (permite `JOIN` consistentes entre tablas), reversible (los auditores con acceso a la clave pueden reidentificar con `reidentifyContent`) y preserva el formato (con alfabeto `NUMERIC`, un número de 9 dígitos se transforma en otro token numérico de 9 dígitos).',
      examTip:
        'Recuerda la matriz de Cloud DLP: determinista + reversible + preserva formato = `CRYPTO_REPLACE_FFX_FPE`; determinista + reversible + cadena base64 = `CRYPTO_DETERMINISTIC_CONFIG`; determinista + irreversible = `CRYPTO_HASH`.',
      distractors: {
        A: '`CRYPTO_HASH` (HMAC-SHA256) es irreversible —incumpliendo la reidentificación legal— y devuelve un hash de longitud fija en vez de 9 dígitos numéricos.',
        C: '`CHARACTER_MASKING` es destructivo (irreversible) y provoca colisiones entre pacientes con los mismos últimos cuatro dígitos, arruinando los `JOIN`.',
        D: '`CRYPTO_DETERMINISTIC_CONFIG` (AES-SIV) es determinista y reversible, pero genera un texto cifrado en base64 (con prefijo de infoType opcional), incumpliendo el requisito de formato numérico de 9 dígitos.',
      },
    },
  },

  {
    id: 'diag-03',
    examId: 'official-diagnostic',
    domain: 1,
    subdomain: '1.4',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Transfer Appliance', 'Data Migration', 'Cloud Storage'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/architecture/migration-to-google-cloud-transferring-your-large-datasets',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'Your company is decommissioning an on-premises data center and must migrate 500 TB of historical Parquet archive files to Cloud Storage within 14 days. The data center currently has a single 100 Mbps internet link that is shared with other business operations and cannot be upgraded before the lease expires. You need a reliable migration strategy that meets the 14-day deadline at reasonable cost. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Deploy a fleet of Storage Transfer Service for on-premises data agents across 10 local servers to transfer the 500 TB in parallel over the internet link.',
        },
        {
          label: 'B',
          text: 'Run `gcloud storage cp --recursive` with parallel composite uploads enabled from multiple high-CPU on-premises Linux hosts.',
        },
        {
          label: 'C',
          text: 'Order a new 10 Gbps Dedicated Interconnect circuit to the nearest Google Cloud colocation facility and stream the 500 TB over private RFC 1918 space.',
        },
        {
          label: 'D',
          text: 'Order multiple Google Cloud Transfer Appliances, copy the 500 TB locally over the internal high-speed LAN, ship the encrypted appliances back to Google for ingestion into Cloud Storage, and run a final incremental sync if needed.',
        },
      ],
      explanation:
        'At 100 Mbps (12.5 MB/s ≈ 1.08 TB/day at 100% theoretical saturation), transferring 500 TB over the existing WAN link would take over 460 days—making any online transfer impossible within 14 days. Physical transfer via Google Cloud Transfer Appliances (such as multiple TA300 units) bypasses the 100 Mbps WAN bottleneck by ingesting data locally over 10/40 Gbps LAN and shipping encrypted hardware directly to Google for Cloud Storage upload.',
      examTip:
        'Always do quick bandwidth math on migration questions: 100 Mbps ≈ 1 TB/day max; if transfer time exceeds ~1 week or the project deadline (especially >100 TB on slow links), choose Transfer Appliance.',
      distractors: {
        A: 'Adding Storage Transfer Service agents improves local disk/host parallelism, but all agents still contend for the same 100 Mbps WAN bottleneck (~15 TB maximum over 14 days).',
        B: 'Parallel composite uploads in `gcloud storage` cannot exceed the physical 100 Mbps internet link capacity.',
        C: 'Provisioning a new Dedicated Interconnect requires physical colocation cross-connects and carrier lead times that typically take several weeks to months, missing the 14-day deadline, and is cost-prohibitive for a one-time decommission.',
      },
    },
    es: {
      question:
        'Tu empresa va a cerrar un centro de datos on-premises y debe migrar 500 TB de archivos históricos en formato Parquet a Cloud Storage en un plazo de 14 días. El centro de datos dispone actualmente de un único enlace a internet de 100 Mbps compartido con otras operaciones y no puede ampliarse antes de que venza el contrato. Necesitas una estrategia de migración fiable que cumpla el plazo de 14 días a un coste razonable. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Desplegar una flota de agentes de Storage Transfer Service para datos on-premises en 10 servidores locales para transferir los 500 TB en paralelo por el enlace de internet.',
        },
        {
          label: 'B',
          text: 'Ejecutar `gcloud storage cp --recursive` con cargas compuestas paralelas habilitadas desde varios servidores Linux locales de alto rendimiento.',
        },
        {
          label: 'C',
          text: 'Contratar un nuevo circuito Dedicated Interconnect de 10 Gbps en la instalación de coubicación de Google Cloud más cercana y transferir los 500 TB por direccionamiento privado.',
        },
        {
          label: 'D',
          text: 'Solicitar varios dispositivos Google Cloud Transfer Appliance, copiar los 500 TB localmente a través de la LAN interna de alta velocidad, enviar los equipos cifrados a Google para su ingesta en Cloud Storage y ejecutar una sincronización incremental final si fuera necesario.',
        },
      ],
      explanation:
        'A 100 Mbps (12.5 MB/s ≈ 1.08 TB/día al 100 % teórico), transferir 500 TB por red tardaría más de 460 días, haciendo inviable cualquier método online en 14 días. Transfer Appliance (usando varias unidades en paralelo, como TA300) evita el cuello de botella WAN cargando datos por la LAN local de alta velocidad y enviando el hardware cifrado a Google.',
      examTip:
        'Haz siempre el cálculo rápido de ancho de banda: 100 Mbps ≈ 1 TB/día como máximo; si la transferencia por red supera el plazo o supera una semana con cientos de TB, elige Transfer Appliance.',
      distractors: {
        A: 'Añadir agentes de Storage Transfer Service paraleliza la lectura local, pero todos siguen limitados por el mismo enlace WAN de 100 Mbps (~15 TB máximo en 14 días).',
        B: 'Las cargas compuestas paralelas de `gcloud storage` no pueden superar la capacidad física de 100 Mbps del enlace a internet.',
        C: 'Aprovisionar Dedicated Interconnect requiere cableado físico y plazos de operador de semanas o meses, incumpliendo los 14 días, además de resultar caro para una migración puntual.',
      },
    },
  },

  {
    id: 'diag-04',
    examId: 'official-diagnostic',
    domain: 1,
    subdomain: '1.1',
    difficulty: 'official',
    type: 'multi',
    selectCount: 2,
    tags: ['VPC Service Controls', 'Organization Policy', 'Data Residency', 'Security'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/vpc-service-controls/docs/overview',
    codeSnippet: null,
    correctAnswers: ['A', 'D'],
    en: {
      question:
        'A regulated European bank is building a data platform in Google Cloud using BigQuery and Cloud Storage. Strict banking regulators enforce two non-negotiable requirements: (1) no engineer or CI/CD pipeline may create BigQuery datasets, Cloud Storage buckets, or processing resources outside European Union locations; and (2) even if a valid IAM credential with `roles/bigquery.dataViewer` is compromised, an attacker must be prevented from exporting or copying data from BigQuery or Cloud Storage to an unauthorized external Google Cloud project or public internet endpoint. Which two controls should you implement? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Configure the Organization Policy constraint `constraints/gcp.resourceLocations` at the folder or organization level to allow only `in:eu-locations`.',
        },
        {
          label: 'B',
          text: 'Enable Private Google Access on all VPC subnets used by Compute Engine and Dataflow workers.',
        },
        {
          label: 'C',
          text: 'Encrypt all BigQuery datasets and Cloud Storage buckets with Customer-Managed Encryption Keys (CMEK) located in `europe-west4`.',
        },
        {
          label: 'D',
          text: 'Create a VPC Service Controls perimeter enclosing the bank’s projects and protecting `bigquery.googleapis.com` and `storage.googleapis.com` with strict ingress and egress policies.',
        },
        {
          label: 'E',
          text: 'Configure VPC Firewall egress rules on all subnets to deny outbound TCP port 443 traffic to non-Google IP ranges.',
        },
      ],
      explanation:
        'Requirement (1) — preventive data residency — is enforced by the `constraints/gcp.resourceLocations` Organization Policy (`in:eu-locations`), which blocks resource creation outside EU regions/multi-regions at API time. Requirement (2) — preventing API-level data exfiltration even with compromised IAM credentials — requires a VPC Service Controls (VPC-SC) perimeter protecting the BigQuery and Cloud Storage APIs so data cannot cross the perimeter boundary into unauthorized projects or external networks.',
      examTip:
        'Pair `constraints/gcp.resourceLocations` for preventive regional/data-residency compliance with VPC Service Controls for mitigating data exfiltration from managed APIs like BigQuery and GCS.',
      distractors: {
        B: 'Private Google Access allows VMs without external IPs to call Google APIs internally, but it does not block a stolen IAM credential from calling BigQuery/GCS APIs from outside the VPC or copying data to an external project.',
        C: 'CMEK controls encryption key ownership and residency, but it does not stop engineers from creating resources in non-EU locations nor prevent an authorized reader from exporting decrypted query results to another project.',
        E: 'VPC Firewall rules only inspect network traffic from VMs inside the VPC; managed serverless API operations such as BigQuery `EXPORT DATA` or cross-project `bq cp` execute outside VPC VM interfaces.',
      },
    },
    es: {
      question:
        'Un banco europeo regulado está construyendo una plataforma de datos en Google Cloud con BigQuery y Cloud Storage. Los reguladores bancarios exigen dos requisitos innegociables: (1) ningún ingeniero ni pipeline de CI/CD debe poder crear datasets de BigQuery, buckets de Cloud Storage ni recursos de procesamiento fuera de ubicaciones de la Unión Europea; y (2) incluso si una credencial IAM válida con `roles/bigquery.dataViewer` resulta comprometida, debe impedirse que un atacante exporte o copie datos de BigQuery o Cloud Storage hacia un proyecto externo no autorizado o un destino público en internet. ¿Qué dos controles debes implementar? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Configurar la restricción de Organization Policy `constraints/gcp.resourceLocations` a nivel de carpeta u organización permitiendo únicamente `in:eu-locations`.',
        },
        {
          label: 'B',
          text: 'Habilitar Private Google Access en todas las subredes VPC usadas por workers de Compute Engine y Dataflow.',
        },
        {
          label: 'C',
          text: 'Cifrar todos los datasets de BigQuery y buckets de Cloud Storage con Customer-Managed Encryption Keys (CMEK) ubicadas en `europe-west4`.',
        },
        {
          label: 'D',
          text: 'Crear un perímetro de VPC Service Controls que englobe los proyectos del banco y proteja `bigquery.googleapis.com` y `storage.googleapis.com` con políticas estrictas de ingress y egress.',
        },
        {
          label: 'E',
          text: 'Configurar reglas de firewall de salida (egress) en la VPC para denegar el tráfico TCP saliente por el puerto 443 hacia rangos IP ajenos a Google.',
        },
      ],
      explanation:
        'El requisito (1) —residencia preventiva de datos— se garantiza mediante la Organization Policy `constraints/gcp.resourceLocations` (`in:eu-locations`), que rechaza en el API la creación de recursos fuera de la UE. El requisito (2) —evitar la exfiltración de datos incluso con credenciales IAM comprometidas— exige un perímetro de VPC Service Controls que proteja los servicios BigQuery y Cloud Storage contra copias o exportaciones fuera del perímetro.',
      examTip:
        'Combina `constraints/gcp.resourceLocations` para residencia preventiva de datos con VPC Service Controls para frenar la exfiltración de datos en servicios gestionados como BigQuery y GCS.',
      distractors: {
        B: 'Private Google Access permite que VMs sin IP pública accedan internamente a APIs de Google, pero no impide que una credencial robada invoque BigQuery/GCS desde fuera de la VPC o copie datos a un proyecto externo.',
        C: 'CMEK controla la residencia y ciclo de vida de la clave de cifrado, pero no bloquea la creación de recursos fuera de la UE ni impide que un lector autorizado exporte datos ya descifrados a otro proyecto.',
        E: 'Las reglas de firewall VPC solo filtran tráfico de red originado en VMs; operaciones gestionadas como `EXPORT DATA` o copias entre proyectos en BigQuery se ejecutan fuera de las interfaces de red de la VPC.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 2: Ingesting and Processing the Data (diag-05 to diag-08)
  // =========================================================================
  {
    id: 'diag-05',
    examId: 'official-diagnostic',
    domain: 2,
    subdomain: '2.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Composer', 'Apache Airflow', 'Orchestration'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/composer/docs/concepts/overview',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'Your data engineering team runs a complex nightly ELT workflow with 40 interdependent tasks across Google Cloud: waiting for daily partner CSV drops in Cloud Storage, launching an ephemeral Dataproc Spark job to cleanse records, executing a Dataflow Flex Template for enrichment, running dependent BigQuery SQL transformations, and alerting on SLA misses with automatic retries and backfill support. The team already writes Python-based Apache Airflow DAGs and wants a fully managed orchestration service. Which service should you choose?',
      options: [
        {
          label: 'A',
          text: 'Use Cloud Scheduler to publish cron messages to Pub/Sub topics that trigger Cloud Run functions for each downstream stage.',
        },
        {
          label: 'B',
          text: 'Use Cloud Composer with Python DAGs leveraging built-in Google Cloud operators (`DataprocSubmitJobOperator`, `DataflowStartFlexTemplateOperator`, `BigQueryInsertJobOperator`) and deferrable GCS sensors.',
        },
        {
          label: 'C',
          text: 'Use Dataproc Workflow Templates to define the 40-step dependency graph and schedule executions via Cloud Scheduler.',
        },
        {
          label: 'D',
          text: 'Use Cloud Workflows with a YAML state machine calling the REST APIs of Dataproc, Dataflow, and BigQuery directly.',
        },
      ],
      explanation:
        'Cloud Composer is Google Cloud’s fully managed Apache Airflow service, making it the ideal fit for complex, multi-service data pipelines requiring Python DAGs, deferrable sensors waiting on GCS arrivals, SLA miss alerting, backfill/catchup capabilities, and first-class operators across Dataproc, Dataflow, and BigQuery—while letting the team reuse existing Airflow skills directly.',
      examTip:
        'Choose Cloud Composer whenever a data pipeline needs complex DAG dependencies, backfills, SLA tracking, Python/Airflow portability, and orchestration across multiple GCP data services.',
      distractors: {
        A: 'Cloud Scheduler + Pub/Sub + Cloud Run functions lacks native DAG dependency visualization, stateful backfills, SLA monitoring, and centralized retry orchestration across 40 interdependent tasks.',
        C: 'Dataproc Workflow Templates only orchestrate Hadoop/Spark jobs within Dataproc clusters; they cannot natively wait on GCS sensors or orchestrate Dataflow and BigQuery jobs in a unified DAG.',
        D: 'Cloud Workflows is great for lightweight serverless API choreography in YAML/JSON, but it lacks Airflow’s native data-engineering features (Python DAG reuse, rich deferrable GCS sensors, backfill UI, and SLA miss alerts).',
      },
    },
    es: {
      question:
        'Tu equipo de ingeniería de datos ejecuta un flujo ELT nocturno complejo con 40 tareas interdependientes en Google Cloud: esperar archivos CSV diarios de socios en Cloud Storage, lanzar un trabajo Spark en un clúster efímero de Dataproc para limpieza, ejecutar un Dataflow Flex Template de enriquecimiento, correr transformaciones SQL dependientes en BigQuery y alertar ante incumplimientos de SLA con reintentos automáticos y soporte de backfills. El equipo ya escribe DAGs de Apache Airflow en Python y busca un servicio totalmente gestionado. ¿Qué servicio debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Usar Cloud Scheduler para publicar mensajes cron en tópicos de Pub/Sub que disparen funciones de Cloud Run para cada etapa posterior.',
        },
        {
          label: 'B',
          text: 'Usar Cloud Composer con DAGs en Python aprovechando operadores nativos de Google Cloud (`DataprocSubmitJobOperator`, `DataflowStartFlexTemplateOperator`, `BigQueryInsertJobOperator`) y sensores diferibles de GCS.',
        },
        {
          label: 'C',
          text: 'Usar Dataproc Workflow Templates para definir el grafo de dependencias de 40 pasos y programar las ejecuciones con Cloud Scheduler.',
        },
        {
          label: 'D',
          text: 'Usar Cloud Workflows con una máquina de estados en YAML que invoque directamente las APIs REST de Dataproc, Dataflow y BigQuery.',
        },
      ],
      explanation:
        'Cloud Composer es el servicio gestionado de Apache Airflow en Google Cloud y encaja perfectamente en flujos complejos multiservicio que requieren DAGs en Python, sensores diferibles para ficheros en GCS, alertas de SLA, gestión de backfills y operadores nativos para Dataproc, Dataflow y BigQuery, reutilizando además la experiencia previa del equipo.',
      examTip:
        'Elige Cloud Composer cuando el pipeline de datos necesite dependencias DAG complejas, backfills, control de SLA, portabilidad con Airflow en Python y orquestación entre múltiples servicios de datos de GCP.',
      distractors: {
        A: 'Cloud Scheduler + Pub/Sub + Cloud Run carece de gestión nativa de dependencias DAG, backfills, monitoreo de SLA y reintentos coordinados para 40 tareas dependientes.',
        C: 'Dataproc Workflow Templates solo orquesta trabajos dentro de clústeres Dataproc; no puede orquestar sensores de GCS, Dataflow y BigQuery en un único DAG.',
        D: 'Cloud Workflows es excelente para coreografía ligera de APIs en YAML/JSON, pero carece del ecosistema de ingeniería de datos de Airflow (reutilización de DAGs Python, sensores diferibles, interfaz de backfills y alertas de SLA).',
      },
    },
  },

  {
    id: 'diag-06',
    examId: 'official-diagnostic',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Apache Beam', 'Windowing', 'Late Data'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/dataflow/docs/concepts/streaming-pipelines',
    codeSnippet: `# Current streaming Apache Beam (Python) transform
events = (
    p
    | "ReadPubSub" >> beam.io.ReadFromPubSub(
        subscription=SUB, timestamp_attribute="event_ts"
    )
    | "Parse" >> beam.Map(parse_json)
    | "Window" >> beam.WindowInto(beam.window.FixedWindows(300))
    | "AvgTemp" >> beam.CombinePerKey(beam.combiners.MeanCombineFn())
    | "WriteBQ" >> beam.io.WriteToBigQuery(TABLE)
)`,
    correctAnswers: ['A'],
    en: {
      question:
        'You operate the streaming Dataflow pipeline shown above, which ingests IoT factory sensor readings from Pub/Sub using event-time timestamps (`event_ts`). Operations engineers report two problems: (1) dashboards only update every 5 minutes instead of showing a rolling 5-minute average refreshed every 1 minute, and (2) sensors on intermittent Wi-Fi frequently reconnect up to 15–20 minutes late, causing their readings to be silently dropped. You want late readings arriving up to 20 minutes past the watermark to emit updated cumulative averages for their original windows. How should you modify the `Window` transform?',
      options: [
        {
          label: 'A',
          text: 'Use `SlidingWindows(size=300, period=60)` with `allowed_lateness=1200`, `trigger=AfterWatermark(late=AfterPane.element_count(1))`, and `accumulation_mode=AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'B',
          text: 'Use `FixedWindows(60)` with `allowed_lateness=1200`, `trigger=AfterWatermark(late=AfterPane.element_count(1))`, and `accumulation_mode=AccumulationMode.DISCARDING`.',
        },
        {
          label: 'C',
          text: 'Use `Sessions(gap_size=300)` with `allowed_lateness=1200` and `accumulation_mode=AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'D',
          text: 'Use `SlidingWindows(size=60, period=300)` with the default trigger and `allowed_lateness=0`.',
        },
      ],
      explanation:
        'A rolling 5-minute average updated every 1 minute is defined by `SlidingWindows(size=300, period=60)` (300-second window duration, 60-second slide period). Setting `allowed_lateness=1200` keeps window state for 20 minutes after the watermark passes so late-arriving IoT readings are not dropped. Adding `AfterWatermark(late=AfterPane.element_count(1))` with `AccumulationMode.ACCUMULATING` ensures each late element triggers a recalculated, cumulative 5-minute average rather than only a partial delta.',
      examTip:
        'In Apache Beam: rolling/moving aggregates = `SlidingWindows(size, period)`; keeping delayed events = `allowed_lateness` (in seconds); emitting full updated totals on late data = `ACCUMULATING` mode + late trigger.',
      distractors: {
        B: '`FixedWindows(60)` produces non-overlapping 1-minute buckets instead of 5-minute rolling averages, and `DISCARDING` mode emits only the late delta rather than the updated cumulative window average.',
        C: 'Session windows (`Sessions`) create variable-length windows per key separated by inactivity gaps, not fixed 5-minute rolling intervals refreshed every minute.',
        D: '`SlidingWindows(size=60, period=300)` reverses size and period (creating 1-minute windows every 5 minutes, leaving 4-minute gaps) and `allowed_lateness=0` continues dropping all late data.',
      },
    },
    es: {
      question:
        'Operas el pipeline de streaming en Dataflow mostrado arriba, que ingesta lecturas de sensores IoT industriales desde Pub/Sub usando marcas de tiempo de evento (`event_ts`). Los ingenieros de operaciones reportan dos problemas: (1) los paneles solo se actualizan cada 5 minutos en lugar de mostrar un promedio móvil de 5 minutos actualizado cada 1 minuto, y (2) los sensores con Wi-Fi intermitente se reconectan a menudo con 15–20 minutos de retraso y sus lecturas se descartan silenciosamente. Quieres que las lecturas tardías de hasta 20 minutos tras el watermark emitan promedios acumulados actualizados para sus ventanas originales. ¿Cómo debes modificar la transformación `Window`?',
      options: [
        {
          label: 'A',
          text: 'Usar `SlidingWindows(size=300, period=60)` con `allowed_lateness=1200`, `trigger=AfterWatermark(late=AfterPane.element_count(1))` y `accumulation_mode=AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'B',
          text: 'Usar `FixedWindows(60)` con `allowed_lateness=1200`, `trigger=AfterWatermark(late=AfterPane.element_count(1))` y `accumulation_mode=AccumulationMode.DISCARDING`.',
        },
        {
          label: 'C',
          text: 'Usar `Sessions(gap_size=300)` con `allowed_lateness=1200` y `accumulation_mode=AccumulationMode.ACCUMULATING`.',
        },
        {
          label: 'D',
          text: 'Usar `SlidingWindows(size=60, period=300)` con el trigger por defecto y `allowed_lateness=0`.',
        },
      ],
      explanation:
        'Un promedio móvil de 5 minutos actualizado cada 1 minuto corresponde a `SlidingWindows(size=300, period=60)` (300 s de duración, 60 s de deslizamiento). Configurar `allowed_lateness=1200` retiene el estado de la ventana 20 minutos después del watermark para aceptar datos tardíos, y combinar `AfterWatermark(late=AfterPane.element_count(1))` con `AccumulationMode.ACCUMULATING` garantiza que cada evento tardío recalcule y emita el promedio acumulado completo de la ventana.',
      examTip:
        'En Apache Beam: promedios móviles = `SlidingWindows(size, period)`; aceptar eventos tardíos = `allowed_lateness` (segundos); emitir totales actualizados acumulados = modo `ACCUMULATING` + trigger para datos tardíos.',
      distractors: {
        B: '`FixedWindows(60)` genera bloques de 1 minuto sin solapamiento en vez de promedios móviles de 5 minutos, y el modo `DISCARDING` emitiría solo los elementos tardíos en lugar del promedio acumulado completo.',
        C: 'Las ventanas de sesión (`Sessions`) crean intervalos de duración variable por clave según huecos de inactividad, no ventanas móviles fijas de 5 minutos cada minuto.',
        D: '`SlidingWindows(size=60, period=300)` invierte tamaño y periodo (ventanas de 1 minuto cada 5 minutos, dejando huecos de 4 minutos) y `allowed_lateness=0` sigue descartando todos los datos tardíos.',
      },
    },
  },

  {
    id: 'diag-07',
    examId: 'official-diagnostic',
    domain: 2,
    subdomain: '2.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Pub/Sub', 'BigQuery Subscription', 'Streaming Ingestion'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/pubsub/docs/bigquery',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A mobile gaming studio publishes 80,000 JSON telemetry events per second to a Cloud Pub/Sub topic. Every event already matches the target BigQuery table schema, and no enrichment, windowing, or custom row transformation is needed before landing in BigQuery. You must enforce strict schema compliance, route any malformed or undeliverable messages to a dead-letter topic, maintain low-latency streaming ingestion, and minimize both compute costs and operational overhead. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Deploy the Google-provided Pub/Sub to BigQuery Dataflow template with Streaming Engine and autoscaling enabled, routing parse errors to a dead-letter table.',
        },
        {
          label: 'B',
          text: 'Create a Pub/Sub Cloud Storage subscription that writes Avro files every 5 minutes and trigger a BigQuery scheduled load job to ingest the files.',
        },
        {
          label: 'C',
          text: 'Configure a Pub/Sub push subscription targeting a Cloud Run service that parses each event and writes rows using the legacy BigQuery `tabledata.insertAll` streaming API.',
        },
        {
          label: 'D',
          text: 'Attach a Pub/Sub schema to the topic and create a Pub/Sub BigQuery subscription (`use_topic_schema` enabled) with a dead-letter topic configured to write directly into the BigQuery table.',
        },
      ],
      explanation:
        'A Pub/Sub BigQuery subscription writes messages directly from Pub/Sub into an existing BigQuery table using the BigQuery Storage Write API with zero intermediate compute infrastructure (no Dataflow workers or Cloud Run instances to manage or pay for). Attaching a Pub/Sub schema enforces schema validation at publish time, and configuring a dead-letter topic captures messages that fail delivery to BigQuery.',
      examTip:
        'When streaming from Pub/Sub to BigQuery with ZERO transformations required, prefer a direct Pub/Sub BigQuery Subscription over Dataflow to eliminate worker compute cost and pipeline operations.',
      distractors: {
        A: 'Dataflow works well when transformations, joins, or windowing are needed, but running streaming Dataflow workers for a pure pass-through load adds unnecessary compute cost and pipeline management overhead.',
        B: 'Staging files in Cloud Storage every 5 minutes sacrifices low-latency streaming ingestion and introduces extra storage and scheduling orchestration.',
        C: 'Handling 80,000 events/sec via per-message Cloud Run invocations and the legacy `tabledata.insertAll` API incurs significantly higher compute and streaming-insert costs and operational tuning.',
      },
    },
    es: {
      question:
        'Un estudio de videojuegos móviles publica 80.000 eventos de telemetría JSON por segundo en un tópico de Cloud Pub/Sub. Cada evento coincide exactamente con el esquema de la tabla destino en BigQuery y no se necesita enriquecimiento, ventanas ni transformaciones personalizadas antes de cargar en BigQuery. Debes aplicar validación estricta de esquema, enviar mensajes malformados o no entregables a un tópico dead-letter, mantener baja latencia en streaming y minimizar tanto el coste de cómputo como la carga operativa. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Desplegar la plantilla proporcionada por Google de Dataflow «Pub/Sub to BigQuery» con Streaming Engine y autoescalado, enviando errores de parseo a una tabla dead-letter.',
        },
        {
          label: 'B',
          text: 'Crear una suscripción de Pub/Sub a Cloud Storage que escriba archivos Avro cada 5 minutos y programar un trabajo de carga en BigQuery para ingestar los archivos.',
        },
        {
          label: 'C',
          text: 'Configurar una suscripción push de Pub/Sub hacia un servicio de Cloud Run que procese cada evento y escriba filas mediante la API heredada `tabledata.insertAll` de BigQuery.',
        },
        {
          label: 'D',
          text: 'Asociar un esquema de Pub/Sub al tópico y crear una Pub/Sub BigQuery subscription (con `use_topic_schema` habilitado) y un tópico dead-letter configurado para escribir directamente en la tabla de BigQuery.',
        },
      ],
      explanation:
        'Una Pub/Sub BigQuery subscription escribe directamente desde Pub/Sub en BigQuery mediante la Storage Write API sin infraestructura intermedia de cómputo (sin workers de Dataflow ni instancias de Cloud Run que pagar ni gestionar). El esquema en Pub/Sub valida el formato y el dead-letter topic captura cualquier mensaje que no pueda entregarse.',
      examTip:
        'Cuando ingieras desde Pub/Sub a BigQuery sin transformaciones (0 lógica de transformación), elige siempre una Pub/Sub BigQuery Subscription directa en lugar de Dataflow para ahorrar cómputo y operación.',
      distractors: {
        A: 'Dataflow es ideal cuando hay transformaciones, joins o windowing, pero desplegar workers de streaming solo para copiar datos sin cambios añade coste de cómputo y gestión innecesaria.',
        B: 'Escribir archivos cada 5 minutos en Cloud Storage rompe la ingesta en streaming de baja latencia y añade orquestación adicional.',
        C: 'Procesar 80.000 eventos/s mediante invocaciones en Cloud Run y la API heredada `tabledata.insertAll` genera altos costes de cómputo y de inserción en streaming, además de mayor complejidad operativa.',
      },
    },
  },

  {
    id: 'diag-08',
    examId: 'official-diagnostic',
    domain: 2,
    subdomain: '2.3',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Hadoop Migration', 'Cloud Storage', 'Metastore'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/architecture/hadoop/hadoop-gcp-migration-jobs',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A retail company operates a 40-node on-premises Hadoop cluster running 120 nightly Apache Spark (PySpark and Scala) and Apache Hive batch jobs over HDFS data. The batch window lasts only 3 hours per night, leaving the cluster idle for 21 hours a day. The company wants to migrate to Google Cloud within 6 weeks with minimal code changes, decouple storage from compute, and pay for compute only while jobs are actively executing. What architecture should you recommend?',
      options: [
        {
          label: 'A',
          text: 'Rewrite all 120 Spark and Hive jobs as Apache Beam pipelines and execute them nightly as batch jobs on Dataflow.',
        },
        {
          label: 'B',
          text: 'Create a single long-running 40-node Dataproc cluster backed by Persistent Disks for HDFS, copy the data to HDFS, and schedule a Cloud Run function to stop and start the cluster VMs outside the 3-hour batch window.',
        },
        {
          label: 'C',
          text: 'Migrate HDFS datasets to Cloud Storage (updating `hdfs://` paths to `gs://` via the Cloud Storage connector), migrate the Hive metadata to Dataproc Metastore, and execute jobs on ephemeral Dataproc clusters (or Dataproc Serverless for Spark) that spin up per batch run and terminate upon completion.',
        },
        {
          label: 'D',
          text: 'Deploy a self-managed open-source Hadoop cluster on Compute Engine VMs with Local SSDs attached for HDFS storage to match the on-premises hardware topology.',
        },
      ],
      explanation:
        'Cloud Dataproc is Google Cloud’s managed Spark/Hadoop service designed for lift-and-evolve migrations with minimal code changes. Moving HDFS data to Cloud Storage (using the built-in GCS connector) and metadata to Dataproc Metastore cleanly decouples durable storage and table catalogs from compute—enabling job-scoped ephemeral Dataproc clusters (or Dataproc Serverless) that incur zero idle compute charges during the remaining 21 hours.',
      examTip:
        'The canonical Hadoop/Spark migration pattern on GCP is: HDFS -> Cloud Storage (`gs://`), Hive Metastore -> Dataproc Metastore, and long-running clusters -> ephemeral Dataproc clusters (or Dataproc Serverless).',
      distractors: {
        A: 'Rewriting 120 production Spark and Hive jobs into Apache Beam violates both the minimal code changes requirement and the aggressive 6-week migration timeline.',
        B: 'Storing data in cluster-bound HDFS on Persistent Disks keeps storage tightly coupled to compute (you still pay for provisioned disks 24/7 and risk HDFS block health/startup overhead) rather than adopting cloud-native GCS decoupling.',
        D: 'Self-managed Hadoop on Compute Engine carries heavy operational burden, and Local SSDs are ephemeral—losing HDFS data whenever VMs are stopped or undergo maintenance.',
      },
    },
    es: {
      question:
        'Una empresa minorista opera un clúster Hadoop on-premises de 40 nodos que ejecuta 120 trabajos batch nocturnos de Apache Spark (PySpark y Scala) y Apache Hive sobre datos en HDFS. La ventana batch dura solo 3 horas cada noche, dejando el clúster inactivo 21 horas al día. La empresa quiere migrar a Google Cloud en 6 semanas con mínimos cambios de código, desacoplar almacenamiento y cómputo y pagar cómputo únicamente mientras se ejecutan los trabajos. ¿Qué arquitectura debes recomendar?',
      options: [
        {
          label: 'A',
          text: 'Reescribir los 120 trabajos de Spark y Hive como pipelines de Apache Beam y ejecutarlos cada noche como trabajos batch en Dataflow.',
        },
        {
          label: 'B',
          text: 'Crear un único clúster persistente de 40 nodos en Dataproc respaldado por Persistent Disks para HDFS, copiar los datos a HDFS y programar una función de Cloud Run para detener y arrancar las VMs fuera de la ventana de 3 horas.',
        },
        {
          label: 'C',
          text: 'Migrar los datasets de HDFS a Cloud Storage (cambiando rutas `hdfs://` a `gs://` con el conector de Cloud Storage), migrar los metadatos de Hive a Dataproc Metastore y ejecutar los trabajos en clústeres efímeros de Dataproc (o Dataproc Serverless for Spark) que se crean por ejecución y se eliminan al terminar.',
        },
        {
          label: 'D',
          text: 'Desplegar un clúster Hadoop autogestionado en VMs de Compute Engine con Local SSDs para HDFS con el fin de replicar la topología física on-premises.',
        },
      ],
      explanation:
        'Cloud Dataproc es el servicio gestionado de Spark/Hadoop en GCP pensado para migraciones rápidas con mínimos cambios de código. Mover HDFS a Cloud Storage y el catálogo a Dataproc Metastore desacopla completamente almacenamiento y cómputo, permitiendo usar clústeres efímeros de Dataproc (o Dataproc Serverless) que eliminan las 21 horas diarias de coste ocioso.',
      examTip:
        'El patrón canónico de migración Hadoop/Spark en GCP es: HDFS -> Cloud Storage (`gs://`), Hive Metastore -> Dataproc Metastore y clústeres fijos -> clústeres efímeros de Dataproc (o Dataproc Serverless).',
      distractors: {
        A: 'Reescribir 120 trabajos de Spark y Hive en Apache Beam incumple el requisito de cambios mínimos de código y el plazo de 6 semanas.',
        B: 'Mantener HDFS en Persistent Disks acoplados al clúster conserva el acoplamiento entre almacenamiento y cómputo (pagas discos 24/7 y sufres demoras/riesgos al detener y arrancar HDFS).',
        D: 'Gestionar Hadoop manualmente en Compute Engine implica alta carga operativa y los Local SSDs son efímeros: los datos de HDFS se pierden al detener o reemplazar una VM.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 3: Storing the Data (diag-09 to diag-12)
  // =========================================================================
  {
    id: 'diag-09',
    examId: 'official-diagnostic',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Bigtable', 'Row Key Design', 'Time Series', 'IoT'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigtable/docs/schema-design-time-series',
    codeSnippet: `// Telemetry payload (250,000 writes/sec across 500,000 sensors)
{
  "sensor_id": "sn-88412",
  "region": "eu-west",
  "timestamp_ms": 1734821045120,
  "temperature_c": 68.4,
  "vibration_hz": 122.1
}
// Primary read SLA (< 10 ms p99):
// "Fetch the 50 most recent readings for a given sensor_id"`,
    correctAnswers: ['B'],
    en: {
      question:
        'An industrial IoT platform ingests 250,000 telemetry events per second from 500,000 distributed sensors (schema and read SLA shown above). Downstream alerting services must retrieve the 50 most recent readings for any given `sensor_id` with p99 latency under 10 milliseconds. You need a storage engine and schema design that sustain high write throughput without hotspotting and serve the recent-readings query efficiently. What should you choose?',
      options: [
        {
          label: 'A',
          text: 'Store the telemetry in Cloud Bigtable using a composite row key of `<timestamp_ms>#<sensor_id>` so all chronologically close readings are stored adjacently.',
        },
        {
          label: 'B',
          text: 'Store the telemetry in Cloud Bigtable using a composite row key of `<sensor_id>#<reverse_timestamp>` (where `reverse_timestamp = Long.MAX_VALUE - timestamp_ms`) with a single column family.',
        },
        {
          label: 'C',
          text: 'Store the telemetry in Firestore in Native mode in a single collection using `<timestamp_ms>` as the document ID and create a composite index on `sensor_id` and `timestamp_ms`.',
        },
        {
          label: 'D',
          text: 'Stream the telemetry directly into BigQuery via the Storage Write API, partitioned by day and clustered by `sensor_id, timestamp_ms`.',
        },
      ],
      explanation:
        'Cloud Bigtable is engineered for massive write throughput (hundreds of thousands to millions of writes/sec) and single-digit millisecond (<10 ms) lookups/range scans. Prefixing the row key with `<sensor_id>` distributes concurrent writes evenly across tablets/nodes (preventing write hotspotting), and appending `<reverse_timestamp>` stores each sensor’s newest readings first so retrieving the latest 50 readings is a single sequential prefix scan (`LIMIT 50`) with sub-10ms latency.',
      examTip:
        'For Bigtable time-series workloads: NEVER start a row key with a raw timestamp (causes write hotspotting); use `<entity_id>#<reverse_timestamp>` when fetching the latest N readings per entity.',
      distractors: {
        A: 'Starting the row key with a monotonically increasing `<timestamp_ms>` sends all 250,000 concurrent writes/sec to the exact same trailing tablet on a single Bigtable node, creating a severe write hotspot.',
        C: 'Monotonically increasing document IDs in Firestore also trigger hotspotting, and Firestore is not designed for cost-effective sustained 250k writes/sec high-throughput IoT time-series ingestion.',
        D: 'BigQuery is an analytical OLAP warehouse with query latencies typically in hundreds of milliseconds to seconds—it cannot meet a <10 ms p99 operational lookup SLA.',
      },
    },
    es: {
      question:
        'Una plataforma IoT industrial ingesta 250.000 eventos de telemetría por segundo procedentes de 500.000 sensores distribuidos (esquema y SLA de lectura mostrados arriba). Los servicios de alertas deben recuperar las 50 lecturas más recientes de cualquier `sensor_id` con una latencia p99 inferior a 10 milisegundos. Necesitas un motor de almacenamiento y un diseño de esquema que soporten el alto rendimiento de escritura sin hotspotting y respondan eficientemente a la consulta de lecturas recientes. ¿Qué debes elegir?',
      options: [
        {
          label: 'A',
          text: 'Almacenar la telemetría en Cloud Bigtable usando una row key compuesta `<timestamp_ms>#<sensor_id>` para que las lecturas cronológicamente cercanas queden adyacentes.',
        },
        {
          label: 'B',
          text: 'Almacenar la telemetría en Cloud Bigtable usando una row key compuesta `<sensor_id>#<reverse_timestamp>` (donde `reverse_timestamp = Long.MAX_VALUE - timestamp_ms`) con una única column family.',
        },
        {
          label: 'C',
          text: 'Almacenar la telemetría en Firestore en modo Native en una sola colección usando `<timestamp_ms>` como ID de documento y creando un índice compuesto en `sensor_id` y `timestamp_ms`.',
        },
        {
          label: 'D',
          text: 'Ingestar la telemetría directamente en BigQuery mediante la Storage Write API, particionando por día y aplicando clustering por `sensor_id, timestamp_ms`.',
        },
      ],
      explanation:
        'Cloud Bigtable está diseñado para escrituras masivas (>250k/s) y lecturas/escaneos por rango en milisegundos (<10 ms). Iniciar la row key con `<sensor_id>` reparte las escrituras de forma uniforme entre nodos (evitando hotspotting), y añadir `<reverse_timestamp>` coloca primero los registros más recientes de cada sensor para que leer los últimos 50 sea un escaneo secuencial rapidísimo.',
      examTip:
        'En series temporales en Bigtable: NUNCA empieces la row key por un timestamp creciente (provoca hotspotting); usa `<entity_id>#<reverse_timestamp>` para leer las últimas N lecturas por entidad.',
      distractors: {
        A: 'Empezar la row key por `<timestamp_ms>` monotónicamente creciente dirige las 250.000 escrituras/s al mismo tablet final en un único nodo de Bigtable, causando un grave hotspot de escritura.',
        C: 'Usar IDs de documento monotónicamente crecientes en Firestore también provoca hotspotting, y Firestore no está optimizado para 250k escrituras/s sostenidas de telemetría IoT.',
        D: 'BigQuery es un data warehouse analítico OLAP cuyas consultas tardan cientos de milisegundos o segundos; no cumple un SLA operativo p99 < 10 ms.',
      },
    },
  },

  {
    id: 'diag-10',
    examId: 'official-diagnostic',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Materialized Views', 'Query Optimization'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/materialized-views-intro',
    codeSnippet: null,
    correctAnswers: ['A'],
    en: {
      question:
        'Your company maintains a 1 GB BigQuery table (`retail.live_sales`) that receives appended micro-batches approximately 10 times per hour. Hundreds of store managers and automated reporting services execute the exact same aggregation query (`SELECT store_id, DATE(sale_ts), SUM(total_amount), COUNT(*) FROM retail.live_sales GROUP BY 1, 2`) repeatedly throughout the day. Stakeholders require always-fresh results reflecting the latest appended batches, lower query compute costs, and zero manual refresh scheduling. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Create a BigQuery Materialized View over `retail.live_sales` containing the aggregation query so BigQuery incrementally maintains precomputed results and merges any unrefreshed base-table deltas automatically.',
        },
        {
          label: 'B',
          text: 'Rely on BigQuery’s built-in 24-hour query result cache so repeated executions across all store managers return cached results at zero compute cost.',
        },
        {
          label: 'C',
          text: 'Configure a BigQuery Scheduled Query that runs every hour to overwrite a summary table with the aggregated results and point all reports to the summary table.',
        },
        {
          label: 'D',
          text: 'Create a standard logical BigQuery View (`CREATE VIEW`) encapsulating the aggregation SQL and grant all store managers read access to the view.',
        },
      ],
      explanation:
        'BigQuery Materialized Views precompute supported aggregation queries and automatically perform incremental background refreshes as new rows are appended to the base table. Crucially, even if a query runs seconds after a new batch arrives before the background refresh finishes, BigQuery transparently reads the precomputed view and merges only the fresh base-table delta—guaranteeing 100% up-to-date results with minimal scanned bytes and zero manual scheduling.',
      examTip:
        'Repeated aggregation over an append-only BigQuery table that updates frequently + requirement for always-fresh results = BigQuery Materialized View (query cache is per-user and invalidated on every table write).',
      distractors: {
        B: 'BigQuery’s query cache is invalidated every time the underlying table is modified (10 times/hour) and is scoped per-user, so hundreds of different store managers cannot share each other’s cached results.',
        C: 'An hourly scheduled query leaves data up to 59 minutes stale (failing the always-fresh requirement) and re-scans the entire base table on every overwrite instead of updating incrementally.',
        D: 'A standard logical view stores only the SQL definition, not precomputed data—every single execution still scans and aggregates the entire `retail.live_sales` table.',
      },
    },
    es: {
      question:
        'Tu empresa mantiene una tabla de BigQuery de 1 GB (`retail.live_sales`) que recibe micro-lotes nuevos aproximadamente 10 veces por hora. Cientos de gerentes de tienda y servicios automáticos ejecutan repetidamente la misma consulta de agregación (`SELECT store_id, DATE(sale_ts), SUM(total_amount), COUNT(*) FROM retail.live_sales GROUP BY 1, 2`) durante todo el día. El negocio exige resultados siempre actualizados con los últimos lotes, menores costes de cómputo en consultas y cero programación manual de refrescos. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Crear una BigQuery Materialized View sobre `retail.live_sales` con la consulta de agregación para que BigQuery mantenga resultados precalculados incrementalmente y combine automáticamente cualquier delta reciente de la tabla base.',
        },
        {
          label: 'B',
          text: 'Confiar en la caché integrada de resultados de 24 horas de BigQuery para que las ejecuciones repetidas de todos los gerentes devuelvan resultados cacheados a coste cero.',
        },
        {
          label: 'C',
          text: 'Configurar una BigQuery Scheduled Query cada hora que sobrescriba una tabla resumen con las agregaciones y apuntar todos los informes a esa tabla resumen.',
        },
        {
          label: 'D',
          text: 'Crear una vista lógica estándar de BigQuery (`CREATE VIEW`) con el SQL de agregación y otorgar acceso de lectura a todos los gerentes.',
        },
      ],
      explanation:
        'Las Materialized Views de BigQuery precalculan agregaciones y se actualizan incrementalmente en segundo plano. Además, si llega un lote nuevo justo antes del refresco en segundo plano, BigQuery combina automáticamente la vista precalculada con el pequeño delta nuevo de la tabla base, garantizando resultados 100 % frescos, menos bytes escaneados y cero gestión de schedules.',
      examTip:
        'Agregaciones repetidas sobre una tabla append-only que se actualiza con frecuencia + resultados siempre frescos = Materialized View (la caché de consultas es por usuario y se invalida en cada escritura).',
      distractors: {
        B: 'La caché de resultados de BigQuery se invalida cada vez que se modifica la tabla base (10 veces/hora) y es individual por usuario, por lo que no se comparte entre cientos de gerentes.',
        C: 'Una Scheduled Query cada hora puede tener hasta 59 minutos de desfase (incumpliendo la frescura inmediata) y reescanea toda la tabla en cada ejecución en lugar de actualizar incrementalmente.',
        D: 'Una vista lógica estándar solo guarda la definición SQL y no precalcula datos: cada consulta vuelve a escanear y agregar toda la tabla `retail.live_sales`.',
      },
    },
  },

  {
    id: 'diag-11',
    examId: 'official-diagnostic',
    domain: 3,
    subdomain: '3.2',
    difficulty: 'official',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery', 'Partitioning', 'Clustering', 'Cost Optimization'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/clustered-tables',
    codeSnippet: `-- Current table (40 TB total, 5 years of clickstream events)
CREATE TABLE analytics.click_events (
  event_date DATE,
  event_ts TIMESTAMP,
  country STRING,
  user_id STRING,
  page_url STRING,
  payload JSON
)
PARTITION BY event_date;

-- Problematic ad-hoc analyst query (frequently omits event_date):
SELECT user_id, COUNT(*) AS clicks
FROM analytics.click_events
WHERE country = 'ES' AND user_id = 'u_98123'
GROUP BY user_id;`,
    correctAnswers: ['B', 'E'],
    en: {
      question:
        'Your analytics team pays for BigQuery using on-demand pricing and queries the 40 TB `analytics.click_events` table shown above. Two cost issues are driving monthly bills up sharply: (1) analysts frequently forget to include a date range filter, triggering accidental full 40 TB scans, and (2) even when analysts filter on a 30-day `event_date` window, queries filtering by `country` and `user_id` still scan ~650 GB because all rows within those partitions are read. Which two actions should you take to solve both issues? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Repartition the table by `user_id` using Integer Range Partitioning instead of `event_date` so each user maps to a dedicated partition.',
        },
        {
          label: 'B',
          text: 'Update the table options to enforce `require_partition_filter = true` so BigQuery rejects any query that lacks a valid partition-pruning filter on `event_date`.',
        },
        {
          label: 'C',
          text: 'Switch the dataset’s storage billing model from logical bytes to physical bytes so on-demand queries bill only compressed storage blocks.',
        },
        {
          label: 'D',
          text: 'Create weekly BigQuery Table Snapshots of `analytics.click_events` and instruct analysts to query the latest snapshot.',
        },
        {
          label: 'E',
          text: 'Recreate or migrate the table with `CLUSTER BY country, user_id` so BigQuery colocates and prunes storage blocks within each `event_date` partition based on those filter columns.',
        },
      ],
      explanation:
        'Setting `OPTIONS (require_partition_filter = true)` is a hard guardrail that rejects queries omitting a `WHERE` filter on the `event_date` partition column before any bytes are scanned—eliminating accidental 40 TB scans. Adding `CLUSTER BY country, user_id` organizes data inside every daily partition by `country` and then `user_id` (matching the query predicates), allowing BigQuery block pruning to skip the vast majority of the 650 GB within a 30-day range.',
      examTip:
        'Prevent accidental full-table scans in BigQuery with `require_partition_filter = true`; reduce bytes scanned within partitions on high-cardinality/categorical filters (`country`, `user_id`) using `CLUSTER BY` (ordered by query filter precedence).',
      distractors: {
        A: 'BigQuery allows at most 10,000 partitions per table and Integer Range Partitioning requires an `INT64` column—high-cardinality string `user_id` values are ideal for clustering, not partitioning.',
        C: 'Switching a dataset to physical storage billing optimizes *storage* fees via compression, but it has zero effect on BigQuery on-demand *query* bytes scanned (which are always computed from logical column sizes read).',
        D: 'Table Snapshots are point-in-time backups for disaster recovery and retention—they do not prune partitions or reduce query scan volume.',
      },
    },
    es: {
      question:
        'Tu equipo de analítica paga BigQuery bajo el modelo on-demand y consulta la tabla `analytics.click_events` de 40 TB mostrada arriba. Dos problemas están disparando la factura mensual: (1) los analistas olvidan con frecuencia incluir un filtro de fecha, provocando escaneos completos accidentales de 40 TB, y (2) incluso cuando filtran un rango de 30 días en `event_date`, las consultas por `country` y `user_id` escanean ~650 GB porque se leen todas las filas de esas particiones. ¿Qué dos acciones debes tomar para resolver ambos problemas? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Reparticionar la tabla por `user_id` usando Integer Range Partitioning en lugar de `event_date` para que cada usuario corresponda a una partición dedicada.',
        },
        {
          label: 'B',
          text: 'Actualizar las opciones de la tabla para exigir `require_partition_filter = true` de modo que BigQuery rechace cualquier consulta sin un filtro válido de poda sobre `event_date`.',
        },
        {
          label: 'C',
          text: 'Cambiar el modelo de facturación de almacenamiento del dataset de logical bytes a physical bytes para que las consultas on-demand facturen solo bloques comprimidos.',
        },
        {
          label: 'D',
          text: 'Crear BigQuery Table Snapshots semanales de `analytics.click_events` e indicar a los analistas que consulten el snapshot más reciente.',
        },
        {
          label: 'E',
          text: 'Recrear o migrar la tabla con `CLUSTER BY country, user_id` para que BigQuery co-ubique y pode bloques dentro de cada partición de `event_date` según esas columnas de filtro.',
        },
      ],
      explanation:
        'Activar `require_partition_filter = true` impide ejecutar consultas sin filtro sobre `event_date`, evitando escaneos accidentales de 40 TB. Añadir `CLUSTER BY country, user_id` ordena físicamente los bloques dentro de cada partición diaria por `country` y `user_id`, permitiendo que la poda de bloques de BigQuery reduzca drásticamente los 650 GB escaneados.',
      examTip:
        'Bloquea escaneos completos accidentales en BigQuery con `require_partition_filter = true` y reduce los bytes leídos dentro de cada partición usando `CLUSTER BY` en el orden en que filtran tus consultas.',
      distractors: {
        A: 'BigQuery admite un máximo de 10.000 particiones por tabla y el particionado por rango requiere una columna `INT64`; los identificadores de texto de alta cardinalidad como `user_id` deben ir en `CLUSTER BY`, no en particiones.',
        C: 'El modelo physical bytes optimiza el coste de *almacenamiento* gracias a la compresión, pero no cambia los bytes escaneados facturados en consultas on-demand.',
        D: 'Los Table Snapshots son copias puntuales para respaldo y recuperación ante desastres, no mecanismos de poda de consultas.',
      },
    },
  },

  {
    id: 'diag-12',
    examId: 'official-diagnostic',
    domain: 3,
    subdomain: '3.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Cloud Spanner', 'Global Consistency', 'OLTP', 'Database Selection'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/spanner/docs/overview',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A global e-commerce retailer is replacing its legacy inventory and order-fulfillment database serving customers across North America, Europe, and Asia simultaneously. The database must support relational SQL schemas with foreign-key constraints, strict ACID transactions with global external consistency (guaranteeing two shoppers on different continents never buy the last unit of an item), 99.999% availability SLA, and seamless horizontal scaling of both reads and writes beyond 200 TB. Which Google Cloud database should you select?',
      options: [
        {
          label: 'A',
          text: 'AlloyDB for PostgreSQL with cross-region read pools deployed in North America, Europe, and Asia.',
        },
        {
          label: 'B',
          text: 'Cloud SQL for PostgreSQL Enterprise Plus with high availability and cross-region read replicas.',
        },
        {
          label: 'C',
          text: 'Cloud Spanner deployed with a multi-region instance configuration (such as `nam-eur-asia1`).',
        },
        {
          label: 'D',
          text: 'Firestore in Native mode configured in a multi-region location.',
        },
      ],
      explanation:
        'Cloud Spanner is the only Google Cloud database that combines relational SQL semantics (schemas, foreign keys, ANSI SQL or PostgreSQL dialect), strict ACID transactions with global external consistency (powered by TrueTime), unlimited horizontal write and read scaling beyond hundreds of terabytes, and an industry-leading 99.999% multi-region availability SLA.',
      examTip:
        'When a question combines Relational/SQL + Global/Multi-region + Strong/External Consistency + Horizontal Write Scaling (or 99.999% SLA), the answer is always Cloud Spanner.',
      distractors: {
        A: 'AlloyDB for PostgreSQL scales reads with read pools, but writes go through a single regional primary instance (vertical write scaling) and cross-region replication is asynchronous rather than globally strongly consistent.',
        B: 'Cloud SQL is capped at 64 TB per instance, relies on a single vertically scaled primary for writes, and uses asynchronous cross-region replication without a 99.999% multi-region SLA.',
        D: 'Firestore offers strong consistency and multi-region availability, but it is a NoSQL document store lacking full relational SQL joins, foreign-key constraints, and enterprise relational ledger capabilities.',
      },
    },
    es: {
      question:
        'Un minorista global de comercio electrónico va a reemplazar su base de datos heredada de inventario y pedidos que atiende simultáneamente a clientes en Norteamérica, Europa y Asia. La base de datos debe soportar esquemas SQL relacionales con claves foráneas, transacciones ACID estrictas con consistencia externa global (garantizando que dos compradores en distintos continentes nunca compren la última unidad), un SLA de disponibilidad del 99.999 % y escalado horizontal transparente tanto de lecturas como de escrituras por encima de 200 TB. ¿Qué base de datos de Google Cloud debes elegir?',
      options: [
        {
          label: 'A',
          text: 'AlloyDB for PostgreSQL con pools de lectura entre regiones desplegados en Norteamérica, Europa y Asia.',
        },
        {
          label: 'B',
          text: 'Cloud SQL for PostgreSQL Enterprise Plus con alta disponibilidad y réplicas de lectura entre regiones.',
        },
        {
          label: 'C',
          text: 'Cloud Spanner desplegado con una configuración de instancia multirregión (como `nam-eur-asia1`).',
        },
        {
          label: 'D',
          text: 'Firestore en modo Native configurado en una ubicación multirregión.',
        },
      ],
      explanation:
        'Cloud Spanner es la única base de datos de Google Cloud que reúne semántica SQL relacional (claves foráneas y dialecto GoogleSQL o PostgreSQL), transacciones ACID con consistencia externa global (mediante TrueTime), escalado horizontal de lecturas y escrituras más allá de cientos de terabytes y SLA multirregión del 99.999 %.',
      examTip:
        'Si una pregunta combina Relacional/SQL + Global/Multirregión + Consistencia Fuerte/Externa + Escalado Horizontal de Escrituras (o SLA 99.999 %), la respuesta es siempre Cloud Spanner.',
      distractors: {
        A: 'AlloyDB escala lecturas con read pools, pero las escrituras pasan por un único nodo primario regional (escalado vertical) y la replicación entre regiones es asíncrona.',
        B: 'Cloud SQL tiene un límite de 64 TB por instancia, escala escrituras solo verticalmente en un primario y usa replicación asíncrona entre regiones sin SLA multirregión del 99.999 %.',
        D: 'Firestore ofrece consistencia fuerte y despliegue multirregión, pero es una base documental NoSQL sin joins relacionales SQL completos ni integridad referencial con claves foráneas.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 4: Preparing and Using Data for Analysis (diag-13 to diag-16)
  // =========================================================================
  {
    id: 'diag-13',
    examId: 'official-diagnostic',
    domain: 4,
    subdomain: '4.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery BI Engine', 'Looker Studio', 'Performance', 'BI'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/bi-engine-intro',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'Your executive leadership team uses Looker Studio dashboards connected directly to a 25 GB curated star-schema dataset in BigQuery. During Monday morning review meetings, 500 concurrent executives apply interactive slice-and-dice filters, causing dashboards to take 5 to 8 seconds to refresh. You must deliver sub-second interactive query latency with high concurrency while keeping BigQuery as the single source of truth and avoiding separate ETL pipelines into another database. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Export the 25 GB curated tables every hour into Cloud SQL for PostgreSQL and repoint all Looker Studio data sources to Cloud SQL.',
        },
        {
          label: 'B',
          text: 'Export the BigQuery tables as Parquet files to Cloud Storage and redefine the dataset as BigQuery External Tables.',
        },
        {
          label: 'C',
          text: 'Configure Looker Studio to submit all dashboard queries to BigQuery using `BATCH` query priority instead of `INTERACTIVE`.',
        },
        {
          label: 'D',
          text: 'Create a BigQuery BI Engine capacity reservation in the dataset’s region sized to fit the hot 25 GB working set in memory, and pair it with Materialized Views for expensive base aggregations.',
        },
      ],
      explanation:
        'BigQuery BI Engine is a fast, in-memory analysis service tightly integrated with BigQuery, Looker, and Looker Studio. By provisioning a BI Engine reservation in the same region as the 25 GB dataset, hot columns are cached in memory and executed with vectorized processing—delivering sub-second response times and high concurrency without moving data out of BigQuery or changing SQL queries.',
      examTip:
        'Sub-second latency + high concurrency for Looker / Looker Studio dashboards directly on BigQuery (without exporting data) = BigQuery BI Engine.',
      distractors: {
        A: 'Replicating data hourly into Cloud SQL violates the single-source-of-truth and no-separate-ETL constraints, introduces data staleness, and requires managing OLTP connection pooling for 500 concurrent BI users.',
        B: 'External Tables over Cloud Storage incur GCS I/O overhead and cannot leverage native BigQuery Capacitor storage or BI Engine acceleration, making dashboards slower.',
        C: '`BATCH` priority queues queries to run only when idle slots are available (potentially waiting minutes or hours), which is the opposite of sub-second interactive BI latency.',
      },
    },
    es: {
      question:
        'Tu equipo directivo utiliza paneles de Looker Studio conectados directamente a un dataset curado en esquema estrella de 25 GB en BigQuery. Durante las reuniones de los lunes por la mañana, 500 directivos concurrentes aplican filtros interactivos, provocando tiempos de refresco de 5 a 8 segundos. Debes lograr latencia interactiva inferior al segundo con alta concurrencia manteniendo BigQuery como única fuente de verdad y evitando pipelines ETL hacia otra base de datos. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Exportar cada hora las tablas curadas de 25 GB a Cloud SQL for PostgreSQL y redirigir todas las fuentes de datos de Looker Studio hacia Cloud SQL.',
        },
        {
          label: 'B',
          text: 'Exportar las tablas de BigQuery como archivos Parquet a Cloud Storage y redefinir el dataset como External Tables de BigQuery.',
        },
        {
          label: 'C',
          text: 'Configurar Looker Studio para enviar todas las consultas a BigQuery con prioridad `BATCH` en lugar de `INTERACTIVE`.',
        },
        {
          label: 'D',
          text: 'Crear una reserva de capacidad de BigQuery BI Engine en la región del dataset dimensionada para mantener en memoria el conjunto activo de 25 GB, combinándola con Materialized Views para las agregaciones más costosas.',
        },
      ],
      explanation:
        'BigQuery BI Engine es un motor de análisis en memoria integrado de forma transparente con BigQuery, Looker y Looker Studio. Al reservar capacidad en la misma región para el conjunto de 25 GB, BI Engine acelera las consultas con procesamiento vectorizado en memoria logrando latencia sub-segundo y alta concurrencia sin duplicar datos ni crear ETL adicionales.',
      examTip:
        'Latencia inferior al segundo + alta concurrencia en paneles de Looker / Looker Studio directamente sobre BigQuery (sin mover datos) = BigQuery BI Engine.',
      distractors: {
        A: 'Exportar cada hora a Cloud SQL incumple el requisito de evitar ETL separados y fuente única de verdad, introduce desfase de datos y exige dimensionar conexiones para 500 usuarios BI.',
        B: 'Las External Tables sobre Cloud Storage añaden sobrecarga de lectura desde GCS y son más lentas que el almacenamiento nativo de BigQuery.',
        C: 'La prioridad `BATCH` encola las consultas hasta que haya slots ociosos disponibles (minutos u horas), lo contrario a la latencia interactiva sub-segundo.',
      },
    },
  },

  {
    id: 'diag-14',
    examId: 'official-diagnostic',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Classification', 'SQL', 'Machine Learning'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/bqml-introduction',
    codeSnippet: `-- Table: crm.customer_activity (80,000,000 rows in BigQuery)
-- Columns:
--   customer_id STRING
--   tenure_months INT64
--   monthly_spend FLOAT64
--   support_tickets_30d INT64
--   plan_tier STRING
--   churned BOOL   <-- target label`,
    correctAnswers: ['A'],
    en: {
      question:
        'A telecommunications analytics team wants to build and evaluate a binary classification model predicting customer churn (`churned`) on the 80-million-row BigQuery table shown above within one week. The team consists entirely of SQL data analysts with no Python or deep-learning experience, and data governance rules prohibit exporting customer records outside BigQuery. What approach should you recommend?',
      options: [
        {
          label: 'A',
          text: 'Train a `BOOSTED_TREE_CLASSIFIER` (or `LOGISTIC_REG`) model directly inside BigQuery using BigQuery ML (`CREATE OR REPLACE MODEL`), evaluate performance with `ML.EVALUATE`, and score active customers with `ML.PREDICT`.',
        },
        {
          label: 'B',
          text: 'Export the 80 million rows to Cloud Storage as CSV files and train a custom PyTorch neural network using Vertex AI Custom Training.',
        },
        {
          label: 'C',
          text: 'Train a BigQuery ML `KMEANS` model on `crm.customer_activity` with `num_clusters = 2` to classify customers into churned and non-churned segments.',
        },
        {
          label: 'D',
          text: 'Load the 80 million rows into a Vertex AI Workbench Jupyter notebook using the BigQuery Python client and train a scikit-learn GradientBoostingClassifier in pandas memory.',
        },
      ],
      explanation:
        'BigQuery ML lets SQL-only teams build, evaluate (`ML.EVALUATE`), and run batch inference (`ML.PREDICT`) directly where the data lives—eliminating data movement out of BigQuery and accelerating delivery well within a one-week window. For structured tabular binary classification (`churned` BOOL), supervised classifiers such as `BOOSTED_TREE_CLASSIFIER` or `LOGISTIC_REG` are directly supported in standard SQL.',
      examTip:
        'SQL-only team + tabular data already in BigQuery + fast iteration or no data export allowed = BigQuery ML (always match the `model_type` to the problem: `LOGISTIC_REG`/`BOOSTED_TREE_CLASSIFIER` for classification, `LINEAR_REG`/`BOOSTED_TREE_REGRESSOR` for regression, `KMEANS` for clustering).',
      distractors: {
        B: 'Exporting data to Cloud Storage violates the governance restriction against moving data out of BigQuery and requires Python/PyTorch ML engineering skills the team does not possess.',
        C: '`KMEANS` is an unsupervised clustering algorithm that ignores the labeled `churned` target column; two unsupervised clusters will not reliably correspond to customer churn.',
        D: 'Pulling 80 million rows into pandas memory on a single Workbench VM violates the no-export rule, requires Python expertise, and risks out-of-memory failures.',
      },
    },
    es: {
      question:
        'Un equipo de analítica de telecomunicaciones quiere construir y evaluar en una semana un modelo de clasificación binaria para predecir la baja de clientes (`churned`) sobre la tabla de BigQuery de 80 millones de filas mostrada arriba. El equipo está formado exclusivamente por analistas SQL sin experiencia en Python ni deep learning, y las reglas de gobernanza prohíben exportar registros de clientes fuera de BigQuery. ¿Qué enfoque debes recomendar?',
      options: [
        {
          label: 'A',
          text: 'Entrenar un modelo `BOOSTED_TREE_CLASSIFIER` (o `LOGISTIC_REG`) directamente en BigQuery usando BigQuery ML (`CREATE OR REPLACE MODEL`), evaluarlo con `ML.EVALUATE` y generar predicciones con `ML.PREDICT`.',
        },
        {
          label: 'B',
          text: 'Exportar los 80 millones de filas a Cloud Storage en archivos CSV y entrenar una red neuronal personalizada en PyTorch con Vertex AI Custom Training.',
        },
        {
          label: 'C',
          text: 'Entrenar un modelo `KMEANS` de BigQuery ML sobre `crm.customer_activity` con `num_clusters = 2` para clasificar clientes en segmentos de baja y retención.',
        },
        {
          label: 'D',
          text: 'Cargar los 80 millones de filas en un notebook de Vertex AI Workbench usando el cliente Python de BigQuery y entrenar un GradientBoostingClassifier de scikit-learn en memoria con pandas.',
        },
      ],
      explanation:
        'BigQuery ML permite a equipos que solo dominan SQL entrenar, evaluar (`ML.EVALUATE`) y predecir (`ML.PREDICT`) directamente sobre los datos en BigQuery, respetando la gobernanza sin exportar filas y cumpliendo el plazo de una semana. Al tratarse de clasificación binaria supervisada sobre datos tabulares, `BOOSTED_TREE_CLASSIFIER` o `LOGISTIC_REG` son los modelos adecuados.',
      examTip:
        'Equipo solo SQL + datos tabulares en BigQuery + prohibición de mover datos o entrega rápida = BigQuery ML (verifica que el `model_type` coincida con el tipo de problema: clasificación, regresión o clustering).',
      distractors: {
        B: 'Exportar a Cloud Storage viola la restricción de gobernanza y exige conocimientos de Python y PyTorch que el equipo no tiene.',
        C: '`KMEANS` es un algoritmo no supervisado de clustering que ignora la etiqueta `churned`; dos clústeres no garantizan separar clientes que se dan de baja de los que permanecen.',
        D: 'Extraer 80 millones de filas a pandas en un notebook incumple la norma de no exportar datos, requiere Python y puede agotar la memoria RAM de la instancia.',
      },
    },
  },

  {
    id: 'diag-15',
    examId: 'official-diagnostic',
    domain: 4,
    subdomain: '4.3',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Analytics Hub', 'BigQuery', 'Data Sharing', 'Governance'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/analytics-hub-introduction',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A market-research provider curates 15 TB of daily retail pricing datasets in BigQuery and wants to share read-only access with 40 external partner companies, each operating in its own Google Cloud organization. The provider needs to avoid copying the 15 TB into each partner’s project, ensure partners immediately see daily updates, guarantee that each partner pays for its own BigQuery query compute, and track partner subscription usage centrally. What should you implement?',
      options: [
        {
          label: 'A',
          text: 'Configure 40 BigQuery Data Transfer Service cross-organization dataset copy jobs scheduled nightly to replicate the 15 TB into each partner’s project.',
        },
        {
          label: 'B',
          text: 'Export daily Parquet snapshots to a Requester Pays Cloud Storage bucket and ask all 40 partners to create BigQuery External Tables pointing to the bucket.',
        },
        {
          label: 'C',
          text: 'Create a private BigQuery Analytics Hub Data Exchange, publish the curated datasets as listings, and authorize the 40 partner organizations to subscribe and create linked datasets in their own projects.',
        },
        {
          label: 'D',
          text: 'Expose a Cloud Run REST API backed by the provider’s service account that executes partner queries against BigQuery and streams JSON results back.',
        },
      ],
      explanation:
        'BigQuery Analytics Hub is Google Cloud’s managed data exchange platform built directly on BigQuery. Publishers publish shared datasets as listings inside a private Data Exchange without duplicating a single byte of storage; subscribers create read-only linked datasets in their own projects, immediately see live updates, pay for their own query compute (on-demand or slots), and publishers gain centralized governance and usage metrics.',
      examTip:
        'Cross-organization BigQuery data sharing + zero data duplication + subscribers pay their own query costs + centralized governance/metrics = BigQuery Analytics Hub.',
      distractors: {
        A: 'Copying 15 TB into 40 partner projects duplicates 600 TB of storage, adds nightly replication lag, and creates high operational overhead managing 40 separate transfer jobs.',
        B: 'Exporting to GCS duplicates data into object storage, introduces export latency, and loses native BigQuery storage optimizations and centralized subscription telemetry.',
        D: 'Running partner queries under the provider’s service account bills all query compute to the provider’s project rather than each partner, and adds unnecessary custom API maintenance.',
      },
    },
    es: {
      question:
        'Un proveedor de estudios de mercado cura 15 TB de datasets diarios de precios minoristas en BigQuery y desea compartir acceso de solo lectura con 40 empresas socias externas, cada una en su propia organización de Google Cloud. El proveedor necesita evitar duplicar los 15 TB en el proyecto de cada socio, asegurar que los socios vean las actualizaciones diarias al instante, garantizar que cada socio pague su propio cómputo de consultas en BigQuery y monitorizar el uso de las suscripciones de forma centralizada. ¿Qué debes implementar?',
      options: [
        {
          label: 'A',
          text: 'Configurar 40 trabajos nocturnos de copia de datasets con BigQuery Data Transfer Service entre organizaciones para replicar los 15 TB en el proyecto de cada socio.',
        },
        {
          label: 'B',
          text: 'Exportar snapshots diarios en Parquet a un bucket de Cloud Storage con Requester Pays y pedir a los 40 socios que creen External Tables en BigQuery apuntando al bucket.',
        },
        {
          label: 'C',
          text: 'Crear un Data Exchange privado en BigQuery Analytics Hub, publicar los datasets curados como listings y autorizar a las 40 organizaciones socias a suscribirse creando linked datasets en sus propios proyectos.',
        },
        {
          label: 'D',
          text: 'Exponer una API REST en Cloud Run respaldada por la cuenta de servicio del proveedor que ejecute las consultas de los socios contra BigQuery y devuelva resultados en JSON.',
        },
      ],
      explanation:
        'BigQuery Analytics Hub permite compartir datasets entre organizaciones sin duplicar datos: los publicadores crean listings en un Data Exchange privado, los suscriptores enlazan el dataset en su propio proyecto con visibilidad inmediata de los cambios, cada suscriptor paga su propio cómputo de consulta y el publicador obtiene métricas centralizadas y control de acceso.',
      examTip:
        'Compartir datos de BigQuery entre organizaciones + cero duplicación + el suscriptor paga sus consultas + gobernanza/métricas centralizadas = BigQuery Analytics Hub.',
      distractors: {
        A: 'Replicar 15 TB en 40 proyectos genera 600 TB de almacenamiento duplicado, introduce latencia nocturna y obliga a mantener 40 transferencias independientes.',
        B: 'Exportar a GCS duplica datos, añade latencia de exportación y pierde el rendimiento del almacenamiento nativo de BigQuery y la analítica centralizada de suscripciones.',
        D: 'Ejecutar las consultas con la cuenta de servicio del proveedor carga todo el coste de cómputo al proveedor en lugar de a cada socio y exige mantener una API a medida.',
      },
    },
  },

  {
    id: 'diag-16',
    examId: 'official-diagnostic',
    domain: 4,
    subdomain: '4.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery ML', 'Imbalanced Data', 'Model Evaluation', 'Precision-Recall'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-evaluate',
    codeSnippet: null,
    correctAnswers: ['B'],
    en: {
      question:
        'A payments risk team trains a binary classification model in BigQuery ML to detect fraudulent credit card transactions. Fraud occurs in only 0.1% of all transactions (1 in 1,000). When the team runs `ML.EVALUATE`, the model reports `accuracy = 0.9990`, yet shadow-mode production testing reveals that almost all real fraud is missed. How should you address both the evaluation metric and training configuration?',
      options: [
        {
          label: 'A',
          text: 'Continue optimizing for `accuracy`, increase `max_iterations` from 20 to 100, and disable L2 regularization so the model fits the training set more closely.',
        },
        {
          label: 'B',
          text: 'Evaluate the model using Precision-Recall metrics (`precision`, `recall`, `f1_score`, and PR-AUC via `ML.ROC_CURVE`/threshold tuning) instead of `accuracy`, and retrain with `auto_class_weights = TRUE` to penalize misclassified minority fraud cases.',
        },
        {
          label: 'C',
          text: 'Evaluate the model using `mean_absolute_error` and `r2_score` from `ML.EVALUATE` to measure how far predictions deviate from fraudulent amounts.',
        },
        {
          label: 'D',
          text: 'Evaluate the model strictly on `log_loss` while keeping the default classification decision threshold fixed at `0.5` for all production predictions.',
        },
      ],
      explanation:
        'With a 0.1% positive rate, a trivial model that predicts "not fraud" for every transaction achieves 99.9% accuracy while having 0% recall (the accuracy paradox). For heavily imbalanced binary classification, you must evaluate using Precision, Recall, F1-score, and Precision-Recall AUC across tuned decision thresholds, and enable `auto_class_weights = TRUE` in BigQuery ML so the loss function weights rare positive fraud examples inversely to class frequency.',
      examTip:
        'On highly imbalanced classification datasets (fraud, anomalies, rare defects), NEVER trust `accuracy`—use Precision/Recall/F1/PR-AUC + threshold tuning + `auto_class_weights = TRUE` in BQML.',
      distractors: {
        A: 'Optimizing for `accuracy` on a 99.9%-negative dataset reinforces ignoring the minority class, and removing regularization increases overfitting without solving class imbalance.',
        C: '`mean_absolute_error` and `r2_score` are regression metrics for continuous numeric targets, not binary classification metrics.',
        D: 'While `log_loss` measures probability calibration, keeping a hard `0.5` threshold on a 0.1% base-rate problem still misses most fraud cases unless the threshold is tuned using precision-recall trade-offs.',
      },
    },
    es: {
      question:
        'Un equipo de riesgo de pagos entrena un modelo de clasificación binaria en BigQuery ML para detectar transacciones fraudulentas con tarjeta. El fraude ocurre en solo el 0.1 % de las transacciones (1 de cada 1.000). Al ejecutar `ML.EVALUATE`, el modelo reporta `accuracy = 0.9990`, pero en pruebas en producción en modo sombra casi todo el fraude real pasa desapercibido. ¿Cómo debes abordar tanto la métrica de evaluación como la configuración de entrenamiento?',
      options: [
        {
          label: 'A',
          text: 'Seguir optimizando `accuracy`, aumentar `max_iterations` de 20 a 100 y desactivar la regularización L2 para que el modelo se ajuste más al conjunto de entrenamiento.',
        },
        {
          label: 'B',
          text: 'Evaluar el modelo usando métricas de Precision-Recall (`precision`, `recall`, `f1_score` y PR-AUC mediante `ML.ROC_CURVE` y ajuste de umbral) en lugar de `accuracy`, y reentrenar con `auto_class_weights = TRUE` para ponderar más la clase minoritaria de fraude.',
        },
        {
          label: 'C',
          text: 'Evaluar el modelo utilizando `mean_absolute_error` y `r2_score` de `ML.EVALUATE` para medir cuánto se desvían las predicciones.',
        },
        {
          label: 'D',
          text: 'Evaluar el modelo únicamente por `log_loss` manteniendo fijo el umbral de decisión por defecto en `0.5` para todas las predicciones en producción.',
        },
      ],
      explanation:
        'Con solo un 0.1 % de positivos, un modelo trivial que siempre predice «no fraude» obtiene 99.9 % de `accuracy` con 0 % de `recall` (la paradoja de la exactitud). En clasificación fuertemente desbalanceada se deben usar Precision, Recall, F1 y PR-AUC ajustando el umbral de decisión, junto con `auto_class_weights = TRUE` en BigQuery ML para penalizar más los errores sobre la clase minoritaria.',
      examTip:
        'Ante datasets desbalanceados (fraude, anomalías, fallos raros), NUNCA confíes en `accuracy`: usa Precision/Recall/F1/PR-AUC + ajuste de umbral + `auto_class_weights = TRUE` en BQML.',
      distractors: {
        A: 'Optimizar `accuracy` en un dataset con 99.9 % de negativos incentiva ignorar la clase minoritaria, y quitar la regularización solo agrava el sobreajuste.',
        C: '`mean_absolute_error` y `r2_score` son métricas de regresión para variables continuas, no de clasificación binaria.',
        D: 'Aunque `log_loss` mide calibración probabilística, fijar el umbral en `0.5` con una prevalencia del 0.1 % sigue dejando escapar la mayoría del fraude sin ajustar el equilibrio precision-recall.',
      },
    },
  },

  // =========================================================================
  // DOMAIN 5: Maintaining and Automating Data Workloads (diag-17 to diag-20)
  // =========================================================================
  {
    id: 'diag-17',
    examId: 'official-diagnostic',
    domain: 5,
    subdomain: '5.1',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Dataproc', 'Spot VMs', 'EFM', 'Cost Optimization'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/flex',
    codeSnippet: null,
    correctAnswers: ['D'],
    en: {
      question:
        'A media company runs a 2-hour nightly Apache Spark aggregation job reading and writing Parquet files in Cloud Storage. Currently, the team operates a persistent 30-node Dataproc cluster running 24/7 with all primary Standard VMs, resulting in high monthly compute bills. You must cut Spark compute costs by more than 75% while ensuring the job does not repeatedly fail due to lost Spark shuffle data when discounted workers are reclaimed. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Convert all 30 primary worker nodes on the persistent Dataproc cluster to Spot VMs while keeping the cluster running 24/7.',
        },
        {
          label: 'B',
          text: 'Purchase 3-year Compute Engine Committed Use Discounts (CUDs) covering all 30 persistent primary nodes running 24/7.',
        },
        {
          label: 'C',
          text: 'Migrate the persistent Dataproc cluster onto Compute Engine Sole-Tenant Nodes to maximize CPU throughput and finish the job faster.',
        },
        {
          label: 'D',
          text: 'Replace the persistent cluster with an ephemeral Dataproc cluster created per nightly run, using a small pool of Standard primary workers, autoscaling Spot VM secondary workers, and Enhanced Flexibility Mode (EFM) enabled (`dataproc:efm.spark.shuffle=primary-worker`).',
        },
      ],
      explanation:
        'Switching from a 24/7 persistent cluster to an ephemeral cluster running only 2 hours/day already eliminates ~91% of idle runtime hours. Pairing a small Standard primary worker pool with autoscaling Spot VM secondary workers (60–91% cheaper than Standard VMs) cuts active compute costs further, and enabling Enhanced Flexibility Mode (EFM) keeps Spark shuffle data on primary workers (or HCFS) so Spot VM preemptions do not cause shuffle-fetch failures or stage recomputation.',
      examTip:
        'Maximum Dataproc batch cost savings + fault tolerance on Spot/Preemptible workers = Ephemeral cluster + Standard primary workers + Spot VM secondary workers + Enhanced Flexibility Mode (EFM).',
      distractors: {
        A: 'Dataproc does not allow Spot/preemptible VMs as primary workers (only secondary workers), and leaving a cluster running 24/7 wastes 22 hours of daily idle compute.',
        B: 'Even a 3-year CUD (~55% discount) on a 24/7 cluster costs far more than running an ephemeral cluster for only 2 hours/day (~8% of the day) with Spot secondary workers.',
        C: 'Sole-Tenant Nodes dedicate physical hosts for compliance or BYOL licensing and significantly *increase* cost rather than reducing batch Spark spend.',
      },
    },
    es: {
      question:
        'Una empresa de medios ejecuta cada noche un trabajo batch de agregación en Apache Spark de 2 horas leyendo y escribiendo archivos Parquet en Cloud Storage. Actualmente mantiene un clúster persistente de Dataproc de 30 nodos encendido 24/7 con todas las VMs primarias en modo Standard, generando facturas muy elevadas. Debes reducir los costes de cómputo de Spark en más de un 75 % evitando que el trabajo falle repetidamente por pérdida de datos de shuffle cuando se reclamen nodos con descuento. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Convertir los 30 workers primarios del clúster persistente de Dataproc a Spot VMs manteniendo el clúster activo 24/7.',
        },
        {
          label: 'B',
          text: 'Adquirir Committed Use Discounts (CUDs) de Compute Engine a 3 años para cubrir los 30 nodos primarios persistentes 24/7.',
        },
        {
          label: 'C',
          text: 'Migrar el clúster persistente de Dataproc a Sole-Tenant Nodes de Compute Engine para maximizar el rendimiento de CPU y acortar la ejecución.',
        },
        {
          label: 'D',
          text: 'Reemplazar el clúster persistente por un clúster efímero de Dataproc creado en cada ejecución nocturna, usando un grupo reducido de workers primarios Standard, workers secundarios Spot VM con autoescalado y Enhanced Flexibility Mode (EFM) habilitado (`dataproc:efm.spark.shuffle=primary-worker`).',
        },
      ],
      explanation:
        'Pasar de un clúster 24/7 a uno efímero que solo vive 2 horas al día elimina por sí solo más del 90 % del tiempo ocioso. Combinar workers primarios Standard con workers secundarios Spot VM autoescalados reduce aún más el coste activo, y Enhanced Flexibility Mode (EFM) almacena los datos de shuffle de Spark en los workers primarios (o HCFS) para que la interrupción de Spot VMs no provoque fallos de shuffle ni recálculos costosos.',
      examTip:
        'Máximo ahorro en batch con Dataproc + tolerancia a interrupciones de Spot VMs = Clúster efímero + workers primarios Standard + workers secundarios Spot VM + Enhanced Flexibility Mode (EFM).',
      distractors: {
        A: 'Dataproc no permite Spot VMs como workers primarios (solo como secundarios) y mantener el clúster 24/7 sigue desperdiciando 22 horas diarias de inactividad.',
        B: 'Incluso un CUD de 3 años (~55 % de descuento) en un clúster 24/7 resulta mucho más caro que un clúster efímero funcionando solo 2 horas/día con workers secundarios Spot.',
        C: 'Los Sole-Tenant Nodes reservan hardware físico dedicado para aislamiento o licencias BYOL y aumentan el coste en lugar de reducirlo.',
      },
    },
  },

  {
    id: 'diag-18',
    examId: 'official-diagnostic',
    domain: 5,
    subdomain: '5.4',
    difficulty: 'official',
    type: 'multi',
    selectCount: 2,
    tags: ['BigQuery', 'Troubleshooting', 'Resources Exceeded', 'Data Skew'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/best-practices-performance-compute',
    codeSnippet: `-- Error: Resources exceeded during query execution:
-- The query could not be executed in the allotted memory.
-- Peak usage: 154% of limit. Top memory consumer(s): sort operations (ORDER BY)

SELECT
  e.event_id,
  e.user_id,
  u.account_tier,
  e.event_timestamp,
  e.payload
FROM analytics.fact_events e        -- 500M rows (35% have user_id = 'anonymous')
JOIN analytics.dim_users u          -- 20M rows
  ON e.user_id = u.user_id
ORDER BY e.event_timestamp DESC;`,
    correctAnswers: ['A', 'C'],
    en: {
      question:
        'A production BigQuery transformation query (shown above) fails repeatedly with `Resources exceeded during query execution` and also shows severe stage slowdown before failing. Notice that 35% of `fact_events` rows share `user_id = \'anonymous\'`, and downstream consumers do not require the entire 500-million-row output table to be globally sorted. Which two actions should you take to diagnose and fix this failure? (Choose TWO.)',
      options: [
        {
          label: 'A',
          text: 'Remove the unbounded global `ORDER BY e.event_timestamp DESC` clause (or apply sorting only with a `LIMIT` in final presentation queries) because global sorting forces all output rows onto a single worker slot.',
        },
        {
          label: 'B',
          text: 'Increase the project’s BigQuery Enterprise Edition autoscaling slot reservation maximum from 500 slots to 2,000 slots.',
        },
        {
          label: 'C',
          text: 'Inspect the BigQuery Query Execution Graph and `INFORMATION_SCHEMA.JOBS_BY_PROJECT` stage timings (`max` vs `avg` compute/wait ratios) to confirm join key skew, and filter out or separately handle the skewed `user_id = \'anonymous\'` rows before joining.',
        },
        {
          label: 'D',
          text: 'Submit the query with `BATCH` priority instead of `INTERACTIVE` priority so BigQuery allocates more memory per worker.',
        },
        {
          label: 'E',
          text: 'Rewrite the `JOIN ... ON` as a `CROSS JOIN` with the equality predicate moved into the `WHERE` clause.',
        },
      ],
      explanation:
        'BigQuery throws `Resources exceeded during query execution` when a single worker slot runs out of memory—most famously caused by an unbounded `ORDER BY` over hundreds of millions of rows (which must merge-sort everything on one slot) or severe data skew in a `JOIN` / `OVER()` partition (where 35% of rows sharing `user_id = \'anonymous\'` land on a single shuffle slot). Removing the unnecessary global `ORDER BY` eliminates the single-slot sort bottleneck, and analyzing the Query Execution Graph / `INFORMATION_SCHEMA.JOBS_BY_PROJECT` confirms skew so `anonymous` rows can be filtered or handled outside the join.',
      examTip:
        '`Resources exceeded` in BigQuery is a per-slot memory bottleneck (NOT a total-slot shortage): eliminate unbounded `ORDER BY`, fix skewed join/analytic keys via Execution Graph + `INFORMATION_SCHEMA`, and never assume buying more slots fixes single-slot memory limits.',
      distractors: {
        B: 'Adding more total slots to a reservation increases overall concurrency and parallelism, but it does NOT raise the per-slot memory ceiling hit by a single-slot global `ORDER BY` or a single skewed join key.',
        D: '`BATCH` priority only changes query scheduling queue priority; it does not increase per-slot memory limits.',
        E: 'A `CROSS JOIN` with a `WHERE` filter either optimizes back to the exact same skewed hash join or causes catastrophic Cartesian memory explosion.',
      },
    },
    es: {
      question:
        'Una consulta de transformación en producción en BigQuery (mostrada arriba) falla repetidamente con `Resources exceeded during query execution` y muestra una fuerte degradación en las etapas previas al fallo. Observa que el 35 % de las filas de `fact_events` tienen `user_id = \'anonymous\'`, y los consumidores posteriores no requieren que los 500 millones de filas de salida estén ordenados globalmente. ¿Qué dos acciones debes tomar para diagnosticar y resolver este fallo? (Elige DOS.)',
      options: [
        {
          label: 'A',
          text: 'Eliminar la cláusula global sin límite `ORDER BY e.event_timestamp DESC` (o aplicarla únicamente junto a `LIMIT` en consultas finales de presentación) porque el ordenamiento global concentra todas las filas en un único slot.',
        },
        {
          label: 'B',
          text: 'Aumentar el máximo de la reserva con autoescalado de BigQuery Enterprise Edition de 500 slots a 2.000 slots.',
        },
        {
          label: 'C',
          text: 'Inspeccionar el Query Execution Graph y `INFORMATION_SCHEMA.JOBS_BY_PROJECT` (comparando tiempos `max` frente a `avg` por etapa) para confirmar el sesgo de datos y filtrar o tratar por separado las filas con `user_id = \'anonymous\'` antes del join.',
        },
        {
          label: 'D',
          text: 'Enviar la consulta con prioridad `BATCH` en lugar de `INTERACTIVE` para que BigQuery asigne más memoria a cada worker.',
        },
        {
          label: 'E',
          text: 'Reescribir el `JOIN ... ON` como un `CROSS JOIN` moviendo el predicado de igualdad a la cláusula `WHERE`.',
        },
      ],
      explanation:
        'El error `Resources exceeded during query execution` ocurre cuando un único slot supera su límite de memoria, típicamente por un `ORDER BY` global sin `LIMIT` (que obliga a ordenar todo en un solo nodo) o por sesgo extremo de claves en un `JOIN` (el 35 % con `anonymous` cae en el mismo slot). Quitar el `ORDER BY` innecesario y usar el Execution Graph / `INFORMATION_SCHEMA` para identificar y aislar las filas sesgadas resuelve ambos cuellos de botella.',
      examTip:
        '`Resources exceeded` en BigQuery es un límite de memoria por slot individual (NO falta de slots totales): elimina `ORDER BY` sin límite y corrige claves sesgadas con el Execution Graph e `INFORMATION_SCHEMA`.',
      distractors: {
        B: 'Añadir más slots totales mejora el paralelismo general, pero no incrementa el límite de memoria de un único slot saturado por un `ORDER BY` global o una clave sesgada.',
        D: 'La prioridad `BATCH` solo cambia la cola de planificación; no aumenta la memoria por slot.',
        E: 'Un `CROSS JOIN` con `WHERE` se optimiza al mismo join sesgado o provoca una explosión cartesiana aún peor.',
      },
    },
  },

  {
    id: 'diag-19',
    examId: 'official-diagnostic',
    domain: 5,
    subdomain: '5.5',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['BigQuery', 'Time Travel', 'Disaster Recovery', 'CLI'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/bigquery/docs/time-travel',
    codeSnippet: `# Incident Audit Log (UTC):
# 08:15:00 UTC - CI/CD script ran:
bq rm -f -t prod-data:finance.ledger_transactions

# Current time: 12:15:00 UTC (4 hours later)
# Dataset finance setting: max_time_travel_hours = 168 (default 7 days)
# Table Snapshots / GCS exports: None configured`,
    correctAnswers: ['A'],
    en: {
      question:
        'As shown in the incident log above, a faulty CI/CD cleanup script accidentally dropped the production BigQuery table `prod-data:finance.ledger_transactions` four hours ago. No manual Table Snapshots or Cloud Storage backups exist, and the dataset uses the default 7-day Time Travel window. You must restore the table immediately with zero data loss. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Copy the deleted table from BigQuery Time Travel using a snapshot timestamp decorator in the `bq cp` command (e.g., `bq cp prod-data:finance.ledger_transactions@<epoch_ms_before_0815> prod-data:finance.ledger_transactions`).',
        },
        {
          label: 'B',
          text: 'Run `CREATE TABLE prod-data.finance.ledger_transactions AS SELECT * FROM prod-data.finance.ledger_transactions FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 5 HOUR)` in the BigQuery SQL console.',
        },
        {
          label: 'C',
          text: 'Open a Priority 1 Google Cloud Support case to request restoration of the table from BigQuery Fail-Safe storage.',
        },
        {
          label: 'D',
          text: 'Recreate the empty table DDL from Git and replay all historical ingestion records stored inside Cloud Audit Logs.',
        },
      ],
      explanation:
        'Because the table was dropped only 4 hours ago—well inside the 7-day (168-hour) BigQuery Time Travel window—you can self-service restore it immediately with zero data loss using `bq cp` with a Unix millisecond time decorator (`table@<epoch_ms>`). A critical exam distinction: SQL `FOR SYSTEM_TIME AS OF` can query historical state of an *existing* table (for example, after an accidental `DELETE` or `TRUNCATE`), but it CANNOT restore a *deleted/dropped* table—`bq cp` (or the copy API) with the `@timestamp` decorator is required for dropped tables.',
      examTip:
        'Recovering a *deleted* BigQuery table within the Time Travel window (up to 7 days) requires `bq cp dataset.table@<epoch_ms> dataset.table`; SQL `FOR SYSTEM_TIME AS OF` only works on tables that still exist (e.g., after accidental DML `DELETE`/`UPDATE`).',
      distractors: {
        B: 'BigQuery SQL `FOR SYSTEM_TIME AS OF` returns a "Not found: Table" error on a dropped table; it only works when the table still exists (e.g., undoing an accidental `DELETE` or `UPDATE`).',
        C: 'BigQuery Fail-Safe storage (an additional 7 days after Time Travel expires) requires Google Cloud Support intervention and is only needed once the Time Travel window has passed—here self-service Time Travel recovers immediately.',
        D: 'Cloud Audit Logs capture API metadata and SQL job text, not bulk loaded row payloads, so they cannot reconstruct lost table data.',
      },
    },
    es: {
      question:
        'Como muestra el registro del incidente arriba, un script de limpieza de CI/CD eliminó accidentalmente la tabla de producción de BigQuery `prod-data:finance.ledger_transactions` hace cuatro horas. No existen Table Snapshots manuales ni copias en Cloud Storage, y el dataset usa la ventana por defecto de Time Travel de 7 días. Debes restaurar la tabla inmediatamente sin pérdida de datos. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Copiar la tabla eliminada desde BigQuery Time Travel usando un decorador de timestamp en el comando `bq cp` (por ejemplo, `bq cp prod-data:finance.ledger_transactions@<epoch_ms_antes_0815> prod-data:finance.ledger_transactions`).',
        },
        {
          label: 'B',
          text: 'Ejecutar `CREATE TABLE prod-data.finance.ledger_transactions AS SELECT * FROM prod-data.finance.ledger_transactions FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 5 HOUR)` en la consola SQL de BigQuery.',
        },
        {
          label: 'C',
          text: 'Abrir un ticket de soporte de Prioridad 1 en Google Cloud Support para solicitar la restauración desde el almacenamiento Fail-Safe de BigQuery.',
        },
        {
          label: 'D',
          text: 'Recrear el DDL vacío de la tabla desde Git y reproducir todos los registros históricos almacenados dentro de Cloud Audit Logs.',
        },
      ],
      explanation:
        'Como la tabla se eliminó hace solo 4 horas —dentro de la ventana de Time Travel de 7 días (168 horas)— puedes restaurarla en autoservicio de forma inmediata y sin pérdida de datos con `bq cp` y el decorador en milisegundos Unix (`tabla@<epoch_ms>`). Distinción clave del examen: la cláusula SQL `FOR SYSTEM_TIME AS OF` sirve para consultar el pasado de una tabla *existente* (por ejemplo, tras un `DELETE` o `TRUNCATE`), pero NO funciona sobre una tabla eliminada (`DROP`/`bq rm`).',
      examTip:
        'Para recuperar una tabla *eliminada* de BigQuery dentro de Time Travel (hasta 7 días) usa `bq cp dataset.table@<epoch_ms> dataset.table`; SQL `FOR SYSTEM_TIME AS OF` solo funciona si la tabla aún existe (tras un `DELETE`/`UPDATE`).',
      distractors: {
        B: 'SQL `FOR SYSTEM_TIME AS OF` devuelve error de tabla no encontrada si la tabla fue eliminada; solo sirve para revertir cambios DML sobre una tabla que todavía existe.',
        C: 'El almacenamiento Fail-Safe (7 días adicionales tras expirar Time Travel) requiere intervención de soporte y solo se usa cuando Time Travel ya caducó; a las 4 horas Time Travel permite recuperación inmediata en autoservicio.',
        D: 'Cloud Audit Logs registra metadatos de llamadas API y sentencias, no el contenido completo de las filas cargadas, por lo que no puede reconstruir la tabla.',
      },
    },
  },

  {
    id: 'diag-20',
    examId: 'official-diagnostic',
    domain: 5,
    subdomain: '5.2',
    difficulty: 'official',
    type: 'single',
    selectCount: 1,
    tags: ['Dataflow', 'Pipeline Update', 'Streaming', 'CI/CD'],
    source: 'official-adapted',
    docUrl: 'https://cloud.google.com/dataflow/docs/guides/updating-a-pipeline',
    codeSnippet: null,
    correctAnswers: ['C'],
    en: {
      question:
        'A production streaming Dataflow pipeline reads payment events from Pub/Sub and computes 1-hour sliding-window fraud aggregates before writing results to BigQuery. You fixed a minor currency-parsing bug inside a `ParDo` transform without changing the windowing strategy, state schema, or PCollection coders. You must deploy this fix with zero data loss and without losing or prematurely flushing the in-flight 1-hour windowed state currently accumulated across workers. What should you do?',
      options: [
        {
          label: 'A',
          text: 'Cancel the running Dataflow job immediately and launch a new streaming job using the fixed container image.',
        },
        {
          label: 'B',
          text: 'Drain the running Dataflow job, wait until it terminates completely, and then launch a new streaming job with the updated code.',
        },
        {
          label: 'C',
          text: 'Perform an in-place streaming pipeline update (`--update` with the existing `--job_name`, supplying `--transform_name_mapping` if step names changed) after passing the Dataflow compatibility check.',
        },
        {
          label: 'D',
          text: 'Launch a second Dataflow job reading from the exact same Pub/Sub subscription in parallel, wait 1 hour for its windows to warm up, and then cancel the original job.',
        },
      ],
      explanation:
        'Dataflow’s in-place streaming `--update` replaces the running job’s code seamlessly while preserving all in-flight buffered data and intermediate 1-hour sliding-window state across workers. Because the fix only touches `ParDo` parsing logic without altering windowing, state schemas, or coders, it passes the Dataflow compatibility check and achieves zero downtime and zero window disruption.',
      examTip:
        'Dataflow streaming deployments: compatible minor code fix preserving in-flight window state = `--update`; incompatible graph/coder change = `--drain` (or parallel new subscription); NEVER `cancel` when you need zero data loss.',
      distractors: {
        A: 'Cancelling abruptly halts workers and permanently discards all in-flight messages and accumulated 1-hour window state, causing data loss.',
        B: 'Draining stops ingesting new Pub/Sub messages and forces watermarks to infinity to flush open windows early—producing incomplete/truncated 1-hour sliding windows and creating a processing gap until the new job starts.',
        D: 'Attaching two Dataflow jobs to the *same* Pub/Sub subscription causes Pub/Sub to split messages arbitrarily between both jobs, corrupting per-key 1-hour aggregates in both pipelines (a parallel cutover requires a *second* independent subscription).',
      },
    },
    es: {
      question:
        'Un pipeline de streaming en producción en Dataflow lee eventos de pagos desde Pub/Sub y calcula agregaciones de fraude en ventanas deslizantes de 1 hora antes de escribir en BigQuery. Has corregido un error menor de parseo de divisas dentro de una transformación `ParDo` sin cambiar la estrategia de ventanas, el esquema de estado ni los coders de las PCollections. Debes desplegar la corrección sin pérdida de datos y sin perder ni vaciar prematuramente el estado acumulado de las ventanas de 1 hora en curso. ¿Qué debes hacer?',
      options: [
        {
          label: 'A',
          text: 'Cancelar (`cancel`) inmediatamente el trabajo de Dataflow en ejecución y lanzar un nuevo trabajo de streaming con la imagen corregida.',
        },
        {
          label: 'B',
          text: 'Drenar (`drain`) el trabajo de Dataflow en ejecución, esperar a que termine por completo y después lanzar un nuevo trabajo de streaming con el código actualizado.',
        },
        {
          label: 'C',
          text: 'Realizar una actualización in-place del pipeline en streaming (`--update` con el `--job_name` existente, proporcionando `--transform_name_mapping` si cambiaron nombres de pasos) tras superar la comprobación de compatibilidad de Dataflow.',
        },
        {
          label: 'D',
          text: 'Lanzar un segundo trabajo de Dataflow leyendo exactamente de la misma suscripción de Pub/Sub en paralelo, esperar 1 hora a que se llenen sus ventanas y luego cancelar el trabajo original.',
        },
      ],
      explanation:
        'La actualización in-place (`--update`) de Dataflow sustituye el código del trabajo en ejecución preservando todos los elementos en vuelo y el estado acumulado de las ventanas deslizantes de 1 hora. Como el cambio en `ParDo` no altera las ventanas, el estado ni los coders, supera la comprobación de compatibilidad y evita cualquier pérdida de datos o interrupción de ventanas.',
      examTip:
        'Despliegues de streaming en Dataflow: cambio compatible preservando estado de ventanas = `--update`; cambio incompatible de grafo/coders = `--drain` (o suscripción nueva en paralelo); NUNCA `cancel` si se exige cero pérdida de datos.',
      distractors: {
        A: 'Cancelar detiene bruscamente los workers y descarta de forma permanente todos los datos en vuelo y el estado acumulado de las ventanas de 1 hora.',
        B: 'Drenar deja de leer nuevos mensajes de Pub/Sub y fuerza los watermarks al infinito para cerrar ventanas prematuramente, generando agregaciones incompletas de 1 hora y una brecha hasta que arranca el nuevo trabajo.',
        D: 'Conectar dos trabajos de Dataflow a la *misma* suscripción de Pub/Sub hace que los mensajes se repartan arbitrariamente entre ambos pipelines, corrompiendo las agregaciones por clave (un despliegue paralelo exige una segunda suscripción independiente).',
      },
    },
  },
];
