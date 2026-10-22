/**
 * Un tema del sistema cambia cómo se ve TODO: colores, letras, radios, bordes y sombras. Cada diseño
 * se traduce a los mismos tokens que usan los componentes, así un tema nuevo no obliga a tocar pantallas.
 */
export type Tokens = {
  fondo: string
  superficie: string
  superficie2: string
  borde: string
  tinta: string
  tenue: string
  acento: string
  acentoTinta: string
  acentoSuave: string
  ok: string
  okSuave: string
  aviso: string
  avisoSuave: string
  sombra: string
}

export type Radios = {
  /** Tarjetas y paneles, en píxeles. */
  tarjeta: number
  /** Botones y etiquetas (9999 = pastilla). */
  boton: number
}

export type Fuentes = {
  titulos: string
  texto: string
  /** Peso de los títulos (300 a 900). */
  peso: number
  /** Espaciado entre letras de los títulos, en em. */
  espaciado: number
}

/** Qué página de inicio lleva un diseño: cada uno tiene la suya, hecha a medida en `src/temas/<id>`. */
export type ConfigLanding = { tipo: 'karl' } | { tipo: 'sobrio' } | { tipo: 'propia' }

export type TemaSistema = {
  id: string
  nombre: string
  /** Origen del diseño, para reconocerlo. */
  referencia: string
  /** «claro» u «oscuro» fuerzan ese modo; «ambos» deja elegir a cada persona. */
  modo: 'claro' | 'oscuro' | 'ambos'
  claro: Tokens
  oscuro: Tokens
  radios: Radios
  fuentes: Fuentes
  landing: ConfigLanding
}

/** Lo que el super admin cambia sobre un tema: solo se guarda lo que difiere. */
export type AjusteTema = {
  claro?: Partial<Tokens>
  oscuro?: Partial<Tokens>
  radios?: Partial<Radios>
  fuentes?: Partial<Fuentes>
}

export const NOMBRES_TOKEN: Record<Exclude<keyof Tokens, 'sombra'>, string> = {
  fondo: 'Fondo de la página',
  superficie: 'Tarjetas',
  superficie2: 'Fondos suaves',
  borde: 'Bordes',
  tinta: 'Texto principal',
  tenue: 'Texto secundario',
  acento: 'Color de acción (botones)',
  acentoTinta: 'Texto sobre la acción',
  acentoSuave: 'Fondo suave de la acción',
  ok: 'Éxito',
  okSuave: 'Fondo de éxito',
  aviso: 'Advertencia',
  avisoSuave: 'Fondo de advertencia',
}
