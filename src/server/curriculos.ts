import 'server-only'
import { z } from 'zod'
import { contextoDelCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'
import { armarCurriculos, cifrasRespaldadas, normalizar } from '@/lib/curriculo/congruencia'
import { type Curriculos, CurriculosIA } from '@/lib/curriculo/esquema'
import {
  IDIOMAS_CV,
  type IdiomaCv,
  INSTRUCCIONES_CURRICULO,
  INSTRUCCIONES_EXTRAER,
} from '@/lib/curriculo/prompt'
import {
  leerTrayectoria,
  nuevoPuesto,
  type Trayectoria,
  trayectoriaComoTexto,
} from '@/lib/curriculo/trayectoria'
import { historiaComoTexto, leerHistoria } from '@/lib/estrategia/historia'
import type { ArchivoDemanda, ArchivoEmpleadores } from '@/lib/ingesta/tipos'
import demanda from '../../public/datos/demanda.json'
import empleadores from '../../public/datos/empleadores.json'
import { autorizar, esEquipo, type Falla, falla, registrarUso, usadasHoy } from './acceso'
import { extraerJson } from './estrategia'
import { ErrorProveedor, generarTexto } from './modelo'
import { leerRondas } from './rondas'

const PRESUPUESTO_MS = 280_000
const MODELO = process.env.CURRICULO_MODELO || process.env.ESTRATEGIA_MODELO || 'claude-sonnet-5-5'
const TOPE_DIARIO = Number(process.env.CURRICULO_TOPE_DIARIO || 6)
const MIN_PUESTOS_TEXTO = 80

export const Pedido = z.discriminatedUnion('accion', [
  z.object({ accion: z.literal('armar'), idioma: z.enum(['en', 'fr', 'es']).default('en') }),
  z.object({ accion: z.literal('extraer'), texto: z.string().trim().min(80).max(12000) }),
])
export type Pedido = z.infer<typeof Pedido>

export type Resultado =
  | { ok: true; curriculos: Curriculos; restantes: number }
  | { ok: true; trayectoria: Trayectoria; restantes: number }
  | Falla

async function pedir<T>(
  sistema: string[],
  mensaje: string,
  esquema: z.ZodType<T>,
  delEquipo: boolean,
  maxTokens: number,
) {
  const inicio = Date.now()
  let entrada = 0
  let salida = 0
  let aviso = ''
  for (let intento = 0; intento < 2; intento++) {
    const r = await generarTexto({
      modelo: MODELO,
      esfuerzo: 'low',
      limiteMs: 170_000,
      hastaMs: inicio + PRESUPUESTO_MS,
      sistema: [INSTRUCCIONES, ...sistema],
      mensajes: [{ role: 'user', content: aviso ? `${mensaje}\n\n${aviso}` : mensaje }],
      maxTokens,
      sensible: !delEquipo,
    })
    entrada += r.entrada
    salida += r.salida
    if (r.rechazada) throw new Error('El modelo rechazó la solicitud.')
    if (r.cortada) throw new Error('La respuesta salió demasiado larga y se cortó.')
    try {
      return { ia: esquema.parse(extraerJson(r.texto)), entrada, salida }
    } catch (e) {
      const motivo = e instanceof Error ? e.message.slice(0, 600) : 'formato no válido'
      aviso = `Tu respuesta anterior no cumplió el formato (${motivo}). Responde de nuevo SOLO con el JSON válido.`
      if (intento === 1) throw e
    }
  }
  throw new Error('sin respuesta')
}

const EsquemaExtraido = z.object({
  puestos: z
    .array(
      z.object({
        cargo: z.string().max(120),
        empresa: z.string().max(120),
        lugar: z.string().max(120),
        desde: z.string(),
        hasta: z.string(),
        funciones: z.string().max(4000),
        logros: z.string().max(3000),
      }),
    )
    .max(15),
  formacion: z.string().max(3000),
  habilidades: z.string().max(2000),
  idiomas: z.string().max(500),
})

/** Pasa lo extraído por las mismas comprobaciones: nada de cifras, empresas ni cargos que no estén en el texto pegado. */
function verificarExtraccion(ia: z.infer<typeof EsquemaExtraido>, original: string): Trayectoria {
  const base = normalizar(original)
  const mes = /^\d{4}-(0[1-9]|1[0-2])$/
  const esta = (t: string) => t.trim() === '' || base.includes(normalizar(t))
  return {
    puestos: ia.puestos.map((p) => ({
      ...nuevoPuesto(),
      cargo: esta(p.cargo) ? p.cargo : '',
      empresa: esta(p.empresa) ? p.empresa : '',
      lugar: esta(p.lugar) ? p.lugar : '',
      desde: mes.test(p.desde) && original.includes(p.desde.slice(0, 4)) ? p.desde : '',
      hasta: mes.test(p.hasta) && original.includes(p.hasta.slice(0, 4)) ? p.hasta : '',
      funciones: cifrasRespaldadas(p.funciones, original) ? p.funciones : '',
      logros: cifrasRespaldadas(p.logros, original) ? p.logros : '',
    })),
    formacion: cifrasRespaldadas(ia.formacion, original) ? ia.formacion : '',
    habilidades: ia.habilidades,
    idiomas: ia.idiomas,
  }
}

export async function atenderCurriculos(token: string, pedido: Pedido): Promise<Resultado> {
  const acceso = await autorizar(token)
  if (!acceso.ok) return acceso

  const usadas = await usadasHoy(acceso, 'curriculo')
  if (typeof usadas !== 'number') return usadas
  if (usadas >= TOPE_DIARIO) {
    return falla(429, `Hoy ya usaste ${TOPE_DIARIO} veces esta función. Mañana puedes volver.`)
  }
  const restantes = Math.max(TOPE_DIARIO - usadas - 1, 0)
  const delEquipo = esEquipo(acceso.rol)

  try {
    if (pedido.accion === 'extraer') {
      const r = await pedir(
        [INSTRUCCIONES_EXTRAER],
        `TEXTO PEGADO\n${pedido.texto}`,
        EsquemaExtraido,
        delEquipo,
        8000,
      )
      await registrarUso(acceso, 'curriculo', r.entrada, r.salida)
      return { ok: true, trayectoria: verificarExtraccion(r.ia, pedido.texto), restantes }
    }

    const t = leerTrayectoria(acceso.datos.trayectoria)
    const texto = t ? trayectoriaComoTexto(t) : ''
    if (!t || t.puestos.length === 0 || texto.length < MIN_PUESTOS_TEXTO) {
      return falla(
        400,
        'Primero cuéntanos tus puestos en «Mi trayectoria» (cargo, funciones y logros).',
      )
    }
    const rondas = await leerRondas()
    const contexto = contextoDelCaso(acceso.datos, rondas.ok ? rondas.rondas : [], acceso.hoy)
    const historia = leerHistoria(acceso.datos.historia)
    const hist = historia ? historiaComoTexto(historia) : ''
    const idioma: IdiomaCv = pedido.idioma
    const mensaje = `${contexto}\n\n${hist ? `HISTORIA DE LA PERSONA\n${hist}\n\n` : ''}TRAYECTORIA (única fuente de los hechos del currículo)\n${texto}\n\nIDIOMA DEL CURRÍCULO: ${IDIOMAS_CV[idioma]}\n\nArma las variantes en el formato JSON indicado.`
    const r = await pedir([INSTRUCCIONES_CURRICULO], mensaje, CurriculosIA, delEquipo, 20000)
    await registrarUso(acceso, 'curriculo', r.entrada, r.salida)
    const curriculos = armarCurriculos(
      r.ia,
      t,
      empleadores as unknown as ArchivoEmpleadores,
      demanda as unknown as ArchivoDemanda,
      new Date().toISOString(),
    )
    return { ok: true, curriculos, restantes }
  } catch (e) {
    if (e instanceof ErrorProveedor) {
      return falla(
        502,
        `No pudimos armar tus currículos. Intenta de nuevo en unos minutos. (${e.message})`,
      )
    }
    console.error('curriculos: respuesta no válida', e instanceof Error ? e.message : e)
    return falla(502, 'La respuesta no salió completa. Intenta de nuevo.')
  }
}
