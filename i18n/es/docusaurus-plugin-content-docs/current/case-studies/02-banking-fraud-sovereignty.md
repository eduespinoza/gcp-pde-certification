---
id: banking-fraud-sovereignty
title: "Caso de Estudio 2: Detección de Fraude Bancario y Soberanía Global"
sidebar_label: "2. Fraude Bancario y Soberanía"
---

# Caso de Estudio 2: Detección de Fraude Bancario y Soberanía Global

Las instituciones financieras operan bajo estrictos marcos normativos (PCI-DSS, GDPR, GLBA y Basilea III). Este caso de estudio analiza una arquitectura bancaria global de misión crítica que equilibra el procesamiento transaccional síncrono multirregional con modelos de machine learning antifraude en tiempo real y una estricta soberanía de datos.

---

## 🏢 Escenario Empresarial y Acuerdos de Nivel de Servicio (SLAs)

**Novus Bank** es un banco digital que opera en la Unión Europea y Estados Unidos, gestionando **12 millones de cuentas de clientes**. Procesa solicitudes de autorización de tarjetas de crédito, transferencias entre particulares y retiradas en cajeros las 24 horas del día.

### Requisitos y Restricciones Arquitectónicas Fundamentales:
1. **Consistencia ACID Global y Alta Disponibilidad**: Los saldos de las cuentas y las autorizaciones requieren transacciones estrictamente serializables sin riesgo de doble gasto. El SLA de la base de datos debe garantizar un **99.999% de disponibilidad** con conmutación por error regional transparente e instantánea (`RTO = 0, RPO = 0`).
2. **CDC Operativo sin Sobrecarga**: El análisis de fraude debe recibir las mutaciones transaccionales casi en tiempo real (`< 15 segundos` de retraso) sin ejecutar consultas periódicas de sondeo (`SELECT * WHERE updated_at > ...`) sobre la base de datos operativa OLTP.
3. **Mandatos de Privacidad y Soberanía de Datos**: Las identidades de los clientes europeos y sus Números de Cuenta Primaria (PAN de tarjetas) deben residir físicamente dentro de las fronteras de la UE (`in:eu-locations`). Los 16 dígitos de la tarjeta **nunca** deben aparecer en texto claro en el almacén analítico.
4. **Integridad Referencial para Modelos de Fraude**: Los algoritmos de fraude deben poder unir transacciones de un mismo titular a lo largo de múltiples días y tablas de comercios sin necesidad de descifrar o revelar la tarjeta real.
5. **Gestión de Claves por el Cliente (CMEK)**: El cumplimiento normativo exige que todos los datos almacenados estén cifrados mediante claves controladas y rotadas por el equipo de seguridad del banco cada 30 días, con capacidad de revocación inmediata en caso de emergencia.

---

## 🏗️ Plano de Arquitectura de Extremo a Extremo

```mermaid
graph TD
    subgraph Global_OLTP ["Capa Transaccional Bancaria Global (OLTP)"]
        Spanner["Cloud Spanner (Configuración Multirregional)<br/>Consenso Atómico TrueTime<br/>SLA de Disponibilidad 99.999%"]
    end

    subgraph CDC_Layer ["Capa CDC Serverless"]
        DS[Datastream<br/>Captura de Cambios Basada en Logs<br/>Lee Spanner Change Streams / WAL]
        GCS_Stage[("Bucket Staging en Cloud Storage<br/>Bucket Regional en UE (Cifrado con CMEK)")]
    end

    subgraph Deidentification_Layer ["Protección de Datos Sensibles (Cloud DLP)"]
        DLP[Cloud DLP Inspección y Transformación<br/>Tokenización Cripto-Determinista<br/>En memoria de workers de Dataflow]
    end

    subgraph Analytics_Warehouse ["Lakehouse Analítico (Soberano en UE)"]
        KMS["Cloud KMS: Key Ring `europe-west3`<br/>Autorotación CMEK cada 30 Días"]
        BQ_Raw[("BigQuery Dataset de Entrada<br/>Ubicación: `eu`<br/>Protegido con CMEK")]
        BQ_Marts[("Data Mart de Fraude en BigQuery<br/>ID de Cuenta Tokenizado y Variables Anonimizadas")]
        BQML["Motor BigQuery ML<br/>Modelo: BOOSTED_TREE_CLASSIFIER<br/>Inferencia en la Base de Datos"]
    end

    Spanner -->|Change Streams| DS
    DS -->|Flujo Continuo en Avro| GCS_Stage
    GCS_Stage --> DLP
    DLP -->|Registros tokenizados| BQ_Raw
    KMS -. Cifrado de Claves (CMEK) .-> BQ_Raw
    KMS -. Cifrado de Claves (CMEK) .-> BQ_Marts
    BQ_Raw --> BQ_Marts
    BQ_Marts --> BQML
```

