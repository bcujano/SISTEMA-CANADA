# Decisiones

Registro breve de decisiones y su porqué. La más reciente al final. Si una cambia, se agrega otra entrada; no se
reescribe la historia. «Propuesta» = falta la aprobación de Byron.

### 1. Producto inicial completo y listo para suscriptores (Byron, 2026-10-18)
No hay «versión para después»: el lanzamiento incluye los diez módulos de `PLAN.md` §3. Se optimiza y escala sobre esa base.

### 2. Peor perfil, más útil (Byron, 2026-10-18)
El sistema debe servirle a un PhD y a alguien sin título ni inglés, y ser más útil cuanto menos calificado sea el perfil:
«encontrarle el camino a como dé lugar». Por eso el motor nunca responde «no calificas» sin la escalera de qué hacer.

### 3. Análisis de cada caso al estilo CREATOR (Byron, 2026-10-18)
Se toma el **método** de `bcujano/creator`, no su código: la IA aporta hallazgos y factores con su fuente; el código hace
las cuentas y aplica las reglas contra inventar; si falta un dato, aparece la pregunta exacta para obtenerlo; cada
evaluación es una versión inmutable. Aquí los «dolores ocultos» se vuelven **caminos ocultos** (ej.: la pareja con mejor
perfil como solicitante principal, el francés como atajo, una provincia que pide su ocupación).

### 4. Nada se copia de otros repos (Byron, 2026-10-18)
crm-321 y creator se leen para entender utilidad, flujo y lecciones. Todo el código de este repo se escribe nuevo, con las
reglas de `REGLAS-DE-DESARROLLO.md`.

### 5. Posición legal: herramienta de información + red de RCIC (Byron, 2026-10-18)
Las dos cosas a la vez: (a) herramienta de información y organización con avisos claros, que también usan los RCIC
(plan Profesional); (b) alianzas con RCIC y abogados para la asesoría formal. Límites por IRPA art. 91: no asesorar ni
representar por pago, no llenar ni enviar aplicaciones, no presentarse como consultor. La red respeta el código del CICC
(los pagos a quien consigue clientes tienen reglas propias; verificar antes de diseñar la comisión). Revisión de un
abogado canadiense antes de cobrar.

### 6. Estrategia agresiva, sin mentir (Claude, 2026-10-18; propuesta)
Se incluyen todas las estrategias legales (optimizar el CRS, rondas por categoría, provincias con poca competencia,
francés, estudio como puente, pareja como principal, orden de las pruebas). Nunca se ayuda a falsear información: la
*misrepresentation* (IRPA art. 40) significa 5 años de prohibición. Cada estrategia lleva su nivel de riesgo y su fuente.

### 7. Pasarela de pagos (reemplazada por §12)
Opciones: (a) un *merchant of record* (Paddle o Lemon Squeezy) que cobra tarjetas internacionales, maneja impuestos y
suscripciones y paga al dueño; (b) PayPal suscripciones; (c) PayPhone (Ecuador, ya usado en el CRM), que sirve para Ecuador
pero no para toda la región. Recomendación: **(a)** por cobertura regional y menos carga fiscal. **Sin verificar:** que
paguen a una empresa o persona en Ecuador. Se verifica antes de construir el bloque 7.

### 8. Costo cero mientras se construye (Byron, 2026-10-18)
Todo en planes gratis mientras el único usuario sea Byron. Al lanzar: Vercel Pro (Hobby prohíbe uso comercial) y Supabase
Pro (copias de seguridad, sin pausas). Reutilizar las instancias de n8n y Chatwoot que ya existen en Railway, con cuenta,
bandeja y credenciales propias (independencia entre negocios).

### 9. Reglas versionadas con vigencia (Claude, 2026-10-18; propuesta)
Las reglas de inmigración cambian seguido y con fecha de entrada en vigor anunciada antes (ej.: anuncio del 16-oct-2026
para el 3-nov-2026). Cada parámetro guarda `vigente_desde`/`vigente_hasta`, fuente y fecha de verificación, para calcular
«hoy» y «desde la fecha X» y avisar a quien le afecta.

### 10. Cambios de reglas con revisión humana (Claude, 2026-10-18; propuesta)
Los hechos (una ronda nueva) se publican solos. Un cambio de regla detectado espera revisión antes de afectar cálculos.

### 11. Stack (Claude, 2026-10-18; propuesta)
Next.js 16 + React 19 + TypeScript estricto + Tailwind 4 + Supabase + Vercel; pnpm; Biome; Vitest + Playwright; zod;
GitHub Actions. Es el stack que Byron ya opera, así que no suma cuentas ni aprendizaje. Monolito modular.

### 12. Cobro a través de la LLC de EE. UU. (Byron, 2026-10-18; pasos por verificar)
Factura Byron por su LLC de EE. UU. (tiene el número del IRS, sin cuenta de banco). Quiere disponer de los fondos rápido
(PayPal u otra pasarela segura; Binance mencionada). Propuesta:
1. **Cuenta de la LLC:** Mercury, Relay o Wise Business aceptan dueños no residentes con EIN, pero en 2025–2026 piden más
   requisitos (dirección real en EE. UU.). **Sin verificar** que acepten a un dueño residente en Ecuador: preguntar a cada uno.
2. **Cobro con *merchant of record*** (Lemon Squeezy, de Stripe, o Paddle): cobra tarjetas de toda la región, maneja
   suscripciones mensuales/anuales y **cobra y declara el IVA a los servicios digitales que exigen los países del
   cliente** (impuesto que paga el cliente, no Byron). Lemon Squeezy paga a banco o a PayPal. Comisión en fuentes
   secundarias: 5 % + US$0,50 más recargos (internacional, PayPal, suscripción): **verificar en su página oficial**.
