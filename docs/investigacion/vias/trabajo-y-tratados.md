# Vías de trabajo, tratados, pilotos, provincias y niveles (estado a 2026-10-24)

Todas las fuentes se leyeron el 2026-10-24. [OFICIAL] = página de canada.ca leída en vivo (resumen por herramienta de lectura; copiar cifras
finales de la página antes de usarlas en `lib/reglas`). [PRENSA/ANÁLISIS] = bufetes, CIC News, Moving2Canada, etc. Nada aquí es asesoría legal
(información, no representación, IRPA art. 91).

## 1. Resumen (10 líneas)
1. Niveles 2026-2028 [OFICIAL]: 380.000 residentes permanentes por año; temporales nuevos 385.000 en 2026 y 370.000 en 2027-28 (trabajadores 230.000/220.000; estudiantes 155.000/150.000).
2. Lo económico federal es 239.800 en 2026: Alta Calificación Federal 109.000, PNP 91.500, Atlántico 4.000, pilotos económicos 8.175, negocios federales solo 500.
3. Iniciativa única: hasta 33.000 trabajadores temporales con arraigo pasan a residencia en 2026-2027 y unas 115.000 personas protegidas se transicionan en dos años (fuera de los cupos).
4. Express Entry 2026 tiene 10 categorías [OFICIAL, página del 2026-10-16]; las de experiencia exigen ahora 12 meses (antes 6) en los últimos 3 años; cayó agroalimentario; entraron transporte, médicos/investigadores/gerentes con experiencia canadiense y militares.
5. Desde 2025-03-25 los trabajos con oferta (incluida LMIA) ya no dan puntos CRS [PRENSA]; la LMIA ya no "compra" puntaje.
6. LMIA de bajo salario: se niega en áreas metropolitanas con desempleo de 6 % o más (26 áreas del 2026-07-10 al 2026-10-09 [PRENSA]); tope de 10 % de la plantilla; Montreal/Laval congelado hasta 2026-12-31. La lista se actualiza cada trimestre: revisar la de octubre.
7. Cerrados o pausados: Start-up Visa (cerrada desde 2025-12-31, reemplazo sin detalles), Autoempleados (pausado desde 2024-04-30), pilotos de cuidadores en el hogar (sin solicitudes hasta 2030 según IRCC [PRENSA citando IRCC]), Agri-Food Pilot (terminó 2025-05-14 [OFICIAL]).
8. Experiencia Internacional Canadá: de Latinoamérica solo Chile y Costa Rica [OFICIAL]; colombianos, mexicanos, peruanos, uruguayos, argentinos y brasileños no entran por IEC. Cupo total 2026 cerca de 61.189 [PRENSA].
9. Quebec: el PEQ terminó (2025-11-19 según [PRENSA]), el PSTQ es el único programa de selección permanente, con francés obligatorio y prioridad a quien ya vive en Quebec; plan 2026 de 45.000 admisiones.
10. Provincias: asignación PNP federal subió ~31 % en 2026 pero BC bajó (5.254) y Ontario cerró entradas y rediseña; Saskatchewan/Alberta son las más abiertas a extranjeros sin oferta [PRENSA, a verificar].

## 2. Tabla de vías
Columnas: id | nombre | para quién | requisitos clave | qué la hace fallar | quién valida | fuente y fecha.

