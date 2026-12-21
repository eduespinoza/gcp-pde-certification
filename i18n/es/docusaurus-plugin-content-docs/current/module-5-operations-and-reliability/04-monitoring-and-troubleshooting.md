---
id: monitoring-and-troubleshooting
title: "5.4 Monitoreo, Observabilidad y Resolución de Problemas"
sidebar_label: "5.4 Monitoreo y Depuración"
---

# 5.4 Monitoreo, Observabilidad y Resolución de Problemas

Mantener visibilidad sobre la salud de la plataforma de datos permite detectar rápidamente fallos de pipelines, cuellos de botella de slots y anomalías de costos.

---

## 📈 Observabilidad de BigQuery con `INFORMATION_SCHEMA`

BigQuery expone telemetría administrativa en tiempo real a través de vistas del sistema en `INFORMATION_SCHEMA`. Este es el método principal para diagnosticar costos de consulta elevados, uso descontrolado de slots y fallos de ejecución.

```mermaid
graph TD
    InfoSchema[BigQuery INFORMATION_SCHEMA]
    InfoSchema --> Jobs[JOBS_BY_*<br/>Execution time, slots used, bytes billed, error codes]
    InfoSchema --> Res[RESERVATIONS_TIMELINE<br/>Slot utilization, autoscale triggers]
    InfoSchema --> Stream[STREAMING_TIMELINE<br/>Storage Write API throughput & latency]
```

### Encontrar las 5 consultas más costosas de las últimas 24 horas:
```sql
SELECT
  job_id,
  user_email,
  query,
  total_bytes_billed / POW(10, 12) AS tb_billed,
  (total_bytes_billed / POW(10, 12)) * 6.25 AS estimated_cost_usd,
  total_slot_ms / (1000 * 60) AS slot_minutes,
  creation_time
FROM
  `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE
  creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 24 HOUR)
  AND job_type = 'QUERY'
ORDER BY
  total_bytes_billed DESC
LIMIT 5;
```

### Identificar consultas que experimentan una contención de slots severa:
```sql
SELECT
  job_id,
  user_email,
  start_time,
  end_time,
  -- High wait ratio indicates query spent time waiting for slots
  job_stages[SAFE_OFFSET(0)].wait_ms_avg AS first_stage_wait_ms,
  total_slot_ms
FROM
  `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT
WHERE
  creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR)
  AND error_result IS NULL
ORDER BY
  first_stage_wait_ms DESC
LIMIT 10;
```

---

## 🚨 Resolución de Errores Comunes en Plataformas de Datos

El examen de certificación con frecuencia presenta códigos de error exactos y solicita el diagnóstico adecuado:

| Código de Error / Síntoma | Causa Raíz | Remediación Recomendada |
| :--- | :--- | :--- |
| **`quotaExceeded: Exceeded rate limits`** | Demasiadas modificaciones de tablas o solicitudes de API por segundo (por ejemplo, creación/eliminación de tablas o inserciones de streaming). | Implementa **exponential backoff con jitter** en los clientes productores; consolida las escrituras de tablas en micro-lotes; usa la BigQuery Storage Write API con commits por lotes. |
| **`resourcesExceeded: Query exceeded memory limits during shuffle`** | Memoria intermedia de shuffle agotada durante un `JOIN` masivo sin índices o un `ORDER BY` sin particionar. | Filtra los datos antes de los joins; no hagas join de tablas grandes por strings de alta cardinalidad sin clustering; elimina el `ORDER BY` global de las subconsultas que no sean finales. |
| **Dataflow: `System lag keeps growing`** | El pipeline de streaming de Dataflow no puede seguir el ritmo del volumen de ingesta desde Pub/Sub. | Verifica la CPU/memoria de los workers en Cloud Monitoring; aumenta el máximo de workers (`--maxNumWorkers`); confirma que los sinks externos downstream (por ejemplo, Bigtable) no estén limitando las escrituras. |
| **Pub/Sub: `Oldest unacknowledged message age spike`** | Los consumidores downstream (workers de Dataflow o suscriptores) están fallando o no pueden procesar los mensajes con suficiente rapidez. | Revisa los logs de los workers consumidores en Cloud Logging para detectar excepciones no controladas; inspecciona la suscripción de dead-letter en busca de anomalías de esquema. |

---

## 💰 Alertas de Anomalías de Facturación y Presupuestos

Para protegerte contra costos en la nube descontrolados:
1. **Presupuestos y Alertas de Cloud Billing**:
   - Configura alertas de umbral al 50%, 80%, 100% y 120% del presupuesto mensual pronosticado.
   - Adjunta una notificación de Cloud Pub/Sub para activar una Cloud Function que deshabilite automáticamente la facturación o limite las cuotas de consulta cuando el gasto supere límites críticos.
