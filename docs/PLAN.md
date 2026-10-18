# Plan maestro · Sistema Canadá

Estado: **propuesta para aprobar** · Redactado: 2026-10-18 · Dueño: Byron Cujano.
Lo que está en este documento se decide aquí; el porqué de cada decisión está en `DECISIONES.md`.

## 1. Qué es

Una plataforma por suscripción que lleva a una persona **desde cero hasta aterrizar y establecerse en Canadá**:
entender si puede, encontrar su camino (aunque no tenga título ni inglés), subir su puntaje, armar el expediente,
seguir el trámite, preparar la llegada y vivir sus primeros 12 meses.

- **Primer usuario real:** Byron, como usuario normal (sin atajos de administrador).
- **Mercado:** Latinoamérica, en español (términos oficiales en inglés/francés siempre explicados).
- **Nace listo para cobrar:** el producto inicial ya acepta suscriptores. Se optimiza y escala sobre esa base.
- **Posición legal:** herramienta de **información y organización** con fuentes oficiales y avisos claros, más una
  red de consultores licenciados (RCIC) y abogados que dan la asesoría formal. Ver §6.

## 2. Por qué podemos ser los mejores del mundo

1. **Cada caso se analiza como lo hace CREATOR:** la IA encuentra caminos (también los ocultos) y el **código hace
   las cuentas** (CRS, puntos FSW, CLB, fondos, costos, plazos). Nada que vea el usuario es inventado: cada cifra
   muestra su cuenta y cada regla su fuente oficial con fecha.
2. **Peor perfil, más útil.** Un PhD encuentra su camino solo; quien no tiene título ni inglés necesita a alguien que
   le diga *qué sí puede hacer y en qué orden*. El motor busca **todas** las vías y, si hoy no califica a ninguna,
   arma la **escalera**: qué mejorar primero (idioma, francés, estudio, oferta de empleo, provincia) para entrar.
3. **Reglas vivas.** Canadá cambia reglas cada mes (ej.: el 3-nov-2026 vuelven los puntos por oferta de empleo
   en ocupaciones de salario alto y ya sin LMIA). El sistema guarda cada regla con **vigencia desde/hasta** y avisa
   a cada usuario cuando un cambio le afecta.
4. **Radar oficial en vivo:** rondas de Express Entry desde el feed JSON oficial de IRCC, tiempos de proceso, planes
   de niveles, programas provinciales, Gaceta de Canadá. Alerta personal: «la última ronda bajó a 435 en francés;
   tú tienes 441».
5. **Hasta el aterrizaje y después:** primeros 90 días (SIN, seguro médico provincial y su espera, banco, crédito,
   vivienda, licencia, servicios de asentamiento gratuitos), reconocimiento de profesiones reguladas, empleo.
6. **Protección del usuario:** verificador de representantes (registro público del CICC), alertas de estafas, y una
   barrera contra la *misrepresentation* (prohibición de 5 años). Estrategia agresiva sí; mentir nunca.
7. **Diseño premium:** sobrio, claro, rápido, móvil primero, con ayuda en cada término y lecturas que dicen qué
   hacer con cada dato.

## 3. Módulos del producto inicial (todo sale en el lanzamiento)

