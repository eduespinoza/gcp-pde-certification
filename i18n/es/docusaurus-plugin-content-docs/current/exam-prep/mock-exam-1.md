---
id: mock-exam-1
title: "Examen de Práctica Completo PDE 1: Diagnóstico de Temario"
sidebar_label: "📝 Examen de Práctica 1 (50 Qs)"
---

# Examen de Práctica Completo PDE 1: Diagnóstico de Temario

Bienvenido al **Examen de Práctica 1**. Este examen contiene **50 preguntas basadas en escenarios técnicos reales**, estructuradas con la misma ponderación y nivel de dificultad que el examen oficial Google Cloud Professional Data Engineer.

### Distribución por Dominios:
- **Dominio 1**: Diseño de Sistemas de Procesamiento de Datos (Preguntas 1–11, ~22%)
- **Dominio 2**: Ingestión y Procesamiento de Datos (Preguntas 12–24, ~25%)
- **Dominio 3**: Almacenamiento de Datos (Preguntas 25–34, ~20%)
- **Dominio 4**: Preparación y Uso de Datos para Análisis (Preguntas 35–41, ~15%)
- **Dominio 5**: Mantenimiento y Automatización de Cargas (Preguntas 42–50, ~18%)

---

## 🏛️ Dominio 1: Diseño de Sistemas de Procesamiento de Datos (Qs 1–11)

<Quiz
  id="m1-q1-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un proveedor de datos sanitarios almacena secuencias genómicas en Cloud Storage. Las leyes europeas de privacidad exigen que los datos de pacientes de la UE permanezcan estrictamente dentro de las fronteras físicas de la UE. Investigadores en EE. UU. necesitan ejecutar consultas analíticas en BigQuery para proyectar conteos agregados sin mover secuencias crudas. ¿Qué arquitectura garantiza la residencia de datos permitiendo las consultas?"
  options={[
    "A. Almacenar los archivos genómicos en un bucket multirregional 'eu' de GCS. Aplicar la política de organización 'constraints/gcp.resourceLocations' con 'in:eu-locations'. Conceder a los investigadores de EE. UU. acceso para consultar directamente el dataset en la UE.",
    "B. Configurar un trabajo diario con Storage Transfer Service para copiar registros de la UE a un dataset de BigQuery en us-central1 con enmascaramiento de columnas.",
    "C. Exportar los archivos genómicos a un servidor FTP local y dar acceso a los analistas de EE. UU. mediante Cloud VPN.",
    "D. Conceder a los investigadores de EE. UU. el rol primitivo 'Owner' sobre el proyecto que aloja los buckets en la UE."
  ]}
  correctAnswer="A"
  explanation="La restricción de política organizacional 'constraints/gcp.resourceLocations' limita la creación de recursos a las ubicaciones físicas de la UE. Al consultar el dataset directamente en la UE, el procesamiento de cómputo ocurre en Europa y únicamente se transmiten los resultados agregados finales, evitando que los datos sin procesar salgan del territorio."
  distractors={{
    B: "Replicar los datos genómicos a us-central1 traslada físicamente la información fuera de la UE, violando la soberanía de datos europea.",
    C: "La transferencia por FTP a un sitio externo introduce silos de seguridad y vulnera las garantías de gobernanza en la nube.",
    D: "El rol Owner vulnera el principio de privilegio mínimo y permite a los investigadores descargar los archivos genómicos originales."
  }}
/>

<Quiz
  id="m1-q2-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una empresa está diseñando un lago de datos corporativo en Cloud Storage. El CISO exige que todos los pipelines utilicen claves de cifrado gestionadas por el cliente (CMEK) mediante Cloud KMS. El equipo de seguridad debe poder suspender de inmediato el acceso a todos los datos si se detecta una credencial comprometida. ¿Cómo debe configurarse Cloud KMS?"
  options={[
    "A. Usar el cifrado predeterminado gestionado por Google y abrir un ticket de soporte para revocar las claves.",
    "B. Configurar claves suministradas por el cliente (CSEK) y almacenar los archivos de claves en un repositorio público de GitHub.",
    "C. Crear una CryptoKey regional en Cloud KMS en la misma región que el bucket de almacenamiento, asignar la CMEK al bucket y deshabilitar la versión de la CryptoKey en Cloud KMS ante una alerta.",
    "D. Utilizar Cloud HSM para generar claves simétricas e incrustar las claves en base64 en el código fuente del pipeline."
  ]}
  correctAnswer="C"
  explanation="CMEK permite a los clientes gestionar el ciclo de vida de sus claves en Cloud KMS. Deshabilitar la versión primaria de la CryptoKey en Cloud KMS impide de inmediato que Cloud Storage y BigQuery descifren los bloques de datos, cortando el acceso en segundos sin destruir la información."
  distractors={{
    A: "Las claves predeterminadas gestionadas por Google no permiten la revocación manual por parte del cliente.",
    B: "Almacenar claves en GitHub es una vulnerabilidad crítica de seguridad, y CSEK exige pasar la clave en cada llamada API.",
    D: "Incrustar claves criptográficas en el código viola las mejores prácticas de seguridad e impide la rotación automática."
  }}
/>

<Quiz
  id="m1-q3-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una aplicación de pagos recibe números de tarjeta de crédito (PAN) de 16 dígitos. Los auditores exigen que los PAN nunca se almacenen en texto claro en BigQuery, pero los modelos analíticos deben poder cruzar compras de un mismo cliente en varias tablas a lo largo del tiempo. ¿Qué técnica de desidentificación debe implementarse?"
  options={[
    "A. Enmascaramiento de caracteres sustituyendo dígitos con 'X' (p. ej., 4111-XXXX-XXXX-1234).",
    "B. Tokenización cripto-determinista con Cloud DLP utilizando cifrado con preservación de formato (FPE).",
    "C. Truncamiento irreversible conservando únicamente los primeros 6 dígitos.",
    "D. Hashing estándar MD5 sin sal."
  ]}
  correctAnswer="B"
  explanation="La tokenización cripto-determinista en Cloud DLP genera un seudónimo consistente para cada número de tarjeta mediante una clave criptográfica. El mismo PAN produce siempre el mismo token resultante, permitiendo a los analistas ejecutar JOINs entre tablas sin revelar el número de tarjeta real."
  distractors={{
    A: "Enmascarar los dígitos intermedios destruye la singularidad de la tarjeta, impidiendo realizar JOINs entre tablas.",
    C: "El truncamiento descarta la identidad del usuario, imposibilitando el análisis por cliente.",
    D: "MD5 sin sal está roto criptográficamente y es vulnerable a ataques de tablas arcoíris."
  }}
/>

<Quiz
  id="m1-q4-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Una empresa retail ejecuta un pipeline diario de ETL que extrae pedidos desde Cloud SQL, los transforma con Dataproc y los carga en BigQuery. Una mañana, una caída temporal de la base de datos provoca que el pipeline se reintente automáticamente. Los paneles de control muestran ingresos duplicados para esa fecha. ¿Cómo debe modificarse el pipeline para lograr idempotencia?"
  options={[
    "A. Configurar el paso de carga en BigQuery con la disposición de escritura WRITE_TRUNCATE en la partición diaria, o usar una sentencia SQL MERGE.",
    "B. Aumentar la memoria de los nodos workers de Dataproc.",
    "C. Cambiar la disposición de escritura de BigQuery a WRITE_EMPTY.",
    "D. Configurar Cloud Composer para que nunca reintente tareas fallidas."
  ]}
  correctAnswer="A"
  explanation="La idempotencia garantiza que ejecutar un proceso varias veces produzca el mismo resultado que ejecutarlo una sola vez. Utilizar WRITE_TRUNCATE sobre la partición diaria (o una sentencia MERGE) sobrescribe limpiamente los registros existentes en un reintento, evitando duplicados."
  distractors={{
    B: "La memoria de los workers no influye en la lógica de duplicación de inserciones en la base de datos.",
    C: "WRITE_EMPTY provoca que los trabajos reintentados fallen si la tabla ya tiene datos, deteniendo el flujo.",
    D: "Deshabilitar reintentos impide la recuperación automática ante errores de red transitorios."
  }}
/>

