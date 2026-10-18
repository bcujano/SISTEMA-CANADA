# Fuentes oficiales y datos disponibles

Leído el 2026-10-18. «Verificado» = se leyó la fuente oficial ese día. «Sin verificar» = solo fuentes secundarias.

## Datos estructurados (sin IA)

| Fuente | Qué trae | Estado |
|---|---|---|
| Feed de rondas de Express Entry: `canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json` | Cada ronda: `drawNumber`, `drawDate`, `drawName` (categoría), `drawSize`, `drawCRS`, `drawCutOff` (desempate), `drawDistributionAsOn` y `dd1`–`dd18` (candidatos por tramo de CRS). Claves raíz: `classes`, `rounds` | **Verificado.** Última ronda: #450, 2026-10-16, francés, 5.000 invitaciones, CRS 435. Los tramos `dd*` no traen etiqueta: mapearlos con la tabla de distribución de la página oficial de rondas |
| Salarios del Job Bank (open.canada.ca, conjunto `adad580f-76b0-4502-bd05-20c125de9116`) | Salario mínimo, mediano y máximo por NOC 2021 a 5 dígitos y región; CSV anual | Sin verificar la última versión (secundaria: modificado en noviembre de 2025). Clave para el umbral de «salario alto» del 3-nov-2026 |
| NOC 2021 (StatCan) | Ocupaciones, TEER, tareas | Por verificar el formato de descarga |
| Portal de datos abiertos (open.canada.ca) | Conjuntos de IRCC (residentes permanentes, permisos, LMIA positivos por empleador) | Por verificar la API CKAN y la frecuencia |
| Tiempos de proceso de IRCC | Estimados por tipo de solicitud y país | La página oficial carga los datos por script; falta ubicar el archivo de datos |

## Reglas y anuncios (lectura humana + extracción)

| Fuente | Uso |
|---|---|
| Criterios del CRS (canada.ca) | Tablas de puntos por factor |
| [Cambios a Express Entry para ocupaciones de salario alto](https://www.canada.ca/en/immigration-refugees-citizenship/news/2026/10/changes-to-express-entry-for-high-wage-occupations.html) | **Verificado.** Ver §Cambio del 3-nov-2026 |
| Plan de niveles de inmigración 2026–2028 | Metas por clase. Secundarias: 380.000 RP/año, ~64 % económicos |
| Instrucciones ministeriales (Gaceta de Canadá, Parte I) | Pausas y aperturas de programas (ej.: pilotos de cuidadores) |
| Equivalencias de pruebas de idioma (IELTS, CELPIP, PTE, TEF, TCF → CLB/NCLC) | Tablas oficiales |
| Prueba de fondos | Tabla oficial actualizada cada año |
| Tarifas de IRCC | Lista oficial de tarifas |
| Programas provinciales (13 sitios) | Corrientes, rondas propias, ocupaciones objetivo |
| Registro público del CICC | Verificar que un consultor tiene licencia |

## Cambio del 3-nov-2026 (verificado en canada.ca, publicado el 16-oct-2026)

- **Experiencia canadiense en ocupación de salario alto** (≥ 12 meses, últimos 10 años, TEER 0–3): +70 si el salario
  es ≥ 2× la mediana; +40 si es ≥ 1,5×; +20 si es ≥ 1,3×. Se suma a los puntos por años de experiencia.
- **Oferta de empleo en ocupación de salario alto:** +100 (≥ 2×), +70 (≥ 1,5×), +50 (≥ 1,3×). Tiempo completo y al
  menos un año después de recibir la residencia.
- **No se suman:** se toma la opción que dé más. Tope del factor: 150 sin pareja, 140 con pareja.
- **Sin LMIA** para la oferta que da esos puntos, desde el 3-nov-2026; política pública temporal que también exime de
  LMIA a las ofertas usadas para la elegibilidad en FSW y FST (para invitaciones desde esa fecha).
- La definición de «mediana» y la lista de ocupaciones están en otra página oficial: **pendiente de leer**.
- Recomendación oficial: actualizar el perfil antes del 3-nov.

## Notas técnicas

- Desde este contenedor, `curl` a canada.ca devuelve respuesta vacía; con otros clientes sí carga. La ingesta debe
  probarse desde n8n en Railway antes de depender de ella.
- Los rastreadores de terceros no coinciden entre sí en números de ronda y totales: **solo se usa el feed oficial**.
