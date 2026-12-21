---
id: reliability-and-fidelity
title: 1.2 Diseño para Confiabilidad y Fidelidad
sidebar_label: 1.2 Confiabilidad y Fidelidad
---

# 1.2 Diseño para Confiabilidad y Fidelidad

La confiabilidad garantiza que tus sistemas de datos continúen operando correctamente ante fallas de máquinas, interrupciones de red y cambios en las estructuras de datos de origen. La fidelidad garantiza que los datos que fluyen a través de esos sistemas sean precisos, consistentes y confiables.

---

## 🛠️ Selección de Herramientas para Preparación y Limpieza de Datos

Al diseñar pipelines de transformación de datos, Google Cloud ofrece servicios diferenciados según el perfil técnico del usuario, los requisitos de latencia y las habilidades del equipo.

```mermaid
graph TD
    Data[Incoming Raw Data] --> Choice{What is the primary paradigm?}
    Choice -->|SQL-centric ELT inside BigQuery| Dataform[Dataform]
    Choice -->|Complex Streaming / Exactly-Once / Python or Java| Dataflow[Cloud Dataflow / Apache Beam]
    Choice -->|No-code / Visual ETL / Hybrid-Cloud| Fusion[Cloud Data Fusion / CDAP]
    Choice -->|Hadoop / Spark legacy migration| Dataproc[Cloud Dataproc]
```

### Matriz de Comparación Detallada

| Capacidad | Dataform | Cloud Dataflow | Cloud Data Fusion |
| :--- | :--- | :--- | :--- |
| **Paradigma** | **ELT** (Extraer, Cargar, Transformar dentro de BigQuery) | **ETL / ELT** Streaming y Batch | **ETL** visual guiado por interfaz gráfica |
| **Lenguaje** | SQLX (SQL + plantillas JavaScript) | Apache Beam (Java, Python, Go) | Canvas visual de pipelines (plugins CDAP) |
| **Motor de Cómputo** | Slots serverless de BigQuery | VMs Worker serverless de Dataflow | Clusters de ejecución dedicados en Cloud Dataproc |
| **Perfil de Latencia** | Batch (programado o por trigger) | Streaming en microsegundos/sub-segundo y Batch | Batch y Micro-batch |
| **Gestión de Dependencias** | Grafo de ejecución DAG integrado con `ref()` | DAG del Pipeline de Apache Beam | Programador de workflows integrado |
| **Control de Versiones** | Integración nativa con Git (GitHub, GitLab) | Repositorio de código fuente + CI/CD | CDAP Hub / integración con Git |
| **Ideal Para** | Transformar tablas staging sin procesar del data warehouse en data marts verificados | Procesamiento de flujos de eventos en tiempo real, windowing, agregaciones complejas | Integración empresarial de datos con más de 100 conectores preconstruidos sin código |

### Ejemplo de SQLX en Dataform: Transformación Declarativa con Aserciones de Calidad de Datos
Dataform permite declarar dependencias y verificaciones de validación de datos integradas directamente en archivos `.sqlx`:

```sql
config {
  type: "table",
  description: "Curated daily customer order totals",
  assertions: {
    uniqueKey: ["order_id"],
    nonNull: ["order_id", "customer_id", "total_amount"]
  }
}

SELECT
  order_id,
  customer_id,
  order_date,
  SUM(item_price * quantity) AS total_amount,
  CURRENT_TIMESTAMP() AS processed_at
FROM
  ${ref("stg_orders")}
GROUP BY
  order_id, customer_id, order_date
```

### Generación de Consultas con LLMs (Gemini en BigQuery)
Google Cloud ha integrado Gemini en BigQuery Data Canvas y el espacio de trabajo SQL:
- **Lenguaje Natural a SQL**: Generación de consultas complejas a partir de indicaciones en lenguaje de negocios.
- **Explicación y Optimización de SQL**: Solicitar a Gemini que explique consultas heredadas desconocidas y proponga indexación compatible con particiones.
- **Reglas de Limpieza de Datos**: Solicitar a los LLMs que generen patrones de coincidencia con regex y reglas de sanitización para casos extremos en registros malformados.

