import type { Estrategia } from '../estrategia/esquema'
import { historiaComoTexto, leerHistoria } from '../estrategia/historia'
import { diagnosticar, leerPerfil } from '../perfil-diagnostico'
import { aPerfilCRS, faltantes } from '../perfil-formulario'
import { ETAPAS, leerProspectos } from '../prospectos'
import { calcularCRS } from '../reglas/crs'
import type { Ronda } from '../rondas'
import { categoriaEnEspanol } from '../rondas'
import { puertas } from '../vias'
import { leerSenales } from '../vias/senales'

export type DatosCaso = Record<string, unknown>

const PASOS_POR_CAMINO = 3
const RONDAS_EN_CONTEXTO = 6

/**
 * Lo que el asistente sabe de la persona: su caso tal como lo guardó y lo que el motor del sistema
 * calcula con él. Los números van aquí, ya calculados, para que el modelo no tenga que inventar ninguno.
 */
export function contextoDelCaso(
  datos: DatosCaso,
  rondas: Ronda[],
  hoy: string,
  estrategia: Estrategia | null = null,
): string {
  const lineas: string[] = [`CONTEXTO DE LA PERSONA (fecha de hoy: ${hoy})`]
  const perfil = leerPerfil(datos.perfil)

  if (!perfil) {
    lineas.push('Perfil: la persona aún no ha completado «Mis caminos». No hay cálculos.')
  } else {
    const pendientes = faltantes(perfil)
    lineas.push(`Perfil guardado (lo que la persona declaró): ${JSON.stringify(perfil)}`)
    if (pendientes.length > 0) {
      lineas.push(`Datos que aún faltan para calcular: ${pendientes.join('; ')}.`)
    } else {
      const { caminos, fsw } = diagnosticar(perfil)
      lineas.push(
        `Cálculo del sistema: CRS ${calcularCRS(aPerfilCRS(perfil)).total}; grilla FSW ${fsw.total} de 67.`,
      )
      lineas.push('Caminos evaluados por el motor (estado, y los primeros pasos si faltan):')
      for (const c of caminos) {
        const pasos = c.pasos.slice(0, PASOS_POR_CAMINO).join(' | ')
        lineas.push(`- ${c.nombre} [${c.estado}]${pasos ? ` pasos: ${pasos}` : ''}`)
      }
    }
  }

  const senales = leerSenales(datos.senales)
  if (senales) {
    const edad = perfil ? Number.parseInt(String(perfil.edad), 10) : Number.NaN
    lineas.push(`Respuestas de «Todas tus puertas»: ${JSON.stringify(senales)}`)
    const lista = puertas({ ...senales, edad: Number.isFinite(edad) ? edad : null })
    const vistas = lista.filter((p) => p.lectura.nivel !== 'no_hoy')
    lineas.push('Lectura del catálogo de vías (calculada por el sistema):')
    for (const p of vistas)
      lineas.push(`- ${p.via.nombre} [${p.lectura.nivel}] ${p.lectura.porque}`)
  }

  const historia = leerHistoria(datos.historia)
  const textoHistoria = historia ? historiaComoTexto(historia) : ''
  if (textoHistoria) lineas.push(`Historia de la persona, con sus palabras:\n${textoHistoria}`)

  if (estrategia) {
    lineas.push(`Estrategia que el sistema ya armó para la persona. Resumen: ${estrategia.resumen}`)
    for (const r of estrategia.rutas) {
      const cifras = r.evidencia
        .map((e) => `NOC ${e.noc}: ${e.empleadores} empleadores con LMIA`)
        .join('; ')
      lineas.push(
        `- Ruta «${r.nombre}» [viabilidad ${r.viabilidad}] primer paso: ${r.primer_paso}${cifras ? ` (${cifras})` : ''}`,
      )
    }
  } else if (textoHistoria) {
    lineas.push('La persona aún no ha armado su estrategia: sugiérele hacerlo en «Mi estrategia».')
  } else {
    lineas.push('La persona aún no ha contado su historia: sugiérele empezar por «Mi estrategia».')
  }

  const lista = leerProspectos(datos.prospectos) ?? []
  if (lista.length > 0) {
    const porEtapa = ETAPAS.map(
      (e) => `${e.texto}: ${lista.filter((p) => p.etapa === e.id).length}`,
    )
    lineas.push(`Lista de empleadores de la persona (${lista.length}): ${porEtapa.join(', ')}.`)
  } else {
    lineas.push('Lista de empleadores: vacía.')
  }

  if (rondas.length > 0) {
    lineas.push('Últimas rondas de Express Entry (fuente: IRCC):')
    for (const r of rondas.slice(0, RONDAS_EN_CONTEXTO)) {
      lineas.push(
        `- #${r.etiqueta} ${r.fecha} ${categoriaEnEspanol(r.categoria)}: corte ${r.corte}, ${r.invitaciones} invitaciones`,
      )
    }
  }
  return lineas.join('\n')
}
