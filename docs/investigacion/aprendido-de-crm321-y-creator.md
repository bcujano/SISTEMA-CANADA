# Lo que se toma de crm-321 y creator (método, no código)

Leído el 2026-10-18 en `bcujano/crm-321`, `bcujano/creator` y `bcujano/aiuda-conocimiento`. Nada se copió.

## Qué le entrega crm-321 a Byron (nivel de utilidad a igualar)

- **Todo en un solo lugar y conectado:** leads, pipeline, seguimientos automáticos, agente de WhatsApp (Chatwoot + n8n),
  llamadas con IA, marketing, mercado, municipio, panel de dirección con costos de IA.
- **Datos oficiales leídos sin IA** (tasas del banco central, catastro del municipio por API) y mostrados con su fuente.
  → Aquí: feed de rondas de IRCC, Job Bank, tarifas, fondos.
- **Ayuda en cada término y «Lecturas»** que dicen qué decisión sale de cada dato. → Se adopta como regla A3 y A4.
- **Super agente con herramientas y tope de gasto.** → Asistente con herramientas de cálculo y tope por plan.
- **Lo que no se repite** (sus propias lecciones): Supabase gratis caído por Disk IO; despliegues sin CI; secretos en
  nodos de n8n; documentos que se contradicen; sin pruebas automáticas.

## Qué se toma de creator (cómo analiza cada caso)

- **Entrevista con dos voces:** lo que dice el cliente y lo que anota el consultor, por separado. → Aquí: lo que declara
  el usuario y lo que confirma un documento (ej.: el resultado real del IELTS) pesan distinto.
- **La IA aporta hallazgos y factores con fuente; el código hace las cuentas** (`calcular()` rechaza dinero supuesto,
  exige al menos un dato real y admite como máximo un supuesto). → Aquí aún más estricto: los puntos salen 100 % del
  motor de reglas, y la IA solo propone qué caminos explorar y explica.
- **Dolores ocultos** (mínimo dos, con evidencia). → **Caminos ocultos** que el usuario no ve.
- **Pregunta exacta cuando falta un dato** («por cuantificar»). → «Para saber si calificas a X, falta: ¿tu experiencia
  como soldador fue a tiempo completo?».
- **Versiones inmutables y bitácora.** → Cada evaluación queda congelada con la versión de reglas que se usó.
- **Lo interno no sale** (capa única de salida pública). → Notas del RCIC y datos internos nunca llegan al usuario sin
  pasar por una capa de salida.
- **Una sola fuente para todas las salidas** (PDF, Word, presentación). → El informe del caso se arma una vez y se
  exporta a cualquier formato.
- **Un modelo por tarea y verificación del modelo antes de guardarlo** (el análisis falló en plena reunión por un nombre
  de modelo mal escrito).
- **Límite de 300 s por función en Vercel Hobby:** los análisis largos van en segundo plano con aviso al terminar.

## Reglas del centro de conocimiento que se adoptan

Ningún número lo escribe un modelo · cada afirmación con fuente o marcada como no verificada · español con tildes ·
lenguaje para el usuario · rama y PR · gate de pruebas antes de «listo» · asistente que se presenta como automático ·
independencia entre negocios · costo mostrado antes de gastar · lo aprendido se propone al centro.
