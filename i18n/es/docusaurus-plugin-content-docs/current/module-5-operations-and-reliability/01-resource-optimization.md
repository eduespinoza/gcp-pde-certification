---
id: resource-optimization
title: "5.1 Optimización de Recursos: Cómputo y Costos"
sidebar_label: "5.1 Optimización de Recursos"
---

# 5.1 Optimización de Recursos: Cómputo y Costos

Optimizar los recursos de cómputo y almacenamiento permite a las organizaciones maximizar el throughput mientras minimizan los gastos en la nube. En el examen PDE, uno de los enfoques principales es la optimización de los **clusters de Dataproc** y las configuraciones de almacenamiento.

---

## 💻 Dataproc: Clusters efímeros (por trabajo) vs. persistentes

Un dilema operativo común en Google Cloud es si mantener clusters de Dataproc en ejecución continua 24/7 o crear clusters efímeros para cada trabajo.

```mermaid
graph TD
    Decision{What is the cluster workload pattern?}
    Decision -->|Scheduled batch jobs / Predictable daily pipelines| Ephemeral["Ephemeral (Job-Scoped) Cluster<br/>Spun up by Cloud Composer / CLI<br/>Runs job, tears down immediately<br/>0 cost when idle"]
    Decision -->|Ad-hoc interactive data science / Multiple streaming jobs| Persistent["Persistent Cluster with Autoscaling<br/>Uses Spot / Secondary Workers<br/>Shared metastore"]
```

### Comparación Directa:

| Dimensión | Clusters efímeros (por trabajo) | Clusters persistentes en ejecución |
| :--- | :--- | :--- |
| **Ciclo de Vida** | Se crean específicamente para un único trabajo o workflow; se eliminan en cuanto el trabajo termina. | Se ejecutan 24/7 o durante períodos prolongados de varios meses. |
| **Costo en Inactividad** | **Cero costo en inactividad** (no hay VMs en ejecución cuando no hay trabajo). | Costo significativo en inactividad a menos que se escale agresivamente a cero. |
| **Aislamiento de Trabajos** | Aislamiento completo. Sin riesgo de que un trabajo de Spark con mal comportamiento agote la RAM o haga fallar otro trabajo. | Recursos compartidos; riesgo de contención de recursos y de "vecinos ruidosos". |
| **Flexibilidad de Versiones** | Cada trabajo puede especificar su propia versión de imagen del cluster, versión de Java y librerías de Python. | Actualizar Spark o los paquetes del SO requiere migrar todos los pipelines existentes. |
| **Sobrecarga de Inicio** | Agrega de 90 a 180 segundos de aprovisionamiento del cluster antes de que comience la ejecución del trabajo. | Ejecución inmediata del trabajo (sin retraso de inicio). |
| **Mejor Uso** | Pipelines ETL/ELT nocturnos programados y orquestados por Cloud Composer. | Notebooks interactivos de Jupyter / Zeppelin, descubrimiento de datos ad-hoc, streaming continuo 24/7. |

---

## 💰 Optimización de Costos de Dataproc: Spot VMs y Autoscaling

Para reducir los costos de cómputo de Dataproc hasta en un 60–80%, usa **Secondary Worker Nodes** configurados con **Spot (Preemptible) VMs**.

```mermaid
graph TD
    subgraph Dataproc_Architecture ["Dataproc Architecture"]
        Master[Master Node: Standard VM / Highly Available 3 Masters]
        Primary[Primary Workers: Standard VMs / HDFS DataNodes]
        Secondary[Secondary Workers: Spot VMs / Compute-Only NodeManagers]
    end

    Master --> Primary
    Master --> Secondary
    Primary -->|Stores HDFS State| StorageHDFS[HDFS Local Storage]
    Secondary -. Compute Only: No HDFS Block Storage .-> Primary
```

### Reglas de Oro para Workers Spot en Dataproc:
1. **Master Node**: **Nunca** debe ser Spot/Preemptible. Perder un master termina el cluster.
2. **Primary Workers**: Deben ser VMs estándar persistentes. Los primary workers alojan los daemons DataNode del Hadoop Distributed File System (HDFS). Si demasiados DataNodes desaparecen simultáneamente, HDFS sufre corrupción de datos.
3. **Secondary Workers**: Pueden ser hasta **100% Spot VMs**. Los secondary workers actúan puramente como nodos de cómputo (YARN NodeManagers). Si Google Cloud reclama una Spot VM, ¡YARN simplemente reprograma la tarea afectada en otro worker con cero fallas del trabajo!
4. **Desacopla con el Cloud Storage Connector**:
   - Nunca almacenes datos de entrada o salida de forma permanente en los discos HDFS locales.
   - Usa el **conector nativo de Google Cloud Storage (`gs://`)** como tu capa de almacenamiento. Esto permite crear y destruir clusters a voluntad sin arriesgar la pérdida de datos.

---

## ⚡ Lista de Verificación para la Optimización de Costos de BigQuery

1. **Evita `SELECT *`**: BigQuery cobra según la cantidad de bytes leídos en las columnas consultadas. Proyectar solo las columnas necesarias reduce los costos proporcionalmente.
2. **Filtra siempre por partición**: Asegúrate de que las consultas analíticas especifiquen los límites de partición (`WHERE date_col >= ...`) para podar los segmentos de almacenamiento físico innecesarios.
3. **Aplica un Límite Máximo de Bytes Facturados por Consulta**:
   - Evita consultas descontroladas estableciendo el límite `--maximum_bytes_billed` en las consultas o configurando cuotas personalizadas a nivel de proyecto/usuario.
