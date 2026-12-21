---
id: building-pipelines
title: 2.2 Construcción de Pipelines
sidebar_label: 2.2 Construcción de Pipelines
---

# 2.2 Construcción de Pipelines

Transformar flujos y lotes de datos crudos en datasets limpios y enriquecidos es la responsabilidad principal de un Ingeniero de Datos en Google Cloud. Esta lección cubre la selección de servicios, el modelo de programación de Apache Beam, la mecánica de ventanas en streaming y el enriquecimiento de datos con IA.

---

## ⚙️ Selección de Servicios: Dataflow vs. Dataproc vs. Cloud Data Fusion vs. BigQuery

Un desafío común del examen es determinar si se debe usar Cloud Dataflow, Cloud Dataproc, Cloud Data Fusion o BigQuery nativo para la ejecución de pipelines.

```mermaid
graph TD
    Start[Data Pipeline Decision] --> Q1{Is there existing Apache Spark / Hadoop code?}
    Q1 -->|Yes, lift & shift existing code/jobs| DP[Cloud Dataproc]
    Q1 -->|No, greenfield development| Q2{Preferred pipeline interface?}
    
    Q2 -->|Visual drag-and-drop / No-code ETL| CDF[Cloud Data Fusion]
    Q2 -->|SQL-only transformations on warehouse data| BQ[BigQuery / Dataform]
    Q2 -->|Code: Python / Java / Go with unified batch & stream| DF[Cloud Dataflow / Apache Beam]
```

### Matriz de Comparación Integral

| Característica | Cloud Dataflow | Cloud Dataproc | Cloud Data Fusion | BigQuery |
| :--- | :--- | :--- | :--- | :--- |
| **Motor Subyacente** | Motor de ejecución de Apache Beam | Apache Spark, Hadoop, Hive, Presto, Flink | CDAP sobre Dataproc | Motor SQL Google Dremel |
| **¿Serverless?** | **Sí**: Completamente serverless, autoescalado dinámico, rebalanceo de workers | Opcional: Dataproc Serverless o VMs de cluster administrado | UI administrada, aprovisiona clusters de Dataproc internamente | **Sí**: Asignación de slots serverless |
| **Soporte de Streaming** | Latencia sub-segundo, semántica unificada batch/streaming | Spark Structured Streaming (micro-batch) | Pipelines en tiempo real vía Spark Streaming | Inserciones de streaming / BigQuery Storage Write API |
| **Mecanismo de Escalado** | Autoescalado horizontal de VMs de workers + Liquid Shuffling | Políticas de autoescalado en nodos de workers de Dataproc | Escalado de workers de Dataproc | Asignación dinámica de slots |
| **Esfuerzo Operativo** | **Cero gestión de infraestructura** | Requiere dimensionamiento de cluster, acciones de inicialización, mantenimiento de SO/paquetes | Bajo a medio | **Cero gestión de infraestructura** |
| **Punto Fuerte Principal** | Pipelines unificados de batch y streaming con ventanas complejas | Migración de aplicaciones Spark/Hadoop existentes con mínimas reescrituras de código | Integración ETL empresarial dirigida por GUI | Agregaciones SQL analíticas, joins y preparación de features |

---

## 🌊 Conceptos de Apache Beam y Dataflow

El modelo de programación de Apache Beam define cuatro primitivas fundamentales:

```mermaid
flowchart LR
    PCollection1[PCollection: Raw Input] -->|PTransform: Filter / Map| PCollection2[PCollection: Filtered]
    PCollection2 -->|ParDo DoFn: Process & Enrich| PCollection3[PCollection: Enriched]
    PCollection3 -->|PTransform: GroupByKey| PCollection4[PCollection: Aggregated]
    PCollection4 -->|WriteToBigQuery Sink| BQ[("BigQuery Table")]
```

### Primitivas Principales:
1. **Pipeline**: Encapsula el DAG completo de operaciones de procesamiento de datos.
2. **PCollection**: Representa un dataset distribuido de múltiples elementos (puede ser acotado para batch o no acotado para streaming). Es inmutable.
3. **PTransform**: Una operación que toma una o más PCollections como entrada y produce una o más PCollections de salida.
4. **ParDo / DoFn**: La transformación principal de procesamiento paralelo. Similar a `map` y `flat_map`. Cada worker recibe elementos y produce cero o más salidas.

### Ejemplo de Pipeline en Python con Apache Beam:
```python
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions, StandardOptions

options = PipelineOptions()
options.view_as(StandardOptions).streaming = True

with beam.Pipeline(options=options) as p:
    (
        p
        | "ReadFromPubSub" >> beam.io.ReadFromPubSub(subscription="projects/my-proj/subscriptions/events-sub")
        | "ParseJSON" >> beam.Map(json.loads)
        | "FilterHighValue" >> beam.Filter(lambda x: x['amount'] > 100)
        | "AddTimestamp" >> beam.Map(lambda x: beam.window.TimestampedValue(x, x['timestamp']))
        | "WindowIntoHours" >> beam.WindowInto(beam.window.FixedWindows(3600))
        | "SumPerUser" >> beam.CombinePerKey(sum)
        | "WriteToBigQuery" >> beam.io.WriteToBigQuery(
            table='my-proj:analytics.hourly_user_totals',
            schema='user_id:STRING, total:FLOAT',
            write_disposition=beam.io.BigQueryDisposition.WRITE_APPEND
        )
    )
```