<Quiz
  id="m1-q5-es"
  domain="Dominio 1: Flexibilidad y Portabilidad"
  question="Una entidad financiera desea crear un pipeline de transformación SQL automatizado dentro de BigQuery utilizando flujos de trabajo declarativos basados en código abierto, control de versiones, dependencias automáticas y pruebas de calidad de datos. ¿Qué servicio cumple esto sin gestionar infraestructura de cómputo?"
  options={[
    "A. Cloud Data Fusion",
    "B. Dataform",
    "C. Dataproc Metastore",
    "D. Compute Engine con cron"
  ]}
  correctAnswer="B"
  explanation="Dataform es el servicio totalmente administrado de Google Cloud para desarrollar, versionar, probar y programar transformaciones SQL declarativas en BigQuery mediante SQLX, dependencias con ref() y aserciones de calidad integradas."
  distractors={{
    A: "Cloud Data Fusion es una herramienta visual basada en CDAP que aprovisiona clusters de Dataproc, añadiendo complejidad de infraestructura.",
    C: "Dataproc Metastore es un catálogo de Apache Hive, no un orquestador de transformaciones SQL.",
    D: "Las máquinas Compute Engine requieren gestión manual del sistema operativo, parches y scripts cron."
  }}
/>

<Quiz
  id="m1-q6-es"
  domain="Dominio 1: Migración de Datos"
  question="Una aseguradora debe migrar 140 TB de imágenes escaneadas de siniestros desde un almacenamiento NAS local hacia Cloud Storage en un plazo máximo de 10 días. El enlace de internet disponible tiene 40 Mbps de ancho de banda de salida. ¿Qué método de migración cumple con el plazo?"
  options={[
    "A. Transfer Appliance",
    "B. Ejecutar 'gcloud storage cp -m' a través de la conexión a internet.",
    "C. Configurar Storage Transfer Service con agentes locales sobre Cloud HA VPN.",
    "D. Exportar los datos a cintas y enviarlas a un tercero no verificado."
  ]}
  correctAnswer="A"
  explanation="Transferir 140 TB sobre una línea de 40 Mbps requiere matemáticamente unos 324 días (`(140 * 10^12 * 8) / (40 * 10^6) segundos`). El Transfer Appliance de Google Cloud es un dispositivo físico de alta capacidad que permite la copia a velocidad de red local (10 GbE) y el envío físico a Google, completando la carga en días."
  distractors={{
    B: "A 40 Mbps, la transferencia por red tardaría casi un año, incumpliendo el límite de 10 días.",
    C: "Cloud HA VPN sigue estando limitada por el cuello de botella físico de 40 Mbps del enlace.",
    D: "Enviar cintas no verificadas vulnera normativas de seguridad y no ofrece carga automatizada a GCS."
  }}
/>

<Quiz
  id="m1-q7-es"
  domain="Dominio 1: Migración de Datos"
  question="Una empresa de logística necesita replicar de forma continua las mutaciones transaccionales (inserciones, actualizaciones y eliminaciones) desde una base de datos PostgreSQL local hacia BigQuery en tiempo real, con mínima latencia y sin tiempo de inactividad. El rendimiento de la base de datos de producción no debe verse afectado por consultas masivas de sondeo. ¿Qué servicio debe utilizarse?"
  options={[
    "A. BigQuery Data Transfer Service (DTS)",
    "B. Datastream",
    "C. Cloud Storage Transfer Service",
    "D. Exportación diaria a CSV mediante pg_dump"
  ]}
  correctAnswer="B"
  explanation="Datastream es un servicio serverless de captura de datos modificados (CDC) que lee continuamente los registros de escritura previa (WAL) de PostgreSQL sin ejecutar consultas SQL sobre las tablas de producción, replicando cambios a BigQuery con latencia de segundos."
  distractors={{
    A: "BigQuery DTS está diseñado para cargas programadas por lotes (p. ej. desde Teradata, AWS S3 o Google Ads), no para CDC transaccional continuo.",
    C: "Storage Transfer Service migra objetos entre almacenes de archivos, no mutaciones de bases de datos relacionales.",
    D: "pg_dump es un volcado puntual por lotes que genera bloqueos de tablas y no proporciona replicación en tiempo real."
  }}
/>

<Quiz
  id="m1-q8-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un administrador de seguridad desea evitar la filtración de datos de BigQuery y Cloud Storage mediante credenciales comprometidas o empleados malintencionados que intenten copiar información a cuentas externas no autorizadas a través de internet público. ¿Qué funcionalidad de red de Google Cloud debe implementarse?"
  options={[
    "A. Cloud NAT",
    "B. VPC Service Controls (VPC-SC)",
    "C. Identity-Aware Proxy (IAP)",
    "D. Cloud Armor"
  ]}
  correctAnswer="B"
  explanation="VPC Service Controls establece un perímetro de seguridad alrededor de los recursos de Google Cloud (BigQuery, GCS). Aunque un atacante posea credenciales válidas de administrador IAM, cualquier solicitud que intente transferir datos fuera del perímetro hacia proyectos no autorizados o internet es bloqueada."
  distractors={{
    A: "Cloud NAT proporciona salida a internet a máquinas virtuales privadas; no evita la filtración de datos de las APIs.",
    C: "IAP controla el acceso contextual de usuarios a aplicaciones web y SSH, no perímetros de almacenamiento.",
    D: "Cloud Armor protege balanceadores HTTP frente a ataques DDoS y ataques web, no perímetros de APIs de datos."
  }}
/>

<Quiz
  id="m1-q9-es"
  domain="Dominio 1: Fiabilidad y Fidelidad"
  question="Un libro mayor financiero requiere una base de datos operativa que garantice transacciones ACID estrictamente serializables en múltiples regiones continentales, ofrezca replicación síncrona con un SLA del 99.999% y no sufra interrupciones ante la caída de una región. ¿Cuál es la base de datos recomendada en Google Cloud?"
  options={[
    "A. Cloud Spanner (Configuración Multirregional)",
    "B. Cloud SQL para PostgreSQL con Alta Disponibilidad",
    "C. Cloud Bigtable",
    "D. Cloud Firestore en modo Datastore"
  ]}
  correctAnswer="A"
  explanation="Cloud Spanner es la base de datos relacional distribuida globalmente de Google Cloud. Utiliza relojes atómicos TrueTime y consenso Paxos para ofrecer consistencia externa multirregional, transacciones ACID síncronas y un SLA de disponibilidad del 99.999%."
  distractors={{
    B: "Cloud SQL HA es regional (no multirregional síncrono) y su conmutación por error requiere entre 60 y 120 segundos.",
    C: "Bigtable es una base NoSQL orientada a columnas con atomicidad solo a nivel de fila individual; no ofrece transacciones ACID relacionales multirregistro.",
    D: "Firestore no ofrece analítica relacional multirregional ni consenso transaccional continental del 99.999%."
  }}
/>

<Quiz
  id="m1-q10-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una directiva de cumplimiento exige que únicamente los miembros del equipo de Recursos Humanos puedan consultar la columna 'annual_salary' en la tabla 'employees' de BigQuery, mientras que el resto de empleados que consulten la tabla vean un valor nulo o enmascarado. ¿Qué mecanismo de seguridad de BigQuery satisface este requisito?"
  options={[
    "A. Crear una tabla física independiente para los salarios y copiar los datos a diario.",
    "B. Etiquetas de directiva (Policy Tags) con control de acceso granular y enmascaramiento dinámico de datos (Dynamic Data Masking).",
    "C. Permisos IAM a nivel de tabla asignando 'roles/bigquery.admin'.",
    "D. Exportar la tabla a archivos Parquet cifrados en Cloud Storage."
  ]}
  correctAnswer="B"
  explanation="Las etiquetas de directiva (Policy Tags) integradas con Dataplex permiten la seguridad a nivel de columna en BigQuery. Los usuarios sin el rol Fine-Grained Reader ven valores enmascarados o nulos automáticamente gracias al Dynamic Data Masking."
  distractors={{
    A: "Crear tablas independientes provoca desfase de datos, duplicación de costos y sobrecarga operativa.",
    C: "Los roles IAM a nivel de tabla aplican a la totalidad de los datos y no pueden restringir columnas individuales.",
    D: "Exportar a archivos Parquet omite la seguridad administrada de BigQuery y anula las consultas directas."
  }}
/>

