---
id: mock-exam-2
title: "Examen de Práctica Completo PDE 2: Arquitectura Avanzada y Casos Límite"
sidebar_label: "📝 Examen de Práctica 2 (50 Qs)"
---

# Examen de Práctica Completo PDE 2: Arquitectura Avanzada y Casos Límite

Bienvenido al **Examen de Práctica 2**. Este examen avanzado contiene **50 preguntas basadas en escenarios complejos**, diseñadas para evaluar la resolución de problemas arquitectónicos intrincados, integraciones multiservicio y casos límite propios del examen oficial Google Cloud Professional Data Engineer.

### Distribución por Dominios:
- **Dominio 1**: Diseño de Sistemas de Procesamiento de Datos (Preguntas 1–11, ~22%)
- **Dominio 2**: Ingestión y Procesamiento de Datos (Preguntas 12–24, ~25%)
- **Dominio 3**: Almacenamiento de Datos (Preguntas 25–34, ~20%)
- **Dominio 4**: Preparación y Uso de Datos para Análisis (Preguntas 35–41, ~15%)
- **Dominio 5**: Mantenimiento y Automatización de Cargas (Preguntas 42–50, ~18%)

---

## 🏛️ Dominio 1: Diseño de Sistemas de Procesamiento de Datos (Qs 1–11)

<Quiz
  id="m2-q1-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un conglomerado bancario internacional desea permitir a sus analistas en EE. UU., Singapur y la Unión Europea consultar un historial unificado de transacciones. Las leyes europeas prohíben exportar nombres de ciudadanos o números de tarjetas de la UE a jurisdicciones extranjeras. ¿Qué arquitectura logra el análisis global con cero salida de datos sin procesar de la UE?"
  options={[
    "A. Configurar BigQuery Omni sobre un dataset multirregional en la UE, tokenizar la información PII sensible en origen mediante Cloud DLP con claves cripto-deterministas antes de la exposición analítica, y conceder a los analistas extranjeros acceso para consultar métricas agregadas directamente sobre el dataset europeo.",
    "B. Exportar las tablas de la UE a un bucket CSV sin cifrar en us-central1 cada noche.",
    "C. Crear una máquina virtual Compute Engine en Alemania con un servidor SFTP accesible por los analistas estadounidenses mediante internet público.",
    "D. Conceder a todos los analistas extranjeros el rol primitivo de Editor en el proyecto de la UE."
  ]}
  correctAnswer="A"
  explanation="BigQuery Omni y las políticas de ubicación regional permiten mantener los datos físicamente residentes dentro de Europa. La tokenización con Cloud DLP garantiza que las consultas no expongan datos sensibles, mientras que consultar el dataset directamente en la UE asegura que los registros brutos nunca salgan de las fronteras europeas."
  distractors={{
    B: "Exportar tablas a un bucket en EE. UU. traslada físicamente la información personal fuera de Europa, violando la soberanía de datos.",
    C: "Las transferencias SFTP por internet público vulneran los estándares de seguridad y las leyes de residencia.",
    D: "El rol primitivo de Editor vulnera el menor privilegio y permite a usuarios externos descargar o borrar datos originales."
  }}
/>

<Quiz
  id="m2-q2-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un oficial de seguridad exige que todos los datos analíticos en BigQuery estén cifrados con claves donde el cliente conserve el control total del ciclo de vida, con rotación automática no disruptiva cada 90 días. ¿Qué configuración satisface esta exigencia?"
  options={[
    "A. CryptoKey simétrica en Cloud KMS configurada con una rotación automática cada 90 días y asignada como clave gestionada por el cliente (CMEK) en el dataset de BigQuery.",
    "B. Claves suministradas por el cliente (CSEK) pasadas por cabecera HTTP en cada consulta SQL.",
    "C. Cifrado predeterminado gestionado por Google.",
    "D. Claves de firma asimétrica RSA de 4096 bits almacenadas en portátiles de desarrollo."
  ]}
  correctAnswer="A"
  explanation="Las claves gestionadas por el cliente (CMEK) en Cloud KMS admiten programar la rotación automática (p. ej., cada 90 días). Al rotar, los datos nuevos se cifran con la versión más reciente mientras los datos anteriores siguen leyéndose con versiones previas sin interrumpir el servicio ni requerir reescrituras."
  distractors={{
    B: "CSEK no está soportado en BigQuery (solo se admite en Cloud Storage y discos de Compute Engine).",
    C: "El cifrado predeterminado de Google no otorga control de rotación ni propiedad sobre las claves al cliente.",
    D: "Las claves asimétricas de firma no se utilizan para el cifrado simétrico de almacenamiento en bloques de BigQuery."
  }}
/>

<Quiz
  id="m2-q3-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una institución sanitaria procesa un flujo clínico en tiempo real con Cloud Dataflow hacia BigQuery. El número de la seguridad social (SSN) del paciente debe anonimizarse antes de almacenarse, pero los investigadores deben poder cruzar constantes vitales entre diferentes visitas médicas sin revelar el SSN real. ¿Qué técnica de Cloud DLP debe utilizarse?"
  options={[
    "A. Tokenización cripto-determinista utilizando cifrado con preservación de formato (FPE).",
    "B. Truncamiento de los primeros 5 dígitos.",
    "C. Redacción completa sustituyendo con asteriscos.",
    "D. Enmascaramiento de caracteres con sal aleatoria por registro."
  ]}
  correctAnswer="A"
  explanation="La tokenización cripto-determinista produce el mismo seudónimo para una misma entrada de SSN gracias a la clave criptográfica. Al ser consistente, permite realizar cruces entre tablas a lo largo de múltiples visitas sin filtrar el SSN real."
  distractors={{
    B: "Truncar dígitos genera números duplicados y destruye la singularidad del paciente.",
    C: "Redactar por completo elimina el identificador e impide cruzar datos entre tablas.",
    D: "Una sal aleatoria por registro hace que el mismo paciente reciba tokens distintos cada vez, rompiendo la integridad referencial."
  }}
/>

<Quiz
  id="m2-q4-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Un pipeline de datos recibe archivos contables desde un socio externo a través de Cloud Storage. Debido a problemas de red, el socio reenvía periódicamente lotes con transacciones duplicadas. ¿Qué diseño garantiza que las retransmisiones no generen duplicados en BigQuery?"
  options={[
    "A. Utilizar la disposición de escritura WRITE_TRUNCATE en la partición diaria correspondiente de BigQuery, o ejecutar una sentencia SQL MERGE basada en transaction_id.",
    "B. Establecer la disposición de escritura en WRITE_APPEND.",
    "C. Activar el versionado de objetos en el bucket de Cloud Storage.",
    "D. Confiar en la entrega duplicada de Pub/Sub."
  ]}
  correctAnswer="A"
  explanation="Para garantizar la idempotencia, ejecutar el proceso varias veces debe producir el mismo estado final. Usar WRITE_TRUNCATE en la partición diaria o un SQL MERGE con transaction_id reemplaza o actualiza los registros en vez de duplicarlos."
  distractors={{
    B: "WRITE_APPEND inserta todos los registros de forma aditiva, generando duplicados de inmediato.",
    C: "El versionado en GCS conserva archivos previos en el bucket, pero no evita que BigQuery ingeste filas repetidas.",
    D: "Pub/Sub entrega al menos una vez, lo que puede introducir duplicados en lugar de eliminarlos."
  }}
/>

