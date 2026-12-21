---
id: data-sharing-analytics-hub
title: "4.3 Compartición Segura de Datos y Analytics Hub"
sidebar_label: "4.3 Compartición y Analytics Hub"
---

# 4.3 Compartición Segura de Datos y Analytics Hub

Compartir datos entre unidades de negocio corporativas, socios y clientes externos sin crear copias de datos costosas e inseguras es una competencia fundamental en el examen PDE.

---

## 🏛️ Arquitectura de BigQuery Analytics Hub

Históricamente, compartir datos entre organizaciones requería exportar archivos a SFTP o a buckets de GCS, exponiendo a las empresas a filtraciones de seguridad, datos obsoletos y costos masivos de egreso.

**Analytics Hub** permite compartir datos de forma segura, multi-tenant y sin copias (zero-copy) entre organizaciones y proyectos:

```mermaid
graph TD
    subgraph Publisher_Organization ["Publisher Organization"]
        BaseData[("Source BigQuery Datasets")] --> Exchange[Analytics Hub Data Exchange]
        Exchange --> Listing1[Listing: Daily Market Trends]
        Exchange --> Listing2[Listing: Anonymized Demographics]
    end

    subgraph Consumer_Organization_A ["Consumer Organization A"]
        Listing1 -->|Zero-Copy Subscribe| SubscribedDatasetA[("Linked Dataset in Consumer Project")]
        SubscribedDatasetA --> ConsumerQueryA[Consumer Queries: Billed to Consumer Slots!]
    end

    subgraph Consumer_Organization_B ["Consumer Organization B"]
        Listing1 -->|Zero-Copy Subscribe| SubscribedDatasetB[("Linked Dataset in Consumer Project")]
        SubscribedDatasetB --> ConsumerQueryB[Consumer Queries: Billed to Consumer Slots!]
    end
```

### Conceptos Fundamentales de Analytics Hub:
1. **Data Exchange**: Un contenedor seguro para agrupar listings. Puede ser privado (dentro de una organización o con socios invitados) o público (marketplace comercial).
2. **Listing**: Hace referencia a un dataset (o vista) de BigQuery publicado con metadatos, documentación y términos de licencia.
3. **Linked Dataset**: Cuando un suscriptor se suscribe a un listing, se crea un **linked dataset** de solo lectura en su proyecto de BigQuery.
   - **Copia cero de datos**: Los datos no se replican. Las consultas en el proyecto del consumidor leen directamente de los bloques de almacenamiento del publicador.
   - **Frescura en tiempo real**: Cualquier actualización confirmada por el publicador es visible inmediatamente para todos los suscriptores.
   - **Segregación de costos**: **El consumidor paga por los slots de cómputo** usados para consultar el linked dataset. ¡El publicador solo paga por su almacenamiento principal!

---

## 🧼 Clean Rooms Centrados en la Privacidad

En sectores regulados (como publicidad, retail media y salud), varias empresas quieren unir sus datos de first-party (por ejemplo, cruzar impresiones publicitarias con compras en tienda) sin que ninguna empresa revele identidades de clientes sin procesar ni PII.

```mermaid
flowchart LR
    subgraph Clean_Room_Environment ["Clean Room Environment"]
        PartyA[("Merchant First-Party Data")] --> CleanRoom[Analytics Hub Clean Room]
        PartyB[("Publisher First-Party Data")] --> CleanRoom
        CleanRoom --> Analysis[Privacy-Protected Join Query]
    end
    Analysis --> Output[Aggregated Output Only: e.g. Co-occurrence > 100]
    Output -. No raw identifiers leaked .-> Analysts[Analysts]
```

### Controles de Clean Rooms en BigQuery:
- **Reglas de análisis**: Los publicadores adjuntan reglas que restringen qué consultas se pueden ejecutar (por ejemplo, prohibir `SELECT *`, exigir umbrales mínimos de agregación como `COUNT() >= 50` para prevenir ataques de privacidad diferencial).
- **Protecciones de columnas**: Ciertas columnas solo se pueden usar en cláusulas `JOIN` y no pueden aparecer en la proyección `SELECT` de salida.

---

## 👁️ Vistas Autorizadas y Datasets Autorizados

Cuando compartes porciones específicas de datos dentro de la misma organización sin otorgar permisos directos a las tablas:

```mermaid
graph LR
    User[Analyst User] -->|Query Permission| AuthView[Authorized View / Dataset]
    AuthView -->|Delegated Access| SourceTable[("Restricted Source Table with PII")]
    User -. NO DIRECT ACCESS .-> SourceTable
```

- **Vista Autorizada**: Te permite compartir resultados de consultas (con filtros de filas, agregaciones o exclusiones de columnas) con usuarios específicos sin darles acceso a las tablas subyacentes.
- **Dataset Autorizado**: Autoriza un dataset completo que contiene múltiples vistas para consultar un dataset de origen, simplificando la gestión de permisos para grandes suites de informes.

---

## 🎯 Puntos de Control: Escenarios de Práctica para el Examen