| # | Módulo | Qué entrega al usuario |
|---|---|---|
| 1 | **Diagnóstico** | Entrevista guiada (formulario + conversación) → perfil completo. Resultado: elegibilidad por programa, CRS actual, puntos FSW, brechas, caminos ocultos y la pregunta exacta cuando falta un dato. |
| 2 | **Mapa de caminos** | Todas las vías posibles ordenadas por probabilidad, tiempo y costo para *su* caso, incluidas las de perfil bajo (estudio→PGWP, permisos de trabajo con LMIA, provincias con ocupaciones semicalificadas, pilotos rurales/francófonos, Atlántico, Quebec, ruta francés, IEC si su país aplica). Las vías cerradas se muestran como cerradas, con fecha. |
| 3 | **Simulador y plan de mejora** | «¿Qué pasa si…?»: subir IELTS/CELPIP, sacar francés NCLC 7, ECA del título, un año más de experiencia, pareja como acompañante principal. El código calcula el cambio en puntos; el plan ordena acciones por **puntos ganados por mes y por dólar**. |
| 4 | **Expediente** | Lista de documentos por programa y país de origen (ECA, pruebas de idioma, certificados de antecedentes, exámenes médicos, prueba de fondos, cartas de experiencia), plazos (ej.: 60 días tras la ITA), bóveda cifrada de documentos y recordatorios de vencimiento. |
| 5 | **Radar** | Rondas, cortes, tiempos de proceso, cambios de reglas y programas provinciales; alertas personales por correo, WhatsApp y en la app. |
| 6 | **Asistente** | Responde con la base de conocimiento verificada, **siempre con cita**; usa las herramientas de cálculo para cualquier número; se presenta como asistente virtual automático y ofrece pasar con una persona. |
| 7 | **Dinero** | Costo total del proceso por vía (tarifas oficiales de IRCC, pruebas, ECA, médicos, traducciones, vuelos), prueba de fondos con la tabla oficial vigente, presupuesto de llegada por ciudad. |
| 8 | **Aterrizaje** | Plan de los primeros 90 días y 12 meses por provincia y ciudad: trámites, salud, vivienda, empleo, crédito, licencias, escuelas, servicios gratuitos financiados por IRCC. |
| 9 | **Red profesional** | Directorio de RCIC y abogados aliados verificados contra el registro del CICC; el usuario comparte su expediente con su consentimiento; espacio de trabajo para el consultor (plan B2B). |
| 10 | **Cuenta y suscripción** | Planes, pagos, facturas, cambio de plan, baja en un paso, exportar y borrar mis datos. |

Panel interno (Byron): usuarios, suscripciones, ingresos, costos de IA, cola de **cambios de reglas por revisar**,
salud de las fuentes oficiales y métricas de producto.

## 4. Planes y precios (propuesta; los aprueba Byron)

Principio: cobrar bien porque el valor es alto, sin sobreprecio. La referencia es lo que cobra un consultor por un
solo trámite, no lo que cuesta una app. **Sin verificar:** esos honorarios típicos; se medirán antes de fijar precios.

| Plan | Para quién | Incluye | Precio propuesto |
|---|---|---|---|
| **Explorar** (gratis) | Quien recién mira | Diagnóstico básico, CRS, 3 caminos principales, radar general | US$0 (entrada) |
| **Ruta** | Quien decidió migrar | Diagnóstico completo, todos los caminos, simulador, plan de mejora, radar personal, asistente con tope | US$29/mes o US$249/año |
| **Expediente** | Quien ya arma su aplicación | Todo Ruta + expediente, bóveda, recordatorios, asistente amplio, aterrizaje completo, familia (hasta 4 personas) | US$59/mes o US$499/año |
| **Acompañado** | Quien quiere un profesional | Todo Expediente + revisión de un RCIC aliado (paquetes del consultor; la plataforma cobra comisión según la norma del CICC) | Por paquete |
| **Profesional** (B2B) | RCIC y despachos | Espacio de trabajo, clientes con expediente compartido, radar, motor de cálculo | US$79–149/mes por profesional |

Los montos viven en la base (tabla de planes), nunca en el código. El costo de IA por usuario se mide y tiene tope por plan.

## 5. Hoja de ruta hasta el lanzamiento

Cada bloque termina publicado en preproducción, con pruebas y revisado por Byron con una captura.