---

## 🧭 Justificación de Decisiones Tecnológicas: ¿Por Qué Estos Servicios?

| Etapa del Pipeline | Tecnología Elegida | Alternativa Rechazada | Justificación Arquitectónica de la Decisión |
| :--- | :--- | :--- | :--- |
| **Base de Datos Operativa OLTP** | **Cloud Spanner (Multirregional)** | Cloud SQL (PostgreSQL HA) / AlloyDB | Cloud SQL HA está limitado a una única región y requiere una conmutación primaria-secundaria que tarda entre 60 y 120 segundos (RTO > 0). Spanner ofrece consenso Paxos multirregional síncrono respaldado por relojes atómicos TrueTime, ofreciendo consistencia externa y 99.999% de SLA sin retraso de conmutación. |
| **Captura de Datos Modificados (CDC)** | **Datastream (CDC basado en Logs)** | Consultas SQL periódicas por lotes | El sondeo por lotes (`WHERE updated_at > NOW() - 5m`) introduce una alta carga de CPU en la base de datos, bloqueos de tablas y no detecta eliminaciones físicas (hard deletes). Datastream lee los flujos de cambios a nivel de motor de almacenamiento sin impacto transaccional. |
| **Tokenización de PII** | **Cloud DLP (Tokenización Cripto-Determinista)** | Hashing SHA-256 Irreversible / Enmascaramiento | El enmascaramiento simple destruye la singularidad del cliente. Un hash SHA-256 sin clave secreta es vulnerable a ataques de tablas arcoíris. La tokenización cripto-determinista genera seudónimos únicos utilizando una clave AES secreta, permitiendo que los modelos de fraude unan registros entre tablas mientras impiden el acceso a los datos originales. |
| **Motor de Machine Learning** | **BigQuery ML (BQML)** | Exportar a contenedor personalizado en Vertex AI | Exportar miles de millones de transacciones bancarias a máquinas de entrenamiento externas genera transferencias innecesarias de datos, costos de red y complejidades de auditoría. BQML entrena modelos de clasificación (`BOOSTED_TREE_CLASSIFIER`) en paralelo aprovechando la arquitectura interna de slots de BigQuery directamente sobre tablas cifradas. |
| **Claves de Cifrado** | **Claves Gestionadas por el Cliente (CMEK)** | Cifrado Predeterminado Gestionado por Google | El cifrado predeterminado rota claves automáticamente, pero el cliente no puede revocar el acceso ni controlar su ciclo de vida. Las normativas PCI-DSS y GDPR exigen la propiedad del cliente sobre la eliminación de claves y el borrado criptográfico inmediato. |

---

## 🔐 Tokenización Criptográfica y Patrones DDL

### 1. Concepto de Desidentificación Cripto-Determinista con Cloud DLP
La tokenización cripto-determinista sustituye el número de tarjeta de 16 dígitos por un token que resulta idéntico cada vez que se introduce el mismo número, siempre que se utilice la misma clave criptográfica de Cloud KMS:

```text
Token = DLP_TOKENIZE(PAN, Clave="projects/novus/locations/eu/keyRings/bank/cryptoKeys/dlp-key")
```

### 2. Creación de Dataset en BigQuery con Cifrado CMEK:
```bash
# Crear dataset de BigQuery con clave gestionada por el cliente (CMEK) en la UE
bq --location=EU mk \
  --dataset \
  --default_kms_key=projects/novus-bank-prod/locations/europe-west3/keyRings/fraud-ring/cryptoKeys/bq-cmek-key \
  novus_bank_prod:fraud_analytics
```

### 3. Modelo de Clasificación de Fraude en BigQuery ML:
```sql
-- Entrenar un modelo Gradient Boosted Tree directamente dentro del dataset protegido con CMEK
CREATE OR REPLACE MODEL `fraud_analytics.transaction_fraud_detector`
TRANSFORM(
  ML.STANDARD_SCALER(transaction_amount) OVER() AS scaled_amount,
  ML.BUCKETIZE(distance_from_home_km, [5, 20, 50, 100, 500]) AS distance_bracket,
  merchant_category_code,
  is_foreign_transaction,
  cardholder_token,
  is_fraud
)
OPTIONS(
  model_type = 'BOOSTED_TREE_CLASSIFIER',
  input_label_cols = ['is_fraud'],
  max_iterations = 30,
  learn_rate = 0.1,
  auto_class_weights = TRUE,
  early_stop = TRUE
) AS
SELECT
  transaction_amount,
  distance_from_home_km,
  merchant_category_code,
  is_foreign_transaction,
  cardholder_token,
  is_fraud
FROM
  `fraud_analytics.curated_training_transactions`
WHERE
  transaction_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 90 DAY);
```

