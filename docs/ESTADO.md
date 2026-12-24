# Estado

Actualizado: 2026-10-18 (segunda sesión).

> **2026-12-24 · Arreglos de la auditoría** (`AUDITORIA-2026-12-23.md`): puntaje con las reglas del 2026-11-03,
> datos al 2026-12-21 y promesas corregidas. Pendiente de Byron: permiso de GitHub Actions para la actualización semanal,
> correo de soporte y forma de pago en Equipo → Configuración. Las estrategias ya generadas conservan el puntaje viejo:
> hay que armar una versión nueva.

## Hecho
- Plan maestro, arquitectura, decisiones y reglas de desarrollo (`docs/`).
- 2026-10-18, Byron: marca después; precios aprobados (mensual y anual); cobro como persona mientras la LLC está vencida.
- **Bloque 0 · Cimientos (parcial):** Next 16 + TS estricto + Tailwind 4 + Biome + Vitest; CI en GitHub Actions
  (tipos, lint, pruebas, build); prueba que falla si aparece una llave; `.env.example`; sistema de diseño claro/oscuro
  (tokens, primitivos, `<Ayuda>`, `<Lecturas>`, glosario); migración `0001_base.sql` con RLS **probada en Postgres**
  (disparador de perfil, aislamiento entre usuarios, datos oficiales de solo lectura).
- **Bloque 1 · Motor de reglas (parcial):** CRS completo, equivalencias de IELTS/CELPIP/PTE Core/TEF/TCF, grilla FSW,
  prueba de fondos y plan de mejora; cada tabla con fuente oficial y fecha de verificación (canada.ca, 2026-10-18).
- **Bloque 2 · Datos oficiales (parcial):** lectura del feed oficial de rondas con validación; tramos de distribución
  comprobados con sumas.
- **Bloque 3 · Diagnóstico y caminos (parcial):** elegibilidad por programa en `src/lib/reglas/programas/` para
  FSW, CEC, FST, PNP, Atlántico, piloto rural, piloto francófono, estudio + PGWP y Experiencia Internacional; requisitos
  leídos en canada.ca el 2026-10-18 (`datos/programas-2026-10.ts`, cada uno con su página y fecha). Cada requisito
  queda «cumple», «falta» (con el paso) o «falta el dato» (con la pregunta exacta); nada se supone. Mapa de caminos
  ordenado y lecturas (vías que cumples, a un paso, el paso que más vías abre, preguntas pendientes). Pantalla
  `/diagnostico` en el navegador, enlazada desde el menú y el inicio.
- **Datos oficiales conectados (`pnpm ingesta`):** lista de empleadores con LMIA positivo (4 trimestres, ~31.900
  empleadores) y avisos del Job Bank (3 meses, ~50.000 avisos por mes) desde open.canada.ca. Pantallas: `/empleadores`
  (prospección: filtros por ocupación, provincia, ciudad, corriente, TEER y recurrencia; lista de seguimiento por etapas
  con descarga a Excel; borrador de primer mensaje) y `/mercado` (panel de demanda por ocupación, provincia y ciudad,
  salarios por hora y tendencia). Las ocupaciones elegidas se comparten entre pantallas («mi perfil»). Action semanal
  `datos-oficiales.yml` que abre PR con los datos nuevos. Detalle en `docs/investigacion/fuentes-oficiales.md`.
- **Cuentas (código listo, falta conectarlas):** ingreso sin contraseña con enlace al correo (`/ingresar`, `/auth/callback`,
  `/cuenta`), aviso de privacidad borrador (`/privacidad`) con consentimiento versionado en `perfiles.consentimientos`, y
  guardado en la cuenta de perfil, ocupaciones y lista de empleadores dentro de `casos.datos` (sin tabla nueva). Sin las
  variables de Supabase todo sigue funcionando en el dispositivo y el menú oculta «Ingresar». Al salir se borran los datos
  del dispositivo. **No probado contra el Supabase real** (faltan las variables); probado con un cliente simulado y con
  seguridad por fila en Postgres embebido.
