# Pendientes del repositorio · al 24-12-2026

Lo que el repositorio dejó a la vista al ordenar los datos. Ninguno de estos puntos cambia el texto aprobado de las cartas: son decisiones o comprobaciones para David.

## Decidir

1. ~~**MT27 · mapa.**~~ Resuelto el 24-12-2026: el sitio ya usaba la ayuda *dada* por cada donante (OCDE vía Our World in Data); se corrigió la ficha de datos.
2. **MT09 · mapa.** Decisión del 19-12-2026: pasar el mapa a la serie de la OMS (esperanza de vida y esperanza de vida saludable). Mientras tanto, `indicators.yaml` sigue con la serie de la ONU vía Banco Mundial.
3. ~~**MT25 · valor de 2025.**~~ Resuelto el 24-12-2026: se mantiene 2024. A la cifra mundial de 2025 (69,7 %) le faltan Estados Unidos y Japón, y no cuadra con exportaciones más importaciones (58,2 %). La carta lo explica. Revisar cuando el Banco Mundial complete 2025.

## Comprobar

4. **Cuatro referencias sin ✓.** Dos DOIs de arXiv (MT17) están en DataCite, no en Crossref: se comprueban solos en la primera ejecución de GitHub Actions. Las otras dos no tienen DOI: el informe SOFI 2023 de la FAO (MT04, enlace de Semantic Scholar) y Vesco et al. 2024 (MT29, arXiv).
5. ~~**Hallazgos de las referencias.**~~ Desde el 24-12-2026 son las mismas notas de las fichas, en ES y EN: `scripts/sync_notes.py` las copia y la publicación falla si alguna difiere.
6. **Cambios posteriores al 19-12-2026.** Las cartas del repositorio son los textos v2 aprobados el 19-12-2026. Si en el documento de cambios hay decisiones posteriores sobre los textos, hay que llevarlas a `data/megatrends/`.
7. **MT19 · serie del Banco Mundial.** El 24-12-2026 la base mostraba valores imposibles en el total mundial de I+D de 2013 a 2016. No aceptar esa serie en la actualización mensual sin revisarla.

## Series que no tienen API abierta

La cifra mundial de estas cartas sale de un informe y se actualiza a mano: MT08 (UIP), MT09 (OMS), MT16 (sin serie mundial), MT21 (FMI WEO), MT22 (FMI Global Debt Database), MT23 (World Inequality Report), MT26 (V-Dem), MT27 (OCDE), MT28 (Access Now), MT29 (UCDP) y MT30 (OCDE). Su mapa por país sí se descarga solo.

## Lo que el repositorio reemplaza

Los seis documentos «MTA Fuentes · C01…C06» de Drive (carpeta `Megatrends Atlas / 01 Fuentes`) usan el nombre antiguo y la numeración vieja (MT02 en Planeta Tierra). Desde hoy la versión ordenada y al día está aquí; los documentos de Drive quedan como archivo histórico.