---

## 🎯 Escenarios de Examen del Caso de Estudio

<Quiz
  id="cs2-q1-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="Novus Bank debe cumplir con las regulaciones europeas de soberanía de datos que exigen que los números de tarjeta y transacciones de ciudadanos de la UE residan físicamente dentro de la Unión Europea. Sin embargo, analistas de riesgo situados en Estados Unidos necesitan ejecutar consultas SQL predictivas cruzando datos globales. ¿Cómo debe diseñar la solución el ingeniero de datos principal?"
  options={[
    "A. Crear un trabajo diario automatizado con Storage Transfer Service para copiar las tablas de BigQuery de la UE en un dataset de us-central1, aplicando enmascaramiento dinámico SQL para ocultar los dígitos de las tarjetas.",
    "B. Establecer la política de organización `constraints/gcp.resourceLocations` con el valor `in:eu-locations` para todos los recursos de almacenamiento. Tokenizar los números de tarjeta en la UE mediante Cloud DLP con claves cripto-deterministas antes de cargarlos en el dataset de BigQuery en la UE. Permitir a los analistas autorizados de EE. UU. acceso de solo lectura para consultar el dataset europeo directamente en su ubicación.",
    "C. Exportar todas las transacciones de la UE a un servidor FTP autogestionado en Chicago, permitiendo a los analistas de EE. UU. cargar los datos localmente en Cloud SQL.",
    "D. Almacenar los datos en un dataset multirregional `us` de BigQuery y confiar en el cifrado predeterminado de Google para cumplir con GDPR."
  ]}
  correctAnswer="B"
  explanation="La restricción de política organizacional `constraints/gcp.resourceLocations` configurada en `in:eu-locations` impide físicamente crear recursos fuera de Europa. Tokenizar la tarjeta con Cloud DLP en la UE elimina los datos PII sin perder la integridad de cruce de tablas. Consultar los datos directamente en la UE a través de la red garantiza que los datos en reposo nunca abandonen el territorio europeo, cumpliendo con la soberanía exigida."
  distractors={{
    A: "Replicar las tablas de clientes europeos en un dataset de EE. UU. traslada físicamente los registros fuera de Europa, violando la soberanía de datos sin importar si se aplica enmascaramiento.",
    C: "Mover los registros a un servidor FTP externo en EE. UU. viola directamente la residencia legal de datos y añade vulnerabilidades operativas.",
    D: "Alojar registros de ciudadanos de la UE en una región estadounidense de BigQuery incumple los mandatos de localización geográfica de GDPR."
  }}
/>

<Quiz
  id="cs2-q2-es"
  domain="Dominio 1: Diseño de Sistemas de Procesamiento de Datos"
  question="El equipo de seguridad de Novus Bank exige que, ante un incidente de seguridad grave, el centro de operaciones pueda revocar inmediatamente el acceso a todas las tablas analíticas de fraude en menos de 10 segundos, dejando los datos completamente inaccesibles incluso para usuarios con roles de administrador IAM. ¿Qué estrategia de cifrado satisface este requisito?"
  options={[
    "A. Cifrado predeterminado gestionado por Google en reposo.",
    "B. Claves de cifrado gestionadas por el cliente (CMEK) aprovisionadas en Cloud KMS; deshabilitar la versión de la clave CryptoKey primaria en Cloud KMS al recibir la alerta.",
    "C. Claves de cifrado suministradas por el cliente (CSEK) en el dataset de BigQuery.",
    "D. Ejecutar un comando `DROP DATASET CASCADE` mediante una Cloud Function."
  ]}
  correctAnswer="B"
  explanation="Las claves de cifrado gestionadas por el cliente (CMEK) en Cloud KMS otorgan al cliente la autoridad de revocación inmediata. Deshabilitar la CryptoKey en Cloud KMS suspende de forma inmediata la capacidad de BigQuery para descifrar los bloques de almacenamiento, deteniendo todas las consultas para todos los usuarios y cuentas de servicio. CSEK (Opción C) no es compatible con BigQuery (solo con GCS y discos de Compute Engine). Eliminar el dataset (Opción D) causa una destrucción irreversible de datos sin ofrecer una revocación controlada."
  distractors={{
    A: "El cifrado predeterminado de Google no ofrece un mecanismo de revocación controlable por el cliente; las claves no pueden ser deshabilitadas manualmente por operadores internos.",
    C: "Las claves suministradas por el cliente (CSEK) no están soportadas en BigQuery; BigQuery solo admite cifrado gestionado por Google y CMEK.",
    D: "Eliminar datasets es lento, no contempla los periodos de Time Travel o snapshots y provoca pérdida definitiva de información en lugar de una revocación criptográfica de emergencia."
  }}
/>
