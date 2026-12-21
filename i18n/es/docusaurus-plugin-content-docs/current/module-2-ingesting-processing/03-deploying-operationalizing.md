---
id: deploying-operationalizing
title: 2.3 Despliegue y Operacionalización de Pipelines
sidebar_label: 2.3 Despliegue y Operacionalización
---

# 2.3 Despliegue y Operacionalización de Pipelines

Construir un pipeline es solo la mitad de la batalla. Entregar valor en producción requiere una orquestación robusta, pipelines de despliegue CI/CD automatizados, pruebas unitarias y configuraciones de lanzamiento automatizadas.

---

## 🎼 Orquestación: Cloud Composer vs. Cloud Workflows

Google Cloud proporciona dos motores de orquestación diferenciados:

```mermaid
graph TD
    Decision{What is the nature of the workflow?}
    Decision -->|Complex Data Pipeline DAG / Airflow Ecosystem / Cross-Cloud| Composer[Cloud Composer: Managed Apache Airflow]
    Decision -->|Serverless / Lightweight HTTP & Event Orchestration / Low Cost| Workflows[Cloud Workflows]
```

### Comparación Directa

| Característica | Cloud Composer | Cloud Workflows |
| :--- | :--- | :--- |
| **Motor** | **Apache Airflow 2** administrado | Motor de workflows serverless nativo de Google |
| **Lenguaje** | Python (definiciones de DAG) | YAML o JSON |
| **Infraestructura** | Aprovisiona un cluster de GKE, una instancia de Cloud SQL y un bucket de Cloud Storage | **100% Serverless**; cero infraestructura permanente |
| **Arranque / Latencia** | Pesado; se ejecuta continuamente 24/7 | Arranque en frío en milisegundos; escala a cero |
| **Modelo de Costos** | Tarifa por hora por nodos de GKE, servidor web de Airflow y base de datos | Pago por paso ejecutado (costo prácticamente nulo cuando está inactivo) |
| **Mejor Uso** | Orquestación integral de plataformas de datos (Dataflow, Dataproc, BigQuery, dbt/Dataform, alertas de Slack) | Microservicios orientados a eventos, encadenamiento de Cloud Functions, triggers ligeros de Pub/Sub |

### Ejemplo de DAG de Apache Airflow 2 en Cloud Composer:
```python
from datetime import datetime, timedelta
from airflow import DAG
from airflow.providers.google.cloud.operators.dataflow import DataflowCreatePythonJobOperator
from airflow.providers.google.cloud.operators.bigquery import BigQueryInsertJobOperator

default_args = {
    'owner': 'data-engineering',
    'depends_on_past': False,
    'email_on_failure': True,
    'email': ['data-alerts@company.com'],
    'retries': 2,
    'retry_delay': timedelta(minutes=5),
}

with DAG(
    'daily_analytics_etl',
    default_args=default_args,
    schedule_interval='0 2 * * *',  # Daily at 02:00 UTC
    start_date=datetime(2026, 1, 1),
    catchup=False,
) as dag:

    run_dataflow_cleansing = DataflowCreatePythonJobOperator(
        task_id='run_dataflow_cleansing',
        py_file='gs://my-bucket/pipelines/cleanse.py',
        job_name='cleanse-orders-{{ ds_nodash }}',
        options={'temp_location': 'gs://my-bucket/temp'},
    )

    run_bigquery_marts = BigQueryInsertJobOperator(
        task_id='run_bigquery_marts',
        configuration={
            "query": {
                "query": "CALL `my_project.analytics.refresh_daily_marts`('{{ ds }}');",
                "useLegacySql": False,
            }
        },
    )

    run_dataflow_cleansing >> run_bigquery_marts
```

---

## 🚀 CI/CD para Ingeniería de Datos con Cloud Build

Automatizar las pruebas y el despliegue elimina los errores manuales al desplegar pipelines en entornos de staging y producción.

```mermaid
flowchart LR
    Dev[Developer git push] --> GitRepo[GitHub / Cloud Source Repositories]
    GitRepo --> Trigger[Cloud Build Trigger]
    subgraph Cloud_Build_Pipeline ["Cloud Build Pipeline"]
        Step1[1. Run pytest & Flake8 Lint]
        Step2[2. Build Docker Container Image]
        Step3[3. Push to Artifact Registry]
        Step4[4. Sync DAGs to GCS Bucket / Composer]
    end
    Trigger --> Step1 --> Step2 --> Step3 --> Step4
    Step4 --> Composer[("Cloud Composer DAGs")]
```

### Pasos Esenciales de CI/CD para el PDE:
1. **Pruebas Unitarias de Beam con `TestPipeline`**:
   - Beam incluye `apache_beam.testing.test_pipeline.TestPipeline` y `assert_that` para verificar transformaciones localmente contra PCollections sintéticas antes del despliegue.