- **Radar arreglado en producción (2026-10-20):** el feed oficial trae dos rondas con sufijo (91a y 91b, 30-may-2018) y la
  validación rechazaba todo el feed, así que el radar salía vacío en Vercel (el archivo de prueba solo tenía 2 rondas limpias).
  Ahora se aceptan (`etiqueta` conserva «91b»), el radar usa una copia validada (`public/datos/rondas.json`, 451 rondas) si IRCC
  no responde y lo dice en pantalla con la fecha de la copia. La Action semanal actualiza la copia.
- **Producto como SaaS (2026-10-20, fases 1 y 2):** ingreso con correo y contraseña, registro con consentimiento, recuperar
  y cambiar contraseña (`/ingresar`, `/cuenta/clave`); roles `super_admin`, `admin`, `profesional`, `usuario` aplicados en la
  base (`0002_roles.sql`: nadie se sube el rol; el equipo ve a todas las personas pero no sus casos); panel `/admin` de personas;
  marco de la app con **barra lateral** (cajón en el celular) y tema claro, oscuro o automático; páginas públicas con cabecera
  mínima; `/empieza` con las 4 tareas de arranque (base de la garantía) y `/ayuda` con la guía de uso.
- **Landing, garantía, planes y asistente (2026-10-20, fase 3):** inicio de venta con cifras reales (rondas, empleadores, avisos),
  planes Explorar (gratis) y Ruta (US$249/año o US$29/mes), preguntas frecuentes y `/como-usar` público. **Garantía estricta**
  (`lib/garantia.ts`, `/garantia`, tarjeta en `/empieza`): perfil y mapa completos, ≥12 de 14 días con movimiento, ≥500 empleadores
  contactados, ≥3 provincias; borrador pendiente de revisión legal. Migración `0003_planes_y_asistente.sql` (suscripciones
  concedidas por el equipo, uso del asistente); `/admin` concede el plan Ruta. **Asistente** (`/asistente`, `api/asistente`):
  consentimiento previo, contexto del caso calculado por el motor, tope diario (`ASISTENTE_TOPE_DIARIO`, 20), modelo por
  `ASISTENTE_MODELO` (por defecto claude-opus-5-5), búsqueda oficial opcional (`ASISTENTE_BUSQUEDA=1`). **Apagado hasta poner
  `ANTHROPIC_API_KEY` en Vercel; no probado contra la API real.** Falta: ejecutar `0003` en Supabase.
- **Estrategia personal (2026-10-20, patrón de `creator`):** `/estrategia`: «Mi historia» (7 secciones libres) → análisis de IA con
  JSON validado por zod (rutas, viabilidad, tablero, puertas raras, cuidado con) → el código verifica cada NOC citado contra la
  lista oficial y le pone las cifras reales (empleadores, provincias, avisos, salario); un código inexistente se marca «sin
  verificar». Versiones inmutables en `estrategias` (`0004_estrategias.sql`, solo la dueña las ve), tablero con casillas, descarga
  en Markdown e imprimir. Tope `ESTRATEGIA_TOPE_DIARIO` (3). Falta: ejecutar `0004`; llave de IA; probar con la API real;
  salidas PDF/Word, cartas y currículos por ruta, informe para RCIC.
- **Todo conectado (2026-10-20):** «Empieza aquí» arranca con contar la historia y armar la estrategia (6 pasos); cinta de
  «siguiente paso» en cada pantalla; desde cada ruta de la estrategia se cargan sus ocupaciones en Empleadores y Mercado; el
  asistente ve la historia y la última estrategia; «Mis caminos» invita a armar la estrategia. Barra lateral más compacta (13 rem).
- **Medición para anuncios (2026-10-21):** tabla `medicion` (`0005_medicion.sql`, cualquiera registra, solo el equipo lee; sin correo ni IP),
  fuente de la primera visita (utm y fbclid), eventos de vista, clic, registro, pasos de «Empieza aquí», estrategia, asistente y pago;
  píxel de Meta con permiso (`NEXT_PUBLIC_META_PIXEL_ID`); panel `/admin/embudo` con embudo y tabla por campaña. Cobro manual de los
  primeros usuarios con plan pagado y vencimiento (`docs/COBRO-INICIAL.md`). `docs/design.md`: hoja donde Byron pega hasta 10 diseños.
