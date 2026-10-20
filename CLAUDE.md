# Sistema Canadá · guía para trabajar en este proyecto

Plataforma por suscripción que lleva a una persona de Latinoamérica desde cero hasta aterrizar y establecerse en
Canadá. Dueño y primer usuario: Byron Cujano.

**Al empezar una sesión, lee en este orden:** `docs/ESTADO.md` → `docs/PLAN.md` → `docs/ARQUITECTURA.md` →
`docs/DECISIONES.md` → `docs/REGLAS-DE-DESARROLLO.md`. No le pidas contexto a Byron: está todo ahí.

## El usuario
- Byron escribe en español: responde en español, directo y sin relleno.
- Quiere avanzar: decide con buenos defaults y pregunta solo decisiones de negocio. Si dice «no ejecutes aún», analiza y
  propone sin tocar nada.
- Costo cero mientras se construye; di el costo mensual antes de proponer algo que cueste.

## Reglas que no se negocian (detalle en `docs/REGLAS-DE-DESARROLLO.md`)
- **Ningún número lo escribe un modelo:** los puntos, cortes, montos y plazos salen de `lib/reglas` o de datos oficiales,
  con su cuenta y su fuente.
- **Toda regla migratoria tiene fuente oficial, vigencia y fecha de verificación;** lo no verificado no entra en cálculos.
- **Información, no representación** (IRPA art. 91). Estrategia agresiva sí; ayudar a falsear información nunca.
- **Peor perfil, más útil:** nunca «no calificas» sin la escalera de qué hacer.
- Nada se copia de otros repos; se leen para aprender.
- Ayuda en cada término; lecturas en cada resultado; español con tildes y ñ; nada de «próximamente».

## Código
- Capas: `src/app` rutas delgadas · `src/modulos/<módulo>` · `src/server` (`import 'server-only'`) · `src/lib` puro.
- TypeScript estricto, zod en los bordes, archivos de 300 líneas como máximo, nombres y comentarios en español.
- Biome: comillas simples, sin `;`, 100 columnas, LF. Migraciones append-only en `supabase/migrations/`.
- Antes de decir «listo»: `pnpm check` y `pnpm build`. Trabajo en rama y PR; nada directo a `main`.
- **Claude une sus propios PR** (Byron, 2026-10-20): con CI verde, abre el PR y lo une sin pedir que Byron haga clic. Byron no
  tiene que tocar PR. Nada se sube directo a `main`: el PR es la red de seguridad (CI) y no le cuesta trabajo a Byron.

<!-- AIUDA-CONOCIMIENTO:INICIO (no editar a mano; lo regenera la sincronización) -->
## Reglas universales de Aiuda
- Los skills `aiuda-*` de `.claude/skills/` aplican a todo trabajo en este repo. Si una tarea toca seguridad, datos personales, diseño, textos al cliente, agentes de WhatsApp o competencia, úsalos antes de escribir código.
- Habla al usuario en español, con tildes y ñ, en lenguaje de cliente: qué hacer, no cómo está hecho por dentro. No reveles el stack interno (Chatwoot, n8n, etc.) en pantallas ni textos para clientes.
- Nunca imprimas, copies ni subas valores de claves o tokens. Si encuentras uno expuesto, repórtalo sin repetirlo.
- Todo sistema cumple SPDP-SPD-2026-0009-R y la LOPDP: todo asistente automático que habla con una persona se presenta como «asistente virtual automático» en el primer mensaje, ofrece pasar con una persona y nunca niega serlo si le preguntan; ver `aiuda-cumplimiento-spdp`.
- Ningún número lo inventa un modelo: sale de datos del sistema con su origen, o se dice que falta.
- Trabaja en rama y con solicitud de revisión; no hagas push directo a la rama principal ni reescribas historial.
- Corre pruebas, tipos y compilación antes de decir que algo está listo; reporta lo que no pudiste verificar.
- Si descubres una regla o técnica útil para otros sistemas, no la guardes solo aquí: déjala como propuesta (`aiuda-actualizar-conocimiento`).
- Si un skill contradice lo que ves en el código, avisa en tu reporte; no lo ignores en silencio.
<!-- AIUDA-CONOCIMIENTO:FIN -->

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
