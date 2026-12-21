---
id: security-and-compliance
title: 1.1 Diseño para Seguridad y Cumplimiento
sidebar_label: 1.1 Seguridad y Cumplimiento
---

# 1.1 Diseño para Seguridad y Cumplimiento

La seguridad y el cumplimiento normativo representan una parte sustancial de la Sección 1 del examen. Como Professional Data Engineer, debes saber cómo proteger los datos a lo largo de todo su ciclo de vida —en tránsito, en reposo y durante el procesamiento— mientras cumples con estrictos mandatos de soberanía de datos y privacidad.

---

## 🛡️ Cloud IAM y Gestión de Accesos

Google Cloud Identity & Access Management (IAM) gobierna la autenticación (quién eres) y la autorización (qué puedes hacer).

### El Principio de Mínimo Privilegio
Evita siempre los roles primitivos (`Viewer`, `Editor`, `Owner`) en pipelines de datos en producción. Usa **roles predefinidos** o crea **roles personalizados** con permisos acotados.

### Roles Predefinidos Clave para Cargas de Trabajo de Datos

| Servicio | Roles Comunes en el Examen | Permisos y Uso |
| :--- | :--- | :--- |
| **BigQuery** | `roles/bigquery.dataViewer` | Leer datos y metadatos dentro de datasets y tablas. No puede ejecutar consultas usando recursos del proyecto a menos que se le otorguen derechos de creación de jobs. |
| | `roles/bigquery.dataEditor` | Crear, actualizar y eliminar tablas y datasets. |
| | `roles/bigquery.jobUser` | Ejecutar jobs de consulta, exportación y carga (generando facturación de slots/consultas del proyecto). Se combina frecuentemente con `dataViewer`. |
| | `roles/bigquery.admin` | Acceso administrativo completo a datasets, tablas y reservas. |
| **Cloud Storage** | `roles/storage.objectViewer` | Leer datos y metadatos de objetos. Esencial para pipelines ETL que leen archivos sin procesar. |
| | `roles/storage.objectAdmin` | Crear, eliminar y gestionar objetos (excluyendo permisos a nivel de bucket). |
| | `roles/storage.admin` | Control total sobre buckets y objetos. |
| **Pub/Sub** | `roles/pubsub.publisher` | Publicar mensajes en un topic. |
| | `roles/pubsub.subscriber` | Consumir mensajes de una suscripción y confirmarlos (acknowledge). |
| **Dataflow** | `roles/dataflow.worker` | Asignado a la cuenta de servicio de Compute Engine que ejecuta las VMs worker de Dataflow (necesita acceso a los buckets de staging en GCS y Pub/Sub). |

### Mejores Prácticas para Cuentas de Servicio
- Nunca uses credenciales personales de usuario en pipelines de datos automatizados.
- Crea cuentas de servicio distintas por etapa del pipeline (por ejemplo, `sa-ingestion@project.iam.gserviceaccount.com` vs `sa-analytics@project.iam.gserviceaccount.com`).
- Otorga `roles/iam.serviceAccountUser` únicamente a pipelines de despliegue autorizados o administradores.

```mermaid
flowchart LR
    User[User / App] -->|IAM Auth| SA[Dedicated Service Account]
    SA -->|Least Privilege Role| GCS[Cloud Storage Source]
    SA -->|roles/dataflow.worker| DF[Dataflow Pipeline]
    DF -->|roles/bigquery.dataEditor| BQ[("BigQuery Sink")]
```

---

## 🔐 Cifrado de Datos y Gestión de Claves

De forma predeterminada, Google Cloud cifra todos los datos de los clientes en reposo usando AES-256 sin necesidad de configuración alguna. Sin embargo, los requisitos regulatorios determinan la elección entre tres paradigmas de cifrado:

```mermaid
graph TD
    A[Data Encryption at Rest] --> B[Default Encryption<br/>Google-Managed Keys]
    A --> C[Customer-Managed Keys<br/>CMEK via Cloud KMS]
    A --> D[Customer-Supplied Keys<br/>CSEK client-supplied]

    B --- B1[Zero operational overhead<br/>Google controls keys and rotation]
    C --- C1[Regulated industries: HIPAA, PCI<br/>You control key lifecycle & instant revoke]
    D --- D1[Highest control, highest risk<br/>Key never stored in Google Cloud<br/>Lost key = Unrecoverable data]
```