<Quiz
  id="m2-q5-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Una corporación requiere una base de datos transaccional global con replicación síncrona multirregional, consistencia externa con relojes atómicos, cero interrupciones por mantenimiento y un SLA de disponibilidad del 99.999%. ¿Qué base de datos debe aprovisionarse?"
  options={[
    "A. Cloud Spanner en configuración multirregional",
    "B. Cloud SQL para PostgreSQL con Alta Disponibilidad",
    "C. Cloud Bigtable con 2 nodos",
    "D. Cloud Firestore en modo Datastore"
  ]}
  correctAnswer="A"
  explanation="Cloud Spanner es la única base de datos relacional de Google Cloud con replicación síncrona multirregional, consistencia externa mediante TrueTime y un SLA del 99.999% sin retrasos por conmutación regional."
  distractors={{
    B: "Cloud SQL HA es regional y requiere de 60 a 120 segundos para completar una conmutación por fallo.",
    C: "Bigtable es una base NoSQL orientada a columnas sin soporte para transacciones ACID relacionales multirregistro.",
    D: "Firestore no ofrece analítica relacional multirregional ni consenso continental del 99.999%."
  }}
/>

<Quiz
  id="m2-q6-es"
  domain="Dominio 1: Migración de Datos"
  question="Una empresa debe migrar una base de datos operativa Oracle de 8 TB hacia Cloud SQL para PostgreSQL con un tiempo de inactividad mínimo (< 5 minutos). ¿Qué herramienta y estrategia deben seleccionarse?"
  options={[
    "A. Database Migration Service (DMS) para la carga inicial continua y la replicación continua de CDC, seguida de la conmutación final.",
    "B. Realizar un volcado en frío con RMAN, enviar discos físicos y restaurar.",
    "C. Exportar los datos a archivos CSV y cargarlos mediante BigQuery DTS.",
    "D. Reintroducir todos los registros de forma manual."
  ]}
  correctAnswer="A"
  explanation="Database Migration Service (DMS) ofrece migración serverless automatizada. Realiza la carga inicial y continúa con la replicación basada en CDC de los cambios, permitiendo el cambio definitivo en pocos minutos sin pérdida de servicio."
  distractors={{
    B: "Los respaldos en frío requieren horas de parada del sistema durante el transporte y la restauración.",
    C: "BigQuery DTS carga tablas en BigQuery, no bases de datos operativas en Cloud SQL.",
    D: "La carga manual es inviable para un volumen empresarial de 8 TB."
  }}
/>

<Quiz
  id="m2-q7-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un ingeniero necesita evitar que usuarios no autorizados extraigan datos analíticos sensibles hacia proyectos externos de Google Cloud usando claves de servicio robadas. ¿Qué arquitectura de seguridad establece este perímetro?"
  options={[
    "A. Un perímetro de VPC Service Controls (VPC-SC) que incluya los proyectos de BigQuery y Cloud Storage.",
    "B. Políticas de seguridad de Cloud Armor.",
    "C. Roles personalizados de IAM.",
    "D. Una pasarela Cloud NAT."
  ]}
  correctAnswer="A"
  explanation="VPC Service Controls forma un perímetro de seguridad alrededor de las APIs de Google Cloud. Aunque un atacante obtenga credenciales válidas, cualquier intento de transferir datos fuera del perímetro hacia proyectos no autorizados es denegado."
  distractors={{
    B: "Cloud Armor protege balanceadores de carga HTTP frente a ataques web, no APIs de almacenamiento.",
    C: "Los roles de IAM controlan permisos locales pero no pueden evitar que un usuario autorizado copie datos a otro proyecto sin VPC-SC.",
    D: "Cloud NAT permite salida a internet a máquinas privadas, no la protección de perímetros de datos."
  }}
/>

<Quiz
  id="m2-q8-es"
  domain="Dominio 1: Flexibilidad y Portabilidad"
  question="Un equipo de ingeniería de datos desea gestionar sus pipelines de transformación en BigQuery mediante archivos SQL declarativos, control de versiones en Git, aserciones automáticas de calidad y árboles de dependencias. ¿Qué servicio nativo de Google Cloud ofrece esto?"
  options={[
    "A. Dataform",
    "B. Cloud Data Fusion",
    "C. Cloud Dataproc",
    "D. Cloud Workflows"
  ]}
  correctAnswer="A"
  explanation="Dataform permite desarrollar, versionar y orquestar pipelines SQL en BigQuery utilizando SQLX, gestión de dependencias integrada mediante ref() y aserciones de calidad de datos."
  distractors={{
    B: "Cloud Data Fusion es una herramienta visual basada en CDAP.",
    C: "Dataproc gestiona clusters de Spark/Hadoop y requiere desarrollo en Scala/Python/Java.",
    D: "Cloud Workflows orquesta microservicios mediante YAML, no árboles de dependencias SQL."
  }}
/>

<Quiz
  id="m2-q9-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una directiva de seguridad exige que los ingenieros de datos no puedan ver los números de tarjeta de crédito en una tabla de BigQuery, pero los servicios de backend de la aplicación deben poder verlos sin enmascarar. ¿Cómo debe implementarse esto?"
  options={[
    "A. Crear etiquetas de directiva (Policy Tags) en Dataplex, asignar una regla de enmascaramiento dinámico (p. ej. hash o nulo) a la columna y otorgar solo a la cuenta de servicio de la aplicación el rol 'Fine-Grained Reader'.",
    "B. Crear dos tablas físicas diferentes y sincronizar datos a diario.",
    "C. Conceder a los ingenieros el rol roles/bigquery.admin.",
    "D. Cifrar manualmente la partición del disco con Cloud KMS."
  ]}
  correctAnswer="A"
  explanation="Las etiquetas de directiva permiten el enmascaramiento dinámico de datos. Los usuarios sin el rol Fine-Grained Reader ven datos enmascarados automáticamente, mientras que las cuentas de servicio autorizadas acceden al texto original."
  distractors={{
    B: "Duplicar tablas provoca desincronización y mayores costos de almacenamiento.",
    C: "El rol de administrador revela todos los datos confidenciales a los ingenieros.",
    D: "El cifrado manual de disco no ofrece enmascaramiento granular por columna en consultas SQL."
  }}
/>

<Quiz
  id="m2-q10-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Una empresa debe garantizar continuidad de negocio con un RPO de 0 y un RTO inferior a 2 minutos para su base de datos MySQL operativa en caso de fallo de una zona de datos. ¿Qué configuración satisface estos parámetros?"
  options={[
    "A. Cloud SQL con Alta Disponibilidad (HA) y conmutación automática entre zonas.",
    "B. Instancia independiente de Cloud SQL con copias de seguridad automáticas diarias.",
    "C. Máquina virtual de Compute Engine con MySQL y discos Local SSD.",
    "D. Bucket de Cloud Storage con clase de almacenamiento Standard."
  ]}
  correctAnswer="A"
  explanation="La Alta Disponibilidad de Cloud SQL replica síncronamente los bloques de disco en una zona secundaria. Si la zona primaria cae, la conmutación se completa en 60–120 segundos (RTO < 2 min) sin pérdida de información (RPO = 0)."
  distractors={{
    B: "Restaurar copias diarias puede tardar horas (RTO > 2 horas) y pierde hasta un día de trabajo (RPO = 24 horas).",
    C: "Las instancias en discos Local SSD pierden todo el contenido en caso de fallo del host físico y no tienen conmutación gestionada.",
    D: "Cloud Storage es un almacén de objetos, no una base de datos relacional transaccional."
  }}
/>