<Quiz
  id="m1-q11-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Una empresa está diseñando una arquitectura de datos en múltiples entornos: desarrollo, staging y producción. ¿Cuál es el enfoque recomendado por Google Cloud para aislar entornos y promover cambios mediante CI/CD?"
  options={[
    "A. Alojar todos los entornos dentro de un único proyecto de GCP usando prefijos en los datasets (p. ej., dev_orders, prod_orders).",
    "B. Utilizar proyectos de Google Cloud independientes para cada entorno (p. ej., corp-data-dev, corp-data-prod), anonimizar los datos sensibles antes de copiarlos a entornos inferiores y automatizar los despliegues con Terraform y Cloud Build.",
    "C. Otorgar permisos de Owner a todos los desarrolladores en producción para que puedan depurar cambios en vivo.",
    "D. Ejecutar los pipelines de producción en las estaciones de trabajo de los desarrolladores."
  ]}
  correctAnswer="B"
  explanation="Separar entornos en proyectos distintos garantiza aislamiento de cuotas, facturación y seguridad. Los datos de producción deben ser anonimizados antes de usarse en entornos inferiores y la infraestructura debe desplegarse mediante pipelines automatizados de CI/CD."
  distractors={{
    A: "Un solo proyecto comparte cuotas, eleva el riesgo de errores humanos y permite que consultas de desarrollo agoten los slots de producción.",
    C: "Otorgar Owner en producción viola el principio de menor privilegio y genera un riesgo normativo crítico.",
    D: "Ejecutar cargas en portátiles carece de alta disponibilidad, seguridad y capacidad de producción."
  }}
/>

---

## 🌊 Dominio 2: Ingestión y Procesamiento de Datos (Qs 12–24)

<Quiz
  id="m1-q12-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una plataforma de videojuegos móviles genera eventos de telemetría enviados a Cloud Pub/Sub. El equipo analítico desea calcular el número de jugadores activos en ventanas móviles de 10 minutos cada 2 minutos. La latencia de la red móvil hace que algunos eventos lleguen hasta 15 minutos tarde. ¿Cómo debe configurarse el pipeline de Dataflow?"
  options={[
    "A. Ventanas fijas (Tumbling) de 10 minutos con disparador en tiempo de procesamiento y 0 tolerancia a retrasos.",
    "B. Ventanas deslizantes (Sliding) de 10 minutos de duración con desplazamiento de 2 minutos, marcas de agua en tiempo de evento y al menos 15 minutos de tolerancia a retrasos (allowed lateness) en modo Acumulación.",
    "C. Ventanas de sesión con brecha de 2 minutos.",
    "D. Ventana global con disparador basado en conteo de 1,000 elementos."
  ]}
  correctAnswer="B"
  explanation="Las ventanas deslizantes de 10 minutos con desplazamiento de 2 minutos satisfacen la métrica móvil requerida. La marca de agua en tiempo de evento con tolerancia >= 15 minutos procesa registros que llegan tarde, y el modo acumulación vuelve a emitir el cálculo actualizado."
  distractors={{
    A: "Las ventanas fijas no se solapan y no permiten cálculos móviles. El tiempo de procesamiento ignora la hora del evento y 0 tolerancia descarta datos demorados.",
    C: "Las ventanas de sesión dependen de la inactividad y no generan métricas periódicas cada 2 minutos.",
    D: "Los disparadores por conteo producen agregados no cronológicos que no sirven para cálculos temporales de 10 minutos."
  }}
/>

<Quiz
  id="m1-q13-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline de streaming en Apache Beam que corre en Dataflow encuentra ocasionalmente registros JSON malformados provenientes de sensores IoT. Actualmente, las excepciones no controladas provocan la caída del worker y reinicios continuos del trabajo. ¿Qué patrón evita caídas y asegura no perder datos?"
  options={[
    "A. Envolver la lógica en un try-catch y descartar silenciosamente los registros malformados.",
    "B. Implementar una Dead Letter Queue (DLQ) mediante TaggedOutput de Beam para desviar elementos inválidos a un topic de Pub/Sub o bucket de GCS para su análisis posterior.",
    "C. Cambiar el pipeline de streaming a procesamiento por lotes (batch).",
    "D. Aumentar el tamaño de CPU de los workers de n2-standard-2 a n2-standard-16."
  ]}
  correctAnswer="B"
  explanation="El patrón Dead Letter Queue (DLQ) aísla mensajes defectuosos. Al emitir los registros inválidos por una salida etiquetada secundaria (TaggedOutput), los datos válidos continúan procesándose sin reiniciar los workers, mientras los erróneos se guardan para su análisis."
  distractors={{
    A: "Descartar datos en silencio provoca pérdida de información y viola los requisitos de auditoría.",
    C: "Cambiar a batch rompe los acuerdos de nivel de servicio en tiempo real y no resuelve los errores de formato.",
    D: "El tamaño de la máquina virtual no tiene relación con las excepciones de análisis sintáctico de JSON."
  }}
/>

<Quiz
  id="m1-q14-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una aplicación de transporte de pasajeros exige procesar en estricto orden FIFO las ubicaciones enviadas por cada conductor individual, pero necesita autoescalado horizontal para millones de conductores. ¿Qué característica de Pub/Sub proporciona esto?"
  options={[
    "A. Dead Letter Topics de Pub/Sub",
    "B. Ordering Keys (Claves de Ordenamiento) de Pub/Sub",
    "C. Snapshot y Seek de Pub/Sub",
    "D. Disparadores de notificación de Cloud Storage"
  ]}
  correctAnswer="B"
  explanation="Las Ordering Keys de Pub/Sub aseguran que los mensajes publicados con la misma clave (p. ej., driver_id) se entreguen a los suscriptores en el orden exacto de recepción, procesando en paralelo los mensajes con claves diferentes."
  distractors={{
    A: "Los Dead Letter Topics retienen mensajes con fallos de entrega; no garantizan orden secuencial.",
    C: "Seek permite retroceder a una marca temporal para reprocesar mensajes, pero no ordena mensajes durante la ingestión.",
    D: "Las notificaciones de GCS informan de eventos en buckets; no son un sistema de colas ordenadas."
  }}
/>

<Quiz
  id="m1-q15-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un pipeline de streaming debe enriquecer millones de eventos de navegación en tiempo real con datos demográficos almacenados en una tabla de dimensiones de cambio lento. ¿Cómo debe modelarse este enriquecimiento en Apache Beam?"
  options={[
    "A. Ejecutar una consulta JDBC síncrona dentro del DoFn para cada evento entrante.",
    "B. Pasar la tabla de dimensiones como un Side Input de Beam en la transformación ParDo.",
    "C. Unir ambos conjuntos escribiendo los datos en archivos de disco local en los workers.",
    "D. Ejecutar un DAG de Airflow cada segundo para reiniciar el pipeline."
  ]}
  correctAnswer="B"
  explanation="Los Side Inputs en Apache Beam permiten a una función ParDo consultar datos auxiliares o de cambio lento junto al flujo principal. Los datos se distribuyen en caché entre los workers, evitando sobrecargar bases de datos externas con millones de consultas individuales."
  distractors={{
    A: "Consultar una base de datos externa para cada evento en streaming genera una latencia inasumible y agota las conexiones del servidor.",
    C: "Los discos locales de los workers son efímeros; los datos se pierden cuando el cluster autoescala.",
    D: "Reiniciar pipelines cada segundo introduce retrasos extremos y desperdicia recursos de cómputo."
  }}
/>

<Quiz
  id="m1-q16-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un equipo necesita ingestar flujos masivos de logs en BigQuery sin transformaciones complejas. El costo debe ser mínimo y la administración de infraestructura nula. ¿Qué enfoque permite la carga directa desde Pub/Sub a BigQuery sin gestionar cómputo?"
  options={[
    "A. Aprovisionar un cluster de Dataproc con 5 nodos corriendo Spark Streaming.",
    "B. Crear una suscripción de tipo BigQuery Subscription directamente sobre el topic de Pub/Sub.",
    "C. Desplegar una VM de Compute Engine con un script de Python ejecutando INSERTs fila a fila.",
    "D. Escribir mensajes en Cloud Logging y exportar los logs a BigQuery."
  ]}
  correctAnswer="B"
  explanation="Las suscripciones de tipo BigQuery en Pub/Sub escriben directamente los mensajes en la tabla de destino sin requerir un pipeline intermedio de Dataflow o máquinas virtuales, reduciendo drásticamente costos y mantenimiento."
  distractors={{
    A: "Un cluster persistente de Dataproc genera costos continuos y requiere mantenimiento de infraestructura.",
    C: "Scripts con sentencias INSERT fila a fila en Python son lentos, no escalan y agotan las cuotas de la API.",
    D: "Enrutar grandes flujos por Cloud Logging es innecesariamente caro y añade sobrecarga de registro."
  }}
