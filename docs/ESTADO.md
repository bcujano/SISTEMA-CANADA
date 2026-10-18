# Estado

Actualizado: 2026-10-18.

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
- **Pantallas:** inicio con últimas rondas, calculadora `/puntaje` (CRS + cuenta + lecturas + escalera + FSW + fondos),
  radar `/radar`, aviso legal. Revisadas en 375 px y 1440 px, claro y oscuro, sin desbordes.
- 27 pruebas en verde.

## Sigue
1. **Byron:** crear el proyecto de Supabase (gratis) y conectar el repo a Vercel (Hobby, gratis mientras solo lo usa
   Byron). Con eso: login, guardar el caso y primera publicación.
2. Autenticación (correo con enlace mágico) y guardado de evaluaciones.
3. Ingesta programada de rondas a la tabla `rondas` (n8n o cron) y alertas por correo.
4. Diagnóstico completo (bloque 3): elegibilidad por programa (CEC, FST, PNP, pilotos) y mapa de caminos.
5. Copiar los skills `aiuda-*` del centro a `.claude/skills/`.

## Abierto
- Factor de salario alto del 3-nov-2026: la lista oficial de ocupaciones y la mediana aún no están publicadas en
  canada.ca (fuentes secundarias citan 30,77 dólares canadienses por hora); queda fuera del cálculo hasta verificarlo.
- Contrastar los casos dorados del CRS con la calculadora oficial de IRCC.
- Pasarela (`DECISIONES.md` §12 y §15) y contador (§13).
- Probar la ingesta de canada.ca desde fuera de este contenedor (aquí `curl` recibe respuesta vacía).
