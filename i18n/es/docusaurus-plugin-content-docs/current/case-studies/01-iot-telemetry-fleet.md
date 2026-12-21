---
id: iot-telemetry-fleet
title: "Caso de Estudio 1: Telemetría Global de IoT y Rastreo de Flotas"
sidebar_label: "1. Plataforma de Flota IoT Global"
---

# Caso de Estudio 1: Telemetría Global de IoT y Rastreo de Flotas

Este caso de estudio analiza una arquitectura de ingestión y analítica en tiempo real de Internet de las Cosas (IoT) de alta escala, diseñada para flotas globales de vehículos conectados. Refleja directamente los patrones de diseño evaluados en las preguntas de escenario del examen Google Cloud Professional Data Engineer.

---

## 🏢 Escenario Empresarial y Acuerdos de Nivel de Servicio (SLAs)

**Apex Logistics** opera una flota global de transporte de carga comercial compuesta por **500,000 vehículos de transporte conectados**. Cada vehículo transmite ubicación GPS, diagnósticos de motor, métricas de temperatura y consumo de combustible una vez cada 2 segundos.

### Requisitos y Restricciones Arquitectónicas Fundamentales:
1. **Alto Rendimiento de Ingestión**: El sistema debe ingerir hasta **250,000 eventos/segundo** continuamente, escalando hasta 500,000 eventos/segundo durante ventanas logísticas pico.
2. **Consultas Operativas Sub-10ms**: Los sistemas de despacho operativo requieren latencia de lectura inferior a 10 ms para obtener los últimos 60 segundos de telemetría de cualquier vehículo por su identificador.
3. **Datos con Retraso y Fuera de Orden**: Los vehículos cruzan frecuentemente zonas sin cobertura celular en corredores rurales, almacenando registros de sensores localmente y transmitiéndolos en ráfagas de hasta **30 minutos de retraso**.
4. **Analítica Histórica e Informes**: Los analistas de negocio requieren acceso SQL sobre 5 años de registros históricos de la flota para calcular eficiencia de combustible, rendimiento de conductores y riesgo de mantenimiento.
5. **Cero Pérdida de Datos**: Los paquetes de telemetría con JSON corrupto o inválido deben ponerse en cuarentena inmediatamente para auditoría sin detener el procesamiento de los datos válidos.

---

## 🏗️ Plano de Arquitectura de Extremo a Extremo

```mermaid
graph TD
    subgraph Edge_Fleet ["Vehículos y Puertas de Enlace Edge"]
        V[500,000 Camiones Conectados]
    end

    subgraph Ingestion_Layer ["Capa de Ingestión"]
        PS[Cloud Pub/Sub<br/>Topic: `fleet-telemetry-raw`<br/>Endpoint Regional + Ordering Keys]
        DLQ_Topic[Pub/Sub DLQ Topic<br/>`fleet-telemetry-poison`]
    end

    subgraph Processing_Layer ["Capa de Procesamiento en Streaming"]
        DF[Cloud Dataflow<br/>Motor Apache Beam Streaming<br/>Autoescalado de 20 a 120 Workers]
        MetaGCS[("GCS Bucket: Metadatos Estáticos de Flota<br/>Marca, Modelo, Depósitos")]
    end

    subgraph Operational_Storage ["Almacenamiento Operativo (< 10ms)"]
        BT[("Cloud Bigtable<br/>Cluster SSD en 2 Zonas<br/>Row Key: `prefix#truck_id#rev_ts`")]
    end

    subgraph Analytical_Storage ["Almacén Analítico (Warehouse)"]
        BQ[("BigQuery Table: `fleet.historical_telemetry`<br/>Particionado por DATE(event_timestamp)<br/>Clustering por depot_id, truck_id")]
    end

    subgraph Dead_Letter_Storage ["Cuarentena y Auditoría"]
        PoisonGCS[("GCS Bucket: `gs://quarantined-payloads/`")]
    end

    V -->|Gateway TLS / MQTT| PS
    PS --> DF
    MetaGCS -. Side Input de Cambio Lento .-> DF
    DF -->|Escrituras KV de alto rendimiento| BT
    DF -->|Streaming buffer / Storage Write API| BQ
    DF -->|Poison pill / Error de esquema| DLQ_Topic
    DLQ_Topic --> PoisonGCS