---

## 🌐 Cumplimiento ACID, Consistencia y el Teorema CAP

Seleccionar el backend de almacenamiento adecuado requiere comprender las compensaciones entre consistencia, disponibilidad y tolerancia a particiones.

```mermaid
flowchart TD
    subgraph HighScale_StrongACID ["Massive Horizontal Scale + Strict ACID / Consistency"]
        Spanner["Cloud Spanner<br/>External Consistency via TrueTime<br/>Multi-Region 99.999% SLA"]
        BigQuery["BigQuery<br/>Petabyte Scale OLAP<br/>Multi-statement ACID"]
    end

    subgraph HighScale_EventualNoSQL ["Massive Horizontal Scale + Low Latency / NoSQL"]
        Bigtable["Cloud Bigtable<br/>Sub-10ms writes, Millions of QPS<br/>Single-row atomic, Eventual cross-cluster"]
        Firestore["Firestore<br/>Document NoSQL, Auto-scaling<br/>Multi-document ACID transactions"]
    end

    subgraph Relational_SingleNode ["Single-Node / Regional Scale + Strict ACID"]
        CloudSQL["Cloud SQL (PostgreSQL/MySQL/SQL Server)<br/>Full Relational ACID, HA Failover"]
        AlloyDB["AlloyDB for PostgreSQL<br/>Up to 4x read throughput of PostgreSQL"]
    end

    subgraph In_Memory ["Sub-Millisecond In-Memory Caching"]
        Memorystore["Cloud Memorystore (Redis / Memcached)<br/>In-memory caching layer"]
    end
```

### Resumen del Perfil de Consistencia de Bases de Datos

| Servicio de Almacenamiento | Modelo de Consistencia | Soporte ACID | Caso de Uso Típico |
| :--- | :--- | :--- | :--- |
| **Cloud Spanner** | **Consistencia Externa** (vía relojes de hardware TrueTime) | ACID distribuido completo entre regiones y continentes | Libros contables financieros globales, inventario de misión crítica, sistemas transaccionales multi-región |
| **Cloud SQL** | Consistencia fuerte (instancia única o réplica de failover) | ACID completo (RDBMS relacional) | Aplicaciones web tradicionales, ERPs, bases de datos CRM hasta 64TB |
| **AlloyDB for PostgreSQL** | Consistencia fuerte | ACID completo con hasta 4x el rendimiento de lectura del PostgreSQL estándar | Cargas de trabajo transaccionales empresariales que requieren compatibilidad extrema con PostgreSQL |
| **Cloud Bigtable** | Consistencia eventual entre clusters replicados (un solo cluster es fuertemente consistente para lectura-tras-escritura) | Transacciones atómicas solo a nivel de fila (sin ACID multi-fila) | Series temporales de alto rendimiento, telemetría IoT, eventos de AdTech (millones de ops/seg) |
| **Firestore** | Consistencia fuerte para documentos | Transacciones ACID multi-documento | Backends de apps móviles/web, perfiles de usuario, tablas de clasificación de juegos |
| **BigQuery** | Consistencia fuerte | Transacciones ACID de múltiples sentencias soportadas | Data warehouse analítico empresarial (OLAP) |

---

## 🚨 Recuperación ante Desastres (DR) y Tolerancia a Fallas

Los diseños de Recuperación ante Desastres giran en torno a dos métricas empresariales esenciales:
- **RTO (Recovery Time Objective)**: La duración aceptable de tiempo de inactividad antes de que los sistemas sean restaurados.
- **RPO (Recovery Point Objective)**: La máxima pérdida de datos aceptable medida en tiempo (por ejemplo, perder 5 minutos de transacciones vs. 0 segundos).