---

## ⏱️ Mecánica de Streaming: Ventanas, Watermarks y Triggers

Los pipelines de streaming procesan datos no acotados. Para realizar agregaciones (ej. calcular conteos o promedios), los datos deben agruparse en fragmentos temporales finitos.

### 1. Tipos de Ventanas

```mermaid
graph TD
    subgraph Fixed_Windows_Tumbling ["Fixed Windows / Tumbling"]
        W1[Window 1: 00:00 - 00:10]
        W2[Window 2: 00:10 - 00:20]
        W3[Window 3: 00:20 - 00:30]
        W1 -. Non-overlapping .-> W2 -. Non-overlapping .-> W3
    end

    subgraph Sliding_Windows_Hopping ["Sliding Windows / Hopping"]
        S1[Window A: 00:00 - 00:15]
        S2[Window B: 00:05 - 00:20]
        S3[Window C: 00:10 - 00:25]
        S1 === S2 === S3
    end

    subgraph Session_Windows ["Session Windows"]
        U1[User 1: Active 00:01, 00:04, 00:06 -> Session 1]
        U1_Gap[Gap > 30 min inactivity]
        U1_S2[User 1: Active 00:45 -> Session 2]
    end
```

- **Ventanas Fijas (Tumbling)**: Intervalos de tiempo discretos, uniformes y sin superposición (ej. cada 5 minutos). Cada elemento pertenece a exactamente una ventana.
- **Ventanas Deslizantes (Hopping)**: Intervalos de tiempo superpuestos definidos por una duración y una frecuencia de deslizamiento (ej. ventana de 10 minutos deslizándose cada 2 minutos). Un elemento puede pertenecer a múltiples ventanas.
- **Ventanas de Sesión**: Intervalos dinámicos agrupados por un período de inactividad del usuario (duración del gap). Altamente efectivas para el seguimiento del recorrido del usuario en sitios web.

### 2. Event Time vs. Processing Time
- **Event Time**: El instante en que el evento ocurrió físicamente en el dispositivo/aplicación de origen (incrustado dentro del payload del registro).
- **Processing Time**: La hora del reloj de pared cuando el worker del pipeline de Dataflow recibe y procesa el registro.

### 3. Watermarks y Datos de Llegada Tardía
La latencia de red o las desconexiones móviles provocan que los registros lleguen fuera de orden.
- **Watermark**: La noción del sistema sobre cuándo han llegado todos los datos hasta un determinado event time.
- **Allowed Lateness**: Especifica cuánto tiempo debe esperar el pipeline por datos retrasados después de que el watermark supere el final de una ventana.
- **Triggers**: Determinan cuándo se emite el cálculo acumulado de la ventana (ej. emitir estimaciones tempranas, emitir en el watermark o emitir actualizaciones por datos tardíos).

```mermaid
sequenceDiagram
    autonumber
    participant Event as Device Event
    participant PubSub as Cloud Pub/Sub
    participant DF as Dataflow Window
    participant Sink as BigQuery Output

    Event->>PubSub: Generates event at 12:01 (Event Time)
    Note over PubSub: Delayed in network transit
    PubSub->>DF: Delivered to Dataflow at 12:08 (Processing Time)
    Note over DF: Window is 12:00-12:05.<br/>Watermark is at 12:06.<br/>Record is LATE!
    alt If Allowed Lateness >= 5 minutes
        DF->>Sink: Triggers updated aggregation for 12:00-12:05 window
    else If Allowed Lateness exceeded
        DF->>Sink: Dropped or routed to Dead-Letter Topic
    end
```

---

## 🤖 Enriquecimiento de Datos con IA en Pipelines

Los pipelines modernos de ingeniería de datos incorporan enriquecimiento con machine learning directamente en el flujo de ingesta:

1. **Enriquecimiento SQL con BigQuery ML**:
   - Llama a modelos Gemini o text-bison directamente desde SQL usando `ML.GENERATE_TEXT`:
   ```sql
   SELECT
     review_id,
     ml_generate_text_result['predictions'][0]['content'] AS sentiment_analysis
   FROM
     ML.GENERATE_TEXT(
       MODEL `my_project.ml_models.gemini_pro`,
       TABLE `my_project.raw_data.customer_reviews`,
       STRUCT(
         'Classify the sentiment of this review as POSITIVE, NEGATIVE, or NEUTRAL:' AS prompt,
         0.2 AS temperature
       )
     );
   ```