<Quiz
  id="m4-l3-q1"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Una agencia de investigación de mercados agrega tendencias de tarjetas de crédito y quiere dar a 50 empresas clientes acceso en tiempo real a benchmarks diarios. Ingeniería exige que: 1) Se comparta sin copiar ni exportar petabytes diariamente, 2) Los clientes vean actualizaciones inmediatamente al publicarse, y 3) Cada empresa cliente pague el costo de cómputo de sus consultas. ¿Qué característica de BigQuery debe implementarse?"
  options={[
    "A. Crear un pipeline de Dataflow escribiendo CSV diarios en un bucket público de Cloud Storage.",
    "B. Otorgar roles/bigquery.dataViewer al Google Group de cada cliente directamente sobre el dataset interno de la agencia.",
    "C. Publicar los datasets en un Analytics Hub Data Exchange y hacer que los clientes se suscriban creando linked datasets en sus propios proyectos de Google Cloud.",
    "D. Escribir un script en Python para ejecutar EXPORT DATA hacia el proyecto individual de cada cliente a medianoche."
  ]}
  correctAnswer="C"
  explanation="Analytics Hub permite a los publicadores compartir datasets mediante Data Exchanges. Los suscriptores crean linked datasets de solo lectura en sus propios proyectos accediendo a datos vivos mediante referencia zero-copy (frescura en tiempo real sin duplicación), y todo el cómputo de consulta se factura al proyecto del suscriptor."
  distractors={{
    A: "Escribir CSV en un bucket público crea riesgos de seguridad/cumplimiento, retrasa la frescura y duplica almacenamiento.",
    B: "El acceso IAM directo sobre un dataset interno arriesga agotar las cuotas de slots de la agencia y mezcla el aislamiento publicador-suscriptor.",
    D: "Los pipelines nocturnos EXPORT DATA duplican petabytes de almacenamiento, pierden tiempo real y añaden fragilidad operativa."
  }}
/>

<Quiz
  id="m4-l3-q2"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Dos farmacéuticas competidoras desean colaborar en BigQuery para medir coincidencias en ensayos clínicos. Ninguna puede ejecutar SELECT * sobre la tabla cruda de pacientes del socio ni inspeccionar cohortes con menos de 50 individuos (evitando re-identificación). ¿Qué capacidad de Analytics Hub aplica estas salvaguardas nativamente?"
  options={[
    "A. Authorized Views sin restricciones de agregación.",
    "B. Analytics Hub Data Clean Rooms con Privacidad Diferencial / Umbrales de Agregación (COUNT >= 50) y columnas restringidas solo para JOIN.",
    "C. Exportar ambas tablas a Google Sheets y ocultar columnas.",
    "D. Otorgar roles/bigquery.dataOwner a ambas empresas en un bucket compartido de GCS."
  ]}
  correctAnswer="B"
  explanation="Analytics Hub Data Clean Rooms permite a partes que no confían mutuamente analizar datasets compartidos aplicando reglas definidas por el publicador: prohibir volcados SELECT * a nivel de fila, restringir columnas ID sensibles solo para JOIN y exigir umbrales mínimos de agregación (COUNT(*) >= 50) o privacidad diferencial."
  distractors={{
    A: "Las Authorized Views estándar no inspeccionan dinámicamente el árbol de consultas del suscriptor para bloquear cohortes por debajo del umbral en joins multi-parte.",
    C: "Exportar datos clínicos a Sheets viola el cumplimiento, expone registros crudos y falla a escala de warehouse.",
    D: "El acceso dataOwner en GCS permite leer los objetos crudos sin enmascarar directamente."
  }}
/>

<Quiz
  id="m4-l3-q3"
  domain="Dominio 4: Analizar y Modelar Datos"
  question="Dentro de una misma empresa, el equipo de RR. HH. posee el dataset `hr_raw.employees` con salarios y SSNs. Quieren que los analistas de finanzas consulten conteos por departamento y costos totales mediante una vista de reporte en `finance_reporting.dept_summary` sin otorgar a finanzas ningún permiso de lectura IAM sobre `hr_raw`. ¿Qué debe configurarse?"
  options={[
    "A. Configurar `finance_reporting` como Authorized Dataset (o autorizar la vista específica) dentro de los permisos de uso compartido de `hr_raw`.",
    "B. Otorgar a los analistas de finanzas roles/bigquery.admin a nivel de organización.",
    "C. Copiar toda la tabla `hr_raw.employees` con SSNs dentro de `finance_reporting` cada noche.",
    "D. Habilitar reglas de egress en VPC Service Controls para Finanzas."
  ]}
  correctAnswer="A"
  explanation="Una Authorized View (o Authorized Dataset que agrupa múltiples vistas) delega el permiso de consulta desde `hr_raw` hacia la vista aprobada en `finance_reporting`. Los analistas de finanzas solo reciben `roles/bigquery.dataViewer` en `finance_reporting` y tienen cero acceso IAM directo sobre `hr_raw.employees`."
  distractors={{
    B: "Otorgar bigquery.admin a nivel de organización da acceso completo a salarios crudos y SSNs, violando el mínimo privilegio.",
    C: "Copiar tablas crudas con SSNs expone PII a los analistas de finanzas y duplica el almacenamiento.",
    D: "VPC Service Controls establece perímetros de red contra exfiltración de datos, no delegación de vistas SQL dentro de BigQuery."
  }}
/>