2. **Dataflow Contenerizado (Flex Templates)**:
   - Empaqueta el código de Beam y sus dependencias en un contenedor Docker almacenado en **Artifact Registry**.
   - Permite soporte multilenguaje, dependencias personalizadas y ejecución automatizada a través de una API REST simple u operadores de Composer sin conflictos de entorno local de Python.
3. **Entornos y Configuraciones de Lanzamiento de Dataform**:
   - Configura las configuraciones de lanzamiento de Dataform para obtener código de la rama `main` de Git, compilar SQLX y ejecutar aserciones contra datasets de BigQuery de `dev`, `staging` o `prod` de forma automática.

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m2-l3-q1-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un equipo de inteligencia financiera despliega un pipeline batch de Apache Beam en Python para transacciones confidenciales. El proceso requiere librerías personalizadas de C para criptografía y dependencias específicas de Python. Al desplegar desde equipos individuales, las dependencias chocan con la imagen predeterminada de workers de Dataflow provocando fallos continuos. Además, la normativa prohíbe código no versionado en producción. ¿Qué estrategia de despliegue resuelve estos problemas?"
  options={[
    "A. Instalar las bibliotecas manualmente en la plantilla de Compute Engine de Dataflow.",
    "B. Empaquetar el pipeline de Beam, las dependencias y el entorno en una imagen Docker personalizada, subirla a Artifact Registry y ejecutar el pipeline mediante Dataflow Flex Templates orquestado por Cloud Composer.",
    "C. Reescribir el pipeline en scripts de bash en una máquina Compute Engine.",
    "D. Subir los archivos .whl a un servidor FTP público y pasar la URL a los workers."
  ]}
  correctAnswer="B"
  explanation="Dataflow Flex Templates empaqueta el entorno completo de ejecución, librerías en C y módulos de Python en una imagen Docker versionada en Google Cloud Artifact Registry. Esto asegura reproducibilidad en producción y se integra nativamente con CI/CD y Cloud Composer."
  distractors={{
    A: "Dataflow crea y destruye workers de forma elástica; las instalaciones manuales no persisten ante eventos de autoescalado.",
    C: "Scripts bash en una máquina virtual carecen de paralelismo masivo distribuido, tolerancia a fallos y orquestación empresarial.",
    D: "Los servidores FTP públicos exponen código confidencial de negocio a internet y crean dependencias inseguras."
  }}
/>

<Quiz
  id="m2-l3-q2-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un equipo debe orquestar un pipeline de datos de extremo a extremo: extracción de datos locales por SFTP, transformación en Cloud Dataproc, validaciones de calidad en Dataform y actualización de modelos en Looker. El flujo exige dependencias complejas en DAG, políticas de reintentos y monitorización histórica de ejecuciones. ¿Cuál es el servicio recomendado?"
  options={[
    "A. Cloud Composer (Apache Airflow administrado)",
    "B. Cloud Workflows",
    "C. Linux Cron en Compute Engine",
    "D. Cloud Scheduler invocando Cloud Functions"
  ]}
  correctAnswer="A"
  explanation="Cloud Composer proporciona Apache Airflow totalmente gestionado para pipelines de datos complejos. Soporta dependencias ricas en DAGs, operadores nativos multiservicio (Dataproc, BigQuery, Dataform), alertas de error y registro histórico de ejecuciones."
  distractors={{
    B: "Cloud Workflows está optimizado para microservicios y APIs HTTP ligeras de baja latencia, no para orquestación de Big Data en múltiples etapas.",
    C: "Cron en una máquina virtual carece de observabilidad centralizada, reintentos automáticos y alta disponibilidad.",
    D: "Cloud Functions tiene un tiempo máximo de 60 minutos y carece de soporte para grafos complejos de orquestación."
  }}
/>

<Quiz
  id="m2-l3-q3-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Cómo debe un ingeniero de datos programar pruebas unitarias locales y automatizadas para una transformación de Apache Beam antes de desplegarla en Cloud Dataflow en producción?"
  options={[
    "A. Utilizar 'TestPipeline' y 'assert_that' de Beam con colecciones PCollection estáticas para comprobar la lógica localmente en memoria.",
    "B. Desplegar el pipeline a los workers de Dataflow en producción e inspeccionar los logs en directo.",
    "C. Crear un script que inserte registros de prueba en la tabla de producción de BigQuery.",
    "D. Apache Beam no admite pruebas unitarias."
  ]}
  correctAnswer="A"
  explanation="Apache Beam incorpora la utilidad `TestPipeline` junto a funciones de aserción (`assert_that`). Esto permite validar transformaciones localmente sobre colecciones en memoria dentro de pipelines de CI/CD antes de desplegar infraestructura en la nube."
  distractors={{
    B: "Probar directamente en producción incurre en costos innecesarios y expone el sistema a errores en vivo.",
    C: "Insertar datos de prueba en tablas reales contamina los conjuntos de datos corporativos de producción.",
    D: "Apache Beam cuenta con primitivas avanzadas de pruebas unitarias mediante `TestPipeline`."
  }}
/>
