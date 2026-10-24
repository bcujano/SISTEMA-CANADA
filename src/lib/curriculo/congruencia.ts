import { evidenciaDeNoc } from '../estrategia/evidencia'
import type { ArchivoDemanda, ArchivoEmpleadores } from '../ingesta/tipos'
import type { Curriculos, CurriculosIA, Variante } from './esquema'
import { type Trayectoria, textoDePuesto } from './trayectoria'

/**
 * Las comprobaciones que hacen que un currículo sea verdadero: cada frase debe poder rastrearse a un
 * fragmento literal del texto de la persona, y ninguna cifra puede ser nueva. Lo que no pasa se quita.
 */

export const normalizar = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9%$.,\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** Las cifras de un texto, sin separadores de miles (1.500 y 1,500 son lo mismo). */
export function cifrasDe(t: string): string[] {
  return (t.match(/\d[\d.,]*/g) ?? []).map((c) =>
    c.replace(/[.,]+$/, '').replace(/[.,](?=\d{3}\b)/g, ''),
  )
}

/** Verdadero si toda cifra de `texto` aparece también en `fuente`. */
export const cifrasRespaldadas = (texto: string, fuente: string) => {
  const permitidas = new Set(cifrasDe(fuente))
  return cifrasDe(texto).every((c) => permitidas.has(c))
}

export const citaEnTexto = (cita: string, fuente: string) => {
  const c = normalizar(cita)
  return c.length >= 8 && normalizar(fuente).includes(c)
}

export function armarCurriculos(
  ia: CurriculosIA,
  t: Trayectoria,
  empleadores: ArchivoEmpleadores,
  demanda: ArchivoDemanda,
  ahora: string,
): Curriculos {
  const porId = new Map(t.puestos.map((p) => [p.id, p]))
  const todo = `${t.puestos.map(textoDePuesto).join('\n')}\n${t.habilidades}\n${t.formacion}\n${t.idiomas}`
  const noVerificados: string[] = []
  const vistos = new Set<string>()
  const variantes: Variante[] = []

  for (const v of ia.variantes) {
    const evidencia = evidenciaDeNoc(v.noc, empleadores, demanda)
    if (!evidencia) {
      noVerificados.push(v.noc)
      continue
    }
    // Dos variantes con la misma NOC no suman un perfil nuevo.
    if (vistos.has(v.noc)) continue
    vistos.add(v.noc)

    let descartadas = 0
    const puestos = v.puestos.flatMap((pp) => {
      const puesto = porId.get(pp.puesto_id)
      if (!puesto) {
        descartadas += pp.frases.length
        return []
      }
      const fuente = textoDePuesto(puesto)
      const buenas = pp.frases.filter((x) => {
        const ok = citaEnTexto(x.cita, fuente) && cifrasRespaldadas(x.texto, fuente)
        if (!ok) descartadas += 1
        return ok
      })
      return [{ puesto_id: puesto.id, frases: buenas.map((x) => ({ texto: x.texto })) }]
    })

    // El resumen no lleva cifras; si el modelo las puso, se reemplaza por una frase neutra.
    const resumen = /\d/.test(v.resumen) ? `Perfil orientado a ${v.titulo_objetivo}.` : v.resumen
    const habilidades = v.habilidades
      .filter((h) => normalizar(todo).includes(normalizar(h.origen)))
      .map((h) => h.mostrar)

    variantes.push({
      id: v.id,
      noc: v.noc,
      evidencia,
      titulo_objetivo: v.titulo_objetivo,
      enfoque: v.enfoque,
      resumen,
      puestos,
      habilidades,
      brechas: v.brechas,
      descartadas,
    })
  }
  return {
    creado_en: ahora,
    variantes,
    nocs_no_verificados: noVerificados,
    nota_cobertura: ia.nota_cobertura,
  }
}

/** Una variante solo cuenta como perfil si tiene al menos dos frases respaldadas. */
export const frasesDe = (v: Variante) => v.puestos.reduce((n, p) => n + p.frases.length, 0)
export const variantesValidas = (c: Curriculos) => c.variantes.filter((v) => frasesDe(v) >= 2)