| id | nombre | para quién | requisitos clave | falla cuando | valida | fuente |
|---|---|---|---|---|---|---|
| lmia-alto-salario | LMIA salario alto | Profesional con oferta real de empleador canadiense | Salario >= 120 % de la mediana provincial (umbrales desde 2026-07-17; ej. BC 38,40, Alberta 37,50, Ontario 36,92 CAD/h) [PRENSA]; plan de transición; trámite ~60-79 días hábiles | Empleador sin capacidad de pago; oferta pagada por el trabajador (ilegal); ocupación no genuina | RCIC/abogado + empleador | silaws.com/canada-tfwp-lmia-changes-2026-en, 2026-10-24 [PRENSA] |
| lmia-bajo-salario | LMIA salario bajo | Trabajador de TEER 4-5 o salario bajo la mediana | Se niega en áreas con desempleo >= 6 %; tope 10 % (15 % en zonas rurales, medida temporal); máx. 1 año; exenciones: agricultura primaria, construcción, alimentos, hospitales, residencias [PRENSA] | Vivir/trabajar en área en lista de rechazo; empleador sobre el tope | RCIC + ESDC (lista trimestral) | cicnews.com/2026/07/low-wage-lmia-processing-restrictions-lifted-for-eight-regions-... 2026-10-24 [PRENSA] |
| lmia-quebec-montreal | Congelamiento Montreal/Laval | Quien busca oferta de bajo salario en Montreal | "Hasta el 2026-12-31 ciertas LMIA de bajo salario en Montréal y Laval no se procesan" [PRENSA]; ver canada.ca/en/employment-social-development/services/foreign-workers/quebec.html [OFICIAL no abierta] | Buscar en esas regiones | MIFI Quebec | cicnews, 2026-10-24 [PRENSA] |
| gts | Global Talent Stream | Informática, ingeniería, ciencias con oferta de empresa referida/ocupación en lista | Proceso ~9 días hábiles [PRENSA]; plan de beneficios laborales | Empresa sin referencia designada; ocupación fuera de lista | RCIC + empleador | employmenthero.com/en-ca/blog/lmia-processing-time, 2026-10-24 [PRENSA] |
| lmia-agricola | Agrícola / SAWP | Trabajo agrícola; SAWP existe con México, Caribe | Procesa más rápido (8-16 días hábiles) [PRENSA]; SAWP vía gobierno mexicano (STPS) | Intermediarios que cobran; exceso de horas | Gobierno de origen (SAWP), organización laboral | silaws.com 2026, [PRENSA] |
| ict-intraempresa | Transferencia intraempresa (C12, ejecutivos/gerentes, conocimiento especializado) | Empleado de multinacional con relación matriz-filial | 1 año continuo en la empresa en los últimos 3; filial canadiense real y operando; conocimiento especializado propio y avanzado [OFICIAL no abierta; PRENSA de fallos FC] | Start-up solo incorporada; filial sin actividad; viabilidad y beneficio para Canadá | Abogado/RCIC | Xing 2026 FC 75; Roushenas 2026 FC 664; Shahpouri 2026 FC 957, 2026-10-24 [PRENSA] |
| t-mec-tn | CUSMA/T-MEC profesional | Ciudadano mexicano (no residente) con oferta en profesión de la lista | Más de 60 profesiones (Apéndice 2, Anexo 16-A: general, médicas, científicas, docentes) con credencial mínima; sin autoempleo; hasta 3 años; trámite previo con oficina de visas para mexicanos [PRENSA, fuentes discrepan] | Profesión fuera de lista; título no corresponde; oferta de autoempleo | Abogado/RCIC | silaws.com/tn-cusma-work-permit-canada-2026-en, 2026-10-24 [PRENSA]. [NO VERIFICADO el texto oficial del anexo] |
| tlc-chile | TLC Canadá-Chile | Chilenos profesionales, comerciantes, inversionistas, transferidos | Profesión elegible, educación y licencia exigida; hasta 3 años [PRENSA] | Lo mismo que arriba | Abogado/RCIC | visaserve.com Chile-LMIA-exempt, 2026-10-24 [PRENSA]; página oficial dio 404 |
| tlc-colombia-peru-panama | TLC con Colombia (F10-F15), Perú (F50-F55), Panamá (F42) | Colombianos/peruanos/panameños con oferta | Colombia y Perú: comerciantes, inversionistas, profesionales y técnicos (lista negativa), ejecutivos, aprendices, conocimiento especializado; Panamá solo profesionales/técnicos; cónyuge colombiano permiso abierto T25 [OFICIAL: canada.ca exemption-codes, resumen por búsqueda] | Ocupación excluida; empresa sin comercio sustancial | Abogado/RCIC | canada.ca/.../foreign-workers/exemption-codes.html, 2026-10-24 [OFICIAL, no confirmé códigos actuales] |
| cptpp | CPTPP (Chile, Perú, México y otros) | Transferidos intraempresa y profesionales de países CPTPP | T50 inversionistas, T51 transferidos ejecutivos, T52 profesionales/técnicos [PRENSA/ tabla IRCC discrepante] | Códigos y listas cambian; confirmar | Abogado/RCIC | canada.ca exemption-codes, 2026-10-24 |
| ceta | CETA | Ciudadanos UE (no latinos) | Solo ciudadanos de UE: no aplica a latinos salvo doble nacionalidad europea | n/a | n/a | [NO VERIFICADO] |
| c16-francofona | Movilidad Francófona (C16) | Hablante de francés con oferta fuera de Quebec | NCLC 5 en expresión y comprensión oral; cualquier TEER 0-5 excepto agricultura primaria TEER 4-5; empleador paga cuota de cumplimiento (230 CAD según fuente) [PRENSA]; 9.850 permisos en 2022-03/2026 | Oferta en Quebec; nivel insuficiente; empleador no usa portal | RCIC | libertyimmigration.ca/francophone-mobility-... y moving2canada.com 2026/09, [PRENSA] |
| iec | Experiencia Internacional Canadá | Chilenos y costarricenses de 18-35 (o 30) | Solo Chile y Costa Rica de LatAm; bolsas 2026 cerradas; vuelven en 2027; Chile: co-op 5, jóvenes profesionales 20; Costa Rica: vacaciones-trabajo 80, co-op 2, jóvenes prof. 15 [PRENSA] | Cupo mínimo; sorteo | IRCC | canada.ca/.../iec.html [OFICIAL]; moving2canada.com/news/iec-2026-quotas [PRENSA] |
| express-entry-categorias | Express Entry por categoría | Perfil con 12 meses en ocupación de lista | Idioma NCLC 7 todas las habilidades para francés; 12 meses en una ocupación en los últimos 3 años (en Canadá o fuera) para salud, STEM, oficios, educación, transporte; solo en Canadá para médicos, gerentes senior e investigadores; militares: 10 años y oferta del Cuerpo Recrutamiento | Ocupación fuera de lista; solo experiencia canadiense en categorías de Canadá | RCIC | canada.ca/.../category-based-selection.html (2026-10-16) [OFICIAL] |
| pnp-general | Nominación provincial (PNP) | Perfil con oferta o con estudio/trabajo en la provincia | Asignación PNP federal 91.500 en 2026 [OFICIAL] | Ontario cerró EOI y rediseña; BC asignación baja; flujos cerrados por sector | Provincia | canada.ca levels plan; cicnews 2026 [OFICIAL/PRENSA] |
| sinp-sask | Saskatchewan SINP | Extranjero en siete sectores prioritarios (salud, agro, oficios, minería, manufactura, energía, tecnología) sin oferta (según una fuente); sectores topados: hospedaje, transporte pesado, comercio | Fuentes discrepan | Sector topado; sin experiencia | Provincia (saskatchewan.ca) | silaws.com/canada-pnp-allocations-2026-en [PRENSA, discrepante] |
| aaip-mpnp-ns | Alberta, Manitoba, Nueva Escocia | Con experiencia/oferta/arraigo | Alberta ~5.791 disponibles en marzo 2026 o 6.403 total (fuentes discrepan); Nueva Escocia redujo de 10 a 4 corrientes (feb. 2026) | NO VERIFICADO | Provincia | silaws.com; moving2canada.com/2026/07/atlantic-canada-pnp-mid-2026-review [PRENSA] |
| aip | Programa Inmigración Atlántico | Oferta de empleador designado en NB, NS, PEI, NL | Permanente; 4.000 en 2026 [OFICIAL]; endoso provincial necesario pero no suficiente [PRENSA] | Empleador no designado; cambio de empleador sin carta | Provincia | canada.ca/.../atlantic-immigration; levels plan [OFICIAL/PRENSA] |
| rcip-fcip | Pilotos Rural y Francófono | Oferta en comunidad participante | Cada comunidad recomienda; ejemplo Sudbury FCIP 2026 sube de 45 a 85 (una fuente); Rural: abierto según IRCC en 2026 [PRENSA] | Comunidad con cupo lleno; sector no cubierto | Organización de desarrollo económico de la comunidad | canada.ca 2025-fcip bulletin (2026-01-12) [OFICIAL]; libertyimmigration.ca [PRENSA] |
| cuidadores | Cuidadores (HCWP) | Cuidador de niños o de personas con necesidades | Sin solicitudes nuevas; instrucciones vigentes hasta 2030-03-30 [PRENSA citando MI86-88-91] ; permiso de trabajo temporal con LMIA sigue | Esperar que reabra | RCIC | canada.ca caregivers (2026-01-27) [OFICIAL] |
| agri-food | Agri-Food Pilot | Obreros de carne, hongos, invernaderos | Terminó 2025-05-14; solo se procesan solicitudes recibidas [OFICIAL] | Cerrado | n/a | canada.ca 2025-closure-afp-2025.html [OFICIAL] |
| sup | Start-up Visa | Emprendedores con carta de organización designada | Cerrada a nuevos desde 2025-12-31; con certificado 2025 hasta 2026-06-30; piloto de reemplazo "de alto impacto" sin fechas ni criterios [PRENSA] | Cerrada | Abogado + organización designada | imidaily.com y immigration.ca, 2026-10-24 [PRENSA] |
| autoempleo | Autoempleados | Artistas, atletas | Pausado desde 2024-04-30; sin fecha | Pausado | n/a | cicnews 2026-10-24 [PRENSA] |
| quebec-pstq | Quebec PSTQ | Trabajador con francés | Francés: sorteo del 2026-02-23: TEER 0-2 oral 7/escrito 5; TEER 3-5 oral 5; cónyuge oral 4; residencia en Quebec; 12 meses de experiencia en los últimos 5 años; PEQ cerrado; para renovar CAQ de trabajadores con 3 años en Quebec: oral 4 desde 2025-12-17 (transición hasta 2028-12-17) [PRENSA] | Sin francés; no residir en Quebec | MIFI | libertyimmigration.ca y littler.com, 2026-10-24 [PRENSA]; [NO VERIFICADO] reapertura temporal del PEQ jul-oct 2026 que una fuente menciona y otras no |

