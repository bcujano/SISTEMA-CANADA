# Arquitectura

Estado: **propuesta para aprobar** · 2026-10-18. El porqué de cada elección está en `DECISIONES.md`.

## 1. Piezas

```
             Usuario (móvil / escritorio)            RCIC aliado
                        │                                │
                        ▼                                ▼
   ┌──────────── Cloudflare (o Vercel Pro; DECISIONES §14) ───────────┐
   │ Next.js 16 (App Router) · React 19 · TS estricto · Tailwind 4    │
   │  app/ (rutas delgadas) → server/ (lógica, service role) → lib/   │
   │  lib/reglas: motor de cálculo puro y versionado (CRS, FSW, CLB…) │
   │  Crons cortos: alertas, resúmenes                                │
   └───────┬─────────────────────┬────────────────────┬──────────────┘
           │                     │                    │
           ▼                     ▼                    ▼
   Supabase (Postgres,     Proveedor de IA       Pasarela de pagos
   Auth, Storage cifrado,  (Claude principal,    (webhooks firmados,
   pgvector, RLS)          respaldo intercambiable) idempotentes)
           ▲
           │ escribe snapshots y cambios detectados
   ┌───────┴──────── Railway ────────┐
   │ n8n: ingesta de fuentes oficiales│──► canada.ca, Gaceta, provincias, Job Bank, open.canada.ca
   │ Chatwoot: soporte por WhatsApp,  │
   │ correo y chat web                │
   └──────────────────────────────────┘
```

- **Un solo monolito modular en Next.js**, no microservicios: un equipo de una persona más Claude necesita una sola
  cosa que desplegar. Los módulos son carpetas con contrato, no servicios.
- **n8n solo para lo que es de verdad un flujo** (ingesta programada, avisos por WhatsApp, integraciones). Ninguna
  regla de negocio vive en n8n: n8n trae datos y llama a rutas del sistema.
- **Chatwoot** para la conversación humana y el soporte; el asistente del producto vive en la app.

## 2. Estructura del código

```
src/
  app/                       Solo rutas: páginas y handlers delgados
    (publico)/               Landing, precios, guías públicas, legales
    (app)/                   Área del suscriptor (layout con sesión)
      diagnostico/ caminos/ simulador/ expediente/ radar/ asistente/ dinero/ aterrizaje/ cuenta/
    (pro)/                   Espacio del RCIC
    (admin)/                 Panel de Byron
    api/                     JSON: webhooks (pagos, n8n, Chatwoot), exportes
  modulos/<modulo>/          UI y casos de uso de cada módulo (componentes, acciones del servidor)
  server/                    Solo servidor (`import 'server-only'`): datos, IA, pagos, almacenamiento, correo
  lib/                       Dominio puro e isomórfico, sin red ni base
    reglas/                  Motor de cálculo versionado (ver §4)
    perfil/                  Tipos y validación zod del perfil migratorio
    glosario.ts              Todo término en pantalla (regla A)
    lecturas/                Interpretaciones calculadas (regla B)
  components/ui/             Sistema de diseño (primitivos)
supabase/migrations/         SQL append-only
tests/                       Vitest (unidad, reglas doradas), Playwright (flujos), aislamiento RLS
docs/                        Plan, arquitectura, decisiones, estado, investigación
```

## 3. Datos (primer corte)

| Tabla | Qué guarda |
|---|---|
| `perfiles` | Usuario: país, idioma, consentimientos (con fecha y versión del texto) |
| `casos` | Un caso migratorio (titular + familia). Un usuario puede tener varios (ej.: plan A en pareja) |
| `personas_caso` | Titular, pareja, hijos: edad, estudios, idiomas, experiencia (NOC/TEER), antecedentes |
| `evaluaciones` | **Versión inmutable**: perfil congelado + versión de reglas + resultado calculado + explicación de IA |
| `fuentes` | Cada fuente oficial: URL, organismo, tipo, última lectura, hash del contenido |
| `snapshots` | Copia de cada lectura de una fuente (para auditar y detectar cambios) |
| `reglas` | Parámetros versionados: clave, valor (jsonb), `vigente_desde`, `vigente_hasta`, `fuente_id`, `verificado_en`, `verificado_por` |
| `cambios_detectados` | Diferencia entre snapshots → cola de revisión humana → publica nueva versión de regla |
| `programas` | Catálogo de vías (federales, provinciales, pilotos, Quebec, temporales) con estado abierto/pausado/cerrado y fechas |
| `rondas` | Rondas de Express Entry y provinciales (del feed oficial) |
| `conocimiento` | Fragmentos verificados con cita y embedding (pgvector) para el asistente |
| `expedientes`, `documentos` | Lista de requisitos por caso y archivos cifrados en Storage privado |
| `alertas`, `notificaciones` | Qué vigila cada usuario y qué se le envió |
| `planes`, `suscripciones`, `pagos`, `eventos_pago` | Negocio; eventos de pago idempotentes |
| `organizaciones`, `miembros`, `accesos_caso` | Despachos de RCIC y permisos para ver un caso (con consentimiento, revocable) |
| `ia_uso` | Tokens y costo por usuario, módulo y modelo (tope por plan) |
| `eventos` | Bitácora de todo lo que cambia |

