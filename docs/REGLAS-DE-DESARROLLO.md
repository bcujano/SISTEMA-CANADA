# Reglas de desarrollo

Las buenas prácticas de este sistema. Salen de lo aprendido en crm-321, creator y el centro `aiuda-conocimiento`
(lo que funcionó y lo que costó caro) y de prácticas de equipos de primer nivel. Si una pantalla o un cambio no las
cumple, no está terminado.

## A. Producto

1. **Ningún número lo escribe un modelo.** Puntos, cortes, montos, plazos y probabilidades salen del motor de reglas o
   de datos oficiales, con su cuenta y su fuente. Si falta el dato, se dice qué falta y cómo obtenerlo.
2. **Toda regla tiene fuente oficial, vigencia y fecha de verificación.** Lo no verificado se marca como tal en
   pantalla y no entra en cálculos.
3. **Todo término lleva su ayuda:** qué es · de dónde sale · cómo te afecta · ejemplo (glosario único).
4. **Todo resultado se interpreta solo:** bloque de lecturas plegable que dice qué decisión sale y qué hacer después.
5. **Escrito para la persona, no para el desarrollador.** Español claro, tuteo, sin jerga. Términos oficiales en su
   idioma original con la explicación al lado: «ITA (invitación a aplicar)».
6. **Nunca «no calificas» a secas:** siempre la escalera de qué mejorar, en qué orden y con qué impacto.
7. **Información, no representación** (IRPA art. 91): mostramos reglas y opciones; no llenamos ni enviamos
   aplicaciones; la asesoría formal es del RCIC o abogado.
8. **Nada de «próximamente»:** o funciona o no se muestra.
9. **Una función, un lugar:** el CRS se calcula solo en `lib/reglas`; los precios salen solo de `planes`; los
   programas solo de `programas`.
10. **El asistente se presenta como asistente virtual automático**, ofrece pasar con una persona y nunca lo niega.

## B. Código

1. **Capas:** `app/` solo rutas · `modulos/` casos de uso y UI por módulo · `server/` (`import 'server-only'`) lo que
   toca base, IA, pagos o secretos · `lib/` dominio puro sin red. `app/` nunca importa el cliente con service role.
2. **TypeScript estricto**, sin `any` sin justificar; entradas validadas con zod en el borde (formularios, webhooks, IA).
3. **Archivos de 300 líneas como máximo;** se divide por responsabilidad.
4. **Nombres de dominio y comentarios en español**; los comentarios explican el porqué, no el qué.
5. **Biome:** comillas simples, sin punto y coma, 100 columnas, 2 espacios, comas finales, LF.
6. **Leer antes de escribir;** preferir editar sobre reescribir; nada de parches a ciegas.
7. **Nada se borra** (`eliminado_en`), salvo el borrado que pide el usuario por sus datos. Evaluaciones inmutables.
8. **Migraciones append-only** (`supabase/migrations/000N_nombre.sql`); una migración aplicada nunca se edita.
9. **Dependencias fijadas** con lockfile; versiones exactas; nada sin mantenimiento activo.
10. **Next 16 y React 19 cambian APIs:** leer la documentación del paquete instalado antes de usar algo nuevo.

## C. Datos y seguridad

1. **Ningún secreto en el repo.** `.env.example` con todos los nombres y su explicación; prueba que falla si aparece una llave.
2. **RLS con políticas en toda tabla de usuario**, y pruebas de aislamiento (el usuario A no ve el caso de B).
3. **Webhooks con firma o secreto en tiempo constante, idempotentes** (pagos, n8n, Chatwoot).
4. **Rutas públicas:** validación, límite por IP, nunca datos internos.
5. **Documentos sensibles** en bucket privado, URLs firmadas cortas, nunca en registros ni en prompts sin necesidad.
6. **Preproducción y producción separadas;** las pruebas nunca escriben en producción ni disparan pagos o mensajes reales.
7. **Escrituras masivas en lote y con pausa** (Supabase gratis tiene Disk IO limitado; el CRM se cayó por eso).
8. **IA con tope** por usuario y global; el costo se registra y se muestra antes de gastar en procesos grandes.

## D. Proceso

1. **Trabajo en rama y PR;** nada directo a `main`; nunca reescribir historial.
2. **Gate antes de decir «listo»:** `pnpm check` (tipos + lint + pruebas) y `pnpm build` en verde. Lo que no se pudo
   verificar se reporta.
3. **Cada error real se vuelve prueba** antes de arreglarlo.
4. **Reglas de inmigración con pruebas doradas** contra la calculadora oficial.
5. **Cada pantalla se revisa en 375 px y 1440 px**, en claro y oscuro, con captura, antes de darla por terminada.
6. **Documentación viva:** `docs/ESTADO.md` dice qué está hecho y qué sigue; `docs/DECISIONES.md` el porqué. Al
   cerrar una sesión, ESTADO queda al día y nada pendiente queda solo en el chat.
7. **Lo aprendido que sirve a otros sistemas** se propone a `aiuda-conocimiento` (`propuestas/`).
8. **A Byron se le preguntan solo decisiones de negocio;** lo técnico se investiga y se decide con recomendación.

## E. Diseño premium

1. **Un acento, el resto neutro;** tipografía con carácter (serif para títulos, sans para lectura); escala de espacio
   4/8/12/16/24/32/48/64; tokens como variables CSS, nunca colores sueltos.
2. **Modo claro y oscuro** desde el primer día; contraste AA (4,5:1), foco visible, objetivos táctiles de 44 px o más.
3. **Anti-relleno:** sin degradados agresivos, sin emojis como viñetas, sin orbes de «IA», sin muros de logos.
4. **Estados completos:** cargando (esqueleto), vacío (qué falta y qué hacer), error (qué pasó y cómo seguir).
5. **Movimiento sutil** y con `prefers-reduced-motion`.
6. **Rendimiento es diseño:** LCP < 2,5 s en móvil, sin saltos de diseño, imágenes WebP/AVIF.
7. **Ningún texto sobre fotos** en landings y piezas; la confianza la dan datos con fuente, no adornos.
