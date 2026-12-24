import type { Lectura } from './lecturas'
import type { EvaluacionPrograma } from './reglas/programas'

/**
 * Lecturas del mapa de caminos. Son conteos sobre la evaluación del motor: no hay estimaciones
 * de probabilidad, porque no existe un dato oficial que las respalde.
 */
export function lecturasCaminos(caminos: EvaluacionPrograma[]): Lectura[] {
  const lecturas: Lectura[] = []
  const residencia = caminos.filter((c) => c.tipo === 'residencia')

  const cumples = caminos.filter((c) => c.estado === 'cumples')
  if (cumples.length > 0) {
    lecturas.push({
      titulo: `Ya cumples los mínimos de ${cumples.length} vía(s)`,
      texto: `${cumples.map((c) => c.nombre).join(', ')}. Cumplir los mínimos te deja entrar; en Express Entry, además, compites por puntaje en cada ronda.`,
      fuente: 'requisitos oficiales de IRCC',
      tono: 'oportunidad',
    })
  }

  const unPaso = residencia.find(
    (c) => c.estado === 'te_falta' && c.pasos.length === 1 && !c.requisitos.some((r) => r.grande),
  )
  if (unPaso) {
    lecturas.push({
      titulo: `A un paso: ${unPaso.nombre}`,
      texto: unPaso.pasos[0],
      fuente: 'requisitos oficiales de IRCC',
      tono: 'oportunidad',
    })
  }

  // El paso que más vías de residencia abre a la vez es el primer escalón de la escalera.
  const conteo = new Map<string, string[]>()
  for (const c of residencia.filter((x) => x.estado === 'te_falta')) {
    for (const p of c.pasos) conteo.set(p, [...(conteo.get(p) ?? []), c.nombre])
  }
  const [paso, vias] = [...conteo.entries()].sort((a, b) => b[1].length - a[1].length)[0] ?? []
  if (paso && vias && vias.length > 1) {
    lecturas.push({
      titulo: `El paso que más caminos te acerca: ${vias.length} vías`,
      texto: `${paso} Lo piden ${vias.join(', ')}.`,
      fuente: 'requisitos oficiales de IRCC',
      tono: 'oportunidad',
    })
  }

  const preguntas = caminos.flatMap((c) => c.requisitos.filter((r) => r.estado === 'pregunta'))
  const distintas = new Set(preguntas.map((r) => r.paso))
  if (distintas.size > 0) {
    lecturas.push({
      titulo: `Responde ${distintas.size} pregunta(s) para afinar tu mapa`,
      texto: [...distintas].join(' '),
      fuente: 'datos que faltan en tu perfil',
      tono: 'dato',
    })
  }

  return lecturas
}