/>

<Quiz
  id="m1-q17-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una organización tiene procesos batch de Apache Spark en Scala que procesan terabytes de logs en Cloud Storage. Desean ejecutarlos en Google Cloud sin gestionar clusters ni máquinas virtuales, pagando solo por la duración exacta de cada trabajo. ¿Qué servicio deben elegir?"
  options={[
    "A. Dataproc Serverless para Spark",
    "B. Cloud Dataflow",
    "C. Cluster persistente de Dataproc con 20 workers",
    "D. Compute Engine con Spark standalone"
  ]}
  correctAnswer="A"
  explanation="Dataproc Serverless ejecuta cargas batch de Apache Spark de forma nativa sin que el usuario tenga que dimensionar o administrar clusters, facturando estrictamente los recursos consumidos durante la ejecución."
  distractors={{
    B: "Cloud Dataflow requiere reescribir el código de Spark en el modelo de Apache Beam.",
    C: "Los clusters persistentes generan costos de máquinas virtuales ociosas cuando no se procesan datos.",
    D: "Spark standalone en Compute Engine exige gestionar sistemas operativos, autoescalado y orquestación manual."
  }}
/>

<Quiz
  id="m1-q18-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Al actualizar un pipeline de streaming de Apache Beam en Dataflow para corregir un error en el código de transformación, ¿qué método conserva el estado en vuelo y evita la pérdida de mensajes?"
  options={[
    "A. Cancelar el trabajo actual e iniciar inmediatamente uno nuevo con el mismo nombre.",
    "B. Desplegar el nuevo pipeline utilizando la opción '--update' con un Job Name compatible y los mismos nombres de transformaciones.",
    "C. Eliminar la suscripción de Pub/Sub y crearla de nuevo.",
    "D. Drenar (Drain) el pipeline y perder el estado acumulado."
  ]}
  correctAnswer="A"
  explanation="La opción `--update` en Dataflow permite actualizar el código de un pipeline en ejecución en vivo. Comprueba la compatibilidad del grafo y transfiere los mensajes en tránsito y el estado de las ventanas al nuevo trabajo sin pérdida de información."
  distractors={{
    A: "Cancelar un pipeline detiene la ejecución inmediatamente y descarta los datos buffered no confirmados.",
    C: "Eliminar la suscripción de Pub/Sub destruye todos los mensajes pendientes de procesar.",
    D: "Drenar procesa los mensajes pendientes pero no transfiere el estado intermedio al nuevo trabajo."
  }}
/>

<Quiz
  id="m1-q19-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Qué parámetro de configuración de una suscripción de Pub/Sub define el tiempo máximo que tiene un suscriptor para confirmar (ACK) un mensaje antes de que se intente su reenvío?"
  options={[
    "A. Acknowledgment deadline (Plazo límite de confirmación)",
    "B. Message retention duration (Duración de retención de mensajes)",
    "C. Dead letter queue maximum delivery attempts",
    "D. Push endpoint timeout"
  ]}
  correctAnswer="A"
  explanation="El plazo límite de confirmación (configurable de 10 a 600 segundos) indica el tiempo que tiene un consumidor para procesar y confirmar un mensaje antes de que Pub/Sub asuma un fallo y lo reenvíe."
  distractors={{
    B: "La duración de retención de mensajes determina cuánto tiempo se guardan los mensajes no confirmados antes de expirar.",
    C: "El límite de intentos de entrega controla cuándo se desvía un mensaje a un topic de mensajes fallidos.",
    D: "El timeout de endpoints push solo aplica a suscripciones push sobre HTTP."
  }}
/>

<Quiz
  id="m1-q20-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Un ingeniero observa que un trabajo de streaming en Dataflow no logra procesar el volumen de eventos entrantes de Pub/Sub durante picos de ventas y el retardo del sistema (system lag) se incrementa. ¿Cuál es el primer paso de diagnóstico según las mejores prácticas de Google Cloud?"
  options={[
    "A. Revisar el uso de CPU de los workers y examinar las etapas del grafo en la consola de Dataflow para identificar cuellos de botella o transformaciones lentas.",
    "B. Eliminar el topic de Pub/Sub y crear uno nuevo.",
    "C. Apagar manualmente la mitad de las máquinas virtuales de los workers.",
    "D. Reducir el tamaño de la ventana de 5 minutos a 5 segundos."
  ]}
  correctAnswer="A"
  explanation="Revisar las métricas de Dataflow (system lag, uso de CPU y rendimiento por etapa) permite identificar qué paso específico del pipeline genera contención (p. ej., llamadas a APIs externas lentas, claves concentradas o falta de capacidad)."
  distractors={{
    B: "Eliminar el topic destruye información transaccional de negocio.",
    C: "Apagar workers reduce la capacidad disponible, agravando el retraso del procesamiento.",
    D: "Reducir la ventana a 5 segundos incrementa exponencialmente los metadatos y escrituras sin resolver el problema de cómputo."
  }}
/>

<Quiz
  id="m1-q21-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="Una empresa tiene miles de scripts heredados en Apache Hadoop MapReduce y Hive. La dirección desea migrarlos a Google Cloud con el menor esfuerzo de desarrollo y sin reescribir código. ¿Qué servicio debe utilizarse?"
  options={[
    "A. Cloud Dataproc",
    "B. Cloud Dataflow",
    "C. BigQuery Dataform",
    "D. Cloud Spanner"
  ]}
  correctAnswer="A"
  explanation="Cloud Dataproc ofrece entornos gestionados de Hadoop, Spark y Hive, permitiendo una migración directa mediante lift-and-shift de scripts existentes con mínimas o nulas modificaciones de código."
  distractors={{
    B: "Dataflow utiliza Apache Beam y exige reescribir por completo el código de MapReduce y Hive.",
    C: "Dataform gestiona pipelines SQL en BigQuery y no ejecuta archivos JAR de Hadoop.",
    D: "Cloud Spanner es una base de datos relacional operativa, no un entorno de procesamiento distribuido para Hadoop."
  }}
/>

<Quiz
  id="m1-q22-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Cuál es la diferencia fundamental entre Pub/Sub Estándar y Pub/Sub Lite?"
  options={[
    "A. Pub/Sub Lite está replicado globalmente en 3 continentes; Estándar es zonal.",
    "B. Pub/Sub Estándar es serverless con escalado dinámico automático y disponibilidad regional; Pub/Sub Lite ofrece menor costo reservando capacidad zonal fija de almacenamiento y particiones.",
    "C. Pub/Sub Estándar solo admite procesamiento por lotes; Pub/Sub Lite admite streaming.",
    "D. Pub/Sub Lite retiene mensajes un máximo de 10 minutos."
  ]}
  correctAnswer="B"
  explanation="Pub/Sub Estándar escala de manera totalmente elástica y automática a nivel regional. Pub/Sub Lite ofrece hasta un 80% de ahorro para flujos con volumen predecible donde el equipo preaprovisiona la capacidad de almacenamiento y rendimiento por partición zonal."
  distractors={{
    A: "Pub/Sub Estándar es regional o multirregional; Pub/Sub Lite es zonal o regional.",
    C: "Ambos servicios están diseñados para flujos de datos en tiempo real (streaming).",
    D: "Pub/Sub Lite admite hasta 30 días de retención de mensajes."
  }}
/>

