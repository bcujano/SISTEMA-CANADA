# design.md · diseños de la página de inicio

Aquí pegas el código de cada diseño, **tal como lo generas** (referencia de estilo con colores, tipografías, componentes, qué hacer
y qué no, e inicio rápido en CSS). No hace falta ordenarlo ni recortarlo: pégalo completo debajo de su encabezado.

**Cómo funciona**
1. Pega cada diseño bajo su encabezado `# DISEÑO N`. Hay diez espacios.
2. Mándame el archivo (o pega en el chat solo el diseño que quieras que haga).
3. Yo convierto cada diseño en una página de inicio completa y la agrego a la lista. El super administrador elige cuál está
   activa en **Equipo → Diseño** y puede verlos todos antes de activarlos con el botón «Ver».
4. Yo adapto el diseño a Canadá y a la venta (hojas de arce, recorrido con scroll, botón de empezar) respetando su estilo, y
   te aviso qué cambié.

**Lo que cuido siempre:** que se vea bien en celular y escritorio; que las cifras sean reales (nunca inventadas); que no se use la
bandera ni el escudo oficial como si fuéramos el Gobierno de Canadá; que el movimiento respete «reducir movimiento» del
dispositivo; y que el botón de empezar sea claro.

**Estado de los diseños**
| # | Nombre | Estado |
|---|---|---|
| 0 | Arce sobrio | Hecho (el original del sistema) |
| 1 | Karl · Postal de Canadá | Hecho |
| 2 a 10 | — | Por llenar |

---

# DISEÑO 1 · Karl (Postal de Canadá)

# Karl — Style Reference
> Pop-up storybook diorama on a sunny afternoon

**Theme:** light

Karl's site is a motion-designer portfolio told entirely through hand-illustrated cartoon scenes — Dutch canal houses wrapping around a blue globe, white clouds drifting across a bright yellow sky, curved display text orbiting the composition. The chrome around the illustration is intentionally minimal: a single row of centered uppercase nav links in Arial, and one custom display face (Changa One) that carries every headline with stacked, almost overprinted weight. Surfaces are flat and saturated rather than shaded or elevated; the 1440px border-radius is used as a compositional device to carve circular/oval focal elements out of the yellow canvas, not as a card radius. The whole experience reads like a pop-up storybook spread — flat color, no shadows, no gradients, no UI density — where the illustration IS the interface and text is laid on top as playful signage.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Signal Yellow | `#ffe600` | `--color-signal-yellow` | Full-bleed page and section background |
| Globe Azure | `#007fff` | `--color-globe-azure` | Hero focal surface; white text sits directly on this blue |
| Roof Coral | `#ef3b2c` | `--color-roof-coral` | Illustrated house roofs and accents inside the artwork only |
| Charcoal Ink | `#333333` | `--color-charcoal-ink` | All body text, nav link text, borders and linework |
| Cloud White | `#ffffff` | `--color-cloud-white` | Display text over the blue globe, clouds, windows |

## Tokens — Typography

- **Changa One** (weight 400 only) — sole display and headline face. Sizes 12, 20, 32, 50, 75px. Line height compresses as size grows: 0.72 at 75px, 0.80 at 50px, 1.00 at 32px, 1.25 at 20px. Substitutes: Bowlby One, Lilita One, Sniglet.
- **Arial** (weight 400) — nav links only, 14px, line-height 1.43.

## Tokens — Spacing & Shapes

Base unit 4px · spacing 10 / 20 / 45px · section gap 45px · element gap 20px · radius: cards 0, buttons 0, pills 0, globe 1440px.

## Components

- **Top centered nav:** one row of five uppercase links, 14px Arial, #333333, padding 10px 20px, no background; active item has a 20px-wide #333333 border-bottom.
- **Full-bleed illustrated hero:** #ffe600 viewport; a #007fff circle (radius 1440px) rises from the bottom edge with white Changa One text curved along its arc; illustrated houses and clouds sit directly on the yellow.
- **Curved display headline:** 75px Changa One, white, each line rotated along the arc, line-height 0.72 so lines overlap.
- **Self-intro statement:** 50px Changa One white, floating on yellow, slightly rotated, no container.

## Do's and Don'ts

Do: yellow as unbroken canvas; Changa One 75px / 0.72 for display; 1440px radius only for circles; hard cuts between full-bleed scenes; depth through stacked illustration layers.
Don't: no shadows, glows or blur; no small radii; no second font or bold Changa One; no max-width content column; no coral on UI chrome or text; no fill on buttons.

## Surfaces

0 · Sunny Sky `#ffe600` (page canvas) · 1 · Globe Sphere `#007fff` (circular focal surface).

## Imagery

No photography. Flat vector cartoon, chunky outlines; limited palette inside artwork: coral roofs, muted grays for walls, white windows and clouds, dark ink linework. Full-bleed, unrounded, unbordered.

## Layout

Full-bleed viewport-height scenes, no container, text overlaid as signage, hard cuts between scenes, no card grid.

## Quick Start

```css
:root {
  --color-signal-yellow: #ffe600;
  --color-globe-azure: #007fff;
  --color-roof-coral: #ef3b2c;
  --color-charcoal-ink: #333333;
  --color-cloud-white: #ffffff;
  --font-changa-one: 'Changa One', ui-sans-serif, system-ui, sans-serif;
  --font-arial: 'Arial', ui-sans-serif, system-ui, sans-serif;
  --radius-full: 1440px;
}
```

---

# DISEÑO 2 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 3 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 4 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 5 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 6 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 7 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 8 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 9 · (nombre)

<!-- Pega aquí el diseño completo -->

---

# DISEÑO 10 · (nombre)

<!-- Pega aquí el diseño completo -->

---

