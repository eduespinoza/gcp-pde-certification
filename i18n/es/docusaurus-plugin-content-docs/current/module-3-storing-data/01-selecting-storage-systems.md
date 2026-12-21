---
id: selecting-storage-systems
title: 3.1 Selección de Sistemas de Almacenamiento
sidebar_label: 3.1 Matriz de Selección de Almacenamiento
---

# 3.1 Selección de Sistemas de Almacenamiento

Elegir la tecnología de almacenamiento óptima en Google Cloud es uno de los dominios más evaluados en el examen de Professional Data Engineer. Esta lección te proporciona una matriz de evaluación exhaustiva, una taxonomía de patrones de acceso y estrategias de gestión del ciclo de vida del almacenamiento.

---

## 🗄️ Árbol de Decisión Maestro para Selección de Almacenamiento

```mermaid
graph TD
    Start[Data Storage Selection] --> Structured{Data Format?}
    
    Structured -->|Unstructured: Images, Videos, CSV, Parquet, Backups| GCS[Cloud Storage: GCS]
    
    Structured -->|Key-Value In-Memory Cache: < 1ms latency| Memo[Cloud Memorystore: Redis / Memcached]
    
    Structured -->|Document / Hierarchical JSON / Mobile Offline Sync| FS[Cloud Firestore]
    
    Structured -->|Massive Write Throughput / Low Latency KV / Time Series| BT[Cloud Bigtable]

    Structured -->|Relational OLTP / Strict ACID| Relational{Global Scale or Standard?}
    Relational -->|Global / Multi-region / > 64TB / 99.999% SLA| Spanner[Cloud Spanner]
    Relational -->|Standard RDBMS <= 64TB: MySQL, Postgres, SQL Server| CloudSQL[Cloud SQL / AlloyDB]

    Structured -->|Analytical OLAP / Data Warehouse / Petabyte SQL| BQ[BigQuery / BigLake]
```

---

## 📊 Matriz Comparativa Integral de Almacenamiento

| Servicio de Almacenamiento | Tipo / Paradigma | Latencia | Capacidad Máxima | Consistencia | Disparadores y Palabras Clave Principales del Examen |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BigQuery** | Data Warehouse Columnar Serverless (OLAP) | Segundos a sub-segundos | Ilimitada (Petabytes / Exabytes) | Fuerte | Analítica SQL compleja, agregaciones, data warehousing, BI Engine, BigQuery ML. |
| **Cloud Bigtable** | Almacén NoSQL Wide-column Key-Value | Sub-10ms (1-5ms típico) | Petabytes (escala linealmente por nodo) | Atómica por fila individual; Eventual entre clusters | Alto throughput de escritura (> 100K QPS), series temporales, telemetría IoT, AdTech, tickers financieros. El diseño del row-key es crítico. |
| **Cloud Spanner** | Base de Datos Relacional Distribuida Globalmente (OLTP) | Milisegundos bajos (10-20ms) | Ilimitada (escalamiento horizontal) | **Consistencia Externa** (TrueTime) | Transacciones ACID globales, gestión de inventario entre regiones, SLA de 99.999%, schema relacional a escala masiva. |
| **Cloud SQL** | RDBMS Administrado (MySQL, PostgreSQL, SQL Server) | Milisegundos bajos | 64 TB por instancia | Fuerte | Aplicaciones web relacionales estándar, migración de ERP/CRM legacy, transacciones ACID regionales hasta 64TB. |
| **AlloyDB for PostgreSQL** | PostgreSQL empresarial de alto rendimiento | Milisegundos bajos | Cientos de Terabytes | Fuerte | Cargas de trabajo transaccionales de alto rendimiento, hasta 4x más rápido que PostgreSQL estándar, integración de búsqueda vectorial con IA (`pgvector`). |
| **Cloud Firestore** | Almacén de Documentos NoSQL Serverless | Milisegundos bajos | Escala horizontalmente | Fuerte (documentos) | Aplicaciones móviles, clientes web, perfiles de usuario, carritos de compra, sincronización offline de dispositivos. |
| **Cloud Storage (GCS)** | Almacenamiento de Objetos (No estructurado/Blobs) | Milisegundos a Segundos | Ilimitada | Fuerte read-after-write y metadatos | Staging de archivos sin procesar, almacenamiento de data lake, respaldos, archivos de recuperación ante desastres, activos multimedia. |
| **Cloud Memorystore** | Caché en Memoria Administrada (Redis / Memcached) | **Sub-milisegundo** | Hasta cientos de GBs | En memoria | Estado de sesión, tablas de clasificación de juegos, capa de caché de baja latencia frente a bases de datos relacionales. |

---

## ⏳ Gestión del Ciclo de Vida de los Datos

La gestión de niveles de almacenamiento y la eliminación automática son vitales para el gobierno de costos.

### 1. Clases de Almacenamiento y Reglas de Ciclo de Vida de Cloud Storage (GCS)

```mermaid
graph LR
    Standard[Standard Storage<br/>Frequent Access] -->|30 Days No Access| Nearline[Nearline Storage<br/>Accessed < 1x/month]
    Nearline -->|90 Days No Access| Coldline[Coldline Storage<br/>Accessed < 1x/quarter]
    Coldline -->|365 Days No Access| Archive[Archive Storage<br/>Accessed < 1x/year]
    Archive -->|7 Years| Delete[Permanent Deletion]
```

#### Configuración de Ciclo de Vida de GCS (JSON):
```json
{
  "rule": [
    {
      "action": {"type": "SetStorageClass", "storageClass": "NEARLINE"},
      "condition": {"age": 30, "matchesPrefix": ["logs/"]}
    },
    {
      "action": {"type": "SetStorageClass", "storageClass": "ARCHIVE"},
      "condition": {"age": 90}
    },
    {
      "action": {"type": "Delete"},
      "condition": {"age": 365}
    }
  ]
}
```