```mermaid
graph LR
    subgraph Active_Active ["Active-Active"]
        A1[Region A: Active] <-->|Bidirectional Sync| A2[Region B: Active]
        RTO_0["RTO ≈ 0 • RPO ≈ 0"]
    end
    subgraph Active_Passive_Warm_Standby ["Active-Passive / Warm Standby"]
        B1[Region A: Primary] -->|Replication| B2[Region B: Standby]
        RTO_Warm["RTO: Minutes • RPO: Near Zero"]
    end
    subgraph Cold_Backup ["Cold Backup"]
        C1[Primary Database] -->|Scheduled Backups| C2[GCS Archive Bucket]
        RTO_Cold["RTO: Hours • RPO: Hours"]
    end
```

### Estrategias Arquitectónicas de Alta Disponibilidad en Google Cloud
1. **Cloud Spanner Multi-Región**:
   - Replicado entre múltiples regiones con consenso síncrono vía Paxos y TrueTime.
   - Proporciona un SLA de disponibilidad de **99.999% (cinco nueves)** con cero RPO y cero RTO durante fallas zonales o regionales.
2. **Alta Disponibilidad (HA) de Cloud SQL**:
   - Configura una instancia en espera en una zona diferente dentro de la misma región con replicación síncrona a nivel de bloque de disco.
   - Failover automático en 60–120 segundos si la zona primaria falla.
3. **Enrutamiento Multi-Cluster de Cloud Bigtable**:
   - Despliega instancias multi-cluster entre zonas o regiones.
   - Políticas de enrutamiento:
     - **Enrutamiento multi-cluster (Anycast)**: El tráfico se dirige automáticamente al cluster disponible más cercano; ofrece alta disponibilidad (99.999%) y failover.
     - **Enrutamiento de cluster único**: Ofrece consistencia fuerte de lectura-tras-escritura para mutaciones de fila única; requiere failover manual.

---

## 🛡️ Validación de Datos en Pipelines y Dead-Letter Queues

Para garantizar la fidelidad de los datos, los pipelines de datos deben aislar schemas corruptos o inesperados sin detener el consumo downstream.

```mermaid
flowchart LR
    Source[Pub/Sub / Storage Stream] --> Parse[Dataflow ParDo: Parse & Validate]
    Parse -->|Valid Record| Clean[Transform & Write to BigQuery Sink]
    Parse -->|Malformed JSON / Schema Mismatch| DLQ[Dead-Letter Queue / Error Topic]
    DLQ --> Alert[Cloud Monitoring Alert]
    DLQ --> AuditGCS[GCS Error Bucket / Review Table]
```

### Patrón de Dead-Letter Queue como Mejor Práctica en Apache Beam
```python
import apache_beam as beam

class ParseAndValidate(beam.DoFn):
    OUTPUT_TAG_VALID = 'valid'
    OUTPUT_TAG_DEAD_LETTER = 'dead_letter'

    def process(self, element):
        try:
            # Parse record
            data = element.decode('utf-8')
            parsed = json.loads(data)
            if 'user_id' not in parsed or parsed['amount'] <= 0:
                raise ValueError("Invalid business fields")
            yield beam.pvalue.TaggedOutput(self.OUTPUT_TAG_VALID, parsed)
        except Exception as e:
            # Route bad data to dead letter output without crashing the pipeline
            error_payload = {
                'raw_record': element.decode('utf-8', errors='ignore'),
                'error': str(e),
                'timestamp': str(datetime.utcnow())
            }
            yield beam.pvalue.TaggedOutput(self.OUTPUT_TAG_DEAD_LETTER, error_payload)
```

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m1-l2-q1-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Una empresa global de comercio electrónico despliega una base de datos de inventario. Durante ventas flash, miles de compras simultáneas ocurren en Norteamérica, Europa y Asia. Requisitos: (1) Transacciones ACID estrictas para evitar ventas duplicadas entre continentes; (2) SLA de disponibilidad del 99.999% con RTO=0 y RPO=0 ante caídas regionales; (3) Compatibilidad con ANSI SQL estándar. ¿Qué base de datos debe seleccionar el ingeniero de datos?"
  options={[
    "A. Cloud SQL for PostgreSQL configurado con réplicas de lectura entre regiones.",
    "B. Cloud Bigtable con enrutamiento multi-cluster habilitado en tres regiones.",
    "C. Cloud Spanner con configuración de instancia multirregional.",
    "D. Cloud Firestore en modo Datastore."
  ]}
  correctAnswer="C"
  explanation="Cloud Spanner es la única base de datos distribuida globalmente que ofrece consistencia externa (ACID estricto) y un SLA de disponibilidad del 99.999% con RPO=0 y RTO=0 en configuraciones multirregionales, gracias a TrueTime y Paxos."
  distractors={{
    A: "Las réplicas de lectura de Cloud SQL son asíncronas y no admiten escrituras transaccionales síncronas entre regiones. La conmutación tarda de 60 a 120 segundos.",
    B: "Cloud Bigtable es NoSQL con consistencia eventual entre clusters; no ofrece transacciones ACID relacionales multirregistro.",
    D: "Firestore no admite ANSI SQL relacional multirregional ni consistencia global del 99.999%."
  }}
