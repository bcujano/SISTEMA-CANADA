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

### 7. Pasarela de pagos (propuesta, falta decisión)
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