<Quiz
  id="m2-q11-es"
  domain="Dominio 1: Migración de Datos"
  question="Una compañía tiene 200 TB de archivos de logs en un almacenamiento local. La conexión de red disponible hacia Google Cloud es un enlace dedicado de 1 Gbps. ¿Cuánto tardaría aproximadamente la transferencia continua y se recomienda el uso de Transfer Appliance?"
  options={[
    "A. La transferencia tarda ~18.5 días; se recomienda Transfer Appliance si la migración debe completarse en menos de 5 días.",
    "B. La transferencia tarda 20 segundos; nunca se necesita Transfer Appliance.",
    "C. La transferencia tarda 10 años.",
    "D. La transferencia es imposible sobre 1 Gbps."
  ]}
  correctAnswer="A"
  explanation="Transferir 200 TB sobre 1 Gbps al 100% de uso requiere matemáticamente: `(200 * 10^12 * 8) / (10^9) = 1,600,000 segundos ≈ 18.5 días`. Si el plazo de entrega es menor a 18 días, el Transfer Appliance de Google Cloud es la solución recomendada."
  distractors={{
    B: "20 segundos es físicamente imposible a través de un canal de 1 Gbps para 200 TB.",
    C: "10 años asume una conexión de solo 2 Mbps, no 1 Gbps.",
    D: "La transferencia es totalmente viable por red, pero toma ~18.5 días."
  }}
/>

---

## 🌊 Dominio 2: Ingestión y Procesamiento de Datos (Qs 12–24)

<Quiz
  id="m2-q12-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline en Dataflow procesa telemetría móvil con eventos que llegan hasta 20 minutos tarde por problemas de conexión. El panel de visualización exige medias móviles de 5 minutos actualizadas cada 1 minuto. ¿Qué estrategia de ventanas asegura que los datos retrasados actualicen los cálculos emitidos?"
  options={[
    "A. Ventanas deslizantes (5 minutos de tamaño, 1 minuto de deslizamiento) con marcas de agua en tiempo de evento, tolerancia a retrasos de al menos 25 minutos y modo Acumulación.",
    "B. Ventanas fijas de 5 minutos con disparador de tiempo de procesamiento y 0 tolerancia a retrasos.",
    "C. Ventanas de sesión con brecha de 5 minutos.",
    "D. Ventana global con disparador por cada elemento."
  ]}
  correctAnswer="A"
  explanation="Las ventanas deslizantes de 5 minutos con avance de 1 minuto calculan la métrica requerida. La marca de agua en tiempo de evento con tolerancia >= 25 minutos admite registros que llegan 20 minutos tarde, y el modo acumulación actualiza las ventanas ya emitidas."
  distractors={{
    B: "Las ventanas fijas no generan métricas deslizantes cada minuto, y una tolerancia cero descarta los datos con retraso.",
    C: "Las ventanas de sesión requieren inactividad y no emiten promedios periódicos regulares.",
    D: "Las ventanas globales carecen de límites temporales para promedios de 5 minutos."
  }}
/>

<Quiz
  id="m2-q13-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline de streaming en Apache Beam falla cada vez que recibe un esquema JSON inesperado de un socio externo. ¿Qué patrón aísla los elementos corruptos sin detener la ejecución del pipeline?"
  options={[
    "A. El patrón Dead Letter Queue (DLQ) enviando registros inválidos a una salida secundaria TaggedOutput.",
    "B. Incrementar la memoria RAM de los workers.",
    "C. Reiniciar el pipeline cada hora con un cron.",
    "D. Descartar todos los registros en silencio."
  ]}
  correctAnswer="A"
  explanation="El uso de una Dead Letter Queue mediante TaggedOutput en Beam desvía mensajes corruptos a un destino de cuarentena (GCS o Pub/Sub) permitiendo que los datos válidos sigan procesándose sin caídas del servicio."
  distractors={{
    B: "Añadir más memoria no corrige las excepciones de sintaxis JSON en el código.",
    C: "Reiniciar cada hora introduce paradas innecesarias y no resuelve los registros con fallos.",
    D: "Descartar datos en silencio provoca pérdidas de información imposibles de auditar."
  }}
/>

<Quiz
  id="m2-q14-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una arquitectura de IoT exige entrega ordenada de mensajes para cada sensor individual, pero requiere autoescalado horizontal para 100,000 sensores distintos. ¿Cómo debe configurarse Pub/Sub?"
  options={[
    "A. Habilitar la ordenación de mensajes y asignar el ID del sensor como Ordering Key de cada mensaje.",
    "B. Crear 100,000 topics distintos.",
    "C. Configurar el plazo de confirmación en 1 segundo.",
    "D. Utilizar un único hilo de lectura."
  ]}
  correctAnswer="A"
  explanation="Las Ordering Keys de Pub/Sub garantizan que los mensajes con la misma clave (ID del sensor) se entreguen en estricto orden cronológico, permitiendo procesar en paralelo los mensajes de sensores diferentes."
  distractors={{
    B: "Gestionar 100,000 topics satura las cuotas del proyecto y añade una sobrecarga inmanejable.",
    C: "Reducir el plazo de confirmación provoca reenvíos anticipados y empeora el orden.",
    D: "Un único hilo elimina el paralelismo horizontal y genera un retraso masivo."
  }}
/>

<Quiz
  id="m2-q15-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline de streaming necesita cruzar lecturas de sensores en tiempo real con una tabla de metadatos de calibración de cambio lento almacenada en Cloud Storage. ¿Qué elemento de Apache Beam está diseñado para esto?"
  options={[
    "A. Side Input (PCollectionView como Dict o Map)",
    "B. Consulta JDBC externa dentro de process() para cada elemento",
    "C. Valores fijos en el código fuente de Python",
    "D. Escribir los datos en los discos locales de los workers"
  ]}
  correctAnswer="A"
  explanation="Los Side Inputs en Apache Beam permiten cruzar una PCollection principal con datos de referencia auxiliares de cambio lento. La información se difunde en caché a los workers, evitando millones de consultas a bases de datos externas."
  distractors={{
    B: "Consultar una base de datos externa para cada elemento en streaming provoca una latencia extrema y agota las conexiones.",
    C: "Valores fijos en el código obligan a redesplegar el pipeline cada vez que cambian los metadatos.",
    D: "Los discos locales son efímeros y no se comparten entre los distintos workers del cluster."
  }}
/>

<Quiz
  id="m2-q16-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un equipo necesita transmitir eventos desde Pub/Sub hacia BigQuery sin ninguna lógica de transformación. ¿Cuál es el método de ingestión más económico y sencillo operativamente?"
  options={[
    "A. Crear una suscripción de tipo BigQuery Subscription directamente sobre el topic de Pub/Sub.",
    "B. Crear un pipeline de Cloud Dataflow con código personalizado en Java.",
    "C. Configurar Spark Streaming sobre Dataproc.",
    "D. Crear un servicio en Cloud Run que lea y ejecute sentencias SQL INSERT."
  ]}
  correctAnswer="A"
  explanation="Las suscripciones directas de BigQuery en Pub/Sub insertan mensajes directamente en las tablas sin necesidad de máquinas virtuales ni pipelines de Dataflow, minimizando la gestión y los costos."
  distractors={{
    B: "Dataflow añade costos de cómputo innecesarios cuando no se requieren transformaciones.",
    C: "Dataproc exige mantener clusters y pagar costos continuos de cómputo ocioso.",
    D: "Cloud Run con INSERTs individuales sufre de límites de cuota y mayor sobrecarga de cómputo."
  }}
/>