- **Diseños de la página de inicio (2026-10-21):** registro `src/temas/` (arce-sobrio y karl-canada), elección en `/admin/tema` (`0006_ajustes_sitio.sql`, solo el super admin escribe), vista previa en `/vista-previa/<id>`; la landing Karl es SVG propio, scroll con avión de papel y respeta «reducir movimiento». Corregido: el plan «pagó» ahora guarda el vencimiento.
- **Todas tus puertas (2026-10-24):** `/puertas`: catálogo de ~45 vías (`src/lib/vias/`: residencia, trabajo, tratados, estudio, familia y ciudadanía por descendencia C-3, asilo y refugio con la ley C-12 y tasas de la IRB por país, humanitarias, recursos y segundas oportunidades), cada una con estado (abierta, limitada, pausada, cerrada, temporal), requisitos, por qué falla, quién valida y fuente con fecha y nivel de verificación (oficial, prensa, sin verificar). Preguntas cortas (nacionalidad, familia, francés, tratados, temor real, abuso) ordenan las vías: aplica, posible, falta el dato, no hoy con qué la abriría; la escalera muestra los cambios que más puertas abren. Las cerradas se muestran para que nadie pague por ellas. El catálogo y la lectura van a la estrategia y al asistente. Investigación base en `docs/investigacion/vias/` (con lo no verificado marcado; canada.ca bloquea la lectura automática desde aquí).
- **Currículos por perfil (2026-10-24):** `/curriculos`: «Mi trayectoria» (puestos reales; se puede pegar el CV actual y se separa sin agregar nada) → la IA desarma el historial en 5 a 7 perfiles, cada uno con su NOC verificada en la lista oficial y sus cifras (empleadores, avisos). Congruencia comprobada por código (`lib/curriculo/congruencia.ts`): cada frase lleva una cita literal del texto de la persona y ninguna cifra nueva; cargos, empresas y fechas salen siempre de la trayectoria; lo que no pasa se quita y se dice cuántas. Brechas honestas por perfil, aviso de que ante IRCC la NOC es la de las funciones reales. Hoja imprimible (PDF) y texto; contacto solo en la cuenta, nunca al modelo. Tope `CURRICULO_TOPE_DIARIO` (6); migración `0009_uso_curriculo.sql` (falta aplicarla). Investigación de vías en `docs/investigacion/vias/`.
- **Landings rehechas con movimiento (2026-10-22):** las 16 landings se reescribieron como recorridos de secciones distintas, no como plantilla: héroe animado, escenas con scroll fijado por JS (`position: fixed`, porque `html`/`body` recortan el desborde y `sticky` no funciona), cintas, paralaje, contadores y visuales SVG/canvas propios. Herramientas compartidas en `src/temas/comun/` (`Revelar`, `Paralaje`, `Contador`, `.mq`). No se compararon con los sitios reales (sin acceso a su código): la composición es interpretación de las referencias. Revisadas en 1440 y 390 px sin scroll horizontal ni errores; falta que Byron las apruebe.
- **Borrado, API de conversiones y costos (2026-10-22):** (1) «Borrar mi cuenta y mis datos» en la cuenta: la función `borrar_mi_cuenta()` (migración 0008, SQL a aplicar) borra a quien la llama y lo suyo en cascada; la medición queda anónima. (2) API de conversiones de Meta: `/api/meta` reenvía los eventos con el mismo id del píxel (deduplica) solo tras el consentimiento; necesita `META_CAPI_TOKEN` en Vercel (secreto, no va a ajustes). (3) Equipo → Costos: uso del asistente por persona × los precios por millón de tokens que el super admin escribe en Configuración (no se inventa ninguno). Privacidad actualizada (v2026-10-22).
- **Configuración y cobro desde la app (2026-10-22):** `/admin/configuracion` (solo el super admin guarda) fija el ID del píxel de Meta, el contacto de soporte, el enlace de pago de Payphone y los datos de transferencia, en `ajustes_sitio` (validados en `src/lib/ajustes-sitio.ts`). `/pagar` muestra el botón de Payphone y/o la transferencia; tras pagar, Byron da el plan en Equipo → Personas. El píxel y el contacto siguen cayendo a las variables de entorno si no hay ajuste. Pulidos: banner de Miranda y subtítulo de Bigpicture.
- **Un diseño = tema + página de inicio (2026-10-22):** los 18 diseños tienen su landing hecha a medida en `src/temas/<id>/` (como Karl): héroe, animaciones y elemento de firma propios (partículas de Atlantic, cerebro de Dala, esfera de Auros, halftone de Caldera, mural de Maciej, banner de Miranda, etc.), con fuentes de Google parecidas a las originales. El motor genérico se eliminó. Se elige desde `/admin/tema`; `/vista-previa/<id>` muestra uno sin activarlo. Revisadas en escritorio y celular (390 px) sin scroll horizontal ni errores; falta que Byron las apruebe una a una. Corregido: la lectura de ajustes mandaba la llave publicable como Bearer.
- **Temas del sistema (2026-10-21):** 18 diseños (`src/temas/sistema/`) que cambian colores, letras, radios, bordes y sombras de TODA la app y de la landing «Arce sobrio» por variables CSS; panel `/admin/tema` (probar en el navegador, activar para todos, ajustar colores/radios/letras, elegir la landing). Guardado en `ajustes_sitio` (`0007_ajustes_largos.sql`), leído con caché de 1 min. Las estructuras propias de cada diseño (partículas, mural, etc.) se hacen una por una como landing aparte.
- **Estrategia más rápida:** Sonnet por defecto (`ESTRATEGIA_MODELO`), esfuerzo bajo, tope de 170 s por proveedor y 280 s en total, cronómetro en pantalla; una respuesta cortada no se reintenta.
- **IA con respaldo (Anthropic → OpenAI → Gemini, `IA_ORDEN`; Gemini gratis solo con cuentas del equipo salvo `GEMINI_PAGO=1`):** `server/modelo.ts` prueba Anthropic y, si falla, OpenAI (`OPENAI_API_KEY`, `OPENAI_MODELO` = gpt-4.1); el error muestra el motivo del proveedor. La búsqueda oficial y el modelo principal solo en Anthropic. Probado con proveedores simulados.
- **Arreglo del enlace de recuperación** (`auth/callback` espera `initialize()` y muestra el motivo técnico).
- **Skills `aiuda-*`** copiados a `.claude/skills/` con `consumo/sincronizar.sh` del centro (main `7b649ee`).
- **Pantallas:** inicio con últimas rondas, calculadora `/puntaje` (CRS + cuenta + lecturas + escalera + FSW + fondos),
  radar `/radar`, diagnóstico `/diagnostico`, aviso legal. Revisadas en 375 px y 1440 px, claro y oscuro, sin desbordes.