## 3. Casos reales y antecedentes
1. Xing v. Canada, 2026 FC 75: rechazo de permiso intraempresa anulado; el oficial añadió un requisito que no está en las guías y entendió mal el conocimiento especializado. Lección: documentar conocimiento propietario y avanzado por separado. https://amcaim.ca/case-xing-v-canada-citizenship-and-immigration-2026-fc-75-failure-to-properly-assess-specialized-knowledge-leads-to-intra-company-transfer-work-permit-refusal-being-unreasonable/ [PRENSA/ANÁLISIS]
2. Roushenas v. Canada, 2026 FC 664: filial recién incorporada no demostrada como establecimiento legítimo; rechazo confirmado. Lección: evidencia de operación real (contratos, local, nómina), no solo escritura. https://dadkhah.ca/blog/case-law/3973/federal-court-company-in-name-only-not-enough-for-start-up-ict-work-permit/
3. Shahpouri v. Canada, 2026 FC 957: error en vínculos familiares pero rechazo confirmado por viabilidad y beneficio. Lección: un error del oficial no basta si el resto es razonable. https://dadkhah.ca/blog/case-law/4260/one-error-not-enough-court-upholds-refusal-on-business-viability-grounds/
4. Bakhtouri v. Canada, 2025 FC 1616: revisión de rechazo intraempresa desestimada desde estrado. Detalle completo [NO VERIFICADO].
5. Odobo v. Canada, 2026 FC 49 (2026-01-14): rechazo tras LMIA válida anulado por injusticia procesal; el oficial usó búsqueda propia y no la reveló. Lección: responder cada carta de equidad. https://amcaim.ca/odobo-v-canada-citizenship-and-immigration-2026-fc-49-failure-to-disclose-full-misrepresentation-concerns-leads-to-work-permit-refusal-being-unfair-and-unreasonable/
6. Falsafi v. Canada, 2024 FC 1458: LMIA fraudulenta; inadmisible 5 años (art. 40) confirmado. Lección: la prohibición es automática si hay tergiversación material.
7. Mansooryan v. Canada, 2024 FC 1718: alegó que el consultor presentó una LMIA falsa sin que lo supiera; revisión desestimada. Lección: el solicitante responde por lo que firma.
8. Misra v. Canada, 2025 FC 1385: extractos bancarios alterados; art. 40 confirmado [fuente secundaria, texto no verificado]. https://dadkhah.ca/blog/case-law/2360/
9. Éxito documentado: 9.850 permisos C16 entre 2022 y 2026-03 [PRENSA] muestran que la ruta francófona funciona aunque con poco uso: https://moving2canada.com/2026/09/francophone-mobility-work-permits-c16-ircc-data-shows-low-but-increasing-interest/
10. Ejemplo de la ruta IEC→CEC y empleador→PNP: no encontré una decisión ni un reporte oficial con expediente; [NO VERIFICADO]. Solo hay datos de tendencia: de 115.000+ transiciones y 33.000 trabajadores con arraigo en 2026-27 [OFICIAL].