```

---

## 🧭 Justificación de Decisiones Tecnológicas: ¿Por Qué Estos Servicios?

Las preguntas de examen se enfocan profundamente en **por qué** se selecciona un servicio gestionado específico de Google Cloud sobre otras alternativas.

| Etapa del Pipeline | Tecnología Elegida | Alternativa Rechazada | Justificación Arquitectónica de la Decisión |
| :--- | :--- | :--- | :--- |
| **Ingestión** | **Cloud Pub/Sub** | Apache Kafka autogestionado | Pub/Sub es completamente serverless y escala dinámicamente a millones de QPS sin rebalanceo de particiones, aprovisionamiento de nodos ni mantenimiento de ZooKeeper/KRaft. |
| **Procesamiento** | **Cloud Dataflow (Apache Beam)** | Cloud Dataproc (Spark Streaming) | Dataflow proporciona soporte nativo para marcas de agua (watermarks) en tiempo de evento, ventanas deslizantes y de sesión, garantías de procesamiento exactamente-una-vez (exactly-once) y Liquid Shuffling sin grupos de workers pre-asignados. |
| **Almacenamiento Operativo** | **Cloud Bigtable** | Cloud SQL / Spanner | Con 250,000 escrituras/segundo y un SLA de latencia inferior a 10 ms, las bases de datos relacionales (Cloud SQL) no pueden soportar esos IOPS de escritura sin un costo extremo y alta complejidad de sharding. Bigtable entrega latencia sub-10ms y escala linealmente con nodos SSD. |
| **Almacenamiento Analítico** | **BigQuery** | Bigtable para Analítica | Bigtable está optimizado para lecturas puntuales y escaneos secuenciales por clave de fila; ejecutar agregaciones y joins ad-hoc sobre petabytes en Bigtable satura la CPU de los nodos. BigQuery desacopla cómputo y almacenamiento, permitiendo consultas SQL masivamente paralelas con cero sobrecarga operativa. |
| **Manejo de Errores** | **Dead Letter Queue (DLQ)** | Detener el pipeline / Descartar registros erróneos | Descartar registros corruptos viola normas regulatorias y requerimientos de auditoría. Fallar o reiniciar el pipeline de Beam produce bucles de reintentos y eleva la latencia. Enrutar mensajes defectuosos a una DLQ aísla las cargas corruptas manteniendo la velocidad del streaming. |

---

## 🔑 Ingeniería de Esquema y Clave de Fila (Row Key) en Bigtable

El diseño de la **Row Key** en Bigtable es el concepto más evaluado en preguntas de certificación sobre bases de datos NoSQL.

### El Problema: Puntos Calientes (Hotspotting) con Claves Monótonamente Crecientes
Si la clave de fila se diseña como `TIMESTAMP#TRUCK_ID` (por ejemplo, `20261121150000#TRUCK_001`), todos los vehículos que transmiten en el segundo `2026-11-21 15:00:00` escriben en el **mismo servidor de tablet**. Un único nodo de Bigtable alcanza el 100% de CPU mientras los demás nodos permanecen ociosos.

### La Solución: Promoción de Campos con Marca de Tiempo Invertida
Para distribuir las operaciones de escritura de manera uniforme entre todos los servidores y al mismo tiempo habilitar escaneos de rango rápidos para las lecturas más recientes de un camión:

```text
Formato de Clave = MOD_HASH(truck_id, 10) # truck_id # (9999999999999 - epoch_millis)
```

```
Ejemplo de Row Key:
"3#TRUCK_88412#9999974268392"
```

1. **Prefijo Hash/Módulo (`3#`)**: Distribuye los camiones uniformemente a través de las particiones internas de tablets de Bigtable.
2. **ID del Camión (`TRUCK_88412`)**: Coloca todas las lecturas de un mismo vehículo juntas físicamente.
3. **Marca de Tiempo Invertida (`9999999999999 - timestamp`)**: Bigtable ordena las filas lexicográficamente. Al restar el tiempo epoch a una constante elevada, los eventos **más recientes** quedan ordenados primero. Consultar los últimos 60 segundos de telemetría requiere escanear únicamente las primeras filas consecutivas en vez de leer millones de eventos pasados.

---

## 💻 Plano del Pipeline en Apache Beam (Python)