- 92 pruebas en verde (12 de programas, 22 de ingesta, filtros y prospección, 6 de cuentas y seguridad por fila: del doctorado a «sin título ni inglés»), incluida la prueba de migraciones
  con seguridad por fila (`tests/migraciones.test.ts`, Postgres embebido) y la que falla si aparece una llave.

## Sigue
1. **Byron:** crear el proyecto de Supabase (gratis) y conectar el repo a Vercel (Hobby, gratis mientras solo lo usa
   Byron). Con eso: login, guardar el caso y primera publicación.
2. **Byron, para activar el acceso con contraseña y los roles:** pegar `0002_roles.sql` en el SQL Editor (después de `0001`);
   en Supabase → Authentication → Sign In / Providers → Email, apagar «Confirm email» mientras haya invitados (se enciende al
   lanzar, con correo propio); nombrarse super admin con
   `update public.perfiles set rol = 'super_admin' where correo = '<su correo>';`. Antes: (a) aplicar `supabase/migrations/0001_base.sql` en el SQL Editor del proyecto
   `sistema-canada` de Supabase; (b) en Vercel poner `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`;
   (c) en Supabase → Authentication → URL Configuration: Site URL = la dirección de Vercel y Redirect URLs con
   `https://<dirección>/**` y `http://localhost:3100/**`. Luego: probar el ingreso de punta a punta. Antes de usuarios
   reales: correo propio (SMTP) porque el de Supabase tiene un tope muy bajo de envíos; borrar mis datos (requiere ruta
   de servidor); definir `NEXT_PUBLIC_CONTACTO`; revisión legal del aviso de privacidad.
