import { fechaLarga } from '@/lib/formato'
import type { DatosLanding } from '../tipos'

export const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    tags: ['perfil', 'idioma', 'experiencia'],
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    tags: ['express entry', 'provincias', 'vías poco comunes'],
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    tags: ['tareas', 'empleadores', 'seguimiento'],
  },
]

export const CINTA = [
  'Express Entry',
  'Provincias',
  'Estudio',
  'Trabajo',
  'Francés',
  'Vías poco comunes',
  'Empleadores',
  'Reglas oficiales',
]

export function Fuente({ datos }: { datos: DatosLanding }) {
  return (
    <p className="mm-meta">
      Datos abiertos del Gobierno de Canadá
      {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
    </p>
  )
}
