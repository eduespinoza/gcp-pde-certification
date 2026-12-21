---
id: disaster-recovery-and-resilience
title: "5.5 Resiliencia, Failover y Recuperación ante Desastres"
sidebar_label: "5.5 DR, Failover y Snapshots"
---

# 5.5 Resiliencia, Failover y Recuperación ante Desastres

La pérdida de datos, el error humano (eliminaciones accidentales de tablas) y las interrupciones de infraestructura regional deben planificarse con anticipación. Esta lección cubre técnicas de recuperación, modelos de replicación y mecanismos de protección de datos zero-copy.

---

## 🛡️ Defensa contra la Corrupción de Datos: Time Travel y Snapshots de BigQuery

Cuando un ingeniero junior ejecuta accidentalmente `DELETE FROM production.users WHERE 1=1` o ejecuta un job ETL defectuoso que sobrescribe una partición, BigQuery proporciona mecanismos de seguridad integrados.

```mermaid
graph TD
    Table[Production BigQuery Table] --> TT[Time Travel Window: 2 to 7 Days<br/>Query table as it existed at any historical timestamp]
    Table --> Snap[Table Snapshots<br/>Zero-copy read-only or mutable point-in-time backup]
    
    TT --> Restore1[Restore corrupted rows via FOR SYSTEM_TIME AS OF]
    Snap --> Restore2[Instantly clone snapshot back to active table]
```

### 1. Time Travel de BigQuery (`FOR SYSTEM_TIME AS OF`)
BigQuery conserva versiones históricas de los datos de las tablas durante hasta **7 días** (configurable de 2 a 7 días a nivel de dataset):

```sql
-- Querying table state exactly as it existed 4 hours ago
SELECT *
FROM `production.users`
FOR SYSTEM_TIME AS OF TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 4 HOUR);

-- Restoring a deleted table or corrupted partition
CREATE OR REPLACE TABLE `production.users` AS
SELECT *
FROM `production.users`
FOR SYSTEM_TIME AS OF TIMESTAMP '2026-11-08 12:00:00 UTC';
```

### 2. Snapshots de Tablas de BigQuery
- **Almacenamiento Zero-Copy**: Crear un snapshot de tabla no duplica el almacenamiento físico. Solo pagas por el almacenamiento delta cuando las filas cambian o se eliminan en la tabla base.
- **Sintaxis**:
  ```sql
  CREATE SNAPSHOT TABLE `backup_dataset.orders_snapshot_20261108`
  CLONE `production.orders`
  OPTIONS(
    expiration_timestamp = TIMESTAMP '2026-12-08 00:00:00 UTC'
  );
  ```

---

## 🔄 Arquitecturas de Alta Disponibilidad y Failover

```mermaid
graph TD
    subgraph Cloud_SQL_High_Availability_HA ["Cloud SQL High Availability HA"]
        SQL_Primary[Primary Instance: Zone A] -->|Synchronous Persistent Disk Replication| SQL_Standby[Standby Instance: Zone B]
        SQL_Primary -. Automatic Failover 60s .-> SQL_Standby
    end

    subgraph Cloud_Spanner_Multi_Region ["Cloud Spanner Multi-Region"]
        Span1[Region US-East: Leader/Read-Write] <-->|TrueTime + Paxos Consensus Sync| Span2[Region US-Central: Read-Write]
        Span2 <-->|TrueTime + Paxos Consensus Sync| Span3[Region US-West: Read-Write]
    end

    subgraph Cloud_Bigtable_Multi_Cluster ["Cloud Bigtable Multi-Cluster"]
        BTC1[Cluster 1: us-central1-a] <-->|Asynchronous Replication| BTC2[Cluster 2: us-east1-b]
    end
```

### Comparación de Failover:

| Servicio de Almacenamiento | Mecanismo de Replicación | Características de Failover | Perfil RPO / RTO |
| :--- | :--- | :--- | :--- |
| **Cloud SQL HA** | Replicación síncrona de disco persistente a nivel de bloque entre dos zonas de la misma región. | Failover automático en 60–120 segundos. El endpoint de DNS redirige el tráfico de forma transparente. | **RPO = 0** (Cero pérdida de datos entre zonas) / **RTO ≈ 1–2 minutos**. |
| **Cloud Spanner** | Consenso de quórum Paxos multi-región / multi-zona síncrono con relojes atómicos TrueTime. | Failover transparente instantáneo. Si falla una zona o región, el quórum restante continúa atendiendo transacciones. | **RPO = 0** / **RTO = 0** (Disponibilidad instantánea y continua con SLA de 99.999%). |
| **Cloud Bigtable** | Replicación multi-clúster asíncrona entre zonas o regiones. | El enrutamiento Anycast multi-clúster redirige automáticamente el tráfico al clúster saludable. | **RPO ≈ segundos** (lag asíncrono) / **RTO ≈ 0** (desvío instantáneo del tráfico). |
| **Cloud Memorystore (Redis)** | Nivel de Alta Disponibilidad con master y réplicas de lectura entre zonas. | Failover automático a la réplica en ~30 segundos. | Recuperación de caché en memoria. |

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m5-l5-q1"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="A las 10:15 AM, un script ETL corrió accidentalmente con un filtro invertido, truncando y corrompiendo la tabla principal `customer_loyalty` de 50 TB en BigQuery consultada 24/7. El ingeniero debe restaurar la tabla a su estado exacto de las 10:00 AM con mínimo downtime y sin reimportar 50 TB desde backups en GCS. ¿Cuál es la solución más rápida y rentable?"
  options={[
    "A. Abrir un ticket de soporte de Google Cloud y solicitar restauración desde cinta.",
    "B. Restaurar la tabla usando BigQuery Time Travel ejecutando `CREATE OR REPLACE TABLE` con la cláusula `FOR SYSTEM_TIME AS OF TIMESTAMP '2026-11-08 10:00:00 UTC'`.",
    "C. Exportar registros de auditoría de Cloud Logging y reproducir manualmente cada mutación SQL.",
    "D. Eliminar el dataset y redesplegar esquemas vacíos desde Terraform."
  ]}
  correctAnswer="B"
  explanation="BigQuery Time Travel conserva el historial de estado hasta por 7 días (configurable de 2 a 7 días). Ejecutar `CREATE OR REPLACE TABLE` con `FOR SYSTEM_TIME AS OF` usa punteros internos de almacenamiento para restaurar los 50 TB a su estado exacto anterior al incidente en segundos sin costos de red ni re-ingesta desde GCS."
  distractors={{
    A: "Las restauraciones desde cinta son procesos lentos; Time Travel autoservicio tarda segundos.",
    C: "Los logs de auditoría registran metadatos y sentencias SQL, no los bloques de datos previos a la mutación.",
    D: "Terraform recrea esquemas vacíos, perdiendo los 50 TB de historial de lealtad."
  }}
/>

<Quiz
  id="m5-l5-q2"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Una regulación exige conservar una copia inmutable point-in-time de una tabla de producción de 100 TB en BigQuery al final de cada mes durante 12 meses—superando la ventana de 7 días de Time Travel—minimizando los costos por duplicación de almacenamiento. Solo el 2% de las filas cambian cada mes. ¿Qué característica de BigQuery debes automatizar?"
  options={[
    "A. BigQuery Table Snapshots (`CREATE SNAPSHOT TABLE ...`) mensuales con expiración a 365 días.",
    "B. Clones completos `CREATE TABLE ... AS SELECT *` programados mensualmente.",
    "C. Exportar volcados CSV sin comprimir a buckets Cloud Storage Standard.",
    "D. Aumentar la retención de Time Travel a 365 días."
  ]}
  correctAnswer="A"
  explanation="Los BigQuery Table Snapshots almacenan referencias ligeras de solo lectura point-in-time de forma indefinida (más allá del límite de 7 días de Time Travel). Los snapshots solo facturan el almacenamiento de los bytes modificados o eliminados respecto a la tabla base—con un 2% de cambio mensual, solo pagas por el delta en lugar de duplicar 100 TB cada mes."
  distractors={{
    B: "Las copias CTAS completas duplican 100 TB de almacenamiento base cada mes, multiplicando costos 12 veces.",
    C: "Exportar CSV sin comprimir a GCS Standard pierde compresión columnar, genera altos costos y un RTO lento de reimportación.",
    D: "BigQuery Time Travel tiene un límite máximo estricto de 7 días (168 horas) y no puede configurarse a 365 días."
  }}
/>

<Quiz
  id="m5-l5-q3"
  domain="Dominio 5: Operaciones y Confiabilidad"
  question="Un backend de pagos depende de Cloud SQL for PostgreSQL y debe garantizar cero pérdida de datos (RPO = 0) si toda una zona del centro de datos sufre un fallo repentino de energía, con recuperación automática en la misma región en ~60 segundos. ¿Qué topología de Cloud SQL se requiere?"
  options={[
    "A. Instancia Cloud SQL de una sola zona con backups diarios automatizados.",
    "B. Configuración Cloud SQL High Availability (HA) con replicación síncrona de disco persistente entre dos zonas de la misma región.",
    "C. Cloud SQL con una Read Replica asíncrona en otro continente.",
    "D. Almacenar backups binarios de Cloud SQL exclusivamente en Archive storage."
  ]}
  correctAnswer="B"
  explanation="Cloud SQL High Availability (HA) aprovisiona una instancia primaria y un standby síncrono en otra zona de la misma región. Cada escritura se confirma de forma síncrona en los discos persistentes de ambas zonas (garantizando RPO = 0 ante caída zonal) y ejecuta failover automático en ~60–120 segundos."
  distractors={{
    A: "Los backups diarios ocurren cada 24 horas, arriesgando hasta 24h de pérdida de datos (RPO = 24h) y restauración manual lenta.",
    C: "Las Read Replicas usan replicación asíncrona, por lo que transacciones confirmadas recientes pueden perderse en una caída zonal súbita (RPO > 0).",
    D: "Los backups en Archive no proveen failover automático de alta disponibilidad ni RPO = 0."
  }}
/>