### 2. Expiración de Tablas y Particiones en BigQuery
- Establece la **expiración predeterminada de particiones** a nivel de dataset o tabla:
  ```sql
  CREATE TABLE `analytics.audit_events`
  (
    event_id STRING,
    event_timestamp TIMESTAMP
  )
  PARTITION BY DATE(event_timestamp)
  OPTIONS(
    partition_expiration_days = 90
  );
  ```
  Las particiones con más de 90 días de antigüedad se eliminan automáticamente sin incurrir en operaciones de borrado manual.

### 3. Políticas de Recolección de Basura (GC) en Cloud Bigtable
Bigtable mantiene múltiples versiones de los datos de cada celda. Las políticas de GC dictan la eliminación automática:
- **Max Versions**: Retiene solo las últimas $N$ versiones (por ejemplo, conservar los 3 pings GPS más recientes).
- **Max Age (TTL)**: Retiene las celdas solo por una duración específica (por ejemplo, eliminar registros con más de 30 días).
- **Reglas Compuestas**: Unión (`OR`) o Intersección (`AND`) de Edad y Versiones.

---

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m3-l1-q1-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Un fabricante de vehículos autónomos conectados recibe telemetría de 500,000 vehículos cada segundo. Cada coche transmite ubicación GPS, velocidad y diagnósticos. El sistema debe soportar más de 1,500,000 escrituras por segundo con latencia inferior a 10 ms. Los ingenieros consultan periódicamente las últimas 24 horas de datos por número VIN. La arquitectura debe escalar añadiendo nodos conforme crezca la flota. ¿Qué servicio de Google Cloud debe elegirse?"
  options={[
    "A. Cloud Spanner en configuración multirregional.",
    "B. Cloud SQL for PostgreSQL con 10 réplicas de lectura.",
    "C. Cloud Bigtable con una clave de fila optimizada que comience con VIN y marca temporal invertida.",
    "D. Cloud Firestore en modo Datastore."
  ]}
  correctAnswer="C"
  explanation="Cloud Bigtable está diseñado para un rendimiento masivo de escritura (millones de escrituras/segundo), latencias sub-10ms y escalado horizontal a petabytes. Diseñar la clave con VIN y tiempo invertido permite escaneos de rango instantáneos sobre las últimas 24 horas."
  distractors={{
    A: "Cloud Spanner está diseñado para transacciones relacionales ACID multirregionales y su costo por operación de escritura es significativamente mayor.",
    B: "Cloud SQL tiene un único nodo primario de escritura y no puede procesar 1.5 millones de escrituras por segundo.",
    D: "Cloud Firestore está enfocado en sincronización de documentos web y móviles, no en millones de eventos por segundo de telemetría."
  }}
/>

<Quiz
  id="m3-l1-q2-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una corporación almacena 200 TB de documentos de auditoría en Cloud Storage. Reglas de negocio: los documentos se consultan activamente los primeros 30 días, una vez al mes entre el día 31 y 90, una vez al año entre el día 91 y 365, y menos de una vez por década tras el primer año. ¿Qué reglas de ciclo de vida minimizan los costos totales?"
  options={[
    "A. Transición de Standard a Nearline a los 30 días, a Coldline a los 90 días, y a Archive a los 365 días.",
    "B. Mantener todos los objetos en almacenamiento Standard de forma permanente.",
    "C. Escribir directamente en clase Archive el día 1.",
    "D. Eliminar todos los objetos a los 90 días."
  ]}
  correctAnswer="A"
  explanation="La gestión de ciclo de vida traslada los datos a clases más baratas según el patrón de acceso: Standard (activo) → Nearline (mínimo 30 días) → Coldline (mínimo 90 días) → Archive (mínimo 365 días), logrando un ahorro masivo mientras mantiene acceso inmediato."
  distractors={{
    B: "Mantener los datos en Standard genera la factura de almacenamiento más costosa.",
    C: "Archive cobra penalizaciones elevadas por lecturas en los primeros 365 días, encareciendo el primer mes de uso activo.",
    D: "Eliminar objetos incumple las directivas legales de auditoría."
  }}
/>

<Quiz
  id="m3-l1-q3-es"
  domain="Dominio 3: Almacenamiento de Datos"
  question="Una empresa de videojuegos requiere una caché de sesiones para jugadores conectados en línea. El sistema debe responder en menos de un milisegundo en lecturas y escrituras, soportar estructuras complejas (sets, hashes, sorted sets) y ofrecer conmutación automática entre zonas en menos de 30 segundos. ¿Qué servicio debe elegirse?"
  options={[
    "A. Cloud Memorystore para Redis en el nivel de Alta Disponibilidad (Standard).",
    "B. Cloud Bigtable con discos HDD.",
    "C. Cloud Storage Multi-Region.",
    "D. Compute Engine con discos Local SSD adjuntos."
  ]}
  correctAnswer="A"
  explanation="Cloud Memorystore para Redis proporciona una capa de memoria caché en RAM con latencia sub-milisegundo. El nivel Standard crea automáticamente una réplica en otra zona con conmutación en ~30 segundos."
  distractors={{
    B: "Bigtable ofrece tiempos sub-10ms (más lento que RAM sub-milisegundo), y los discos HDD no están pensados para caché de baja latencia.",
    C: "Cloud Storage es un almacén de objetos con tiempos de 50 a 100 ms.",
    D: "Los discos Local SSD son efímeros para una sola máquina virtual y pierden los datos si la VM se reinicia."
  }}
/>
