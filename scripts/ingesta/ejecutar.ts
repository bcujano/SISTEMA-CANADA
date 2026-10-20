// Ingesta de datos abiertos del Gobierno de Canadá (open.canada.ca, API CKAN).
// Uso: `pnpm ingesta` (lee y escribe public/datos/*.json). Node 22.18+ corre TypeScript directo.
// Lee: lista de empleadores con LMIA positivo (últimos trimestres) y avisos del Job Bank
// (últimos meses). No usa IA: solo lee archivos oficiales, los valida y los resume.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { readSheet } from 'read-excel-file/node'
import { agregarDemanda, leerAvisos } from '../../src/lib/ingesta/job-bank.ts'
import { agruparEmpleadores, filaDeCeldas, ubicarColumnas } from '../../src/lib/ingesta/lmia.ts'
import type { ArchivoDemanda, ArchivoEmpleadores, FuenteDato } from '../../src/lib/ingesta/tipos.ts'
import { leerFeed } from '../../src/lib/rondas.ts'

const CKAN = 'https://open.canada.ca/data/api/3/action/package_show?id='
const PAQUETES = {
  lmia: '90fed587-1364-4f33-a9ee-208181dc0b97',
  jobbank: 'ea639e28-c0fc-48bf-b5dd-b8899bd43072',
}
const TRIMESTRES = Number(process.env.LMIA_TRIMESTRES ?? 4)
const MESES = Number(process.env.JOBBANK_MESES ?? 3)
const SALIDA = join(import.meta.dirname, '../../public/datos')
const hoy = new Date().toISOString().slice(0, 10)

type Recurso = { url: string; name: unknown; language?: string[]; last_modified?: string }

async function recursosDe(id: string): Promise<Recurso[]> {
  const r = await fetch(CKAN + id)
  if (!r.ok) throw new Error(`CKAN ${id}: ${r.status}`)
  const j = (await r.json()) as { result: { resources: Recurso[] } }
  return j.result.resources
}

async function descargar(url: string) {
  const r = await fetch(url, { redirect: 'follow' })
  if (!r.ok) throw new Error(`Descarga ${url}: ${r.status}`)
  return Buffer.from(await r.arrayBuffer())
}

async function empleadores() {
  const todos = (await recursosDe(PAQUETES.lmia))
    .map((r) => ({ r, m: r.url.match(/tfwp_(\d{4})q([1-4])_pos_en\.xlsx$/) }))
    .filter((x) => x.m !== null)
    .map((x) => ({ url: x.r.url, anio: Number(x.m?.[1]), q: Number(x.m?.[2]) }))
    .sort((a, b) => a.anio - b.anio || a.q - b.q)
  const elegidos = todos.slice(-TRIMESTRES)
  if (elegidos.length === 0) throw new Error('No hay archivos de empleadores con LMIA')

  const trimestres = []
  const fuentes: FuenteDato[] = []
  for (const t of elegidos) {
    const etiqueta = `${t.anio}T${t.q}`
    const hoja = await readSheet(await descargar(t.url))
    const titulo = String(hoja[0]?.[0] ?? '')
    const { indices, desde } = ubicarColumnas(hoja)
    const filas = hoja.slice(desde).flatMap((f) => filaDeCeldas(f, indices) ?? [])
    console.log(`LMIA ${etiqueta}: ${filas.length} filas`)
    trimestres.push({ etiqueta, filas })
    fuentes.push({
      titulo: 'Empleadores con LMIA positivo (TFWP), por corriente, ocupación NOC 2021 y ubicación',
      url: t.url,
      leido_en: hoy,
      periodo: titulo.split(',').slice(-1)[0]?.trim() || `${t.anio} T${t.q}`,
    })
  }
  const { empleadores, nocs } = agruparEmpleadores(trimestres)
  const salida: ArchivoEmpleadores = { fuentes, nocs, empleadores }
  return salida
}

const MESES_EN = [
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
  'sep',
  'oct',
  'nov',
  'dec',
]

async function demanda() {
  const lista = (await recursosDe(PAQUETES.jobbank))
    .filter((r) => (r.language ?? ['en']).includes('en') && /postings-en-/.test(r.url))
    .map((r) => {
      const m = r.url.match(/postings-en-([a-z]+)(\d{4})\.csv$/i)
      const mes = MESES_EN.findIndex((x) => m?.[1]?.toLowerCase().startsWith(x))
      return { r, anio: Number(m?.[2]), mes }
    })
    .filter((x) => x.mes >= 0)
    .sort((a, b) => a.anio - b.anio || a.mes - b.mes)
  const elegidos = lista.slice(-MESES)

  const porMes = []
  const fuentes: FuenteDato[] = []
  for (const e of elegidos) {
    const etiqueta = `${e.anio}-${String(e.mes + 1).padStart(2, '0')}`
    // El archivo oficial viene en UTF-16 con tabuladores.
    const texto = new TextDecoder('utf-16le').decode(await descargar(e.r.url)).replace(/^﻿/, '')
    const avisos = leerAvisos(texto)
    console.log(`Job Bank ${etiqueta}: ${avisos.length} avisos`)
    porMes.push({ mes: etiqueta, avisos })
    fuentes.push({
      titulo: 'Avisos publicados en el Job Bank de Canadá (datos abiertos)',
      url: e.r.url,
      leido_en: hoy,
      periodo: etiqueta,
    })
  }
  const { ocupaciones, total_avisos } = agregarDemanda(porMes)
  const salida: ArchivoDemanda = {
    fuentes,
    meses: porMes.map((m) => m.mes),
    total_avisos,
    ocupaciones,
  }
  return salida
}

/** Copia validada del feed oficial de rondas: respaldo del radar si IRCC no responde. */
async function rondas() {
  const url = 'https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json'
  const r = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60_000),
  })
  if (!r.ok) throw new Error(`IRCC respondió ${r.status}`)
  const lista = leerFeed(await r.json())
  if (lista.length === 0) throw new Error('El feed de rondas llegó vacío')
  return { fuente: url, leido_en: new Date().toISOString(), rondas: lista }
}

await mkdir(SALIDA, { recursive: true })
const solo = process.argv[2]
if (!solo || solo === 'empleadores') {
  const e = await empleadores()
  await writeFile(join(SALIDA, 'empleadores.json'), JSON.stringify(e))
  console.log(`empleadores.json: ${e.empleadores.length} empleadores`)
}
if (!solo || solo === 'rondas') {
  try {
    const r = await rondas()
    await writeFile(join(SALIDA, 'rondas.json'), JSON.stringify(r))
    console.log(`rondas.json: ${r.rondas.length} rondas, la última #${r.rondas[0]?.numero}`)
  } catch (e) {
    // Si IRCC no responde se conserva la copia anterior; no se detienen las demás lecturas.
    console.warn(
      `rondas: no se pudo leer (${e instanceof Error ? e.message : e}); se conserva la copia`,
    )
    if (solo === 'rondas') process.exitCode = 1
  }
}
if (!solo || solo === 'demanda') {
  const d = await demanda()
  await writeFile(join(SALIDA, 'demanda.json'), JSON.stringify(d))
  console.log(`demanda.json: ${Object.keys(d.ocupaciones).length} ocupaciones`)
}
