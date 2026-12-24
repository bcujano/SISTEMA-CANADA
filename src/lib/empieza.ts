import { type Historia, historiaLista } from './estrategia/historia'
import { diagnosticar, type FormularioDiagnostico } from './perfil-diagnostico'
import { faltantes } from './perfil-formulario'
import type { Prospecto } from './prospectos'

/**
 * Las tareas de arranque: lo mínimo que una persona hace para sacarle valor al sistema. Se calculan
 * de lo que ya guardó; sirven de guía y de constancia de que usó la herramienta.
 */

export const META_EMPLEADORES = 10
export const META_CONTACTADOS = 5

export type Tarea = {
  id: string
  titulo: string
  detalle: string
  hecho: boolean
  /** Avance como «3 de 10»; null si la tarea es de sí o no. */
  avance: { actual: number; meta: number } | null
  href: string
  accion: string
  /** Solo se puede hacer con el plan Ruta. */
  delPlanRuta?: boolean
}

/** Lo que la persona ya hizo fuera de las tareas del perfil: contar su historia y armar su estrategia. */
/** La primera tarea sin hacer que la persona sí puede hacer con su plan. */
export const siguienteTarea = (tareas: Tarea[], tieneRuta: boolean) =>
  tareas.find((t) => !t.hecho && (tieneRuta || !t.delPlanRuta))

export type Avance = { historia: Historia; estrategias: number }

export function tareasDeArranque(
  perfil: FormularioDiagnostico,
  lista: Prospecto[],
  { historia, estrategias }: Avance,
): Tarea[] {
  const perfilCompleto = faltantes(perfil).length === 0 && perfil.pais !== ''
  const sinDudas =
    perfilCompleto && diagnosticar(perfil).caminos.every((c) => c.estado !== 'falta_dato')
  const contactados = lista.filter((p) => p.etapa !== 'por_contactar' && p.etapa !== 'descartado')
  return [
    {
      id: 'historia',
      titulo: 'Cuéntanos tu historia',
      detalle:
        'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás: con tu historia el sistema arma tu estrategia a medida.',
      hecho: historiaLista(historia),
      avance: null,
      href: '/estrategia',
      accion: 'Contar mi historia',
    },
    {
      id: 'estrategia',
      delPlanRuta: true,
      titulo: 'Arma tu estrategia',
      detalle:
        'El sistema revisa todas las puertas para tu caso, las cruza con los datos oficiales y te da rutas, un tablero de tareas y lo que debe validar un profesional.',
      hecho: estrategias > 0,
      avance: null,
      href: '/estrategia',
      accion: 'Armar mi estrategia',
    },
    {
      id: 'perfil',
      titulo: 'Completa tu perfil',
      detalle: 'Tu edad, tu país y tu prueba de idioma (o que aún no la tienes).',
      hecho: perfilCompleto,
      avance: null,
      href: '/diagnostico',
      accion: 'Completar perfil',
    },
    {
      id: 'diagnostico',
      titulo: 'Responde lo que le falta a tu mapa',
      detalle: 'Tu ocupación, tu experiencia y tus ahorros: con eso cada camino te dice qué hacer.',
      hecho: sinDudas,
      avance: null,
      href: '/diagnostico',
      accion: 'Ver mi mapa',
    },
    {
      id: 'empleadores',
      delPlanRuta: true,
      titulo: `Arma tu lista de ${META_EMPLEADORES} empleadores`,
      detalle: 'Elige tu ocupación y agrega las empresas que ya contratan del extranjero.',
      hecho: lista.length >= META_EMPLEADORES,
      avance: { actual: Math.min(lista.length, META_EMPLEADORES), meta: META_EMPLEADORES },
      href: '/empleadores',
      accion: 'Buscar empleadores',
    },
    {
      id: 'contactos',
      delPlanRuta: true,
      titulo: `Contacta a ${META_CONTACTADOS} de ellos`,
      detalle: 'Usa el borrador de mensaje y cambia su etapa a «Contactado» cuando escribas.',
      hecho: contactados.length >= META_CONTACTADOS,
      avance: { actual: Math.min(contactados.length, META_CONTACTADOS), meta: META_CONTACTADOS },
      href: '/empleadores',
      accion: 'Ir a mi lista',
    },
  ]
}