3. Ingesta programada de rondas a la tabla `rondas` (n8n o cron) y alertas por correo.
4. Conectar más datos oficiales: salarios y perspectivas por NOC y región, estadísticas LMIA, tiempos de proceso de
   IRCC, datos abiertos de residentes permanentes, Gaceta de Canadá y noticias de IRCC (feeds), y las corrientes de cada
   provincia. Cruzar demanda y empleadores con el perfil guardado de cada persona.
5. Diagnóstico, segunda parte: corrientes de las 11 provincias con PNP (empezar por las que aceptan TEER 4 y 5),
   Quebec, permiso con LMIA y movilidad francófona; edad por país en Experiencia Internacional para el resto de
   países (hoy solo Chile y Costa Rica, los únicos de Latinoamérica en la lista oficial); IA que explica el mapa.
6. Unir a `main` el PR de `bcujano/aiuda-conocimiento` (rama `claude/sistema-canada-conocimiento`); lo puede abrir
   Claude si Byron lo pide.

## Cómo trabajar (lo que una sesión nueva necesita saber)
- **Todo el trabajo está en la rama `claude/youthful-clarke-kqzds3`** (incluye la anterior, `claude/blissful-thompson-j966fw`); `main` está vacía hasta que Byron una el PR.
  Una sesión nueva parte de esa rama.
- Gate: `pnpm check` (tipos + Biome + Vitest) y `pnpm build`. Node 22 o 24, pnpm 10.
- Desarrollo sin red a canada.ca (este tipo de contenedor la bloquea):
  `RONDAS_ARCHIVO_LOCAL=$PWD/tests/fixtures/ee-rondas.json pnpm dev -p 3100` usa rondas oficiales guardadas.
- Capturas para revisar diseño: con el servidor en el 3100, `node scripts/capturas.mjs <carpeta>` (375 y 1440 px,
  claro y oscuro; avisa desbordes). Incluye el diagnóstico con dos perfiles: técnico y sin título ni prueba. Mirar
  las capturas antes de dar una pantalla por terminada.
- Fuentes oficiales: canada.ca no responde a `curl` desde el contenedor; se leen con la herramienta de lectura web.
- `next dev` agrega un bloque de reglas de Next al final de `CLAUDE.md`: se deja comiteado.
- Conocimiento compartido: la rama `claude/sistema-canada-conocimiento` de `bcujano/aiuda-conocimiento` tiene la
  propuesta de este sistema; falta abrir el PR a `main` de ese repo y unirlo (ver «Sigue» 5).
- Los skills `aiuda-*` se actualizan corriendo `consumo/sincronizar.sh /ruta/a/este/repo` desde un clon del centro.

## Abierto
- **Publicación (2026-10-20):** el repositorio ya es privado y el proyecto `sistema-canada` existe en Vercel (Hobby) conectado a
  `main`; cada unión de PR a `main` despliega solo. Falta confirmar la dirección pública y que las variables de Supabase estén
  puestas (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Byron no conecta conectores (Supabase, Vercel):
  el SQL y las variables los pone él a mano. Los datos personales siguen sin escribirse en el repo.
- Factor de salario alto del 3-nov-2026: la lista oficial de ocupaciones y la mediana aún no están publicadas en
  canada.ca (fuentes secundarias citan 30,77 dólares canadienses por hora); queda fuera del cálculo hasta verificarlo.
- Contrastar los casos dorados del CRS con la calculadora oficial de IRCC.
- Pasarela (`DECISIONES.md` §12 y §15) y contador (§13).
- Verificar si los pilotos rural y francófono aceptan experiencia fuera de Canadá: su página no lo dice. Hoy el
  diagnóstico la cuenta y lo avisa en una nota de cada piloto. (El Atlántico sí: pide permiso solo si el trabajo fue
  en Canadá.)
- Probar la ingesta de canada.ca desde fuera de este contenedor (aquí `curl` recibe respuesta vacía).