El pipeline de streaming limpia los registros de sensores, los enriquece con metadatos estáticos de los camiones usando una **Side Input**, gestiona llegadas tardías de hasta 30 minutos y redirige cargas corruptas a una cola de mensajes no procesables (Dead Letter Queue):

```python
import json
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions, StandardOptions
from apache_beam.transforms.window import FixedWindows, SlidingWindows, AfterWatermark, AfterProcessingTime, AccumulationMode

class ParseAndValidateFn(beam.DoFn):
    DEAD_LETTER_TAG = 'dead_letter'
    VALID_TAG = 'valid'

    def process(self, element):
        try:
            payload = json.loads(element.decode('utf-8'))
            if 'truck_id' not in payload or 'timestamp' not in payload:
                raise ValueError("Missing required fields")
            yield beam.pvalue.TaggedOutput(self.VALID_TAG, payload)
        except Exception as e:
            # Enrutar mensaje defectuoso a cuarentena
            error_record = {
                'raw_payload': str(element),
                'error': str(e)
            }
            yield beam.pvalue.TaggedOutput(self.DEAD_LETTER_TAG, error_record)

def run():
    options = PipelineOptions()
    options.view_as(StandardOptions).streaming = True

    with beam.Pipeline(options=options) as p:
        # 1. Leer metadatos estáticos de camiones en un Side Input (PCollectionView como Dict)
        truck_metadata = (
            p
            | "ReadTruckMetadata" >> beam.io.ReadFromText("gs://apex-config/truck_metadata.csv")
            | "ParseMetadata" >> beam.Map(lambda line: (line.split(',')[0], line.split(',')[1]))
        )
        metadata_view = beam.pvalue.AsDict(truck_metadata)

        # 2. Ingestar flujo continuo desde Pub/Sub
        raw_events = (
            p
            | "IngestPubSub" >> beam.io.ReadFromPubSub(subscription="projects/apex-prod/subscriptions/telemetry-sub")
        )

        # 3. Bifurcación: Validación y Cuarentena
        parsed = raw_events | "ValidatePayload" >> beam.ParDo(ParseAndValidateFn()).with_outputs(
            ParseAndValidateFn.DEAD_LETTER_TAG,
            ParseAndValidateFn.VALID_TAG
        )

        valid_events = parsed[ParseAndValidateFn.VALID_TAG]
        dead_letter_events = parsed[ParseAndValidateFn.DEAD_LETTER_TAG]

        # 4. Enrutar Dead Letter Queue a Cloud Storage
        (
            dead_letter_events
            | "FormatDLQ" >> beam.Map(json.dumps)
            | "WriteDLQToGCS" >> beam.io.WriteToText("gs://apex-quarantine/errors", file_name_suffix=".json")
        )

        # 5. Asignar marca de tiempo de evento y aplicar Ventanas Deslizantes con 30 min de tolerancia
        windowed_events = (
            valid_events
            | "AssignTimestamps" >> beam.Map(lambda x: beam.window.TimestampedValue(x, x['timestamp']))
            | "SlidingWindowWithLateness" >> beam.WindowInto(
                SlidingWindows(size=300, period=60), # Ventana deslizante de 5 min calculada cada 60s
                allowed_lateness=1800,               # 30 minutos de tolerancia a datos retrasados
                accumulation_mode=AccumulationMode.ACCUMULATING
            )
        )

        # 6. Escribir puntos clave-valor en Cloud Bigtable
        # (Transformación Bigtable I/O mapeando clave a Mod#TruckId#RevTs)
        
        # 7. Escribir dataset analítico limpio directamente a BigQuery Storage Write API
        (
            valid_events
            | "WriteToBigQuery" >> beam.io.WriteToBigQuery(
                table='apex-prod:fleet.historical_telemetry',
                schema='truck_id:STRING, event_timestamp:TIMESTAMP, speed_mph:FLOAT, engine_temp:FLOAT, latitude:FLOAT, longitude:FLOAT',
                write_disposition=beam.io.BigQueryDisposition.WRITE_APPEND,
                create_disposition=beam.io.BigQueryDisposition.CREATE_IF_NEEDED
            )
        )

if __name__ == '__main__':
    run()
```

---

## 🎯 Escenarios de Examen del Caso de Estudio

