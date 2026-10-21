import { LandingSobria } from './arce-sobrio/landing'
import { LandingKarl } from './karl/landing'
import type { TemaLanding } from './tipos'

/**
 * Los diseños de la página de inicio. Cada diseño nuevo se agrega aquí con su carpeta en `src/temas/`.
 * El super administrador elige el activo en /admin/tema; si no hay ninguno elegido, se usa el primero.
 */
export const TEMAS: TemaLanding[] = [
  {
    id: 'arce-sobrio',
    nombre: 'Arce sobrio',
    descripcion: 'Limpio y claro, con cifras oficiales. El diseño original del sistema.',
    Landing: LandingSobria,
  },
  {
    id: 'karl-canada',
    nombre: 'Postal de Canadá (estilo Karl)',
    descripcion:
      'Diorama ilustrado sobre cielo amarillo, globo azul, hojas de arce y recorrido con scroll.',
    Landing: LandingKarl,
  },
]

export const TEMA_INICIAL = TEMAS[0] as TemaLanding

export const temaPorId = (id: string | null | undefined) =>
  TEMAS.find((t) => t.id === id) ?? TEMA_INICIAL