4. **Usa la Expiración de Tablas y Particiones**: Transiciona o elimina automáticamente las tablas temporales obsoletas.

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m5-l1-q1"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Una empresa de analítica ejecuta un trabajo Apache Spark cada noche a las 02:00 UTC que tarda 45 minutos en un cluster de 20 nodos. Durante las 23 horas restantes del día no corre ningún trabajo Spark. La empresa quiere minimizar costos de cómputo y evitar infraestructura ociosa asegurando que no fallen trabajos por interrupción (preemption). ¿Qué arquitectura debe implementar?"
  options={[
    "A. Mantener un cluster de 20 nodos estándar en ejecución 24/7 con un cron job en el nodo master.",
    "B. Usar Cloud Composer para crear un cluster efímero de Dataproc con 2 primary workers estándar y 18 secondary workers con Spot VMs, ejecutar Spark leyendo/escribiendo en Cloud Storage y eliminar el cluster automáticamente al finalizar.",
    "C. Aprovisionar un cluster de 20 nodos compuesto completamente por Spot VMs, incluido el nodo master.",
    "D. Ejecutar el trabajo de Spark en una única instancia de Compute Engine con 128 vCPUs."
  ]}
  correctAnswer="B"
  explanation="Los clusters efímeros eliminan 23 horas de facturación ociosa diaria. Combinar primary workers estándar (protegiendo metadatos HDFS/YARN) con secondary workers Spot VM reduce costos hasta un 70% sin provocar fallos del trabajo ante interrupciones, y desacoplar el almacenamiento en GCS preserva los datos independientemente del ciclo de vida del cluster."
  distractors={{
    A: "Mantener 20 nodos encendidos 24/7 desperdicia el 96% del presupuesto diario en capacidad inactiva.",
    C: "Los nodos master y primary workers nunca deben ser Spot VMs, porque si el nodo master es interrumpido aborta inmediatamente todo el trabajo Spark.",
    D: "Ejecutar Spark distribuido en una única VM independiente crea un punto único de fallo y carece de orquestación Dataproc o autoscaling."
  }}
/>

<Quiz
  id="m5-l1-q2"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un equipo de plataforma ejecuta jobs ETL batch diarios que escriben tablas temporales intermedias en el dataset de BigQuery `analytics_scratch`. Tras dos años, el dataset ha crecido a 400 TB de tablas olvidadas que nadie consulta, elevando la factura de almacenamiento. Necesitas un mecanismo automático sin código para que las futuras tablas temporales se eliminen 7 días después de su creación. ¿Qué debes configurar?"
  options={[
    "A. Establecer la expiración predeterminada de tablas (`--default_table_expiration`) en el dataset `analytics_scratch` a 7 días (604,800 segundos).",
    "B. Habilitar BigQuery Time Travel por 2 días en el dataset.",
    "C. Crear un Cloud Scheduler que dispare una VM de Compute Engine ejecutando `bq ls` y `bq rm`.",
    "D. Transicionar el dataset de BigQuery a la clase Cloud Storage Archive."
  ]}
  correctAnswer="A"
  explanation="Configurar default table expiration a nivel de dataset en BigQuery asigna automáticamente un TTL a cada tabla nueva creada allí (salvo que se sobreescriba), purgando tablas temporales tras 7 días sin scripts ni mantenimiento."
  distractors={{
    B: "Time Travel controla cuánto tiempo permanecen recuperables estados eliminados o modificados tras borrar o mutar una tabla—no borra tablas activas.",
    C: "Construir scripts cron personalizados en VMs introduce infraestructura innecesaria cuando BigQuery ya incluye expiración nativa de datasets y particiones.",
    D: "BigQuery gestiona sus propias capas de almacenamiento (descuento automático Long-Term tras 90 días sin editar) y no mueve tablas a GCS Archive."
  }}
/>

<Quiz
  id="m5-l1-q3"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Una organización ejecuta scripts PySpark ad-hoc una vez al día mediante Cloud Composer. Dimensionar clusters Dataproc, gestionar acciones de inicialización y administrar permisos de VMs worker se ha vuelto una carga operativa. Desean facturación estrictamente por segundo de ejecución Spark sin tareas de creación o eliminación de clusters VM. ¿Qué servicio deben adoptar?"
  options={[
    "A. Dataproc Serverless (cargas Spark batch vía `DataprocCreateBatchOperator`).",
    "B. Cluster Dataproc siempre encendido con Enhanced Flexibility Mode (EFM) deshabilitado.",
    "C. Cloud Run con 16 GiB RAM ejecutando Spark en modo local.",
    "D. Apache Hadoop en GKE Autopilot administrado manualmente con Helm charts."
  ]}
  correctAnswer="A"
  explanation="Dataproc Serverless ejecuta cargas batch de Spark sin aprovisionar, configurar ni destruir clusters GCE persistentes. Google gestiona automáticamente el autoescalado de executors y factura estrictamente por segundo de vCPU, memoria y almacenamiento shuffle utilizado."
  distractors={{
    B: "Los clusters Dataproc siempre encendidos aún requieren dimensionamiento y cobran costos de VM inactivas cuando no hay jobs.",
    C: "Cloud Run está diseñado para microservicios HTTP/eventos sin estado con límites estrictos de tiempo y no puede orquestar executors Spark multi-nodo.",
    D: "Autoadministrar Hadoop/Spark sobre Kubernetes con Helm aumenta la carga operativa en lugar de eliminar la gestión de infraestructura."
  }}
/>