| Bloque | Entregable | Hecho cuando |
|---|---|---|
| **0 · Cimientos** | Repo, CI (tipos, lint, pruebas, secretos), Supabase con migraciones, autenticación, sistema de diseño, páginas legales en borrador, entorno de preproducción | CI verde; login funcionando; sistema de diseño en una página de muestra |
| **1 · Motor de reglas** | CRS completo (con el cambio del 3-nov-2026), grilla FSW de 67 puntos, FST, CEC, CLB/NCLC por prueba, prueba de fondos, tarifas; cada regla con fuente y vigencia | Pruebas que reproducen la calculadora oficial de IRCC en casos dorados |
| **2 · Datos oficiales** | Ingesta del feed de rondas, tiempos de proceso, tarifas, fondos, NOC/TEER, salarios del Job Bank; detección de cambios con cola de revisión humana | Radar con datos reales; un cambio simulado llega a la cola |
| **3 · Diagnóstico y caminos** | Entrevista, perfil, motor de elegibilidad por programa, mapa de caminos, IA que explica y encuentra caminos ocultos | El caso de Byron y 10 perfiles de prueba (de PhD a sin título ni inglés) producen caminos correctos |
| **4 · Simulador y plan** | ¿Qué pasa si…?, plan de mejora ordenado | Cada acción muestra su cuenta |
| **5 · Expediente y aterrizaje** | Listas por programa y país, bóveda cifrada, recordatorios, plan de llegada por provincia | Byron arma su expediente real en la app |
| **6 · Asistente y conocimiento** | Base de conocimiento con citas (programas federales, 13 provincias/territorios, pilotos, Quebec), búsqueda semántica, asistente con herramientas | 100 preguntas de prueba respondidas con cita y sin números inventados |
| **7 · Negocio** | Planes, pagos, landing, onboarding, correos, WhatsApp de soporte, red de RCIC v1 | Pago de prueba en sandbox de punta a punta |
| **8 · Lanzamiento** | Revisión legal, auditoría de seguridad y privacidad, rendimiento, accesibilidad; beta con Byron | Lista de verificación de lanzamiento en verde |

## 6. Marco legal (resumen; detalle en `DECISIONES.md` §5)

- **IRPA art. 91:** solo abogados, notarios de Quebec, paralegales de Ontario y miembros del CICC (RCIC) pueden
  asesorar o representar **por pago**. Nosotros: información general, cálculos sobre reglas públicas (como la
  calculadora oficial de IRCC) y organización. **Nunca** llenamos ni enviamos aplicaciones por el usuario, nunca
  actuamos como representante y nunca decimos «te recomiendo aplicar a X» como consejo profesional: mostramos
  qué dice la regla y qué opciones existen; la decisión asesorada la da un RCIC.
- **Antes de cobrar:** revisión de términos, avisos y del modelo de red de RCIC por un abogado de inmigración
  canadiense (costo por cotizar; es la única forma de lanzar con tranquilidad).
- **Privacidad:** LOPDP de Ecuador (empresa de Byron) + PIPEDA (datos tratados para Canadá) + leyes del país de
  cada usuario. Pasaportes y antecedentes son datos sensibles: cifrado, consentimiento explícito, retención definida,
  exportar y borrar en un paso.
- **IA:** el asistente se presenta como asistente virtual automático, ofrece pasar con una persona y nunca niega serlo.

## 7. Costo (meta: cero mientras se construye)

| Pieza | Mientras se construye | Al lanzar con suscriptores |
|---|---|---|
| Vercel | Hobby, gratis (uso personal: solo Byron) | **Pro US$20/mes**: Hobby prohíbe uso comercial |
| Supabase | Gratis (500 MB; se pausa tras 7 días sin uso, la ingesta diaria lo evita) | **Pro US$25/mes**: copias de seguridad y sin pausas (misma regla que el CRM: «Pro cuando se venda») |
| n8n y Chatwoot | Las instancias que ya existen en Railway, con cuenta, bandeja y credenciales propias | Igual; separar si la carga lo pide |
| IA | Tope mensual configurable; costo mostrado antes de gastar | Se paga con el margen de cada plan |
| Correo, errores, analítica | Planes gratis (Resend, Sentry, PostHog) | Igual hasta que el volumen lo pida |
| Dominio | — | ~US$15/año |

Total para construir: **~US$0 + IA**. Para lanzar: **~US$45/mes + IA + revisión legal**, que se cubre con los
primeros suscriptores.

## 8. Lo que tiene que decidir Byron (solo negocio)

1. Nombre de la marca y dominio.
2. Pasarela de pagos: depende de la empresa que factura (Ecuador u otra). Ver `DECISIONES.md` §7.
3. Aprobar precios de §4 (o ajustarlos).
4. Aprobar el gasto de lanzamiento de §7 y la revisión legal.
