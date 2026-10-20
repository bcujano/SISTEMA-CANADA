import { miles } from '../formato'
import type { Estrategia } from './esquema'

const lista = (t: string[]) => t.map((x) => `- ${x}`).join('\n')
const bloque = (titulo: string, t: string[]) => (t.length ? `### ${titulo}\n${lista(t)}\n` : '')

/** La estrategia como Markdown, para llevársela, imprimirla o dársela a un consultor (RCIC). */
export function estrategiaAMarkdown(e: Estrategia, marca: string, fecha: string): string {
  const out: string[] = [
    `# Mi estrategia · ${marca}`,
    `_Generada el ${fecha}. Es información, no asesoría legal: valídala con un consultor regulado (RCIC) o abogado._`,
    '',
    e.resumen,
    '',
  ]
  out.push(
    '## Lectura de mi caso',
    bloque('Fortalezas', e.lectura.fortalezas),
    bloque('Vacíos', e.lectura.vacios),
  )
  out.push(
    bloque('Por comprobar', e.lectura.por_comprobar),
    bloque('Cuidado con', e.lectura.cuidado_con),
  )
  out.push('## Rutas')
  for (const r of e.rutas) {
    out.push(`### ${r.nombre} — viabilidad ${r.viabilidad}`, r.por_que, '')
    for (const ev of r.evidencia) {
      const prov = ev.provincias.map((p) => `${p.provincia} ${p.empleadores}`).join(', ')
      out.push(
        `- Datos oficiales · NOC ${ev.noc} ${ev.nombre}: ${miles(ev.empleadores)} empleadores con LMIA positivo (${prov}), ${ev.avisos === null ? 'sin avisos leídos' : `${miles(ev.avisos)} avisos`}.`,
      )
    }
    out.push(
      `**Primer paso:** ${r.primer_paso}`,
      '',
      bloque('Pasos', r.pasos),
      bloque('Riesgos', r.riesgos),
    )
    out.push(`**Lo valida:** ${r.valida}`, '', bloque('Por verificar', r.por_verificar))
  }
  if (e.puertas_raras.length) {
    out.push('## Puertas poco comunes')
    for (const p of e.puertas_raras) out.push(`- **${p.idea}** (${p.viabilidad}): ${p.por_que}`)
    out.push('')
  }
  out.push('## Tablero')
  for (const f of e.tablero) {
    out.push(`### ${f.fase} · ${f.cuando}`)
    for (const t of f.tareas) out.push(`- [ ] **${t.titulo}** — ${t.detalle}`)
    out.push('')
  }
  out.push(
    bloque('Documentos por preparar', e.documentos),
    bloque('Preguntas que faltan', e.preguntas),
  )
  if (e.sin_camino)
    out.push(
      '## Hoy no hay una ruta realista',
      e.sin_camino.razon,
      bloque('Qué cambiaría el panorama', e.sin_camino.que_cambiaria),
    )
  return `${out.filter((x) => x !== '').join('\n')}\n`
}