<Quiz
  id="m1-q23-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="En Apache Beam, ¿cuál es la mejor práctica para agregar datos agrupados por una clave que presenta una distribución muy asimétrica (key skew), evitando desbordar la memoria de un solo worker?"
  options={[
    "A. Usar Combine.PerKey con una función asociativa y conmutativa, o aplicar salado de claves (key salting) antes de agrupar.",
    "B. Usar GroupByKey e iterar sobre todos los elementos en un único worker.",
    "C. Cambiar las máquinas de los workers a instancias micro.",
    "D. Almacenar todos los datos en una lista estática en memoria."
  ]}
  correctAnswer="A"
  explanation="Combine.PerKey con funciones asociativas y conmutativas permite que los workers agreguen datos localmente antes del shuffle de red. El salado de claves (añadir prefijos aleatorios) dispersa las claves con exceso de volumen entre múltiples workers."
  distractors={{
    B: "GroupByKey traslada todos los valores de una clave al mismo worker, provocando errores de memoria por exceso de datos.",
    C: "Las instancias micro disponen de muy poca RAM y fallan de inmediato ante volúmenes altos.",
    D: "Las listas estáticas en memoria no se comparten entre workers y provocan fugas de memoria."
  }}
/>

<Quiz
  id="m1-q24-es"
  domain="Dominio 2: Ingestión y Procesamiento"
  question="¿Qué diseño de pipeline garantiza procesamiento exactamente-una-vez (exactly-once) de extremo a extremo al escribir desde Cloud Dataflow hacia BigQuery?"
  options={[
    "A. BigQueryIO con WRITE_APPEND e identificadores únicos de registros, o utilizando BigQuery Storage Write API en modo EXACTLY_ONCE.",
    "B. Scripts en Python con consultas INSERT individuales sin identificador de transacción.",
    "C. Escrituras a archivos CSV en Cloud Storage sin deduplicación.",
    "D. Deshabilitar los puntos de control (checkpointing) en Dataflow."
  ]}
  correctAnswer="A"
  explanation="Dataflow incorpora deduplicación en las etapas de shuffle y se integra con la Storage Write API de BigQuery en modo EXACTLY_ONCE, asegurando que las retransmisiones de red no produzcan registros duplicados en las tablas."
  distractors={{
    B: "Las consultas INSERT individuales duplican registros fácilmente ante reintentos de red.",
    C: "Escribir archivos CSV sin deduplicación produce duplicados ante fallos transitorios.",
    D: "Deshabilitar los checkpoints anula la tolerancia a fallos del motor distribuido."
  }}
/>

---

## 🗄️ Dominio 3: Almacenamiento de Datos (Qs 25–34)

<Quiz
  id="m1-q25-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una plataforma de subastas de publicidad online (AdTech) procesa 300,000 solicitudes de puja por segundo. Cada solicitud requiere consultar segmentos de usuario mediante Cookie ID con un SLA estricto de latencia de lectura inferior a 10 milisegundos. ¿Qué servicio de almacenamiento de Google Cloud satisface este requisito a gran escala?"
  options={[
    "A. Cloud Bigtable",
    "B. Cloud Storage (GCS)",
    "C. BigQuery",
    "D. Cloud SQL"
  ]}
  correctAnswer="A"
  explanation="Cloud Bigtable es la base de datos NoSQL de columnas anchas diseñada específicamente para soportar cargas masivas de lectura y escritura (cientos de miles de QPS) con latencias de respuesta menores a 10 ms."
  distractors={{
    B: "Cloud Storage ofrece tiempos de acceso de 50 a 100 ms y no es una base de datos de consulta en tiempo real.",
    C: "BigQuery es un almacén analítico con tiempos de respuesta de segundos; no puede atender 300,000 QPS punto a punto.",
    D: "Cloud SQL es relacional mononodo y no puede procesar 300,000 QPS sin complejas particiones manuales."
  }}
/>

<Quiz
  id="m1-q26-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una tienda de comercio electrónico tiene una tabla de pedidos de 10 TB en BigQuery. Las consultas filtran frecuentemente por 'order_date' y agrupan por 'store_id' y 'customer_id'. ¿Cómo debe diseñarse la tabla para optimizar el rendimiento y reducir los costos de consulta?"
  options={[
    "A. Particionar por order_date y hacer clustering por store_id y customer_id.",
    "B. Hacer clustering por order_date y particionar por customer_id.",
    "C. Dejar la tabla sin particionar y ejecutar consultas con prioridad BATCH.",
    "D. Exportar la información a archivos CSV en Cloud Storage y crear una tabla externa."
  ]}
  correctAnswer="A"
  explanation="Particionar por order_date elimina la lectura de particiones de fechas que no entran en el filtro, reduciendo los bytes leídos. El clustering por store_id y customer_id ordena los datos físicamente dentro de cada partición, acelerando agrupaciones y filtrados."
  distractors={{
    B: "BigQuery no admite particionar por cadenas de texto arbitrarias de alta cardinalidad como customer_id (solo admite tiempo o enteros hasta 10,000).",
    C: "Las tablas sin particionar escanean todos los datos en cada consulta, multiplicando los costos.",
    D: "Las tablas externas sobre CSV son lentas y no aprovechan el formato columnar ni los índices de clustering."
  }}
/>

<Quiz
  id="m1-q27-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un ingeniero júnior ejecuta por error 'DROP TABLE production.customer_records'. El ingeniero de datos principal necesita restaurar la tabla tal como existía hace 3 horas sin pérdida de información. ¿Cuál es el método de recuperación más rápido y económico?"
  options={[
    "A. Abrir un ticket urgente con el soporte técnico de Google Cloud solicitando restauración de cintas.",
    "B. Restaurar la tabla utilizando BigQuery Time Travel mediante 'CREATE OR REPLACE TABLE production.customer_records AS SELECT * FROM `production.customer_records` FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 3 HOUR)'.",
    "C. Reprocesar todas las transacciones manualmente desde los archivos de logs.",
    "D. Volver a importar copias de seguridad desde Glacier."
  ]}
  correctAnswer="B"
  explanation="BigQuery conserva automáticamente el historial de cambios de las tablas durante 7 días mediante Time Travel. La cláusula 'FOR SYSTEM_TIME AS OF' permite consultar y restaurar tablas eliminadas de inmediato sin costos de transferencia."
  distractors={{
    A: "Google Cloud no realiza restauraciones manuales desde cintas para tablas de BigQuery; se debe utilizar Time Travel.",
    C: "Reconstruir datos mediante logs manuales es costoso, complejo y puede tardar días.",
    D: "Descargar datos de archivos externos toma mucho tiempo y genera costos innecesarios de red."
  }}
/>

<Quiz
  id="m1-q28-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una corporación desea implementar una arquitectura Data Mesh descentralizada en Google Cloud sobre cientos de datasets en Cloud Storage y BigQuery en múltiples proyectos, con descubrimiento automático de esquemas, catálogo de metadatos y gobierno unificado. ¿Qué servicio deben utilizar?"
  options={[
    "A. Dataplex",
    "B. Cloud Composer",
    "C. Cloud Armor",
    "D. Compute Engine con Apache Atlas"
  ]}
  correctAnswer="A"
  explanation="Dataplex es la plataforma inteligente para arquitecturas Data Mesh en Google Cloud. Organiza lógicamente los datos en lagos y zonas a través de múltiples proyectos sin mover archivos, automatizando el catálogo y la gobernanza de calidad."
  distractors={{
    B: "Cloud Composer es un orquestador de flujos de trabajo (Airflow), no un catálogo ni tejido de gobernanza.",
    C: "Cloud Armor es un servicio de seguridad perimetral de red contra ataques web.",
    D: "Administrar Apache Atlas en Compute Engine añade una elevada sobrecarga de mantenimiento de servidores."
  }}
/>

<Quiz
  id="m1-q29-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="¿Cuál es el límite máximo de particiones admitidas en una única tabla particionada de BigQuery?"
  options={[
    "A. 1,000",
    "B. 4,000",
    "C. 10,000",
    "D. Ilimitado"
  ]}
  correctAnswer="C"
  explanation="BigQuery establece un límite estricto de 10,000 particiones por tabla. Con particionamiento diario, esto equivale a más de 27 años de datos."
  distractors={{
    A: "1,000 es un valor muy inferior al límite real.",
    B: "4,000 no es el límite oficial; el valor correcto es 10,000.",
    D: "No es ilimitado; se impone este límite para garantizar el rendimiento de los metadatos."
  }}
/>

