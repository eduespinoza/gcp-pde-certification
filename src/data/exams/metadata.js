/**
 * Official Google Cloud Professional Data Engineer Exam Blueprint Metadata
 * Mapped 1:1 to the official Google Cloud PDE Exam Guide.
 */

export const DOMAINS = {
  1: {
    id: 1,
    weight: 22,
    icon: '🏛️',
    color: '#4285f4',
    en: {
      short: 'Domain 1: Designing Systems',
      name: 'Section 1: Designing Data Processing Systems',
      description: 'Security, IAM, CMEK, DLP, VPC-SC, reliability, idempotency, flexibility, Dataform, and migrations (DTS, DMS, Datastream).',
    },
    es: {
      short: 'Dominio 1: Diseño de Sistemas',
      name: 'Sección 1: Diseño de Sistemas de Procesamiento de Datos',
      description: 'Seguridad, IAM, CMEK, DLP, VPC-SC, fiabilidad, idempotencia, flexibilidad, Dataform y migraciones (DTS, DMS, Datastream).',
    },
  },
  2: {
    id: 2,
    weight: 25,
    icon: '🌊',
    color: '#00acc1',
    en: {
      short: 'Domain 2: Ingesting & Processing',
      name: 'Section 2: Ingesting and Processing the Data',
      description: 'Pub/Sub, Dataflow/Apache Beam (windowing, watermarks, triggers, Streaming Engine), Dataproc & Serverless Spark, Data Fusion.',
    },
    es: {
      short: 'Dominio 2: Ingesta y Procesamiento',
      name: 'Sección 2: Ingestión y Procesamiento de Datos',
      description: 'Pub/Sub, Dataflow/Apache Beam (ventanas, watermarks, triggers, Streaming Engine), Dataproc y Spark Serverless, Data Fusion.',
    },
  },
  3: {
    id: 3,
    weight: 20,
    icon: '🗄️',
    color: '#34a853',
    en: {
      short: 'Domain 3: Storing Data',
      name: 'Section 3: Storing the Data',
      description: 'BigQuery storage/partitioning/clustering/BigLake/Iceberg, Bigtable schema design, Spanner, AlloyDB, Cloud SQL, Firestore, GCS, Dataplex.',
    },
    es: {
      short: 'Dominio 3: Almacenamiento',
      name: 'Sección 3: Almacenamiento de Datos',
      description: 'BigQuery (particionado, clustering, BigLake, Iceberg), diseño en Bigtable, Spanner, AlloyDB, Cloud SQL, Firestore, GCS, Dataplex.',
    },
  },
  4: {
    id: 4,
    weight: 15,
    icon: '📊',
    color: '#fbbc04',
    en: {
      short: 'Domain 4: Analysis & ML',
      name: 'Section 4: Preparing and Using Data for Analysis',
      description: 'BI Engine, Looker, Materialized Views, Row/Column security, Authorized Views, BigQuery ML, Vertex AI, Vector Search/RAG, Analytics Hub.',
    },
    es: {
      short: 'Dominio 4: Análisis y ML',
      name: 'Sección 4: Preparación y Uso de Datos para Análisis',
      description: 'BI Engine, Looker, Materialized Views, seguridad por fila/columna, Authorized Views, BigQuery ML, Vertex AI, Vector Search/RAG, Analytics Hub.',
    },
  },
  5: {
    id: 5,
    weight: 18,
    icon: '⚙️',
    color: '#ea4335',
    en: {
      short: 'Domain 5: Operations & Automation',
      name: 'Section 5: Maintaining and Automating Data Workloads',
      description: 'BigQuery Editions & Slots, INFORMATION_SCHEMA, Dataproc Spot VMs, Cloud Composer/Airflow, Monitoring/Logging, CI/CD, Disaster Recovery.',
    },
    es: {
      short: 'Dominio 5: Operaciones y Automatización',
      name: 'Sección 5: Mantenimiento y Automatización de Cargas de Datos',
      description: 'BigQuery Editions y Slots, INFORMATION_SCHEMA, Spot VMs en Dataproc, Cloud Composer/Airflow, Monitoring/Logging, CI/CD, Disaster Recovery.',
    },
  },
};

