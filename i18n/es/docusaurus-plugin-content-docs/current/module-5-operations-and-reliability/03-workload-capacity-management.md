---
id: workload-capacity-management
title: "5.3 Gestión de Cargas de Trabajo y Capacidad: BigQuery Editions y Slots"
sidebar_label: "5.3 Cargas de Trabajo y Reservas"
---

# 5.3 Gestión de Cargas de Trabajo y Capacidad: BigQuery Editions y Slots

Gestionar la capacidad de cómputo asegura que las analíticas críticas para el negocio se ejecuten de manera confiable sin encontrar cuellos de botella por "vecinos ruidosos" ni picos de facturación impredecibles. BigQuery organiza los recursos de cómputo mediante **Editions**, **Reservations** y **Job Prioritization**.

---

## 🏛️ BigQuery Editions: Standard vs. Enterprise vs. Enterprise Plus

Google Cloud estructura la capacidad de BigQuery en tres Editions en niveles, diseñadas para distintos requisitos operativos y de gobernanza:

```mermaid
graph LR
    Std[Standard Edition<br/>Ad-hoc / Basic SQL<br/>Autoscaling slots] --> Ent[Enterprise Edition<br/>Fine-grained security, BigLake<br/>Multi-cloud Omni, Reservations]
    Ent --> EntPlus[Enterprise Plus<br/>Mission-critical SLA 99.99%<br/>FedRAMP / HIPAA compliance<br/>CMEK & Data residency]
```

### Comparación de Características por Edition:

| Característica | Standard | Enterprise | Enterprise Plus |
| :--- | :--- | :--- | :--- |
| **Modelo de Precios** | Slots con autoscaling (pago por slot-hora) | Slots de línea base + slots con autoscaling (compromisos de 1 o 3 años opcionales) | Slots de línea base + slots con autoscaling con los descuentos más altos |
| **Data Masking y Seguridad a Nivel de Columna** | Básico | **Soporte completo** | **Soporte completo** |
| **BigLake Multi-Cloud (Omni)** | No | **Sí** | **Sí** |
| **BigQuery ML** | Soportado | Soportado | Soportado |
| **SLA de Disponibilidad** | 99.9% | 99.99% | **99.99%** |
| **Carga de Trabajo Objetivo** | Consultas analíticas ad-hoc de bajo costo, desarrollo y pruebas | Cargas de trabajo de producción empresariales, gobernanza compleja, BI Engine | Cargas de trabajo financieras y de salud altamente reguladas, DR de misión crítica |

---

## 🎟️ Gestión de Capacidad: Reservations y Asignaciones de Slots

Un **slot** es la unidad de CPU virtual de BigQuery que se usa para ejecutar consultas SQL. Cuando usas BigQuery Editions, la capacidad se gestiona mediante **Reservations**.

```mermaid
graph TD
    Pool[Total Slot Capacity: e.g. 1000 Baseline Slots + 500 Autoscale]
    
    ResProd[Reservation: prod-pipeline<br/>Allocated: 800 Slots<br/>Ignore Idle Slots: TRUE]
    ResAnalytics[Reservation: adhoc-analysts<br/>Allocated: 200 Slots<br/>Ignore Idle Slots: FALSE]

    Pool --> ResProd
    Pool --> ResAnalytics

    ResProd --> Assign1[Assignment: Project `production-etl`]
    ResAnalytics --> Assign2[Assignment: Project `bi-reporting`]
```

### Mecánicas Clave de las Reservations:
1. **Slots de Línea Base**: Slots dedicados aprovisionados de forma continua para manejar cargas de consulta en estado estable.
2. **Slots con Autoscaling**: Se agregan dinámicamente en respuesta a ráfagas de consultas y luego se reducen a cero cuando la demanda disminuye.
3. **Uso Compartido de Slots Inactivos (`ignore_idle_slots = FALSE`)**:
   - Si `prod-pipeline` está inactiva, sus slots no utilizados pueden ser consumidos temporalmente por `adhoc-analysts`.
   - Cuando `prod-pipeline` envía una nueva consulta, recupera inmediatamente sus slots de línea base, limitando las consultas ad-hoc si es necesario.
   - Establece `ignore_idle_slots = TRUE` cuando se requieren garantías estrictas de latencia y no se permite ninguna interferencia de vecinos ruidosos.
4. **Asignaciones**:
   - Vincula las Reservations a una Organización, Carpeta o Proyecto.
   - Pueden dirigirse a tipos de trabajo específicos: `QUERY`, `PIPELINE` (Dataform, load jobs) o `ML_EXTERNAL`.

---

## ⏳ Prioridades de Consultas Interactive vs. Batch

Al enviar consultas a BigQuery, puedes configurar la prioridad de la consulta:

```mermaid
graph TD
    Query[Query Submitted] --> Priority{Job Priority?}
    Priority -->|"INTERACTIVE (Default)"| Immediate["Executes immediately<br/>Consumes active slot pool"]
    Priority -->|BATCH| Queued["Queued until idle cluster slots are free<br/>Runs within 24 hours without counting against concurrent query limits"]
```

### Cuándo Usar la Prioridad Batch:
- **Agregaciones Nocturnas y ETL**: Trabajos que no requieren una salida instantánea para una persona.
- **Evitar los Límites de Concurrencia**: Las consultas interactivas tienen estrictos límites de tasa concurrente (por ejemplo, 100 consultas concurrentes por proyecto). Las consultas batch se ponen en cola de forma ordenada en segundo plano y se ejecutan automáticamente a medida que hay capacidad disponible, sin fallar.