<Quiz
  id="m2-q17-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un departamento analítico ejecuta trabajos complejos de Apache Spark por la noche sobre Cloud Storage. Desean una ejecución serverless sin configurar clusters ni cambiar el tamaño de las VMs. ¿Qué servicio de Google Cloud satisface esto?"
  options={[
    "A. Dataproc Serverless para Spark",
    "B. Cloud Dataflow",
    "C. Máquina virtual Compute Engine con Spark",
    "D. Cloud Bigtable"
  ]}
  correctAnswer="A"
  explanation="Dataproc Serverless ejecuta cargas de PySpark, Spark SQL y Scala sin que el usuario gestione clusters, autoescalando los recursos dinámicamente para cada trabajo."
  distractors={{
    B: "Dataflow procesa pipelines en Apache Beam, requiriendo reescribir el código de Spark.",
    C: "Compute Engine exige mantenimiento de sistema operativo y gestión manual de clusters.",
    D: "Cloud Bigtable es una base de datos NoSQL, no un motor de procesamiento de cómputo distribuido."
  }}
/>

<Quiz
  id="m2-q18-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Cómo debe un ingeniero de datos actualizar el código de transformación de un pipeline de streaming de Dataflow en producción sin perder mensajes en vuelo ni el estado de las ventanas?"
  options={[
    "A. Enviar el nuevo trabajo usando la opción '--update' con el mismo nombre de trabajo y nombres compatibles de transformaciones.",
    "B. Cancelar el pipeline activo y lanzar uno nuevo.",
    "C. Eliminar el topic de Pub/Sub.",
    "D. Detener manualmente las máquinas de los workers."
  ]}
  correctAnswer="A"
  explanation="Dataflow admite la actualización en vivo de pipelines (`--update`). Valida la compatibilidad del grafo y transfiere los mensajes en tránsito y el estado acumulado sin pérdida de información."
  distractors={{
    B: "Cancelar un pipeline borra el estado intermedio y provoca pérdida de mensajes no confirmados.",
    C: "Eliminar el topic destruye todos los datos del flujo.",
    D: "Detener workers manualmente provoca que Dataflow intente recrearlos, generando inestabilidad."
  }}
/>

<Quiz
  id="m2-q19-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Qué parámetro de Pub/Sub define el tiempo máximo que tiene un suscriptor para confirmar un mensaje antes de que se proceda a su reenvío?"
  options={[
    "A. Acknowledgment deadline (Plazo de confirmación)",
    "B. Message retention duration",
    "C. Maximum delivery attempts",
    "D. Expiration period"
  ]}
  correctAnswer="A"
  explanation="El acknowledgment deadline (entre 10 y 600 segundos) indica el tiempo que tiene el suscriptor para procesar y confirmar el mensaje antes de que Pub/Sub asuma un error e intente redestinarlo."
  distractors={{
    B: "La retención de mensajes controla cuánto tiempo permanecen los datos almacenados en el topic.",
    C: "El número máximo de intentos define el desvío a colas de mensajes fallidos.",
    D: "El periodo de expiración determina cuándo se elimina automáticamente una suscripción inactiva."
  }}
/>

<Quiz
  id="m2-q20-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un trabajo de streaming en Dataflow muestra un elevado retardo del sistema (system lag), pero el uso de CPU de los workers se mantiene por debajo del 12%. ¿Cuál es la causa más probable?"
  options={[
    "A. Los procesadores de los workers están saturados.",
    "B. El pipeline tiene un cuello de botella por llamadas síncronas a una API externa lenta o una asimetría de claves (key skew) que satura un único hilo.",
    "C. Cloud Storage no está disponible.",
    "D. El pipeline está corriendo en modo batch."
  ]}
  correctAnswer="A"
  explanation="Un uso bajo de CPU (< 12%) acompañado de un retraso creciente es el síntoma característico de hilos bloqueados esperando respuestas de red síncronas o concentración de datos en una sola clave."
  distractors={{
    A: "Un uso del 12% demuestra que los procesadores no están saturados.",
    C: "La caída de Storage generaría errores explícitos de I/O en lugar de un aumento silencioso del retardo.",
    D: "Los pipelines batch no tienen la métrica de system lag de streaming."
  }}
/>

<Quiz
  id="m2-q21-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una compañía desea migrar su cluster local de Hadoop MapReduce y Hive a Google Cloud con la menor fricción y sin cambiar código. ¿Qué servicio deben elegir?"
  options={[
    "A. Cloud Dataproc",
    "B. Cloud Dataflow",
    "C. BigQuery Dataform",
    "D. Cloud Spanner"
  ]}
  correctAnswer="A"
  explanation="Cloud Dataproc ofrece entornos administrados de Hadoop y Hive, permitiendo una migración directa de scripts heredados de Big Data sin necesidad de reescribirlos."
  distractors={{
    B: "Dataflow exige reescribir el código en Apache Beam.",
    C: "Dataform gestiona pipelines SQL en BigQuery, no procesos Hadoop MapReduce.",
    D: "Cloud Spanner es una base de datos relacional operativa."
  }}
/>

<Quiz
  id="m2-q22-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Cuándo se recomienda elegir Pub/Sub Lite frente a Pub/Sub Estándar?"
  options={[
    "A. Cuando el menor costo es el factor principal, el volumen de datos es alto y predecible, y el equipo puede preaprovisionar capacidad fija de particiones y almacenamiento zonal.",
    "B. Cuando se requiere replicación global multirregional.",
    "C. Cuando se necesita autoescalado serverless sin gestión de capacidad.",
    "D. Cuando la retención de mensajes debe superar los 10 años."
  ]}
  correctAnswer="A"
  explanation="Pub/Sub Lite ofrece hasta un 80% de reducción de costos para flujos de alta tasa predecible en los que los equipos pueden gestionar la capacidad zonal aprovisionada por partición."
  distractors={{
    B: "Pub/Sub Lite es zonal o regional, no global multirregional.",
    C: "Pub/Sub Estándar es el que proporciona autoescalado serverless sin gestión de capacidad.",
    D: "Pub/Sub Lite admite un máximo de 30 días de retención."
  }}
/>

<Quiz
  id="m2-q23-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="En Apache Beam, ¿cuál es la mejor práctica para agregar datos de una clave con volumen asimétrico (key skew) para evitar agotar la memoria en un worker?"
  options={[
    "A. Utilizar Combine.PerKey con una función asociativa y conmutativa, o aplicar salado de claves (key salting).",
    "B. Utilizar GroupByKey e iterar sobre todos los elementos en un único worker.",
    "C. Cambiar todas las máquinas a instancias e2-micro.",
    "D. Guardar todos los datos en una lista estática en memoria."
  ]}
  correctAnswer="A"
  explanation="Combine.PerKey permite a los workers calcular agregaciones intermedias antes del intercambio de red, aliviando la memoria del cluster. El salado de claves reparte el exceso de datos entre varios workers."
  distractors={{
    B: "GroupByKey traslada todos los elementos de la clave al mismo worker, provocando caídas por falta de memoria.",
    C: "Las instancias e2-micro tienen memoria mínima y fallan inmediatamente.",
    D: "Las listas estáticas en memoria provocan fugas de memoria y no se comparten entre workers."
  }}
/>