2. **Dataflow con Vertex AI Endpoints**:
   - Usa la transformación `RunInference` de Beam para ejecutar predicciones de modelos alojados en **Vertex AI Endpoints** o modelos embebidos de PyTorch/TensorFlow con batching automático y aceleración por GPU.

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m2-l2-q1-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una aplicación de viajes compartidos transmite ubicaciones GPS de millones de conductores hacia Cloud Pub/Sub. Se debe calcular la velocidad promedio de los conductores en intervalos de 10 minutos evaluados cada 2 minutos. Debido a túneles y pérdidas de cobertura, los datos llegan con hasta 15 minutos de retraso. Se requiere que los puntos rezagados actualicen los promedios históricos correspondientes. ¿Cómo debe diseñarse la lógica de ventanas y triggers en Dataflow?"
  options={[
    "A. Usar ventanas Fijas (Tumbling) de 10 minutos con triggers de processing-time y 0 allowed lateness.",
    "B. Usar ventanas Deslizantes de 10 minutos con deslizamiento de 2 minutos, watermarking por event-time y allowed lateness de al menos 15 minutos en modo de acumulación.",
    "C. Usar ventanas de Sesión con duración de gap de 15 minutos escribiendo en Cloud Storage.",
    "D. Ingestar directamente en BigQuery y correr una consulta cron cada 2 minutos."
  ]}
  correctAnswer="B"
  explanation="Evaluar intervalos de 10 minutos cada 2 minutos requiere una ventana Deslizante (Sliding). Los dispositivos en zonas sin cobertura generan datos retrasados en event-time; usar marcas de agua en tiempo de evento con tolerancia de 15+ minutos y modo de acumulación asegura actualizar los promedios históricos."
  distractors={{
    A: "Las ventanas fijas no se solapan y no pueden emitir deslizamientos de 2 minutos. El tiempo de procesamiento ignora la hora real del evento.",
    C: "Las ventanas de sesión agrupan por inactividad y no emiten promedios deslizantes regulares.",
    D: "Las inserciones directas con consultas cron periódicas saturan los slots de BigQuery y no gestionan marcas de agua temporales."
  }}
/>

<Quiz
  id="m2-l2-q2-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un ingeniero necesita desplegar una corrección de código en la lógica de análisis de un pipeline de streaming de Apache Beam en ejecución en Dataflow. El pipeline contiene horas de estado acumulado en ventanas y mensajes no confirmados. ¿Qué estrategia despliega el cambio sin perder estado ni descartar mensajes entrantes de Pub/Sub?"
  options={[
    "A. Desplegar el pipeline actualizado usando la opción '--update', asegurando que el Job Name y los nombres de las transformaciones coincidan con el trabajo en ejecución.",
    "B. Cancelar el trabajo activo en la consola de Google Cloud y desplegar el nuevo de inmediato.",
    "C. Drenar (Drain) el pipeline y purgar la suscripción de Pub/Sub.",
    "D. Eliminar las máquinas virtuales de Compute Engine de los workers en la consola."
  ]}
  correctAnswer="A"
  explanation="Dataflow permite la actualización en vivo mediante `--update`. Dataflow valida la compatibilidad del grafo y transfiere de forma segura los mensajes en vuelo y el estado acumulado sin tiempo de inactividad ni pérdida de datos."
  distractors={{
    B: "Cancelar el trabajo detiene los workers de inmediato y descarta el estado intermedio acumulado en memoria.",
    C: "Purgar la suscripción de Pub/Sub destruye todos los mensajes pendientes de entrega.",
    D: "Eliminar las VMs provoca que el autoescalado intente recrearlas, interrumpiendo el servicio sin actualizar el código fuente."
  }}
/>

<Quiz
  id="m2-l2-q3-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline de streaming de Apache Beam procesa 50,000 transacciones por segundo. Para cada transacción, debe consultar el nivel de fidelidad del cliente en una tabla de cambio lento almacenada en Cloud Storage. Consultar una base de datos externa en cada elemento dentro del DoFn provoca una saturación severa de los workers. ¿Cómo debe implementarse esta consulta?"
  options={[
    "A. Pasar los datos de fidelidad al ParDo como un Side Input de Beam (PCollectionView como Dict).",
    "B. Ampliar el pool de conexiones JDBC de la base de datos a 100,000 conexiones.",
    "C. Escribir todas las transacciones en los discos locales SSD de los workers.",
    "D. Incrustar los datos de los clientes directamente en el código de Python."
  ]}
  correctAnswer="A"
  explanation="Los Side Inputs de Beam permiten que transformaciones de streaming accedan a datos de referencia de cambio lento. La información se difunde y almacena en caché en los workers, eliminando millones de llamadas remotas por red."
  distractors={{
    B: "Abrir decenas de miles de conexiones desde workers elásticos satura la memoria del servidor de base de datos provocando su caída.",
    C: "Los discos locales de los workers son efímeros, aislados y no se comparten entre los diferentes nodos del cluster.",
    D: "Incrustar datos en el código exige redesplegar todo el pipeline cada vez que se actualizan los clientes."
  }}
/>