export const EXAM_CATALOG = [
  {
    id: 'official-diagnostic',
    slug: 'official-diagnostic',
    docPath: '/docs/exam-prep/official-diagnostic',
    durationMinutes: 45,
    passingScore: 70,
    questionCount: 20,
    badgeColor: '#34a853',
    difficulty: 'official',
    en: {
      title: 'Official-Style Diagnostic Exam',
      shortTitle: 'Official Diagnostic (20 Qs)',
      badge: 'Official Pattern',
      subtitle: '20 curated questions modeled directly on Google Cloud official PDE sample questions and core exam guide competencies.',
      description: 'Start here to calibrate yourself against the exact phrasing, distractor style, and decision trade-offs of Google Cloud official sample questions across all 5 blueprint domains.',
    },
    es: {
      title: 'Examen Diagnóstico Estilo Oficial',
      shortTitle: 'Diagnóstico Oficial (20 Qs)',
      badge: 'Patrón Oficial',
      subtitle: '20 preguntas curadas basadas directamente en los patrones oficiales de muestra de Google Cloud PDE y competencias troncales del temario.',
      description: 'Empieza aquí para calibrar tu nivel frente al estilo exacto de redacción, distractores y decisiones arquitectónicas de las preguntas oficiales de Google Cloud en los 5 dominios.',
    },
  },
  {
    id: 'mock-1',
    slug: 'mock-exam-1',
    docPath: '/docs/exam-prep/mock-exam-1',
    durationMinutes: 120,
    passingScore: 70,
    questionCount: 50,
    badgeColor: '#4285f4',
    difficulty: 'exam',
    en: {
      title: 'Full Mock Exam 1: Official Blueprint Simulation',
      shortTitle: 'Mock Exam 1 (50 Qs)',
      badge: 'Full Simulation • 2h',
      subtitle: '50 real exam-caliber questions weighted 1:1 to the official blueprint (22% / 26% / 20% / 14% / 18%), including Multi-Select (Choose TWO).',
      description: 'A complete 2-hour certification simulation covering security, migrations, streaming/batch pipelines, storage architecture, BI/BQML, and operations with realistic competing GCP options.',
    },
    es: {
      title: 'Simulacro Completo 1: Blueprint Oficial',
      shortTitle: 'Simulacro 1 (50 Qs)',
      badge: 'Simulacro Real • 2h',
      subtitle: '50 preguntas de nivel real de examen ponderadas 1:1 al temario oficial (22% / 26% / 20% / 14% / 18%), incluyendo Selección Múltiple (Elige DOS).',
      description: 'Simulación completa de 2 horas cubriendo seguridad, migraciones, pipelines batch/streaming, almacenamiento, BI/BQML y operaciones con opciones competidoras reales de GCP.',
    },
  },
  {
    id: 'mock-2',
    slug: 'mock-exam-2',
    docPath: '/docs/exam-prep/mock-exam-2',
    durationMinutes: 120,
    passingScore: 70,
    questionCount: 50,
    badgeColor: '#9c27b0',
    difficulty: 'exam',
    en: {
      title: 'Full Mock Exam 2: Advanced Architecture & Migrations',
      shortTitle: 'Mock Exam 2 (50 Qs)',
      badge: 'Advanced • 2h',
      subtitle: '50 brand-new complex scenarios: BigLake/Iceberg, Datastream CDC, AlloyDB vs Spanner, Bigtable row keys, Dataflow state, GenAI/RAG & Dataplex.',
      description: 'Zero overlap with Mock Exam 1. Tests modern Google Cloud data services, nuanced architectural trade-offs, multi-cloud analytics, and enterprise governance at petabyte scale.',
    },
    es: {
      title: 'Simulacro Completo 2: Arquitectura Avanzada y Migraciones',
      shortTitle: 'Simulacro 2 (50 Qs)',
      badge: 'Avanzado • 2h',
      subtitle: '50 escenarios nuevos complejos: BigLake/Iceberg, Datastream CDC, AlloyDB vs Spanner, row keys en Bigtable, estado en Dataflow, GenAI/RAG y Dataplex.',
      description: 'Cero solapamiento con el Simulacro 1. Evalúa servicios modernos de datos en GCP, compromisos arquitectónicos sutiles, analítica multicloud y gobernanza empresarial a escala petabyte.',
    },
  },
  {
    id: 'mock-3',
    slug: 'mock-exam-3',
    docPath: '/docs/exam-prep/mock-exam-3',
    durationMinutes: 120,
    passingScore: 70,
    questionCount: 50,
    badgeColor: '#ea4335',
    difficulty: 'hardcore',
    en: {
      title: 'Full Mock Exam 3: Boss-Level Troubleshooting & Edge Cases',
      shortTitle: 'Mock Exam 3 (50 Qs)',
      badge: 'Boss Mode • 2h',
      subtitle: '50 hardcore debugging, SQL/Beam/CLI code analysis, Query Execution Graph, Bigtable Key Visualizer, VPC-SC, and high-stakes DR scenarios.',
      description: 'Designed to be slightly harder than the real exam. Master tricky SQL errors, Dataflow watermark stalls, slot contention, Composer bottlenecks, and multi-select edge cases.',
    },
    es: {
      title: 'Simulacro Completo 3: Nivel Jefe — Troubleshooting y Casos Límite',
      shortTitle: 'Simulacro 3 (50 Qs)',
      badge: 'Modo Jefe • 2h',
      subtitle: '50 escenarios exigentes de depuración, código SQL/Beam/CLI, Query Execution Graph, Bigtable Key Visualizer, VPC-SC y DR crítico.',
      description: 'Diseñado para ser ligeramente más duro que el examen oficial. Domina errores sutiles de SQL, bloqueos de watermarks en Dataflow, contención de slots, cuellos de botella en Composer y casos límite.',
    },
  },
];

export const PASSING_SCORE = 70;
