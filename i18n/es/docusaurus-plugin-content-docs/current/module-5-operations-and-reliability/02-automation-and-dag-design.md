---
id: automation-and-dag-design
title: "5.2 Diseño de Automatización y Mejores Prácticas para DAGs en Cloud Composer"
sidebar_label: "5.2 Diseño de DAGs en Composer"
---

# 5.2 Diseño de Automatización y Mejores Prácticas para DAGs en Cloud Composer

Cloud Composer (Apache Airflow administrado) es la plataforma de orquestación principal de Google Cloud. Escribir DAGs eficientes, resilientes y repetibles requiere apegarse a estrictas mejores prácticas arquitectónicas que se evalúan a fondo en el examen de certificación.

---

## 📐 Principios Fundamentales del Diseño de DAGs Resilientes

```mermaid
graph TD
    DAG[Production Airflow DAG] --> P1[1. Idempotency: Running twice produces identical state]
    DAG --> P2[2. Zero Top-Level Execution: Fast DAG parsing < 1s]
    DAG --> P3["3. Non-Blocking Sensors: mode=reschedule"]
    DAG --> P4[4. Decoupled Compute: Operators trigger serverless jobs]
```

### 1. La Regla de la Idempotencia
Una tarea de pipeline es **idempotente** si ejecutarla varias veces con exactamente las mismas entradas produce el mismo estado que ejecutarla una sola vez.
- **Anti-patrón**: Una consulta `INSERT INTO` sin truncamiento ni reemplazo de partición. Reintentar una tarea fallida da como resultado registros duplicados.
- **Mejor Práctica**: En BigQuery, usa `WRITE_TRUNCATE` para las particiones de destino, o usa sentencias SQL `MERGE`:
  ```sql
  MERGE `analytics.daily_users` T
  USING `staging.daily_users` S
  ON T.user_id = S.user_id AND T.date = S.date
  WHEN MATCHED THEN
    UPDATE SET T.session_count = S.session_count
  WHEN NOT MATCHED THEN
    INSERT (user_id, date, session_count) VALUES (S.user_id, S.date, S.session_count);
  ```

### 2. Eliminar el Código de Nivel Superior en los Archivos DAG
El scheduler de Airflow analiza cada archivo Python de la carpeta `dags/` de forma continua (cada 30 segundos).
- ❌ **Anti-patrón**: Colocar consultas a bases de datos, llamadas a APIs o lecturas pesadas de archivos a nivel de módulo global del archivo DAG.
  ```python
  # BAD: This API call runs every 30 seconds on every DAG parsing loop!
  active_users = requests.get("https://api.internal/users").json()
  ```
- ✅ **Mejor Práctica**: Mueve toda la lógica computacional dentro de tareas, operadores o funciones de Python ejecutadas por el `PythonOperator`.

### 3. Optimización de Sensores: `reschedule` vs. `poke`
Al esperar datos upstream (por ejemplo, esperar un archivo en GCS o una partición externa de BigQuery):
- `mode="poke"` (Predeterminado): El proceso del worker permanece activo, ocupando un worker slot y consumiendo recursos del cluster 24/7 mientras duerme entre verificaciones.
- `mode="reschedule"` (Recomendado): El sensor libera el worker slot entre verificaciones y entra en suspensión, permitiendo que otras tareas del pipeline se ejecuten.

```python
wait_for_raw_file = GCSObjectExistenceSensor(
    task_id="wait_for_raw_file",
    bucket="enterprise-landing",
    object="incoming/{{ ds }}/orders.csv",
    mode="reschedule",  # Frees worker slot between checks!
    poke_interval=300,  # Checks every 5 minutes
    timeout=3600,       # Fails after 1 hour
)
```

---

## 🛠️ DAG Completo de Cloud Composer Multi-Servicio