<Quiz
  id="m2-q24-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Qué diseño de pipeline garantiza procesamiento exactamente-una-vez (exactly-once) al escribir desde Dataflow hacia BigQuery?"
  options={[
    "A. BigQueryIO con WRITE_APPEND e identificadores únicos de registros, o la Storage Write API de BigQuery en modo EXACTLY_ONCE.",
    "B. Consultas INSERT individuales en Python sin control de transacciones.",
    "C. Escribir archivos CSV en Cloud Storage sin deduplicación.",
    "D. Desactivar los puntos de control en Dataflow."
  ]}
  correctAnswer="A"
  explanation="Dataflow incluye deduplicación en el motor de shuffle e interactúa con la Storage Write API de BigQuery en modo EXACTLY_ONCE para garantizar que reintentos de red no creen duplicados en las tablas."
  distractors={{
    B: "Consultas INSERT manuales provocan duplicaciones ante cualquier reintento de red.",
    C: "Escribir CSVs sin control genera registros duplicados ante reintentos.",
    D: "Desactivar checkpoints anula la tolerancia a fallos del sistema distribuido."
  }}
/>

---

## 🗄️ Dominio 3: Almacenamiento de Datos (Qs 25–34)

<Quiz
  id="m2-q25-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una plataforma de subastas publicitarias requiere una base de datos que atienda 400,000 lecturas por segundo con una latencia inferior a 10 milisegundos. ¿Qué servicio está diseñado para esta carga?"
  options={[
    "A. Cloud Bigtable",
    "B. BigQuery",
    "C. Cloud Storage",
    "D. Cloud SQL"
  ]}
  correctAnswer="A"
  explanation="Cloud Bigtable es la base de datos NoSQL orientada a columnas anchas de Google Cloud, creada para volúmenes masivos de lectura y escritura a gran velocidad con latencias inferiores a 10 ms a cientos de miles de QPS."
  distractors={{
    B: "BigQuery es un almacén analítico con latencias de segundos; no puede atender 400,000 QPS de lecturas individuales.",
    C: "Cloud Storage es un almacén de objetos con latencias de 50–100 ms.",
    D: "Cloud SQL es relacional mononodo y no puede procesar 400,000 QPS sin complejas particiones manuales."
  }}
/>

<Quiz
  id="m2-q26-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un equipo de almacén de datos mantiene una tabla de pedidos de 20 TB en BigQuery. Las consultas diarias filtran por 'order_date' y agrupan por 'merchant_id' y 'country_code'. ¿Qué diseño de esquema optimiza el rendimiento y minimiza el costo de las consultas?"
  options={[
    "A. Particionar por order_date y hacer clustering por merchant_id y country_code.",
    "B. Hacer clustering por order_date y particionar por country_code.",
    "C. Almacenar los datos en tablas sin particionar.",
    "D. Exportar la información a archivos JSON externos en GCS."
  ]}
  correctAnswer="A"
  explanation="Particionar por order_date evita escanear particiones de fechas innecesarias. El clustering por merchant_id y country_code clasifica físicamente los bloques dentro de cada partición, acelerando agrupaciones y filtros."
  distractors={{
    B: "BigQuery no admite particionar por cadenas de texto como country_code (solo fechas, marcas de tiempo o enteros hasta 10,000).",
    C: "Tablas sin particionar escanean todos los datos en cada consulta, elevando costos y tiempos.",
    D: "Archivos JSON externos procesan mucho más lento que el formato nativo Capacitor y no soportan clustering."
  }}
/>

<Quiz
  id="m2-q27-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un administrador ejecuta 'DELETE FROM production.users WHERE status = \\'inactive\\'' y advierte que la condición borró cuentas activas por error. ¿Cómo pueden recuperarse las filas eliminadas en minutos sin pagar por reimportaciones completas?"
  options={[
    "A. Usar BigQuery Time Travel mediante 'FOR SYSTEM_TIME AS OF' para consultar y restaurar los datos del estado previo a la ejecución del DELETE.",
    "B. Abrir un ticket de soporte con Google Cloud.",
    "C. Reejecutar todos los registros de usuarios desde el inicio.",
    "D. Restaurar una copia de seguridad local."
  ]}
  correctAnswer="A"
  explanation="BigQuery Time Travel mantiene el historial de cambios durante 7 días. La cláusula 'FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 MINUTE)' permite restaurar las filas eliminadas de inmediato sin duplicar transferencias."
  distractors={{
    B: "El soporte técnico indicará al usuario utilizar la funcionalidad nativa de Time Travel.",
    C: "Reprocesar registros históricos es lento y genera inconsistencias.",
    D: "Las copias locales suelen estar desactualizadas y requieren largas transferencias de red."
  }}
/>

<Quiz
  id="m2-q28-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una corporación desea implementar una arquitectura Data Mesh descentralizada con catálogo automático de metadatos, perfilado de calidad y gobernanza entre Cloud Storage y BigQuery. ¿Qué servicio está diseñado para esto?"
  options={[
    "A. Dataplex",
    "B. Cloud Composer",
    "C. Cloud Armor",
    "D. Compute Engine con Apache Atlas"
  ]}
  correctAnswer="A"
  explanation="Dataplex hace posible Data Mesh en Google Cloud al organizar los datos lógicamente en lagos y zonas a través de proyectos, realizando escaneos automáticos de esquemas, linaje y calidad de datos (Auto DQ) sin mover archivos."
  distractors={{
    B: "Cloud Composer orquesta pipelines con Airflow, pero no es una plataforma de gobierno de metadatos.",
    C: "Cloud Armor es un servicio de firewall para aplicaciones web.",
    D: "Administrar Apache Atlas en Compute Engine implica un alto costo de mantenimiento e infraestructura."
  }}
/>

<Quiz
  id="m2-q29-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="¿Cuál es el límite estricto de particiones que pueden existir en una única tabla particionada de BigQuery?"
  options={[
    "A. 1,000",
    "B. 4,000",
    "C. 10,000",
    "D. 100,000"
  ]}
  correctAnswer="C"
  explanation="BigQuery impone un límite máximo de 10,000 particiones por tabla. Con particionamiento diario, esto equivale a más de 27 años de datos."
  distractors={{
    A: "1,000 está muy por debajo del límite oficial.",
    B: "4,000 no es el límite del sistema; el valor correcto es 10,000.",
    D: "100,000 supera el límite máximo permitido por BigQuery."
  }}
/>

<Quiz
  id="m2-q30-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un equipo almacena archivos Parquet y Apache Iceberg en Cloud Storage. Desean que los analistas puedan consultarlos desde BigQuery con seguridad por columna y fila sin copiar los archivos. ¿Qué funcionalidad deben usar?"
  options={[
    "A. Tablas BigLake (BigLake tables)",
    "B. Tablas externas estándar CSV",
    "C. Consultas federadas a Cloud SQL",
    "D. Cloud Memorystore"
  ]}
  correctAnswer="A"
  explanation="BigLake habilita la gobernanza de BigQuery (control de acceso por columna y fila, enmascaramiento dinámico) directamente sobre formatos abiertos (Parquet, Iceberg, ORC) en almacenes de objetos sin mover información."
  distractors={{
    B: "Las tablas externas CSV estándar no soportan seguridad granular ni optimizaciones de formatos columnares.",
    C: "Las consultas federadas a Cloud SQL acceden a bases de datos relacionales, no a archivos Parquet.",
    D: "Cloud Memorystore es una memoria caché en RAM, no una interfaz analítica para lagos de datos."
  }}
/>