### Comparación de la Jerarquía de Cifrado

| Característica | Cifrado Administrado por Google | Administrado por el Cliente (CMEK) | Proporcionado por el Cliente (CSEK) |
| :--- | :--- | :--- | :--- |
| **Generación de Claves** | Google Cloud | Cloud KMS (el cliente controla) | On-premises / HSM del Cliente |
| **Almacenamiento de Claves** | Gestión de claves de Google | Google Cloud KMS | Tu propio hardware / disco |
| **Servicios Soportados** | Todos los servicios de GCP | GCS, BigQuery, Bigtable, Pub/Sub, Dataflow, Dataproc, Spanner, etc. | Cloud Storage y discos de Compute Engine únicamente |
| **Rotación de Claves** | Automática (aprox. 90 días) | Programación automatizada configurable o manual | Responsabilidad del cliente |
| **Capacidad de Revocación** | Ninguna | Instantánea: deshabilita la clave en Cloud KMS para cortar el acceso a los datos | Dejar de enviar la clave en las solicitudes de API |
| **Riesgo / Penalización** | Sin riesgo de pérdida | Deshabilitar la clave detiene consultas y jobs inmediatamente | Si se pierde la clave, Google no puede recuperar los datos |

### Jerarquía de Key Ring y CryptoKey en Cloud KMS
- **Key Ring**: Contenedor regional para claves organizacionales. No se puede eliminar.
- **CryptoKey**: El recurso de clave dentro de un Key Ring con versionado.
- **Rotación de Claves**: Puedes establecer un período de rotación automática (por ejemplo, cada 30 días). Los datos nuevos se cifran con la versión más reciente de la clave, mientras que los datos existentes pueden seguir siendo descifrados usando versiones anteriores hasta que se destruyan explícitamente.

---

## 🕵️ Protección de Datos Sensibles (Cloud DLP)

El manejo de Información de Identificación Personal (PII) es obligatorio para el cumplimiento de GDPR, CCPA e HIPAA. El servicio de Protección de Datos Sensibles de Google Cloud (anteriormente Cloud DLP) descubre, clasifica y desidentifica datos sensibles.

### Técnicas Principales de Desidentificación

1. **Enmascaramiento (Masking)**: Reemplaza parcialmente caracteres sensibles (por ejemplo, enmascaramiento de números de tarjeta de crédito: `4111-XXXX-XXXX-1111`).
2. **Hashing Criptográfico / Tokenización (HMAC)**:
   - Convierte texto plano (por ejemplo, un número de Seguro Social) en un hash pseudoaleatorio usando una clave secreta.
   - Preserva la integridad referencial en consultas analíticas y joins sin exponer el identificador original.
3. **Pseudonimización / Tokenización Cripto-Determinística**:
   - Tokenización reversible usando claves criptográficas. Permite la reidentificación autorizada cuando se solicita legalmente.
4. **Agrupación / Generalización (Bucketing)**:
   - Reemplaza valores precisos con rangos numéricos o categóricos (por ejemplo, cambiar Edad `34` a `30-39` o Código Postal `94105` a `941xx`).
5. **Desplazamiento de Fechas (Date Shifting)**:
   - Desplaza marcas de tiempo con un offset aleatorio determinístico por paciente/usuario, preservando los intervalos de duración para investigación médica y previniendo la reidentificación.

```mermaid
flowchart TD
    Raw[Raw Ingestion Stream] --> DLP[Cloud DLP Inspection API]
    DLP -->|Inspect & Detect| Findings{PII Detected?}
    Findings -->|SSN, Credit Cards, Names| DeId[De-identification: Tokenize / Mask]
    Findings -->|Safe Data| Pass[Direct Pass]
    DeId --> BQ[("BigQuery Analytics Layer")]
    Pass --> BQ
```

---

## 🌍 Consideraciones Regionales y Soberanía de Datos

Las leyes de soberanía de datos requieren que ciertos datos nunca abandonen un límite geográfico designado (por ejemplo, que los datos de la UE permanezcan en la Unión Europea).