Reglas: nada se borra (`eliminado_en`), salvo cuando el usuario pide borrar sus datos (borrado real, con constancia).
RLS **con políticas** en todas las tablas de usuario (el suscriptor lee lo suyo desde el navegador cuando conviene);
el servidor usa service role solo dentro de `server/` y siempre filtra por dueño. Hay pruebas de aislamiento.

## 4. Motor de reglas (el corazón)

- Funciones puras en `lib/reglas/`: `calcularCRS(perfil, reglas)`, `puntosFSW`, `clbDesde(prueba, notas)`,
  `fondosRequeridos(tamañoFamilia, reglas)`, `elegibilidad(programa, perfil, reglas)`.
- **Los parámetros no están en el código:** tablas de puntos, cortes, montos y fechas vienen de `reglas` con su
  vigencia. El código recibe «las reglas vigentes en la fecha X», así puede responder «hoy» y «desde el 3-nov-2026».
- Cada resultado devuelve **la cuenta**: factores, puntos por factor, regla usada, fuente y fecha de verificación.
- **Pruebas doradas:** perfiles con el resultado esperado tomado de la calculadora oficial de IRCC; si una regla
  cambia, la prueba obliga a revisar.
- La IA **nunca** calcula: elige qué caminos explorar, explica y pregunta lo que falta; los números los da el motor
  mediante herramientas.

## 5. IA

- Adaptador por proveedor con respaldo; el modelo se elige por tarea (análisis profundo vs. conversación rápida) y
  se verifica que exista antes de guardarlo (lección de CREATOR, decisión 19).
- Salida estructurada validada con zod; si el esquema es grande, JSON por instrucciones + zod con un reintento.
- Asistente con recuperación sobre `conocimiento` (pgvector); toda respuesta cita fuentes; si no hay fuente, dice
  que no lo sabe y ofrece un profesional.
- Tope de gasto por usuario y global; costo registrado en `ia_uso`.

## 6. Ingesta de fuentes oficiales

1. n8n lee cada fuente con su frecuencia (rondas: cada hora en días hábiles; tarifas y fondos: semanal; noticias y
   Gaceta: diario).
2. Guarda el snapshot y su hash por la ruta `/api/ingesta` (secreto propio, comparado en tiempo constante).
3. Si el contenido cambió: el sistema extrae los datos (sin IA cuando la fuente es estructurada, como el JSON de
   rondas) y crea un `cambio_detectado`.
4. **Datos de hechos** (una ronda nueva) se publican solos. **Cambios de reglas** pasan por revisión humana antes de
   afectar cálculos, porque un error ahí puede llevar a alguien a una mala decisión.
5. Al publicar, se recalculan los casos afectados y se envían las alertas.

Nota verificada el 2026-10-18: canada.ca rechaza las descargas con `curl` desde este contenedor (respuesta vacía),
pero se lee desde otros clientes. Probar la ingesta desde n8n en Railway antes de depender de ella.

## 7. Seguridad y privacidad

- Secretos solo en variables de entorno; `.env.example` con todos los nombres; prueba que falla si aparece una llave.
- Documentos en bucket privado, URLs firmadas de corta duración, cifrado en reposo; sin documentos en registros.
- Webhooks firmados (pagos, n8n, Chatwoot) e idempotentes; límite de uso por IP en rutas públicas.
- Consentimiento versionado; exportar y borrar mis datos; retención definida por tipo de dato.
- Preproducción y producción en proyectos de Supabase distintos; las pruebas nunca escriben en producción.

## 8. Calidad

- `pnpm check` = tipos + Biome + Vitest; Playwright para flujos críticos; `pnpm build`. Todo en CI en cada PR.
- Accesibilidad AA, móvil primero (375 px y 1440 px), Core Web Vitals en verde.
- Observabilidad: errores (Sentry), analítica de producto con consentimiento (PostHog), costos de IA en el panel.