<Quiz
  id="m2-q31-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una compañía almacena 100 TB de documentos de cumplimiento en Cloud Storage. Se consultan frecuentemente los primeros 30 días, una vez al trimestre del día 31 al 365, y menos de una vez al año después. ¿Qué transiciones de ciclo de vida minimizan costos?"
  options={[
    "A. Standard → Nearline a los 30 días → Coldline a los 90 días → Archive a los 365 días.",
    "B. Mantener todo en Standard permanentemente.",
    "C. Escribir directamente en Archive el día 1.",
    "D. Eliminar todos los objetos a los 30 días."
  ]}
  correctAnswer="A"
  explanation="El ciclo de vida de objetos traslada los datos a clases más baratas conforme envejecen: Standard → Nearline → Coldline → Archive, reduciendo los costos totales de almacenamiento."
  distractors={{
    B: "La clase Standard es la más costosa para almacenamiento a largo plazo.",
    C: "La clase Archive cobra penalizaciones por accesos tempranos antes de 365 días, encareciendo el primer mes de uso activo.",
    D: "Eliminar documentos incumple las normativas de cumplimiento legal."
  }}
/>

<Quiz
  id="m2-q32-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="¿Cuántas columnas se pueden especificar como máximo en la cláusula 'CLUSTER BY' de una tabla de BigQuery?"
  options={[
    "A. Hasta 4 columnas",
    "B. Hasta 10 columnas",
    "C. Hasta 16 columnas",
    "D. Exactamente 1 columna"
  ]}
  correctAnswer="A"
  explanation="BigQuery permite indicar hasta 4 columnas de clustering. El orden de las columnas determina la jerarquía de ordenamiento de los bloques físicos de datos."
  distractors={{
    B: "10 supera el límite máximo permitido.",
    C: "16 supera el límite máximo permitido.",
    D: "BigQuery admite hasta 4 columnas, no solo 1."
  }}
/>