```python
from datetime import datetime, timedelta
from airflow import DAG
from airflow.providers.google.cloud.sensors.gcs import GCSObjectExistenceSensor
from airflow.providers.google.cloud.operators.dataproc import (
    DataprocCreateClusterOperator,
    DataprocSubmitJobOperator,
    DataprocDeleteClusterOperator
)
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

CLUSTER_NAME = "ephemeral-spark-{{ ds_nodash }}"
PROJECT_ID = "company-analytics"
REGION = "us-central1"

CLUSTER_CONFIG = {
    "master_config": {"num_instances": 1, "machine_type_uri": "n2-standard-4"},
    "worker_config": {"num_instances": 2, "machine_type_uri": "n2-standard-4"},
    "secondary_worker_config": {
        "num_instances": 10,
        "machine_type_uri": "n2-standard-4",
        "is_preemptible": True,
    },
}

with DAG(
    "ecommerce_nightly_etl",
    schedule_interval="0 1 * * *",
    start_date=datetime(2026, 1, 1),
    catchup=False,
    default_args={"retries": 2, "retry_delay": timedelta(minutes=5)},
) as dag:

    # 1. Wait for raw file with non-blocking sensor
    check_file = GCSObjectExistenceSensor(
        task_id="check_file",
        bucket="company-landing",
        object="raw/{{ ds }}/transactions.json",
        mode="reschedule",
        poke_interval=180,
    )

    # 2. Spin up ephemeral Dataproc cluster
    create_cluster = DataprocCreateClusterOperator(
        task_id="create_dataproc_cluster",
        project_id=PROJECT_ID,
        region=REGION,
        cluster_name=CLUSTER_NAME,
        cluster_config=CLUSTER_CONFIG,
    )

    # 3. Submit Spark Job
    submit_spark = DataprocSubmitJobOperator(
        task_id="submit_spark_job",
        project_id=PROJECT_ID,
        region=REGION,
        job={
            "placement": {"cluster_name": CLUSTER_NAME},
            "pyspark_job": {
                "main_python_file_uri": "gs://company-scripts/spark_transform.py",
                "args": ["--date", "{{ ds }}"],
            },
        },
    )

    # 4. Tear down cluster immediately
    delete_cluster = DataprocDeleteClusterOperator(
        task_id="delete_dataproc_cluster",
        project_id=PROJECT_ID,
        region=REGION,
        cluster_name=CLUSTER_NAME,
        trigger_rule="all_done",  # Deletes cluster even if Spark job fails!
    )

    # 5. Refresh BigQuery Data Marts
    refresh_bq = BigQueryInsertJobOperator(
        task_id="refresh_bq_marts",
        configuration={
            "query": {
                "query": "CALL `company-analytics.marts.refresh_sales`('{{ ds }}');",
                "useLegacySql": False,
            }
        },
    )

    check_file >> create_cluster >> submit_spark >> delete_cluster >> refresh_bq
```

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m5-l2-q1"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un equipo mantiene un DAG de Apache Airflow en Cloud Composer con 40 tareas sensor esperando archivos de socios en un servidor SFTP durante todo el día. Aunque el volumen del pipeline es bajo, otros DAGs críticos quedan retrasados en estado 'queued' y los Celery workers muestran un 100% de saturación. ¿Cuál es la causa raíz y solución óptima?"
  options={[
    "A. El scheduler de Airflow se ha caído; reiniciar el entorno de Cloud Composer.",
    "B. Las tareas sensor corren en modo `poke` predeterminado ocupando todos los worker slots mientras duermen; cambiar el modo a `reschedule` para liberar slots entre verificaciones.",
    "C. La reparación automática de nodos GKE está apagando instancias; desactivar auto-repair de GKE.",
    "D. Duplicar la cantidad de slots de BigQuery asignados al proyecto."
  ]}
  correctAnswer="B"
  explanation="Por defecto los sensores de Airflow operan en modo `poke`, reteniendo un worker slot activo continuamente mientras duermen entre chequeos. Con 40 sensores esperando simultáneamente, los slots se agotan y bloquean otros DAGs. Cambiar a `mode='reschedule'` libera el worker slot entre intervalos (o usar Deferrable Operators libera aún más capacidad)."
  distractors={{
    A: "Si el scheduler hubiera caído, ni siquiera se encolarían tareas; el 100% de saturación en Celery workers confirma agotamiento de slots por sensores bloqueantes.",
    C: "Desactivar GKE auto-repair perjudica la resiliencia del cluster y no libera slots ocupados por sensores.",
    D: "Los slots de cómputo de BigQuery no guardan relación con el agotamiento de Celery workers de Cloud Composer."
  }}
