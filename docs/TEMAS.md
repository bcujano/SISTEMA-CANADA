# Temas de diseño · hoja para llenar

Aquí pegas el código de cada diseño. Un **tema** cambia cómo se ve todo el sistema (colores, letras, bordes, sombras)
y, si quieres, trae su propia **página de inicio** (landing). El super admin elige cuál está activo desde `/admin`.

**Cómo usar este archivo**
1. Copia el bloque «PLANTILLA DE TEMA» al final, una vez por cada diseño.
2. Llena lo que tengas; lo que dejes vacío lo completo yo respetando el espíritu del diseño.
3. Pega el código tal cual (HTML, CSS, JS, SVG). Yo lo convierto a componentes sin cambiar cómo se ve.
4. Me pasas el archivo lleno (o lo pegas en el chat). Lo que no sea tuyo (imágenes, tipografías con licencia), dime de dónde sale.

**Reglas que cuidamos siempre** (no hace falta que las pongas, pero ayudan a pensar el diseño)
- Debe verse bien en celular (375 px) y en escritorio, en claro y en oscuro (o dime si el tema es solo de un modo).
- Nada de números, testimonios o logos de empresas inventados en la landing. Las cifras reales las pongo yo desde los datos oficiales.
- No usar la bandera ni escudos oficiales del Gobierno de Canadá como si fuéramos una página oficial: sí se pueden usar hojas de arce, paisajes, rojo y blanco como estilo.
- Animaciones de scroll: respetan «reducir movimiento» del dispositivo.

---

## Variables que puede cambiar un tema (los «tokens»)

Estas son las que usa hoy el sistema. Un tema define el mismo conjunto, para claro y para oscuro:

| Variable | Para qué sirve |
|---|---|
| `--fondo` | Fondo de la página |
| `--superficie` | Tarjetas |
| `--superficie-2` | Fondos suaves dentro de tarjetas |
| `--borde` | Líneas y bordes |
| `--tinta` | Texto principal |
| `--tenue` | Texto secundario |
| `--acento` | Botones y enlaces principales |
| `--acento-tinta` | Texto sobre el acento |
| `--acento-suave` | Fondo suave del acento |
| `--ok` / `--ok-suave` | Éxito |
| `--aviso` / `--aviso-suave` | Advertencia |
| `--sombra` | Sombra de tarjetas |
| `--fuente-titulos` / `--fuente-texto` | Familias de letra |

---

## EJEMPLO ya lleno: «Arce sobrio» (el que está activo hoy)

**id:** `arce-sobrio` · **nombre:** Arce sobrio · **modo:** claro y oscuro

```css
:root[data-tema="arce-sobrio"] {
  --fondo: #f7f6f2; --superficie: #ffffff; --superficie-2: #f0eee8; --borde: #e3e0d8;
  --tinta: #15171a; --tenue: #5b5f66; --acento: #a3192b; --acento-tinta: #ffffff; --acento-suave: #f6e7e8;
  --ok: #1f6b45; --ok-suave: #e5f2ea; --aviso: #8a5a00; --aviso-suave: #fbf1dc;
  --sombra: 0 1px 2px rgb(20 20 20 / 0.04), 0 8px 24px rgb(20 20 20 / 0.05);
}
```
Tipografías: títulos Fraunces, texto Inter.

---

## PLANTILLA DE TEMA (copia desde aquí)

### Tema N: «nombre del tema»

**id** (sin espacios ni tildes, ej. `canada-aurora`):
**nombre para mostrar:**
**para qué momento sirve** (ej. campaña de anuncios, sistema interno, ambos):
**modo:** claro / oscuro / ambos

#### 1. Colores — modo claro
```css
:root[data-tema="ID"] {
  /* pega aquí las variables de la tabla de arriba */
}
```

#### 2. Colores — modo oscuro (si aplica)
```css
:root[data-tema="ID"][data-theme="dark"] {
}
```

#### 3. Tipografía
- Títulos (nombre en Google Fonts o archivo):
- Texto:
- Números (opcional):

#### 4. Landing (página de inicio)
Pega aquí el HTML completo de la landing. Si tiene secciones, márcalas con comentarios (`<!-- HERO -->`, `<!-- RECORRIDO -->`, `<!-- PLANES -->`…).
```html
```

#### 5. CSS de la landing
```css
```

#### 6. JavaScript / animaciones (scroll, parallax, contadores…)
```js
```

#### 7. Recursos
- SVG de hojas de arce / ilustraciones (pega el código SVG o dime el archivo):
- Imágenes o videos (archivo o enlace, y de dónde salen):
- Íconos:

#### 8. Notas para mí
(Qué sensación debe dar, qué no tocar, referencias de páginas que te gustan.)

---