2. **Cuotas Personalizadas de BigQuery**:
   - Establece límites máximos de uso diario de consultas por proyecto o por usuario (por ejemplo, limita las consultas ad-hoc de los desarrolladores a 2 TB escaneados por día).

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m5-l4-q1"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un pipeline de streaming de Dataflow consume de Cloud Pub/Sub y escribe en Cloud Bigtable. A las 14:00 se disparan alertas: la métrica Pub/Sub oldest unacknowledged message age sube rápidamente, la latencia de Dataflow salta de 2 segundos a 35 minutos y las VMs worker alcanzaron `--maxNumWorkers` con 95% de CPU. ¿Cuál es el primer diagnóstico y remediación?"
  options={[
    "A. Eliminar el topic de Pub/Sub y volver a crearlo.",
    "B. Inspeccionar la utilización de CPU y latencia de escritura de Cloud Bigtable en Cloud Monitoring; si Bigtable está limitando escrituras o sufriendo hot-spotting, agregar nodos o corregir el hashing de row-key y aumentar `--maxNumWorkers`.",
    "C. Cambiar Dataflow a DirectRunner.",
    "D. Otorgar permisos `roles/owner` a la cuenta de servicio de Dataflow."
  ]}
  correctAnswer="B"
  explanation="El aumento en la antigüedad de mensajes sin ACK en Pub/Sub y del system lag en Dataflow junto con workers saturados al 95% indica contrapresión o limitación en el sink. Al escribir en Bigtable, el throttling del sink (100% CPU o hot-spotting por row-key deficiente) bloquea los workers de Dataflow, elevando CPU y latencia. Escalar Bigtable o corregir row keys desbloquea el pipeline."
  distractors={{
    A: "Eliminar el topic borra permanentemente mensajes productivos sin resolver la saturación del sink.",
    C: "DirectRunner ejecuta pruebas locales en una sola máquina y no escala a streaming en producción.",
    D: "Elevar permisos a `roles/owner` viola el mínimo privilegio y no resuelve saturación de cómputo ni del sink Bigtable."
  }}
/>

<Quiz
  id="m5-l4-q2"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Los analistas financieros reportan que las consultas diarias tardan ocasionalmente 40 minutos aunque procesan pocos datos. Necesitas inspeccionar metadatos históricos de jobs en el proyecto—específicamente detectar consultas con mayor tiempo de espera de slots (`first_stage_wait_ms`), `total_slot_ms` y bytes facturados durante los últimos 14 días usando SQL. ¿Qué vista del sistema debes consultar?"
  options={[
    "A. `SELECT * FROM \`region-us\`.INFORMATION_SCHEMA.JOBS_BY_PROJECT`",
    "B. `SELECT * FROM \`my_dataset\`.__TABLES__`",
    "C. Registros de Cloud Storage Object Lifecycle.",
    "D. `SHOW PROCESSLIST;` en Cloud Spanner."
  ]}
  correctAnswer="A"
  explanation="`region-<REGION>.INFORMATION_SCHEMA.JOBS_BY_PROJECT` ofrece telemetría detallada por job (total_slot_ms, total_bytes_billed, job_stages, tiempos de espera, user_email) en todo el proyecto, permitiendo diagnosticar contención de slots, sesgo (skew) y consultas costosas directamente con SQL."
  distractors={{
    B: "`__TABLES__` solo muestra conteo de filas estático y tamaño en bytes dentro de un dataset, no telemetría de ejecución ni tiempos de espera.",
    C: "Los registros de ciclo de vida de GCS solo registran transiciones de clase y eliminaciones de objetos.",
    D: "Las listas de procesos de Cloud Spanner rastrean transacciones OLTP relacionales, no slots analíticos de BigQuery."
  }}
/>

<Quiz
  id="m5-l4-q3"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Otro equipo nota que su job de streaming en Dataflow que escribe de Pub/Sub a BigQuery muestra una edad creciente del watermark (`data_watermark_age`), PERO la utilización de CPU de los workers está cerca del 10% y no se ha alcanzado `--maxNumWorkers`. ¿Cuál es la causa raíz más probable?"
  options={[
    "A. Los workers están limitados por I/O o bloqueados esperando llamadas síncronas externas/contrapresión del streaming sink, o bien una clave caliente en un `DoFn` con estado / timeout de API externa en lugar de saturación de CPU.",
    "B. Cloud Composer se quedó sin Celery worker slots.",
    "C. Las tablas de BigQuery pasaron automáticamente a almacenamiento Coldline.",
    "D. Pub/Sub eliminó automáticamente mensajes tras 5 minutos."
  ]}
  correctAnswer="A"
  explanation="Un lag creciente de watermark combinado con CPU muy baja (~10%) indica que los workers están bloqueados esperando en lugar de procesando cómputo. Causas frecuentes incluyen llamadas lentas a APIs externas dentro de un `DoFn`, limitación de cuotas del sink o una clave caliente (hot key) bloqueando `GroupByKey` y frenando el avance del watermark."
  distractors={{
    B: "Una vez iniciado, un job streaming de Dataflow corre continuamente en VMs de GCE independiente de los Celery workers de Composer.",
    C: "La tarifa de almacenamiento a largo plazo de BigQuery es solo un descuento tras 90 días sin modificar y no afecta la latencia de ingesta.",
    D: "La retención predeterminada de mensajes en Pub/Sub es de 7 días (configurable hasta 31), no 5 minutos."
  }}
/>