Enlaces de fallos de la Corte Federal (para leer completos): https://decisions.fct-cf.gc.ca/fc-cf/decisions/en/527257/1/document.do y https://decisions.fct-cf.gc.ca/fc-cf/decisions/en/529065/1/document.do.

## 4. Fraudes y errores comunes
- Vender LMIA: cobrar al trabajador es ilegal; CBC encontró ofertas de hasta 45.000 con "costo del empleador" de 27.000 o más y sellos falsos. https://www.cbc.ca/1.7350596 [PRENSA]
- Prensa seria reporta que Canadá retiró puntos CRS por oferta (2025-03-25) por ese fraude: https://www.cicnews.com/2025/03/breaking-canada-removes-bonus-crs-points-for-arranged-employment-from-express-entry-0353251.html
- Consultores y agencias: desde 2026-09-18 las agencias de colocación no pueden pedir LMIA por otros [PRENSA].
- Oferta "sin experiencia" con pago previo: libertyimmigration.ca/?p=8624 [PRENSA].
- Error: asumir que Start-up Visa o cuidadores siguen abiertos; error: ofrecer IEC a colombianos o mexicanos; error: tratar el endoso provincial como garantía.
- Documentos alterados o consultor que "arregla": art. 40, 5 años (casos 6-8).

## 5. Preguntas del perfil
1. ¿Nacionalidad exacta y doble nacionalidad (México, Chile, Costa Rica, Colombia, Perú, Panamá, UE)?
2. ¿Edad?
3. ¿Ocupación, código NOC y años de experiencia en los últimos 3 años, en qué país?
4. ¿Título y si ya hay evaluación de credenciales?
5. ¿Nivel de francés e inglés con prueba válida?
6. ¿Tiene oferta de empleo? ¿De quién, en qué provincia, qué salario por hora? ¿Alguien le pidió dinero?
7. ¿Trabaja para una empresa con filial en Canadá (cuánto tiempo, qué cargo)?
8. ¿Está en Canadá? ¿Con qué estatus y hasta cuándo?
9. ¿Quiere o puede ir a Quebec o a una comunidad rural?
10. ¿Fondos, capacidad de montar un negocio, educación de la pareja?
11. ¿Antecedentes de rechazo o tergiversación?
12. ¿Cónyuge: edad, idioma, ocupación?

## 6. Lo que NO sé o no pude verificar
- No abrí las páginas oficiales de LMIA bajo salario (404), RCIP/FCIP (404), Chile TLC (404) ni el Anexo CUSMA; esos puntos son [PRENSA].
- Lista actual de áreas con desempleo >= 6 % tras 2026-10-09 y estado de Montreal/Laval.
- Cupos IEC 2026 de Chile/Costa Rica son de Moving2Canada, no oficiales.
- Cupo, comunidades y estado exacto de RCIP/FCIP; fechas de reapertura del PEQ.
- Requisitos actuales SINP, AAIP, MPNP, Nueva Escocia, Nuevo Brunswick; fuentes discrepan.
- Cifras de Quebec: el plan de 45.000 es de la propuesta de junio 2025.
- Caso real de IEC→CEC o empleador→PNP; CETA para latinos; fallos completos de la Corte Federal.