<Quiz
  id="m1-q30-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un equipo de ingeniería de datos desea consultar archivos en formato Parquet en Cloud Storage aplicando control de acceso a nivel de columna y fila directamente desde BigQuery sin duplicar los archivos. ¿Qué funcionalidad proporciona esto?"
  options={[
    "A. Tablas BigLake (BigLake tables)",
    "B. Tablas externas estándar CSV",
    "C. Consultas federadas a Cloud SQL",
    "D. Cloud Functions"
  ]}
  correctAnswer="A"
  explanation="BigLake extiende el control de acceso, la seguridad por columna y fila y el enmascaramiento dinámico de BigQuery a almacenes de objetos como Cloud Storage sobre formatos abiertos (Parquet, ORC, Iceberg) sin duplicar datos."
  distractors={{
    B: "Las tablas externas estándar no soportan seguridad granular a nivel de columna o fila ni almacenamiento en caché.",
    C: "Las consultas federadas a Cloud SQL acceden a motores relacionales, no a lagos de datos Parquet.",
    D: "Cloud Functions es un servicio de ejecución de código sin servidor, no un motor de analítica SQL."
  }}
/>

<Quiz
  id="m1-q31-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una empresa almacena 50 TB de logs de auditoría en Cloud Storage. Por motivos de cumplimiento, los logs deben consultarse en menos de 5 segundos los primeros 30 días. Entre el día 31 y 365 se consultan rara vez pero deben seguir disponibles en segundos. Tras 1 año, se consultan menos de una vez cada década pero deben guardarse por 7 años. ¿Qué ciclo de vida minimiza los costos?"
  options={[
    "A. Standard → Nearline a los 30 días → Coldline a los 90 días → Archive a los 365 días.",
    "B. Mantener todo en clase Standard durante 7 años.",
    "C. Mover los datos directamente a Archive el día 1.",
    "D. Eliminar todos los objetos tras 30 días."
  ]}
  correctAnswer="A"
  explanation="El ciclo de vida de objetos (Lifecycle Management) traslada automáticamente los archivos a clases más económicas según su antigüedad: Standard → Nearline → Coldline → Archive, reduciendo significativamente los costos."
  distractors={{
    B: "La clase Standard es la más cara para almacenamiento pasivo a largo plazo.",
    C: "La clase Archive cobra penalizaciones por eliminación o lectura temprana antes de 365 días, lo que encarece el primer mes.",
    D: "Eliminar objetos incumple la obligación legal de conservar los registros durante 7 años."
  }}
/>

<Quiz
  id="m1-q32-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="¿Cuántas columnas como máximo se pueden indicar para clustering en una tabla de BigQuery?"
  options={[
    "A. 1",
    "B. 4",
    "C. 16",
    "D. 32"
  ]}
  correctAnswer="B"
  explanation="BigQuery permite indicar hasta 4 columnas en la cláusula CLUSTER BY. El orden en que se declaran determina el orden jerárquico de clasificación de los bloques de almacenamiento."
  distractors={{
    A: "BigQuery admite hasta 4 columnas de clustering, no solo 1.",
    C: "16 sobrepasa el límite permitido.",
    D: "32 sobrepasa el límite permitido."
  }}
/>