```bash
# Submitting a query with BATCH priority using the bq CLI
bq query \
  --use_legacy_sql=false \
  --batch=true \
  "SELECT customer_id, SUM(amount) FROM \`analytics.orders\` GROUP BY 1;"
```

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m5-l3-q1"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Una empresa ejecuta su dashboard ejecutivo en tiempo real de misión crítica junto con docenas de consultas exploratorias ad-hoc de pasantes de ciencia de datos dentro de la misma organización. Ocasionalmente, consultas exploratorias grandes ralentizan el dashboard e incumplen su SLA de 5 segundos. ¿Qué estrategia de gestión de capacidad garantiza el rendimiento del dashboard sin aislar a los pasantes en otra cuenta de facturación?"
  options={[
    "A. Cambiar todas las consultas (incluidos los dashboards ejecutivos) a prioridad BATCH.",
    "B. Crear dos BigQuery Reservations distintas bajo Enterprise Edition: una dedicada al dashboard ejecutivo con slots baseline garantizados e ignore_idle_slots = TRUE, y una segunda con autoscaling para el proyecto de pasantes.",
    "C. Eliminar el dataset de pasantes y migrarlos a Cloud SQL.",
    "D. Reiniciar manualmente el daemon de asignación de slots cada mañana."
  ]}
  correctAnswer="B"
  explanation="Crear Reservations dedicadas de BigQuery aísla la capacidad de cómputo por proyecto o carga. Asignar slots baseline garantizados a la reserva del dashboard con ignore_idle_slots = TRUE asegura previsibilidad estricta del SLA sin interferencia de vecinos ruidosos."
  distractors={{
    A: "Cambiar dashboards ejecutivos a prioridad BATCH encola las consultas hasta 24 horas, rompiendo el SLA interactivo de 5 segundos.",
    C: "Cloud SQL es un RDBMS transaccional inadecuado para escaneos analíticos ad-hoc a gran escala.",
    D: "BigQuery es totalmente administrado y serverless; no existe un daemon de asignación de slots administrado por el usuario."
  }}
/>

<Quiz
  id="m5-l3-q2"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Una empresa ejecuta pipelines ETL nocturnos en BigQuery que lanzan 250 consultas de transformación concurrentes a las 01:00 UTC. Recientemente, varias fallaron con `rateLimitExceeded` porque el proyecto superó el límite de consultas interactivas concurrentes (100 consultas). Estas tablas solo deben estar listas antes de las 06:00 UTC. ¿Cómo debe eliminar los fallos de concurrencia sin pagar reservas adicionales?"
  options={[
    "A. Enviar las consultas ETL nocturnas con prioridad configurada en `BATCH` (`--batch=true`).",
    "B. Cambiar la clase del bucket de Cloud Storage a Standard.",
    "C. Envolver cada consulta dentro de subconsultas `SELECT *`.",
    "D. Dividir las tablas de BigQuery entre 5 regiones distintas de GCP."
  ]}
  correctAnswer="A"
  explanation="Enviar consultas con prioridad `BATCH` indica a BigQuery que encole los jobs internamente y los ejecute automáticamente cuando haya capacidad ociosa disponible (garantizado en 24 horas). Crucialmente, las consultas `BATCH` no cuentan contra el estricto límite de concurrencia de consultas interactivas."
  distractors={{
    B: "Las clases de almacenamiento en Cloud Storage no afectan los límites de concurrencia de API de BigQuery.",
    C: "Añadir subconsultas `SELECT *` aumenta los bytes escaneados y latencia sin evadir cuotas de concurrencia.",
    D: "Dividir tablas en 5 regiones rompe joins SQL entre datasets y genera cargos de egress inter-región."
  }}
/>

<Quiz
  id="m5-l3-q3"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un proyecto administrador de BigQuery gestiona un pool organizacional de 1,000 slots dividido equitativamente: 500 slots para Finanzas (`ignore_idle_slots = FALSE`) y 500 para Marketing (`ignore_idle_slots = FALSE`). A las 03:00 UTC, Finanzas no tiene ningún job activo, mientras Marketing lanza un backfill masivo que requiere 950 slots. ¿Qué ocurre?"
  options={[
    "A. Marketing queda limitado estrictamente a 500 slots y los otros 500 de Finanzas permanecen totalmente ociosos.",
    "B. Marketing toma prestados temporalmente los 500 slots ociosos de Finanzas escalando hasta 1,000 slots sin fricción, y los devuelve inmediatamente si Finanzas envía una consulta activa.",
    "C. El job de Marketing falla con `resourcesExceeded`.",
    "D. Se factura a Finanzas cargos extra On-Demand por TiB por el backfill de Marketing."
  ]}
  correctAnswer="B"
  explanation="Cuando `ignore_idle_slots = FALSE` (configuración predeterminada), BigQuery comparte dinámicamente cualquier slot baseline sin usar entre reservations dentro del mismo proyecto administrador y región. Si Finanzas envía de pronto una consulta prioritaria, BigQuery recupera sus 500 slots baseline en segundos."
  distractors={{
    A: "El compartimiento de slots ociosos solo se detiene cuando se configura explícitamente `ignore_idle_slots = TRUE`.",
    C: "La contención de slots provoca encolamiento o préstamo dinámico, no un error `resourcesExceeded` automático.",
    D: "Las Reservations operan bajo facturación por capacidad; compartir slots ociosos dentro del mismo pool no dispara cargos On-Demand por TiB."
  }}
/>