### Almacenamiento Multi-Región vs. Regional
- **Multi-región (por ejemplo, `us`, `eu`)**: Alta disponibilidad a través de múltiples áreas metropolitanas. Diseñado para data warehouses a gran escala y tolerancia ante desastres.
- **Regional (por ejemplo, `us-central1`, `europe-west3`)**: Garantiza la residencia física de los datos dentro de una sola región, cumpliendo con leyes estrictas de residencia y minimizando la latencia de egreso de red entre el cómputo co-ubicado (Dataflow, Dataproc) y el almacenamiento (GCS, BigQuery).

### Políticas de Organización para Cumplimiento
Usa Políticas de Ubicación de Recursos (`constraints/gcp.resourceLocations`) a nivel de organización o carpeta:
- Impide que los ingenieros aprovisionen buckets de GCS, datasets de BigQuery o instancias de Compute fuera de países o regiones autorizadas.

---

## 🏗️ Arquitectura de Proyectos, Datasets y Tablas para Gobernanza

Una arquitectura empresarial de datos recomendada aísla las responsabilidades entre proyectos de GCP:

```mermaid
graph TD
    subgraph IngestProj ["Data Ingestion Project"]
        PubSub[Pub/Sub]
        DTS[Data Transfer Service]
    end

    subgraph ProcessProj ["Data Processing Project"]
        DF[Dataflow Pipelines]
        DP[Dataproc Clusters]
    end

    subgraph StorageProj ["Data Lake / Storage Project"]
        RawGCS[("GCS Raw Bucket")]
        CuratedGCS[("Curated GCS Bucket")]
    end

    subgraph WarehouseProj ["Data Warehouse Project"]
        BQ_Raw[("BigQuery Staging")]
        BQ_Marts[("BigQuery Data Marts")]
    end

    subgraph AnalyticsProj ["Analytics & Consumption Project"]
        Looker[Looker Studio / BI Engine]
        Analysts[Data Analysts / Data Scientists]
    end

    IngestProj --> ProcessProj
    ProcessProj --> StorageProj
    StorageProj --> WarehouseProj
    WarehouseProj --> AnalyticsProj
```

### Beneficios:
- **Asignación de Costos y Separación de Cuotas**: Los analistas que consumen slots de consulta no agotan las cuotas reservadas para pipelines ELT críticos.
- **VPC Service Controls (VPC-SC)**: Coloca los proyectos de datos sin procesar y de data warehouse dentro de un perímetro de seguridad protegido para prevenir la exfiltración no autorizada de datos a través de internet público.

---

## 🧪 Arquitectura Multi-Entorno: Dev vs. Staging vs. Prod

1. **Proyecto Dedicado por Entorno**:
   - `company-data-dev`, `company-data-stage`, `company-data-prod`.
2. **Sanitización de Datos para Entornos Inferiores**:
   - Nunca copies PII de producción sin enmascarar en entornos de desarrollo o pruebas.
   - Usa Cloud DLP para generar datasets de prueba sintéticamente desidentificados.
3. **Promoción Automatizada vía CI/CD**:
   - Usa Cloud Build o GitHub Actions con Terraform / Dataform para promover schemas, DAGs y binarios de pipelines entre entornos.

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m1-l1-q1-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una empresa de servicios financieros necesita construir un pipeline de detección de fraudes en tiempo real en Google Cloud. El sistema procesa transacciones de tarjetas de crédito ingestadas a través de Cloud Pub/Sub, limpia los datos usando Cloud Dataflow y escribe agregados analíticos en BigQuery. Requisitos regulatorios: (1) Los números PAN de las tarjetas nunca deben aparecer en texto claro en BigQuery; (2) Los equipos de analítica deben poder realizar joins de transacciones por cuenta individual entre múltiples tablas diarias; (3) Las claves de cifrado deben ser administradas por el cliente con rotación automática de 30 días y revocación instantánea. ¿Qué enfoque arquitectónico cumple con todos los requisitos?"
  options={[
    "A. Almacenar el PAN en texto claro, habilitar el cifrado predeterminado de Google en BigQuery y otorgar a los analistas roles/bigquery.dataViewer.",
    "B. Desidentificar el PAN en Dataflow usando Cloud DLP con tokenización cripto-determinista que preserva el formato; almacenar los datasets de BigQuery usando claves gestionadas por el cliente (CMEK) en Cloud KMS con rotación automática de 30 días.",
    "C. Usar claves suministradas por el cliente (CSEK) en BigQuery y aplicar hash SHA-256 sin sal.",
    "D. Enmascarar dígitos con reemplazo de caracteres en Dataflow y usar claves asimétricas de firma en Cloud KMS."
  ]}
  correctAnswer="B"
  explanation="La tokenización cripto-determinista en Cloud DLP reemplaza el PAN sensible con un token sustituto que preserva el formato y la unicidad, permitiendo joins analíticos sin revelar los dígitos reales. CMEK en Cloud KMS permite al cliente rotar claves cada 30 días y revocar el acceso de forma inmediata deshabilitando la clave."
  distractors={{
    A: "El cifrado predeterminado de Google no permite la revocación manual ni la rotación por el cliente, y almacenar el PAN en texto claro viola la norma PCI-DSS.",
    C: "CSEK no es compatible con BigQuery (solo con GCS y discos de Compute Engine), y SHA-256 sin sal es vulnerable a ataques de tablas arcoíris.",
    D: "Las claves asimétricas de firma no se usan para cifrado de almacenamiento, y el enmascaramiento destruye la unicidad necesaria para cruzar tablas."
  }}