<Quiz
  id="m1-q33-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una aplicación necesita una capa de memoria caché delante de Cloud SQL que ofrezca latencias de lectura sub-milisegundo para sesiones de usuario con conmutación por error automática entre zonas. ¿Qué servicio totalmente administrado de Google Cloud debe elegirse?"
  options={[
    "A. Cloud Memorystore para Redis (Nivel Standard HA)",
    "B. Cloud Bigtable",
    "C. Cloud Spanner",
    "D. Disco Local SSD en Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Cloud Memorystore para Redis ofrece memoria caché en RAM con tiempos de respuesta inferiores al milisegundo. El nivel Standard crea automáticamente una réplica en otra zona y conmuta en caso de fallo en ~30 segundos."
  distractors={{
    B: "Cloud Bigtable ofrece latencias de sub-10ms, que son superiores al acceso en memoria RAM sub-milisegundo.",
    C: "Cloud Spanner es una base de datos relacional transaccional, no una memoria caché en memoria.",
    D: "Los discos Local SSD son efímeros y pierden los datos cuando la máquina virtual se apaga o falla."
  }}
/>

<Quiz
  id="m1-q34-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Al diseñar un esquema de Cloud Bigtable para series temporales de IoT, ¿por qué se considera una mala práctica (anti-pattern) utilizar marcas de tiempo secuenciales como prefijo de la clave de fila?"
  options={[
    "A. Provoca puntos calientes (hotspotting), concentrando todas las escrituras en un solo servidor de tablet mientras el resto del cluster permanece desocupado.",
    "B. Bigtable no puede ordenar cadenas de texto que representen fechas.",
    "C. Supera el límite de longitud de clave de fila de Bigtable.",
    "D. Impide almacenar más de 1 GB de información en el cluster."
  ]}
  correctAnswer="A"
  explanation="Bigtable ordena las filas lexicográficamente. Si las claves inician con marcas de tiempo continuas, todas las operaciones de escritura del mismo momento se dirigen al mismo servidor de tablet, saturándolo y desaprovechando los demás nodos."
  distractors={{
    B: "Bigtable ordena cadenas de texto lexicográficamente sin ningún problema.",
    C: "Una marca de tiempo mide pocos caracteres y está muy por debajo del límite de 4 KB por clave.",
    D: "El diseño de la clave no restringe el espacio total de almacenamiento del cluster."
  }}
/>

---

## 📈 Dominio 4: Preparación y Uso de Datos para Análisis (Qs 35–41)

<Quiz
  id="m1-q35-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un panel ejecutivo en Looker Studio conectado a BigQuery tarda entre 4 y 6 segundos en cargar durante las mañanas debido a contención de slots. Los datos de origen se actualizan solo una vez al día a medianoche. ¿Qué solución acelera el panel a tiempos sub-segundo con mínimo costo y sin modificar código?"
  options={[
    "A. BigQuery BI Engine",
    "B. Aprovisionar un cluster de Dataproc con 50 nodos",
    "C. Exportar las tablas a Cloud SQL",
    "D. Ejecutar las consultas con prioridad BATCH"
  ]}
  correctAnswer="A"
  explanation="BigQuery BI Engine es un servicio de almacenamiento en memoria integrado que almacena en RAM las columnas más consultadas, acelerando los paneles de Looker Studio a tiempos sub-segundo sin alterar consultas ni esquemas."
  distractors={{
    B: "Un cluster de Dataproc encarece innecesariamente la infraestructura y no actúa como caché transparente de BigQuery.",
    C: "Cloud SQL no está diseñado para analítica masiva y añade retrasos de sincronización.",
    D: "La prioridad BATCH encola las consultas y las ejecuta cuando hay recursos libres, empeorando el tiempo de respuesta del panel."
  }}
/>

<Quiz
  id="m1-q36-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un equipo de analistas SQL necesita entrenar un modelo de clasificación binaria para predecir cancelaciones de clientes (churn) a partir de tablas en BigQuery. El equipo no tiene experiencia en Python ni en librerías de ML. ¿Cómo deben entrenar y evaluar el modelo?"
  options={[
    "A. Entrenar el modelo en BigQuery usando 'CREATE OR REPLACE MODEL ... OPTIONS(model_type=\\'BOOSTED_TREE_CLASSIFIER\\')' y evaluar con 'ML.EVALUATE()'.",
    "B. Exportar las tablas a Cloud Storage y entrenar una red neuronal con PyTorch en Compute Engine.",
    "C. Reescribir los datos usando Spark MLlib en Dataproc.",
    "D. Usar Cloud Data Fusion para calcular a mano los pesos de los árboles."
  ]}
  correctAnswer="A"
  explanation="BigQuery ML (BQML) permite a los analistas entrenar, evaluar y poner en producción modelos de aprendizaje automático directamente en SQL sin mover datos ni gestionar servidores."
  distractors={{
    B: "PyTorch exige experiencia en Python y administración de contenedores que el equipo no posee.",
    C: "Spark MLlib requiere desarrollo en Scala o Python y gestión de clusters de Dataproc.",
    D: "Data Fusion es una herramienta de integración visual de datos, no un motor de entrenamiento de machine learning."
  }}
/>

<Quiz
  id="m1-q37-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un equipo analítico necesita precalcular agregaciones frecuentes sobre una tabla de 50 TB en BigQuery. Las consultas de los usuarios deben redirigirse automáticamente a los resultados precalculados y el sistema debe actualizarse de forma incremental conforme llegan nuevos datos. ¿Qué deben crear?"
  options={[
    "A. Una vista materializada de BigQuery (Materialized View)",
    "B. Una vista lógica SQL estándar",
    "C. Una tabla externa sobre Cloud Storage",
    "D. Una consulta programada que sobrescriba una tabla física"
  ]}
  correctAnswer="A"
  explanation="Las vistas materializadas de BigQuery almacenan agregaciones precalculadas, realizan reescritura automática de consultas (smart query rewrite) para aprovecharlas de forma transparente y se actualizan incrementalmente ante nuevos datos."
  distractors={{
    B: "Las vistas estándar son meras consultas lógicas que leen los datos sin precalcular nada en cada ejecución.",
    C: "Las tablas externas no ofrecen almacenamiento precalculado ni reescritura inteligente de consultas.",
    D: "Las consultas programadas no reescriben consultas existentes de forma transparente y pueden generar desactualización de datos."
  }}
/>

<Quiz
  id="m1-q38-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Una plataforma de streaming multimedia almacena subtítulos de películas en Cloud Storage. El equipo desea generar embeddings semánticos de 768 dimensiones y ejecutar búsquedas por aproximación vectorial directamente dentro de BigQuery. ¿Qué combinación de funciones permite lograr esto?"
  options={[
    "A. ML.GENERATE_EMBEDDING() y VECTOR_SEARCH()",
    "B. ML.PREDICT() y el operador LIKE de SQL",
    "C. BQ.EMBED() y BQ.SCAN()",
    "D. Cloud Translation API y BigQuery GIS"
  ]}
  correctAnswer="A"
  explanation="BigQuery ML permite generar vectores de texto mediante 'ML.GENERATE_EMBEDDING()' conectado a modelos de Vertex AI, y buscar similitudes semánticas en milisegundos mediante la función 'VECTOR_SEARCH()' optimizada con índices vectoriales."
  distractors={{
    B: "El operador LIKE busca coincidencias exactas de texto, no similitudes semánticas vectoriales.",
    C: "BQ.EMBED() y BQ.SCAN() son funciones ficticias que no existen en BigQuery.",
    D: "Translation API traduce idiomas y GIS analiza datos geográficos; ninguno realiza búsqueda vectorial."
  }}
/>

<Quiz
  id="m1-q39-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Una empresa de investigación de mercados desea compartir conjuntos de datos de sentimiento de clientes con 200 empresas externas. Requisitos: (1) Las empresas deben consultar los datos con SQL en BigQuery; (2) Los datos deben ser de copia única sin duplicar almacenamiento; (3) Los clientes deben pagar por sus propios recursos de cómputo. ¿Qué servicio cumple esto?"
  options={[
    "A. Analytics Hub",
    "B. URLs firmadas de Cloud Storage",
    "C. Permisos de Owner compartidos a nivel de proyecto",
    "D. Servidor SFTP en Compute Engine"
  ]}
  correctAnswer="A"
  explanation="Analytics Hub permite compartir datos entre organizaciones sin copias físicas. Los suscriptores vinculan los datasets en sus proyectos y ejecutan consultas facturadas a sus propios slots o planes de facturación."
  distractors={{
    B: "Las URLs firmadas descargan archivos que duplican datos y no ofrecen una interfaz SQL administrada.",
    C: "Compartir roles de Owner genera graves vulnerabilidades de seguridad y transfiere el costo de las consultas a la empresa publicadora.",
    D: "SFTP requiere mantenimiento de servidores y genera copias de datos propensas a desactualización."
  }}
/>

<Quiz
  id="m1-q40-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un científico de datos desea construir un modelo de pronóstico de demanda para 1,000 productos diferentes en BigQuery. El modelo debe tener en cuenta días festivos, estacionalidades semanales y cambios de tendencia automáticamente. ¿Qué tipo de modelo de BQML debe utilizar?"
  options={[
    "A. ARIMA_PLUS",
    "B. LINEAR_REG",
    "C. KMEANS",
    "D. MATRIX_FACTORIZATION"
  ]}
  correctAnswer="A"
  explanation="El modelo `ARIMA_PLUS` en BigQuery ML está especialmente optimizado para series temporales múltiples, modelando de manera automática calendarios de festivos, patrones estacionales y tendencias para miles de productos en paralelo."
  distractors={{
    B: "La regresión lineal no descompone ciclos estacionales complejos ni efectos de festivos automáticamente.",
    C: "K-Means es un algoritmo de agrupamiento no supervisado, no de pronóstico cronológico.",
    D: "Matrix Factorization se emplea en sistemas de recomendación, no en predicción de series temporales."
  }}
/>

<Quiz
  id="m1-q41-es"
  domain="Dominio 4: Análisis y Machine Learning"
  question="Un analista ejecuta una consulta no optimizada en BigQuery con un producto cartesiano (cross-join) entre dos tablas grandes sin filtros, consumiendo miles de horas de slot y elevando el costo de facturación. ¿Cómo puede el ingeniero principal evitar costos excesivos de consultas en el equipo?"
  options={[
    "A. Configurar cuotas personalizadas diarias (límite de bytes facturados por día) a nivel de usuario y proyecto, y exigir la bandera '--maximum_bytes_billed' en las herramientas de consulta.",
    "B. Eliminar el dataset de BigQuery.",
    "C. Bloquear las IPs de los analistas en la red.",
    "D. Obligar a ejecutar todas las consultas en Cloud SQL."
  ]}
  correctAnswer="A"
  explanation="Configurar cuotas de bytes facturados por día en la consola de Google Cloud limita el gasto diario máximo. Aplicar la opción `--maximum_bytes_billed` aborta cualquier consulta antes de su ejecución si el optimizador estima que superará el límite fijado."
  distractors={{
    B: "Eliminar datasets detiene la operativa del negocio.",
    C: "Bloquear direcciones IP impide a los analistas realizar su trabajo legítimo.",
    D: "Cloud SQL no tiene capacidad para procesar consultas analíticas de gran volumen."
  }}
/>

---

## 🛠️ Dominio 5: Mantenimiento y Automatización de Cargas (Qs 42–50)

<Quiz
  id="m1-q42-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una compañía ejecuta un proceso diario de ETL en Spark sobre Cloud Dataproc que tarda 1 hora. El cluster permanece completamente ocioso las 23 horas restantes del día. ¿Cómo debe optimizarse la arquitectura para reducir los costos de cómputo hasta un 80%?"
  options={[
    "A. Mantener el cluster encendido las 24 horas con 20 máquinas virtuales estándar.",
    "B. Usar Cloud Composer para crear un cluster efímero de Dataproc con 2 workers primarios estándar y 18 workers secundarios con Spot VMs, ejecutar el trabajo leyendo y escribiendo en Cloud Storage, y destruir el cluster al finalizar.",
    "C. Aprovisionar todas las máquinas, incluido el nodo Master, con Spot VMs.",
    "D. Utilizar discos Local SSD en todos los workers."
  ]}
  correctAnswer="B"
  explanation="Los clusters efímeros eliminan el gasto de 23 horas de inactividad. Los workers secundarios configurados con Spot VMs ofrecen un ahorro de hasta un 60-80%, mientras que los primarios estándar preservan los metadatos de HDFS. Guardar los datos en GCS ('gs://') independiza la información del ciclo de vida del cluster."
  distractors={{
    A: "Un cluster permanente desperdicia 23 horas de costos de cómputo todos los días.",
    C: "El nodo Master NUNCA debe ser una máquina Spot; su revocación provoca el fallo inmediato de todo el cluster.",
    D: "Los discos Local SSD aumentan el costo y no conservan los datos tras borrar el cluster."
  }}
/>

<Quiz
  id="m1-q43-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="En Cloud Composer (Apache Airflow), un sensor de archivos (FileSensor) espera la llegada de archivos de un proveedor en Cloud Storage que suelen demorarse varias horas. Otras tareas programadas se quedan bloqueadas en cola por falta de workers disponibles. ¿Qué ajuste del sensor resuelve esta saturación?"
  options={[
    "A. Configurar el modo del sensor como mode='reschedule' con un poke_interval razonable.",
    "B. Configurar mode='poke' con poke_interval=1 segundo.",
    "C. Añadir más servidores web a Cloud Composer.",
    "D. Desactivar el sensor y ejecutar las tareas sin archivos de entrada."
  ]}
  correctAnswer="A"
  explanation="En modo 'poke', el sensor retiene el slot del worker mientras espera, agotando la concurrencia del cluster. El modo `mode='reschedule'` libera el slot entre comprobaciones y vuelve a encolar la tarea solo cuando vence el intervalo, permitiendo que otras tareas se ejecuten."
  distractors={{
    B: "mode='poke' con intervalo de 1 segundo genera una sobrecarga continua de CPU y acapara los slots de los workers.",
    C: "Los servidores web de Airflow gestionan la interfaz gráfica; no ejecutan tareas ni liberan slots de los workers.",
    D: "Ejecutar pipelines sin archivos de entrada genera datos corruptos o fallos en cascada."
  }}
/>

<Quiz
  id="m1-q44-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="El equipo de ingeniería de datos observa que las consultas críticas de cierre financiero en BigQuery sufren lentitud debido a la competencia de recursos provocada por cientos de consultas exploratorias de analistas de marketing. ¿Qué funcionalidad de BigQuery aísla la capacidad de cómputo para garantizar slots a los procesos críticos?"
  options={[
    "A. Reservas de BigQuery (BigQuery Reservations) con asignación dedicada de slots a proyectos específicos.",
    "B. Otorgar a los analistas de marketing el rol roles/bigquery.admin.",
    "C. Convertir todas las tablas a formato CSV.",
    "D. Ejecutar todas las consultas con el dialecto Legacy SQL."
  ]}
  correctAnswer="A"
  explanation="BigQuery Reservations permite distribuir los slots en grupos aislados (por ejemplo, 800 slots para finanzas y 200 para marketing), evitando que consultas no prioritarias afecten a los procesos de negocio críticos."
  distractors={{
    B: "Otorgar roles de administrador empeora la saturación de recursos y vulnera la seguridad.",
    C: "El formato CSV ralentiza las consultas y multiplica el costo por escaneo de bytes.",
    D: "Legacy SQL carece de optimizaciones modernas y no aísla slots de cómputo."
  }}
/>

<Quiz
  id="m1-q45-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Un ingeniero necesita consultar las 5 consultas más costosas ejecutadas en BigQuery en las últimas 24 horas, incluyendo el usuario, los bytes facturados y la duración. ¿Qué vista administrativa del sistema proporciona estos datos?"
  options={[
    "A. `region-us`.INFORMATION_SCHEMA.JOBS_BY_PROJECT",
    "B. Logs del agente de Cloud Logging",
    "C. Comprobaciones de disponibilidad de Cloud Monitoring",
    "D. Etiquetas del catálogo de Dataplex"
  ]}
  correctAnswer="A"
  explanation="La vista `INFORMATION_SCHEMA.JOBS_BY_PROJECT` (o `JOBS_BY_ORGANIZATION`) en BigQuery expone metadatos detallados de todos los trabajos ejecutados, incluyendo `total_bytes_billed`, usuario, duración y código de error mediante SQL."
  distractors={{
    B: "Cloud Logging contiene registros de auditoría pero no permite un análisis relacional sencillo con SQL.",
    C: "Cloud Monitoring comprueba la disponibilidad de servicios web, no el rendimiento de consultas SQL.",
    D: "Las etiquetas de Dataplex almacenan metadatos de negocio, no el historial de consumo de queries."
  }}
/>

<Quiz
  id="m1-q46-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una base de datos MySQL en Cloud SQL sufre la caída imprevista de la zona 'us-central1-a'. La instancia está configurada con Alta Disponibilidad (HA). ¿Cuál es el comportamiento de recuperación esperado?"
  options={[
    "A. Se produce una pérdida total de información.",
    "B. Cloud SQL conmuta automáticamente a la instancia en espera en 'us-central1-b' en un plazo de 60 a 120 segundos sin pérdida de datos (RPO = 0).",
    "C. El administrador debe restaurar la base de datos a mano desde una cinta de backup.",
    "D. La aplicación debe cambiar la dirección IP de conexión manualmente."
  ]}
  correctAnswer="B"
  explanation="La configuración de Alta Disponibilidad de Cloud SQL replica los bloques de disco de forma síncrona entre zonas. Si la zona primaria falla, la conmutación a la réplica en espera ocurre de forma automática en 60–120 segundos ($RPO = 0$) manteniendo la misma dirección IP."
  distractors={{
    A: "La replicación síncrona de discos previene la pérdida de datos entre zonas.",
    C: "La conmutación es totalmente automatizada y no requiere intervención humana ni restauraciones.",
    D: "Ambas instancias comparten el mismo endpoint de red; la aplicación no requiere cambios de configuración."
  }}
/>

<Quiz
  id="m1-q47-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="En Cloud Composer, un desarrollador incluye una consulta pesada a una base de datos externa como código de nivel superior (top-level code) fuera de los operadores de un archivo DAG. ¿Qué consecuencia operativa provocará esto?"
  options={[
    "A. El programador (scheduler) de Airflow analiza los archivos DAG cada pocos segundos, ejecutando la consulta en cada ciclo de análisis y saturando la base de datos y la CPU del programador.",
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
  id="m1-q48-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Un pipeline financiero genera instantáneas (Table Snapshots) diarias de una tabla en BigQuery para recuperación en un plazo de 30 días. Al equipo le preocupa que el costo de almacenamiento se duplique cada mes. ¿Cómo factura BigQuery los Table Snapshots?"
  options={[
    "A. BigQuery cobra el tamaño completo de la tabla duplicada de inmediato.",
    "B. BigQuery utiliza almacenamiento sin copia (zero-copy); solo se factura por los bloques de datos modificados o eliminados en la tabla base tras tomar la instantánea.",
    "C. Las instantáneas son gratuitas de forma indefinida sin importar su tamaño.",
    "D. Las instantáneas se facturan como costo de cómputo de slots."
  ]}
  correctAnswer="B"
  explanation="Las instantáneas de tabla en BigQuery aprovechan el almacenamiento referencial sin copia. Inicialmente no ocupan espacio adicional; solo se cobran las filas delta modificadas o eliminadas en la tabla original a partir de la creación del snapshot."
  distractors={{
    A: "Las instantáneas de tabla no duplican físicamente los datos al crearse.",
    C: "Las instantáneas generan costo de almacenamiento en cuanto los datos de la tabla base divergen.",
    D: "Los snapshots representan almacenamiento de datos, no consumo de slots de procesamiento."
  }}
/>

<Quiz
  id="m1-q49-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una alarma indica que el uso de CPU de los workers en un trabajo de streaming de Dataflow es inferior al 15%, pero el retardo de la marca de agua (watermark lag) no para de subir. ¿Cuál es la causa arquitectónica más probable?"
  options={[
    "A. La capacidad de CPU de los workers está agotada.",
    "B. El pipeline sufre un cuello de botella por llamadas síncronas a un servicio externo lento o una distribución desigual de claves (key skew) que satura un solo hilo.",
    "C. Cloud Pub/Sub ha descartado todos los mensajes.",
    "D. El motor de streaming está funcionando en modo batch."
  ]}
  correctAnswer="B"
  explanation="Un uso bajo de CPU junto con un aumento constante del retraso es el síntoma clásico de bloqueo por operaciones externas síncronas lentas (llamadas a APIs) o acumulación de datos en una sola clave donde un hilo se satura mientras los demás workers esperan desocupados."
  distractors={{
    A: "Un uso de CPU inferior al 15% descarta la saturación del procesador.",
    C: "Si Pub/Sub perdiera mensajes, el retardo caería a cero en vez de aumentar.",
    D: "El retardo de la marca de agua es una métrica exclusiva del modo streaming."
  }}
/>

<Quiz
  id="m1-q50-es"
  domain="Dominio 5: Operaciones y Fiabilidad"
  question="Una empresa de retail espera multiplicar por 10 su tráfico de datos en Pub/Sub, Dataflow y BigQuery durante una campaña de Black Friday. ¿Qué acción preventiva garantiza que la plataforma escale sin alcanzar límites de servicio?"
  options={[
    "A. Solicitar aumentos proactivos de cuotas de vCPUs de Compute Engine (para workers de Dataflow), rendimiento de publicación en Pub/Sub y reservas de slots de BigQuery con antelación al evento.",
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
