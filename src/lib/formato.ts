// Formatos para pantalla. Fechas oficiales vienen como AAAA-MM-DD y se muestran sin zona horaria
// para que nunca se corran un día.

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

export function fechaLarga(iso: string) {
  const [anio, mes, dia] = iso.split('-').map(Number)
  if (!anio || !mes || !dia) return iso
  return `${dia} de ${MESES[mes - 1]} de ${anio}`
}

export function miles(n: number) {
  return new Intl.NumberFormat('es', { useGrouping: true }).format(n).replace(/\s/g, '.')
}

export function dinero(n: number, moneda: string) {
  return new Intl.NumberFormat('es', {
    style: 'currency',
    currency: moneda,
    maximumFractionDigits: 0,
  })
    .format(n)
    .replace(/\s/g, ' ')
}

const MESES_EN = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]

/** «October 12, 2026» (como lo publica IRCC) → «12 de octubre de 2026»; si no se reconoce, queda igual. */
export function fechaInglesa(texto: string) {
  const m = texto.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/)
  const mes = m ? MESES_EN.indexOf((m[1] ?? '').toLowerCase()) : -1
  if (!m || mes < 0) return texto
  return `${Number(m[2])} de ${MESES[mes]} de ${m[3]}`
}
