import Link from 'next/link'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Asistente } from './asistente'
import { Cabecera } from './cabecera'
import { Datos } from './datos'
import { Atmosfera, Garantia, Pie, Planes, Preguntas } from './final'
import { Arce } from './foto'
import { caveat, inter } from './fuente'
import { Heroe } from './heroe'
import { Pasos } from './pasos'
import { Pestanas } from './pestanas'
import './base.css'
import './heroe.css'
import './tarjetas.css'
import './secciones.css'
import './pasos.css'
import './suite.css'
import './datos.css'
import './asistente.css'
import './planes.css'
import './preguntas.css'
import './final.css'

const PUERTAS = [
  'Express Entry',
  'Provincias',
  'Estudio',
  'Trabajo',
  'Francés',
  'Vías poco comunes',
]

function Anuncio() {
  return (
    <div className="s-anuncio">
      <p className="s-pastilla">
        <span>Acceso por invitación y sin cobro por ahora.</span>
        <Link href="/ingresar">Crear mi cuenta</Link>
      </p>
    </div>
  )
}

/** Cinta infinita con las puertas, entre el héroe y la escena de pasos. */
function Cinta() {
  const fila = PUERTAS.flatMap((p) => [
    <span key={p} className="s-cinta-t">
      {p}
    </span>,
    <Arce key={`${p}-a`} className="s-cinta-arce" />,
  ])
  return (
    <div className="mq s-cinta" aria-hidden="true">
      <div className="mq-pista" style={{ '--mq-t': '38s' } as React.CSSProperties}>
        <div className="s-cinta-fila">{fila}</div>
        <div className="s-cinta-fila">{fila}</div>
      </div>
    </div>
  )
}

function Suite() {
  return (
    <section className="s-seccion" id="suite">
      <Revelar className="s-cab">
        <h2 className="s-h2">Todo lo que necesitas, en un solo lugar.</h2>
      </Revelar>
      <Revelar desde="zoom">
        <Pestanas />
      </Revelar>
    </section>
  )
}

/** Landing «Superhuman»: héroe fotográfico en capas, escena pegajosa, banda verde con arte geométrico, degradados y pie vino. */
export function LandingSuperhuman({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`superhuman ${inter.variable} ${caveat.variable}`}>
      <Anuncio />
      <Cabecera />
      <Heroe datos={datos} />
      <Cinta />
      <Pasos datos={datos} />
      <Suite />
      <Datos datos={datos} />
      <Asistente />
      <Planes />
      <Garantia />
      <Preguntas />
      <Atmosfera />
      <Pie />
    </div>
  )
}
