/** Tipografías disponibles (todas de Google Fonts) y los pesos que hay que pedir de cada una. */
export const FUENTES: Record<string, { pesos: string; familia: 'sans' | 'serif' | 'display' }> = {
  Inter: { pesos: '300;400;500;600;700', familia: 'sans' },
  Geist: { pesos: '300;400;500;600;700', familia: 'sans' },
  'DM Sans': { pesos: '300;400;500;600;700', familia: 'sans' },
  Manrope: { pesos: '300;400;500;600;700', familia: 'sans' },
  'Plus Jakarta Sans': { pesos: '300;400;500;600;700', familia: 'sans' },
  'Space Grotesk': { pesos: '300;400;500;600;700', familia: 'sans' },
  Fraunces: { pesos: '300;400;500;600;700', familia: 'serif' },
  'Playfair Display': { pesos: '400;500;600;700', familia: 'serif' },
  'Bodoni Moda': { pesos: '400;500;600;700', familia: 'serif' },
  'Cormorant Garamond': { pesos: '300;400;500;600;700', familia: 'serif' },
  'Source Serif 4': { pesos: '300;400;500;600;700', familia: 'serif' },
  'Bebas Neue': { pesos: '400', familia: 'display' },
  Anton: { pesos: '400', familia: 'display' },
  'Archivo Black': { pesos: '400', familia: 'display' },
  'Changa One': { pesos: '400', familia: 'display' },
}

export const NOMBRES_FUENTE = Object.keys(FUENTES)

const PILA = {
  sans: 'ui-sans-serif, system-ui, sans-serif',
  serif: 'ui-serif, Georgia, serif',
  display: 'ui-sans-serif, Impact, sans-serif',
}

/** La familia lista para CSS; una fuente desconocida cae a la del sistema, nunca rompe la pantalla. */
export function familiaCss(nombre: string) {
  const f = FUENTES[nombre]
  return f ? `'${nombre}', ${PILA[f.familia]}` : PILA.sans
}

/** Dirección de Google Fonts para las fuentes pedidas; vacía si no hay ninguna conocida. */
export function urlGoogleFonts(nombres: string[]) {
  const partes = [...new Set(nombres)]
    .filter((n) => FUENTES[n])
    .map((n) => `family=${n.replace(/ /g, '+')}:wght@${FUENTES[n]?.pesos}`)
  return partes.length === 0
    ? ''
    : `https://fonts.googleapis.com/css2?${partes.join('&')}&display=swap`
}
