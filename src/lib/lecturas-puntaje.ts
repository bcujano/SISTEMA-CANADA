import type { Lectura } from './lecturas'
import type { Mejora } from './reglas/mejoras'
import { categoriaEnEspanol, type Ronda } from './rondas'

/**
 * Lecturas del resultado de la calculadora. Todas son cuentas sobre el puntaje calculado y las
 * rondas oficiales; si falta un dato, la lectura no aparece.
 */
export function lecturasPuntaje(total: number, rondas: Ronda[], mejoras: Mejora[]): Lectura[] {
  const lecturas: Lectura[] = []

  // Última ronda de cada categoría, entre las 20 más recientes.
  const porCategoria = new Map<string, Ronda>()
  for (const r of rondas.slice(0, 20)) {
    const c = categoriaEnEspanol(r.categoria)
    if (!porCategoria.has(c)) porCategoria.set(c, r)
  }
  const alcanzadas = [...porCategoria.entries()].filter(([, r]) => total >= r.corte)
  if (alcanzadas.length > 0) {
    lecturas.push({
      titulo: `Tu puntaje supera el último corte de ${alcanzadas.length} categoría(s)`,
      texto: `${alcanzadas.map(([c, r]) => `${c} (${r.corte})`).join(', ')}. Solo cuenta si cumples los requisitos de esa categoría: revisa cuál aplica a tu experiencia.`,
      fuente: 'rondas oficiales de IRCC',
      tono: 'oportunidad',
    })
  }

  const mejorGeneral = [...porCategoria.values()].sort((a, b) => a.corte - b.corte)
  const masBaja = mejorGeneral.find((r) => r.corte > total)
  if (masBaja) {
    lecturas.push({
      titulo: `Te faltan ${masBaja.corte - total} puntos para el corte más cercano`,
      texto: `${categoriaEnEspanol(masBaja.categoria)}: ${masBaja.corte} puntos en la ronda #${masBaja.etiqueta}.`,
      fuente: 'rondas oficiales de IRCC',
      tono: 'dato',
    })
  }

  const mejor = mejoras.find((m) => m.tipo === 'mejora' && m.id !== 'nominacion')
  if (mejor) {
    lecturas.push({
      titulo: `Tu mejor escalón: +${mejor.puntos} puntos`,
      texto: `${mejor.accion}. ${mejor.explicacion}`,
      fuente: 'recálculo con las tablas oficiales del CRS',
      tono: 'oportunidad',
    })
  }

  const edad = mejoras.find((m) => m.id === 'edad')
  if (edad) {
    lecturas.push({
      titulo: `En un año pierdes ${-edad.puntos} puntos solo por la edad`,
      texto: 'Conviene avanzar con las pruebas y documentos antes de tu próximo cumpleaños.',
      fuente: 'tabla oficial de edad del CRS',
      tono: 'alerta',
    })
  }

  return lecturas
}