<Quiz
  id="cs1-q1-es"
  domain="Dominio 2: Ingestión y Procesamiento de Datos"
  question="Apex Logistics observa que durante reconexiones celulares repentinas, decenas de miles de registros de sensores retrasados llegan desde los camiones 20 minutos después de sus marcas de tiempo originales. El panel de control operativo requiere agregaciones de 5 minutos emitidas cada 1 minuto. ¿Cómo debe configurar el equipo las ventanas y disparadores en Dataflow para garantizar que los cálculos históricos incorporen estos registros retrasados sin perder las agregaciones intermedias?"
  options={[
    "A. Usar Ventanas Fijas (Tumbling Windows) de 5 minutos con disparador de tiempo de procesamiento y tolerancia a retrasos de 0 segundos.",
    "B. Usar Ventanas Deslizantes (Sliding Windows) de 5 minutos con desplazamiento de 1 minuto, marcas de agua en tiempo de evento, tolerancia a retrasos (allowed lateness) de al menos 25 minutos y modo Acumulación.",
    "C. Usar Ventanas de Sesión con duración de brecha de 30 minutos y modo Descarte.",
    "D. Usar una Ventana Global con disparador basado en conteo que se active cada 500 elementos."
  ]}
  correctAnswer="B"
  explanation="Las ventanas deslizantes (5 minutos de tamaño y 1 minuto de período) cumplen el requisito de métricas cada minuto sobre ventanas de 5 minutos. La marca de agua en tiempo de evento garantiza que los cálculos utilicen el momento exacto en que ocurrió el evento en el vehículo. Una tolerancia a retrasos (allowed lateness) de al menos 25 minutos asegura que los registros retrasados 20 minutos no sean descartados. El modo acumulación vuelve a emitir resultados actualizados al recibir datos tardíos."
  distractors={{
    A: "Los disparadores en tiempo de procesamiento evalúan los registros según el reloj del worker de Dataflow en lugar de la hora del evento en el vehículo. Una tolerancia de 0 segundos descarta de inmediato cualquier registro retrasado.",
    C: "Las ventanas de sesión agrupan eventos separados por periodos de inactividad; no generan métricas periódicas cada 1 minuto de forma regular.",
    D: "Los disparadores por conteo en una ventana global producen métricas no deterministas y desvinculadas de intervalos temporales, invalidando el análisis cronológico."
  }}
/>

<Quiz
  id="cs1-q2-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="El equipo de operaciones de despacho reporta que la utilización de CPU en un nodo de Cloud Bigtable se dispara al 100% cada mañana a las 08:00 AM cuando los camiones inician sus turnos, mientras que los otros 9 nodos permanecen prácticamente ociosos con menos del 10% de CPU. La clave de fila actual está estructurada como: `YYYYMMDDHHMMSS#TRUCK_ID`. ¿Qué modificación estructural en el esquema resuelve este cuello de botella?"
  options={[
    "A. Cambiar el tipo de almacenamiento del cluster de Bigtable de SSD a HDD para absorber ráfagas de escritura secuencial.",
    "B. Rediseñar la clave de fila anteponiendo un hash o residuo del ID del camión: `MOD_HASH(TRUCK_ID, 10)#TRUCK_ID#REVERSED_TIMESTAMP`.",
    "C. Duplicar el número de nodos de Bigtable de 10 a 20 sin modificar la clave de fila.",
    "D. Cambiar la clave primaria por una secuencia entera autoincremental monótonamente creciente."
  ]}
  correctAnswer="B"
  explanation="Las claves monótonamente crecientes (como fechas en formato YYYYMMDD...) se ordenan de forma contigua en el orden lexicográfico de Bigtable, concentrando todo el tráfico de escritura en un único servidor de tablet (hotspotting). Anteponer un hash o módulo del identificador del camión distribuye uniformemente las escrituras entre todos los nodos del cluster. Añadir la marca de tiempo invertida permite escaneos de rango en orden cronológico inverso para consultar inmediatamente los registros más recientes."
  distractors={{
    A: "El almacenamiento HDD ofrece un rendimiento de IOPS significativamente menor que SSD y no soluciona el problema de distribución en los servidores de tablet.",
    C: "Añadir más nodos no resuelve el hotspotting porque todas las claves secuenciales seguirán dirigiéndose al único nodo que aloja ese rango de tiempo específico.",
    D: "Los enteros autoincrementales son monótonamente crecientes y empeoran el mismo problema de concentración de escrituras."
  }}
/>
