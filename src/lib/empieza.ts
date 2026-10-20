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
}

export function tareasDeArranque(perfil: FormularioDiagnostico, lista: Prospecto[]): Tarea[] {
  const perfilCompleto = faltantes(perfil).length === 0 && perfil.pais !== ''
  const sinDudas =
    perfilCompleto && diagnosticar(perfil).caminos.every((c) => c.estado !== 'falta_dato')
  const contactados = lista.filter((p) => p.etapa !== 'por_contactar' && p.etapa !== 'descartado')
  return [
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
      titulo: `Arma tu lista de ${META_EMPLEADORES} empleadores`,
      detalle: 'Elige tu ocupación y agrega las empresas que ya contratan del extranjero.',
      hecho: lista.length >= META_EMPLEADORES,
      avance: { actual: Math.min(lista.length, META_EMPLEADORES), meta: META_EMPLEADORES },
      href: '/empleadores',
      accion: 'Buscar empleadores',
    },
    {
      id: 'contactos',
      titulo: `Contacta a ${META_CONTACTADOS} de ellos`,
      detalle: 'Usa el borrador de mensaje y cambia su etapa a «Contactado» cuando escribas.',
      hecho: contactados.length >= META_CONTACTADOS,
      avance: { actual: Math.min(contactados.length, META_CONTACTADOS), meta: META_CONTACTADOS },
      href: '/empleadores',
      accion: 'Ir a mi lista',
    },
  ]
}