3. **PayPal** como segunda opción de pago en el checkout.
4. **Binance (cripto):** no maneja suscripciones recurrentes de forma nativa. Queda fuera del lanzamiento; se puede sumar
   después como pago anual opcional.
La pasarela se elige al llegar al bloque 7, con lo verificado.

### 13. Impuestos: lo legal, al mínimo (Claude, 2026-10-18)
Byron pidió no pagar impuestos por este negocio. El sistema se diseña para **pagar lo mínimo que permite la ley, no para
evadir**. Lo que se sabe (fuentes secundarias; confirmar con un contador internacional):
- Una LLC de un solo dueño extranjero, sin oficina, empleados ni actividad en EE. UU., normalmente no paga impuesto federal
  sobre la renta en EE. UU., pero **debe presentar cada año el Formulario 5472 con un 1120 pro forma**, tenga o no
  ingresos. No hacerlo tiene multa de US$25.000 por año.
- Si Byron es residente fiscal de Ecuador, Ecuador grava su renta mundial, incluidas las ganancias de la LLC. Cómo
  declararlas con el menor costo legal lo define un contador.
- El IVA de cada país del cliente lo maneja el *merchant of record* (§12).

### 14. Hosting gratis con uso comercial (Claude, 2026-10-18; propuesta)
Vercel Hobby prohíbe el uso comercial. Propuesta: lanzar en Cloudflare (gratis con uso comercial, corre Next.js) y pasar
a Vercel Pro (US$20/mes) solo si algo no funciona. Supabase Pro (US$25/mes) sí desde el primer suscriptor que paga.
Precios aprobados por Byron el 2026-10-18, con pago mensual y anual (PLAN §4).

### 15. Cobro como persona mientras la LLC está vencida (Byron, 2026-10-18)
La LLC no renovó este año y su EIN no sirve hasta regularizarla. Byron tiene cuenta de banco personal en EE. UU. y pidió
«lo importante es que funcione y dé resultados». Se arranca cobrando **como persona**: un *merchant of record* que acepte
vendedores individuales (Lemon Squeezy lo permite; verificar en su alta) y pague a la cuenta personal o a PayPal. La LLC
se regulariza después con el contador (renovación estatal y Formularios 5472 de los años en que existió). Reemplaza el
paso 1 de §12 mientras tanto.

### 16. Motor de reglas en el navegador (Claude, 2026-10-18)
El motor (`src/lib/reglas`) es puro, así la calculadora corre en el dispositivo de la persona: nada de lo que escribe sale
de su teléfono hasta que crea su cuenta. Es privacidad real y además cuesta cero en servidor.

### 17. Diagnóstico sin probabilidades y sin supuestos (Claude, 2026-10-18)
El mapa de caminos ordena por estado (cumples, falta un dato, pasos que faltan) y no muestra «probabilidad de éxito»:
no hay dato oficial que la respalde. Un campo que la persona deja vacío llega al motor como «no lo dijo» y se convierte
en la pregunta exacta, nunca en un supuesto. Las vías que no aplican (por ejemplo, Experiencia Internacional para un
país sin convenio) se muestran cerradas, con el porqué.

### 18. Datos oficiales como archivos hasta tener base de datos (Claude, 2026-10-19)
Mientras no exista el proyecto de Supabase, los datos oficiales procesados viven en `public/datos/*.json` (empleadores
con LMIA ~8 MB, demanda del Job Bank ~0,5 MB) y las pantallas los leen en el navegador. Una Action semanal los
actualiza y abre PR, así nada cambia sin revisión. Al pasar a Supabase, la ingesta escribe en tablas y los archivos se
retiran. Costo cero. Las listas de prospección y las ocupaciones elegidas se guardan por ahora en el navegador.

### 19. Cuentas desde el navegador, datos en `casos.datos` (Claude, 2026-10-20)
Las cuentas usan Supabase Auth con enlace por correo y la llave pública; lo que cada persona ve lo decide la seguridad por
fila, ya probada. Perfil, ocupaciones y lista de empleadores se guardan por clave en `casos.datos` (JSON) con cola de
guardados para no pisarse. Sin cuenta, todo queda en el dispositivo (privacidad por defecto, decisión 16). Se pasa a tablas
propias cuando haga falta compartir con un RCIC o consultar por campo. Aceptar el aviso de privacidad es requisito para
pedir el enlace y queda registrado con versión y fecha.

### 20. Producto SaaS: roles, barra lateral y garantía de acción (Byron y Claude, 2026-10-20)
Byron pide un sistema vendible tipo SaaS: acceso con correo y contraseña; roles super admin, admin y usuario (se agrega
profesional para RCIC aliados); menú en barra lateral; tema claro y oscuro; landing de alta conversión con «Cómo usar»; IA y
profesionales como ventaja. El rol (qué puede administrar) es independiente del plan (qué funciones usa) y se aplica en la base,
no en la pantalla. Por ahora: invitados sin cobro, sin RCIC firmado (no se promete en textos), confirmación de correo apagada
hasta el lanzamiento, marca provisional y dirección de Vercel. Garantía propuesta (pendiente de aprobar y de revisión legal):
14 días, 100 % del pago, si completó las 4 tareas de arranque; no cubre resultados de visa ni empleo, tarifas de terceros ni
reembolsos pasados los 14 días salvo error de cobro o falla grave nuestra.

### 21. Plan Ruta cerrado en pantalla y garantía proporcional (Claude, 2026-12-24)
Empleadores, mercado y currículos piden plan Ruta también en pantalla (las funciones con IA ya se comprobaban en el
servidor; los datos oficiales son públicos, así que el cierre es de producto, no de seguridad). La meta de contactos de la
garantía es 500 o todos los empleadores de las ocupaciones elegidas si hay menos, como ya decía la página.