/>

<Quiz
  id="m5-l2-q2"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un pipeline de Cloud Composer carga CSVs diarios de ventas desde GCS a una tabla particionada `sales.daily_orders` usando `GCSToBigQueryOperator` con `write_disposition='WRITE_APPEND'`. Tras un fallo transitorio, un ingeniero re-ejecuta ('Clear / Rerun') el DAG de ayer y descubre filas duplicadas en `daily_orders`. ¿Cómo debe rediseñar la tarea para garantizar idempotencia?"
  options={[
    "A. Apuntar al decorador exacto de la partición (`sales.daily_orders${{ ds_nodash }}`) y usar `write_disposition='WRITE_TRUNCATE'` (o ejecutar un `MERGE` de BigQuery).",
    "B. Desactivar reintentos (`retries=0`) para que las tareas nunca vuelvan a correr tras fallar.",
    "C. Ejecutar `SELECT DISTINCT *` cada domingo por la noche vía Cloud Scheduler.",
    "D. Cambiar `write_disposition` a `WRITE_EMPTY` para que los reintentos no agreguen nada y fallen."
  ]}
  correctAnswer="A"
  explanation="Los pipelines idempotentes producen exactamente el mismo resultado al ejecutarse múltiples veces para la misma fecha lógica (`{{ ds }}`). Apuntar al decorador de partición (`table$YYYYMMDD`) con `WRITE_TRUNCATE` sobreescribe limpiamente solo el día correspondiente sin afectar otras particiones ni duplicar filas."
  distractors={{
    B: "Desactivar reintentos vuelve frágiles los pipelines ante cortes transitorios de red.",
    C: "Reescribir toda la tabla semanalmente con `SELECT DISTINCT *` deja dashboards mostrando ingresos duplicados durante hasta 7 días.",
    D: "`WRITE_EMPTY` falla si la partición ya tiene datos parciales, bloqueando backfills legítimos."
  }}
/>

<Quiz
  id="m5-l2-q3"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Poco después de desplegar 15 nuevos archivos Python de DAGs en el bucket `/dags` de Cloud Composer, la UI de Airflow se congela, el tiempo de parseo supera los 60 segundos y la CPU de Cloud SQL salta al 95%. Al revisar los archivos, notas que los desarrolladores pusieron llamadas `Variable.get(...)` y clientes de API de BigQuery directamente en el nivel superior del módulo fuera de funciones `PythonOperator`. ¿Qué deben hacer?"
  options={[
    "A. Mover todas las consultas `Variable.get()` a plantillas Jinja de Airflow (`{{ var.value.my_var }}`) o dentro de las funciones ejecutadas por la tarea, eliminando llamadas API/BD en el nivel superior.",
    "B. Cambiar el `schedule_interval` de diario a cada hora.",
    "C. Almacenar los archivos Python de DAGs en Bigtable en lugar de Cloud Storage.",
    "D. Otorgar `roles/editor` sobre la base Cloud SQL."
  ]}
  correctAnswer="A"
  explanation="El scheduler de Airflow parsea cada archivo Python en `/dags` aproximadamente cada 30 segundos. Cualquier código en el nivel superior del módulo se ejecuta en cada ciclo de parseo, saturando la base de metadatos (Cloud SQL) y APIs externas. Usar plantillas Jinja (`{{ var.value... }}`) o leer variables dentro de los callables asegura que solo corran cuando se ejecuta la tarea."
  distractors={{
    B: "Cambiar `schedule_interval` no impide que el scheduler parsee continuamente el código superior cada pocos segundos.",
    C: "Cloud Composer lee definiciones DAG estrictamente desde su carpeta `/dags` sincronizada en GCS, no desde Bigtable.",
    D: "Los permisos IAM no alivian la sobrecarga de CPU provocada por consultas constantes durante el parseo de DAGs."
  }}
/>