<Quiz
  id="m2-q33-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una aplicación requiere una capa de memoria caché que ofrezca latencias de lectura sub-milisegundo con conmutación por error automática entre zonas. ¿Qué servicio debe utilizarse?"
  options={[
    "A. Cloud Memorystore para Redis (Nivel Standard HA)",
    "B. Cloud Bigtable",
    "C. Cloud Spanner",
    "D. Disco Local SSD en Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Cloud Memorystore para Redis en su nivel Standard ofrece memoria caché en RAM con tiempos de respuesta inferiores al milisegundo y conmutación automática entre zonas en unos 30 segundos."
  distractors={{
    B: "Cloud Bigtable proporciona tiempos de respuesta inferiores a 10 ms, superiores al acceso en memoria RAM sub-milisegundo.",
    C: "Cloud Spanner es una base de datos relacional operativa, no una memoria caché en memoria.",
    D: "Los discos Local SSD carecen de replicación gestionada entre zonas y se pierden al reiniciar la instancia."
  }}
/>

<Quiz
  id="m2-q34-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="¿Por qué se considera una mala práctica (anti-pattern) usar fechas o marcas de tiempo continuas (p. ej. `YYYY-MM-DD-HH-MM-SS`) como prefijo de la clave de fila en Cloud Bigtable?"
  options={[
    "A. Provoca puntos calientes (hotspotting), concentrando todas las escrituras en un solo servidor de tablet mientras los demás nodos quedan ociosos.",
    "B. Bigtable no puede ordenar cadenas alfanuméricas con fechas.",
    "C. Supera el límite de longitud de clave de fila de Bigtable.",
    "D. Impide que el cluster almacene más de 1 GB de información."
  ]}
  correctAnswer="A"
  explanation="Bigtable ordena las filas lexicográficamente. Las marcas de tiempo continuas escriben de forma consecutiva, concentrando toda la carga en el servidor de tablet que aloja ese rango temporal y limitando el rendimiento global."
  distractors={{
    B: "Bigtable ordena cadenas de texto lexicográficamente sin ningún fallo.",
    C: "Las marcas de tiempo miden pocos bytes y caben holgadamente en el límite de 4 KB de la clave.",
    D: "El diseño de la clave no restringe el espacio total de almacenamiento disponible."
  }}
/>

---

## 📈 Dominio 4: Preparación y Uso de Datos para Análisis (Qs 35–41)

<Quiz
  id="m2-q35-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un panel en Looker Studio conectado a una tabla de 10 TB en BigQuery tarda 5 segundos en responder ante cada filtro, perjudicando la experiencia de los directivos. ¿Cómo pueden acelerarse las consultas a tiempos sub-segundo sin modificar consultas ni esquemas?"
  options={[
    "A. BigQuery BI Engine",
    "B. Aprovisionar un cluster de Dataproc con 50 nodos",
    "C. Exportar las tablas a Cloud SQL",
    "D. Ejecutar las consultas con prioridad BATCH"
  ]}
  correctAnswer="A"
  explanation="BigQuery BI Engine almacena en memoria RAM las columnas más consultadas, acelerando los paneles de Looker Studio de manera transparente a tiempos sub-segundo sin tener que reescribir consultas."
  distractors={{
    B: "Dataproc encarece innecesariamente los costos y no funciona como caché transparente para Looker.",
    C: "Cloud SQL no está diseñado para procesar consultas analíticas sobre tablas de 10 TB.",
    D: "La prioridad BATCH encola las consultas aumentando el tiempo de espera del panel."
  }}
/>

<Quiz
  id="m2-q36-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un equipo necesita entrenar un modelo de machine learning para clasificar transacciones sospechosas de fraude directamente en BigQuery utilizando SQL estándar. ¿Qué instrucción entrena un modelo Gradient Boosted Decision Tree?"
  options={[
    "A. CREATE OR REPLACE MODEL `ds.model` OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER', input_label_cols=['is_fraud']) AS SELECT ...",
    "B. CREATE PREDICTION `ds.model` ON TABLE ...",
    "C. RUN SPARK MLlib ON BQ TABLE ...",
    "D. EXPORT MODEL TO PYTHON NOTEBOOK"
  ]}
  correctAnswer="A"
  explanation="BigQuery ML entrena árboles de decisión potenciados por gradiente mediante `CREATE OR REPLACE MODEL ... OPTIONS(model_type='BOOSTED_TREE_CLASSIFIER')`, permitiendo entrenar modelos tabulares de alta precisión directamente con SQL."
  distractors={{
    B: "CREATE PREDICTION es una sintaxis inexistente en BigQuery.",
    C: "RUN SPARK MLlib es una instrucción no válida en BigQuery SQL.",
    D: "Exportar a cuadernos de Python incumple el requisito de entrenar directamente dentro de BigQuery usando SQL."
  }}
/>

<Quiz
  id="m2-q37-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un equipo analítico necesita precalcular agregaciones sobre una tabla de BigQuery con frecuentes actualizaciones. Las consultas deben usar automáticamente los resultados precalculados y el sistema debe refrescarse de forma incremental sin escanear la tabla entera. ¿Qué deben crear?"
  options={[
    "A. Una vista materializada de BigQuery (Materialized View)",
    "B. Una vista lógica SQL estándar",
    "C. Una tabla externa sobre Cloud Storage",
    "D. Una consulta programada que sobrescriba una tabla física"
  ]}
  correctAnswer="A"
  explanation="Las vistas materializadas de BigQuery almacenan agregaciones precalculadas, aplican reescritura automática de consultas (smart query rewrite) y se refrescan de forma incremental ante nuevos datos."
  distractors={{
    B: "Las vistas estándar ejecutan la consulta base completa en cada invocación sin almacenar datos.",
    C: "Las tablas externas carecen de capacidades de precomputación y reescritura automática de consultas.",
    D: "Las consultas programadas no reescriben consultas de forma transparente y pueden generar desactualización de datos."
  }}
/>

<Quiz
  id="m2-q38-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="¿De qué manera permite BigQuery Vector Search la recuperación semántica para pipelines de Retrieval-Augmented Generation (RAG)?"
  options={[
    "A. Almacenando embeddings vectoriales en tablas estándar y ejecutando consultas con 'VECTOR_SEARCH()' aceleradas por índices vectoriales IVF o HNSW.",
    "B. Convirtiendo el texto en cadenas base64 y buscando con el operador LIKE de SQL.",
    "C. Exportando los datos a un cluster externo de Elasticsearch.",
    "D. Mediante Cloud Translation API."
  ]}
  correctAnswer="A"
  explanation="BigQuery Vector Search almacena vectores de alta dimensión en tablas convencionales y ejecuta `VECTOR_SEARCH()` empleando algoritmos de aproximación (IVF o HNSW) para responder búsquedas semánticas en milisegundos."
  distractors={{
    B: "El operador LIKE sobre cadenas base64 realiza búsquedas de texto exacto, no similitud semántica vectorial.",
    C: "Clusters externos de Elasticsearch requieren pipelines continuos de sincronización y gestión de infraestructura.",
    D: "Cloud Translation traduce textos; no genera ni busca vectores semánticos."
  }}
/>

<Quiz
  id="m2-q39-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Una empresa desea compartir un dataset analítico en vivo con 50 clientes externos. Los datos deben consultarse mediante SQL, mantenerse en copia única sin duplicar almacenamiento y las consultas deben facturarse a las cuentas de los clientes. ¿Qué servicio cumple todos los requisitos?"
  options={[
    "A. BigQuery Analytics Hub",
    "B. URLs firmadas de Cloud Storage",
    "C. Conceder roles/bigquery.admin a usuarios externos en el proyecto publicador",
    "D. Servidor SFTP en Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Analytics Hub permite el intercambio multitenant de datos sin copias. Los suscriptores montan datasets vinculados en sus proyectos y las consultas consumen los slots de cómputo de sus propias cuentas."
  distractors={{
    B: "Las URLs firmadas descargan archivos que duplican almacenamiento y carecen de interfaz SQL.",
    C: "Conceder roles de administrador genera graves riesgos de seguridad y factura las consultas a la empresa publicadora.",
    D: "SFTP requiere mantenimiento de servidores y genera archivos estáticos desactualizados."
  }}
/>

<Quiz
  id="m2-q40-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un científico de datos desea construir un modelo de pronóstico de demanda para 500 tiendas en BigQuery que modele automáticamente efectos de festivos, variaciones estacionales y tendencias. ¿Qué tipo de modelo de BQML debe seleccionar?"
  options={[
    "A. ARIMA_PLUS",
    "B. LINEAR_REG",
    "C. KMEANS",
    "D. MATRIX_FACTORIZATION"
  ]}
  correctAnswer="A"
  explanation="El modelo `ARIMA_PLUS` en BigQuery ML descompone series temporales múltiples teniendo en cuenta estacionalidades, tendencias y calendarios de festivos para cientos de series en paralelo."
  distractors={{
    B: "La regresión lineal no modela de forma automática variaciones cíclicas complejas ni festivos.",
    C: "K-Means es un algoritmo de agrupamiento no supervisado, no un modelo de series temporales.",
    D: "Matrix Factorization se utiliza en sistemas de recomendación, no en pronósticos cronológicos."
  }}
/>

<Quiz
  id="m2-q41-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="¿Cómo puede un administrador de la nube evitar que consultas mal optimizadas se ejecuten indefinidamente y generen facturas elevadas en BigQuery?"
  options={[
    "A. Estableciendo cuotas diarias personalizadas (bytes máximos facturados por día) a nivel de usuario o proyecto, y utilizando la bandera '--maximum_bytes_billed' en los trabajos de consulta.",
    "B. Eliminando el dataset.",
    "C. Desactivando la API de BigQuery en toda la organización.",
    "D. Convirtiendo todas las tablas a formato CSV."
  ]}
  correctAnswer="A"
  explanation="Configurar cuotas personalizadas diarias en la consola de Google Cloud limita el gasto máximo. La opción `--maximum_bytes_billed` evita que una consulta se ejecute si la estimación previa supera el límite fijado."
  distractors={{
    B: "Eliminar datasets detiene la operativa del negocio.",
    C: "Desactivar la API anula todas las actividades analíticas de la compañía.",
    D: "El formato CSV aumenta los bytes escaneados y los costos de las consultas."
  }}
/>

---

## 🛠️ Dominio 5: Mantenimiento y Automatización de Cargas (Qs 42–50)

<Quiz
  id="m2-q42-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una compañía ejecuta un proceso diario de Spark en Cloud Dataproc que dura 45 minutos. El cluster permanece ocioso las 23 horas restantes del día. ¿Cómo debe optimizarse la arquitectura para minimizar costos de cómputo?"
  options={[
    "A. Crear un cluster efímero de Dataproc con 2 workers primarios estándar y 18 workers secundarios con Spot VMs, ejecutar el trabajo leyendo y escribiendo en Cloud Storage, y destruir el cluster al terminar.",
    "B. Mantener un cluster permanente de 20 nodos estándar activo las 24 horas.",
    "C. Configurar todos los nodos, incluido el master, como máquinas Spot.",
    "D. Cambiar a discos Local SSD en todos los nodos."
  ]}
  correctAnswer="A"
  explanation="Los clusters efímeros eliminan el gasto de las 23 horas de inactividad. Los workers secundarios en Spot VMs ahorran hasta un 80% en cómputo, mientras que los primarios estándar preservan HDFS. Guardar datos en GCS ('gs://') independiza la información del ciclo de vida del cluster."
  distractors={{
    B: "Un cluster permanente desperdicia 23 horas de cómputo todos los días.",
    C: "El nodo Master NUNCA debe ser Spot; si se revoca, el cluster entero se destruye y el trabajo falla.",
    D: "Los discos Local SSD encarecen el costo y no conservan los datos al borrar el cluster."
  }}
/>

<Quiz
  id="m2-q43-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="En Cloud Composer (Apache Airflow), un ingeniero detecta saturación de workers porque varios sensores FileSensor esperan durante horas archivos de socios que llegan tarde. ¿Qué ajuste soluciona este problema?"
  options={[
    "A. Configurar el modo del sensor en 'reschedule'.",
    "B. Configurar el modo del sensor en 'poke' con intervalo de 1 segundo.",
    "C. Añadir más servidores web a Cloud Composer.",
    "D. Eliminar el DAG."
  ]}
  correctAnswer="A"
  explanation="El modo `mode='reschedule'` en un sensor de Airflow libera el slot del worker mientras espera y vuelve a programar la tarea solo cuando vence el intervalo, permitiendo que otras tareas se ejecuten sin bloqueos."
  distractors={{
    B: "El modo 'poke' acapara continuamente los slots de los workers, agotando la capacidad disponible.",
    C: "Los servidores web gestionan la interfaz gráfica; no ejecutan tareas ni liberan slots de workers.",
    D: "Eliminar el DAG borra el proceso de negocio."
  }}
/>

<Quiz
  id="m2-q44-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una organización necesita garantizar que las consultas críticas de reporting financiero en BigQuery nunca se vean afectadas por la contención de slots provocada por analistas de marketing. ¿Cómo debe aislarse la capacidad de cómputo?"
  options={[
    "A. Crear Reservas de BigQuery (BigQuery Reservations), asignando grupos dedicados de slots a proyectos específicos.",
    "B. Conceder a los analistas de marketing el rol roles/bigquery.admin.",
    "C. Ejecutar todas las consultas con Legacy SQL.",
    "D. Convertir tablas a formato CSV."
  ]}
  correctAnswer="A"
  explanation="BigQuery Reservations permite distribuir los slots en grupos dedicados e independientes por proyecto o carga de trabajo, evitando que consultas ad-hoc perjudiquen a procesos críticos."
  distractors={{
    B: "Conceder roles de administrador empeora la contención de recursos y vulnera la seguridad.",
    C: "Legacy SQL carece de optimizaciones modernas y no aísla slots de cómputo.",
    D: "El formato CSV ralentiza las consultas y multiplica el costo por escaneo de bytes."
  }}
/>

<Quiz
  id="m2-q45-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="¿Qué vista administrativa de BigQuery expone métricas de bytes facturados, duración de ejecución y consumo de slots para todos los trabajos ejecutados en un proyecto?"
  options={[
    "A. `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT",
    "B. Logs del agente de Cloud Logging",
    "C. Comprobaciones de disponibilidad de Cloud Monitoring",
    "D. Plantillas de etiquetas de Data Catalog"
  ]}
  correctAnswer="A"
  explanation="La vista `INFORMATION_SCHEMA.JOBS_BY_PROJECT` en BigQuery expone metadatos detallados de todos los trabajos ejecutados, incluyendo `total_bytes_billed`, usuario, duración y código de error mediante SQL."
  distractors={{
    B: "Cloud Logging contiene registros de auditoría pero no permite un análisis relacional sencillo con SQL.",
    C: "Cloud Monitoring comprueba la disponibilidad de servicios web, no el rendimiento de consultas SQL.",
    D: "Las etiquetas de Data Catalog almacenan metadatos de negocio, no métricas de ejecución de consultas."
  }}
/>

<Quiz
  id="m2-q46-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una base de datos MySQL en Cloud SQL sufre la caída de la zona 'us-central1-a'. La base de datos está configurada con Alta Disponibilidad (HA). ¿Cuál es el comportamiento de conmutación esperado?"
  options={[
    "A. Cloud SQL conmuta automáticamente a la réplica en espera en 'us-central1-b' en 60 a 120 segundos sin pérdida de datos (RPO = 0).",
    "B. Se produce una pérdida total de información.",
    "C. Los administradores deben restaurar la base de datos a mano desde una cinta de backup.",
    "D. La aplicación debe cambiar la dirección IP de conexión manualmente."
  ]}
  correctAnswer="A"
  explanation="La Alta Disponibilidad de Cloud SQL replica síncronamente los bloques de disco en una zona secundaria. Si la zona primaria cae, la conmutación se completa en 60–120 segundos ($RPO = 0$) manteniendo la misma dirección IP."
  distractors={{
    B: "La replicación síncrona previene la pérdida de datos ante caídas de zona.",
    C: "La conmutación es automatizada y no requiere intervención humana ni restauraciones.",
    D: "Ambas instancias comparten el mismo endpoint de red; la aplicación no requiere cambios de configuración."
  }}
/>

<Quiz
  id="m2-q47-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="¿Por qué se considera una mala práctica ejecutar consultas pesadas a bases de datos externas como código de nivel superior (top-level code) en un archivo DAG de Apache Airflow?"
  options={[
    "A. El scheduler de Airflow analiza continuamente los archivos DAG cada pocos segundos, ejecutando el código en cada ciclo y saturando los sistemas externos.",
    "B. El archivo DAG se borrará automáticamente de Cloud Storage.",
    "C. Los workers de Cloud Composer se degradarán a Airflow 1.",
    "D. Las tareas de Airflow se ejecutarán 10 veces más rápido."
  ]}
  correctAnswer="A"
  explanation="El scheduler de Airflow analiza continuamente los archivos DAG (por defecto cada 30 segundos). Cualquier código de nivel superior fuera de funciones u operadores se ejecuta en cada ciclo, provocando saturación de conexiones y lentitud generalizada."
  distractors={{
    B: "El código de nivel superior no provoca la eliminación del archivo.",
    C: "Composer no modifica versiones de software basándose en el código del DAG.",
    D: "El código de nivel superior degrada gravemente el rendimiento del sistema en vez de acelerarlo."
  }}
/>

<Quiz
  id="m2-q48-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="¿Cómo se factura el uso de Table Snapshots en BigQuery?"
  options={[
    "A. Solo se paga por los bloques de datos modificados o eliminados en la tabla base tras tomar la instantánea (almacenamiento delta sin copia).",
    "B. BigQuery factura el tamaño completo de la tabla duplicada de inmediato.",
    "C. Las instantáneas son gratuitas de forma indefinida sin importar su tamaño.",
    "D. Las instantáneas se facturan como costo de cómputo de slots."
  ]}
  correctAnswer="A"
  explanation="Las instantáneas de tabla en BigQuery aprovechan el almacenamiento referencial sin copia. Inicialmente no ocupan espacio adicional; solo se cobran las filas delta modificadas o eliminadas en la tabla original a partir de la creación del snapshot."
  distractors={{
    B: "Las instantáneas de tabla no duplican físicamente los datos al crearse.",
    C: "Las instantáneas generan costo de almacenamiento en cuanto los datos de la tabla base divergen.",
    D: "Los snapshots representan almacenamiento de datos, no consumo de slots de procesamiento."
  }}
/>

<Quiz
  id="m2-q49-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Un ingeniero observa que el retardo de la marca de agua (watermark lag) en un pipeline de Dataflow aumenta rápidamente, pero el uso de CPU de los workers está por debajo del 15%. ¿Cuál es la causa más probable?"
  options={[
    "A. El pipeline sufre un cuello de botella por llamadas síncronas a un servicio externo lento o una distribución desigual de claves (key skew) que satura un solo hilo.",
    "B. La capacidad de CPU de los workers está agotada.",
    "C. Cloud Pub/Sub ha descartado todos los mensajes.",
    "D. El motor de streaming está corriendo en modo batch."
  ]}
  correctAnswer="A"
  explanation="Un uso bajo de CPU junto con un aumento constante del retraso es el síntoma clásico de bloqueo por operaciones externas síncronas lentas (llamadas a APIs) o acumulación de datos en una sola clave donde un hilo se satura mientras los demás workers esperan desocupados."
  distractors={{
    B: "Un uso de CPU inferior al 15% descarta la saturación del procesador.",
    C: "Si Pub/Sub perdiera mensajes, el retardo caería a cero en vez de aumentar.",
    D: "El retardo de la marca de agua es una métrica exclusiva del modo streaming."
  }}
/>

<Quiz
  id="m2-q50-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una corporación prevé multiplicar por 10 su tráfico habitual durante el lanzamiento de un nuevo producto. ¿Qué medida proactiva debe tomar el equipo para prevenir fallos en Google Cloud?"
  options={[
    "A. Solicitar aumentos proactivos de cuotas de vCPUs de Compute Engine (para workers de Dataflow), rendimiento de Pub/Sub y reservas de slots de BigQuery con antelación al evento.",
    "B. Desactivar las políticas de alerta de Cloud Monitoring para ahorrar CPU.",
    "C. Desactivar el cifrado en Cloud KMS.",
    "D. Migrar todos los pipelines a Cloud Functions."
  ]}
  correctAnswer="A"
  explanation="Google Cloud impone cuotas por defecto en recursos regionales de cómputo, rendimiento de Pub/Sub y slots de BigQuery. Solicitar aumentos de cuota con semanas de antelación previene fallos por saturación durante picos predecibles de demanda."
  distractors={{
    B: "Desactivar alertas elimina la visibilidad en el momento más crítico para el negocio.",
    C: "Desactivar el cifrado viola normativas legales y no incrementa las cuotas del sistema.",
    D: "Cloud Functions no está diseñado para sustituir pipelines distribuidos de streaming a escala de petabytes."
  }}
/>
