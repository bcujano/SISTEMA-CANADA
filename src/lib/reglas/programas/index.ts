import type { ResultadoFSW } from '../fsw'
import {
  type EstadoPrograma,
  type EvaluacionPrograma,
  esfuerzo,
  type PerfilProgramas,
} from './comun'
import { evaluarCEC, evaluarFST, evaluarFSW, evaluarPNP } from './express-entry'
import { evaluarEstudio, evaluarIEC } from './puentes'
import { evaluarAtlantico, evaluarFrancofono, evaluarRural } from './regionales'

export type { EvaluacionPrograma, PerfilProgramas, Requisito } from './comun'

/** Todas las vías evaluadas contra el perfil, en el orden del catálogo. */
export function evaluarProgramas(p: PerfilProgramas, grilla: ResultadoFSW): EvaluacionPrograma[] {
  return [
    evaluarFSW(p, grilla),
    evaluarCEC(p),
    evaluarFST(p),
    evaluarPNP(p),
    evaluarAtlantico(p),
    evaluarRural(p),
    evaluarFrancofono(p),
    evaluarEstudio(p),
    evaluarIEC(p),
  ]
}

const ORDEN: Record<EstadoPrograma, number> = { cumples: 0, falta_dato: 1, te_falta: 2, cerrado: 3 }

/**
 * Mapa de caminos: primero lo que ya cumples, luego lo que solo espera un dato, luego lo que
 * pide menos esfuerzo (un paso de años pesa más que varios cortos). Las vías cerradas van al final, para que se vean como cerradas.
 */
export function mapaDeCaminos(evaluaciones: EvaluacionPrograma[]) {
  return [...evaluaciones].sort(
    (a, b) =>
      ORDEN[a.estado] - ORDEN[b.estado] ||
      esfuerzo(a) - esfuerzo(b) ||
      (a.tipo === b.tipo ? 0 : a.tipo === 'residencia' ? -1 : 1),
  )
}
