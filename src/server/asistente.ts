import 'server-only'
import { z } from 'zod'
import { contextoDelCaso } from '@/lib/asistente/contexto'
import { INSTRUCCIONES } from '@/lib/asistente/sistema'
import { esEstrategia } from '@/lib/estrategia/esquema'
import { CATALOGO_PARA_IA } from '@/lib/vias/para-ia'
import { autorizar, esEquipo, type Falla, falla, registrarUso, usadasHoy } from './acceso'
import { ErrorProveedor, generarTexto } from './modelo'
import { leerRondas } from './rondas'

/**
 * El asistente: valida a la persona con su propia sesión, comprueba su plan, su consentimiento y su
 * tope diario, arma su contexto con los cálculos del motor y llama al modelo. Todo lo que lee de la
 * base pasa por la seguridad por fila: solo ve lo suyo.
 */

export const MensajesEntrada = z.object({
  mensajes: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(4000) }))
    .min(1)
    .max(30),
})

export type Resultado = { ok: true; texto: string; restantes: number } | Falla

const TOPE_DIARIO = Number(process.env.ASISTENTE_TOPE_DIARIO || 20)
const CON_BUSQUEDA = process.env.ASISTENTE_BUSQUEDA === '1'

export async function responder(
  token: string,
  mensajes: z.infer<typeof MensajesEntrada>['mensajes'],
): Promise<Resultado> {
  const acceso = await autorizar(token)
  if (!acceso.ok) return acceso
  if (mensajes[mensajes.length - 1]?.role !== 'user') return falla(400, 'Falta tu pregunta.')

  const usadas = await usadasHoy(acceso, 'chat')
  if (typeof usadas !== 'number') return usadas
  if (usadas >= TOPE_DIARIO) {
    return falla(429, `Llegaste al tope de ${TOPE_DIARIO} consultas de hoy. Mañana se renueva.`)
  }

  const [rondas, ultima] = await Promise.all([
    leerRondas(),
    acceso.db
      .from('estrategias')
      .select('resultado')
      .order('creado_en', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])
  const estrategia = esEstrategia(ultima.data?.resultado) ? ultima.data.resultado : null
  const contexto = contextoDelCaso(
    acceso.datos,
    rondas.ok ? rondas.rondas : [],
    acceso.hoy,
    estrategia,
  )

  try {
    const { texto, entrada, salida } = await consultar(contexto, mensajes, esEquipo(acceso.rol))
    await registrarUso(acceso, 'chat', entrada, salida)
    return { ok: true, texto, restantes: Math.max(TOPE_DIARIO - usadas - 1, 0) }
  } catch (e) {
    if (e instanceof ErrorProveedor) {
      return falla(
        502,
        `No pudimos consultar al asistente. Intenta de nuevo en unos minutos. (${e.message})`,
      )
    }
    throw e
  }
}

async function consultar(
  contexto: string,
  mensajes: z.infer<typeof MensajesEntrada>['mensajes'],
  delEquipo: boolean,
) {
  const r = await generarTexto({
    sistema: [INSTRUCCIONES, CATALOGO_PARA_IA, contexto],
    mensajes,
    maxTokens: 8000,
    busqueda: CON_BUSQUEDA,
    sensible: !delEquipo,
  })
  if (r.rechazada) {
    return {
      texto:
        'No puedo ayudarte con eso. Si es un asunto de inmigración a Canadá, reformula tu pregunta.',
      entrada: r.entrada,
      salida: r.salida,
    }
  }
  const aviso = r.cortada ? '\n\n(La respuesta se cortó por largo. Pídeme que continúe.)' : ''
  return { texto: r.texto + aviso, entrada: r.entrada, salida: r.salida }
}