/>

<Quiz
  id="m1-l2-q2-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Un pipeline de streaming en Apache Beam sobre Cloud Dataflow procesa telemetría de sensores IoT. Cargas JSON malformadas provocan excepciones no controladas en el DoFn de análisis, causando fallos continuos en los workers y elevando la latencia del pipeline. ¿Cómo debe modificarse el pipeline para asegurar la fidelidad sin interrumpir el flujo de datos?"
  options={[
    "A. Utilizar TaggedOutput de Beam para enrutar los registros malformados a una cola de mensajes no procesables (Dead Letter Queue) que escriba en Cloud Storage, mientras los registros válidos continúan por el pipeline principal.",
    "B. Capturar la excepción y descartar silenciosamente el registro con 'return None'.",
    "C. Aumentar el tamaño de máquina de los workers de n2-standard-2 a n2-standard-16.",
    "D. Cambiar el pipeline de streaming a procesamiento por lotes con un trigger horario en Cloud Composer."
  ]}
  correctAnswer="A"
  explanation="El patrón Dead Letter Queue (DLQ) aísla cargas corruptas mediante TaggedOutput de Beam. Los registros válidos continúan procesándose sin interrupción, mientras que los erróneos se almacenan en GCS para auditoría e inspección técnica."
  distractors={{
    B: "Descartar datos en silencio provoca pérdida de información imposible de auditar y viola la fidelidad de datos.",
    C: "El tamaño de la máquina virtual no soluciona excepciones sintácticas en el código de análisis JSON.",
    D: "Cambiar a batch introduce 1 hora de retraso, rompiendo los SLAs de tiempo real sin arreglar los datos corruptos."
  }}
/>

<Quiz
  id="m1-l2-q3-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Un pipeline de liquidación financiera se ejecuta cada mañana en Cloud Composer. Un fallo de red transitorio durante la carga final en BigQuery hace que la tarea de Composer se reintente. Los paneles de finanzas muestran ingresos duplicados para ese día. ¿Cómo debe configurarse el paso de carga para garantizar idempotencia en los reintentos?"
  options={[
    "A. Configurar la disposición de escritura del trabajo en WRITE_TRUNCATE acotada a la partición de la fecha específica, o ejecutar una instrucción SQL MERGE idempotente.",
    "B. Establecer la disposición de escritura de BigQuery en WRITE_APPEND.",
    "C. Configurar los reintentos de la tarea en 0 en el DAG de Airflow.",
    "D. Ejecutar las consultas en Cloud SQL en lugar de BigQuery."
  ]}
  correctAnswer="A"
  explanation="Una tarea idempotente produce el mismo resultado final ya sea que se ejecute una o varias veces. Usar WRITE_TRUNCATE sobre la partición diaria o un SQL MERGE con transaction_id reemplaza limpiamente los datos durante reintentos, impidiendo duplicados."
  distractors={{
    B: "WRITE_APPEND añade registros de forma aditiva en cada intento, provocando duplicación de datos.",
    C: "Desactivar reintentos anula la recuperación automática y requiere intervención manual ante caídas transitorias.",
    D: "Cloud SQL es una base transaccional que no escala a la analítica de liquidaciones de BigQuery."
  }}
/>