/>

<Quiz
  id="m1-l1-q2-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Una entidad médica desea evitar la filtración de datos de datasets de BigQuery con diagnósticos de pacientes. Un empleado con credenciales válidas de cuenta de servicio debe tener bloqueada la capacidad de copiar datos hacia un bucket personal de Cloud Storage o consultar el dataset desde fuera de las redes corporativas. ¿Qué control de seguridad debe implementarse?"
  options={[
    "A. Crear un perímetro de servicio de VPC Service Controls (VPC-SC) que englobe las APIs de BigQuery y Cloud Storage, con niveles de acceso que restrinjan el tráfico a rangos IP corporativos autorizados.",
    "B. Conceder a la cuenta de servicio el rol primitivo de Viewer.",
    "C. Configurar Cloud NAT en todas las subredes de workers.",
    "D. Confiar en los registros de auditoría de exportación de BigQuery."
  ]}
  correctAnswer="A"
  explanation="VPC Service Controls establece un perímetro de seguridad alrededor de los servicios de Google Cloud. Incluso si un usuario o servicio cuenta con permisos válidos de IAM, cualquier intento de transferir datos fuera del perímetro hacia proyectos no autorizados o desde IPs no permitidas es bloqueado estrictamente."
  distractors={{
    B: "El rol Viewer permite leer y copiar datos a proyectos externos si no existe un perímetro VPC-SC.",
    C: "Cloud NAT permite salida a internet para máquinas privadas; no restringe la exfiltración de datos de las APIs.",
    D: "Los registros de auditoría permiten detectar incidentes a posteriori; no previenen activamente la fuga de información."
  }}
/>

<Quiz
  id="m1-l1-q3-es"
  domain="Dominio 1: Seguridad y Cumplimiento"
  question="Un administrador de seguridad debe asegurar que únicamente los analistas de compensación autorizados puedan consultar los salarios reales en la tabla 'employee_payroll' de BigQuery, mientras que los demás analistas vean un valor nulo o enmascarado. ¿Qué funcionalidad proporciona este control por columna sin duplicar tablas?"
  options={[
    "A. Etiquetas de directiva (Policy Tags) de BigQuery con enmascaramiento dinámico (Dynamic Data Masking), concediendo únicamente a los analistas de compensación el rol 'Fine-Grained Reader'.",
    "B. Exportar la columna de salarios a una instancia separada de Cloud SQL.",
    "C. Crear vistas autorizadas con una cláusula fija WHERE 1=0.",
    "D. Conceder a los analistas generales el rol 'roles/bigquery.jobUser' sin acceso al dataset."
  ]}
  correctAnswer="A"
  explanation="Las Policy Tags de BigQuery permiten clasificar columnas y aplicar enmascaramiento dinámico (Default, Hash o Nullify). Los usuarios sin el rol Fine-Grained Reader ven valores enmascarados automáticamente sin alterar la consulta ni duplicar tablas."
  distractors={{
    B: "Mover columnas a Cloud SQL fragmenta la arquitectura, rompe los cruces analíticos y eleva la administración.",
    C: "Una vista con WHERE 1=0 devuelve cero filas en cualquier consulta en vez de enmascarar selectivamente la columna de salarios.",
    D: "Quitar el acceso al dataset impide a los analistas consultar cualquier columna legítima no confidencial."
  }}
/>
