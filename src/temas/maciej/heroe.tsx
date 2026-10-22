import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { Paralaje } from '../comun/paralaje'
import { CINTA } from './datos'
import { Arce, Insignia, Montanas } from './ilustraciones'
import { Mural } from './mural'

export function Heroe() {
  return (
    <header className="mm-heroe">
      <div className="mm-c">
        <nav className="mm-nav mm-in" aria-label="Principal">
          <span className="mm-nombre">{MARCA}</span>
          <span className="mm-fog mm-desc">Galería de rutas a Canadá</span>
          <span className="mm-enlaces">
            <a href="#pasos">Cómo funciona</a>
            <a href="#rondas">Rondas</a>
            <a href="#planes">Planes</a>
            <a href="#preguntas">Preguntas</a>
            <Link href="/ingresar">Ingresar</Link>
          </span>
        </nav>

        <h1 className="mm-h1">
          <span className="mm-sr">
            Tu camino a Canadá, con las reglas oficiales y sin inventos.
          </span>
          <Mural lineas={['Canadá,', 'paso a paso']} className="mm-solo-d" />
          <Mural lineas={['Canadá,', 'paso a', 'paso']} tamano={290} className="mm-solo-m" />
        </h1>

        <div className="mm-bajo">
          <section className="mm-tarjeta mm-spot mm-bio mm-in" style={{ '--d': '0.5s' } as never}>
            <p className="mm-fog mm-t14">Hola</p>
            <p className="mm-t20">
              Tu camino a Canadá, con las reglas oficiales y sin inventos. Descubre cuántos puntos
              tienes hoy, qué puertas se abren para tu perfil, también las poco comunes, y qué hacer
              primero.
            </p>
            <div className="mm-acciones">
              <Link
                href="/ingresar"
                className="mm-boton mm-boton-c"
                data-evento="clic_cta:maciej_hero"
              >
                <span>Crear mi cuenta →</span>
              </Link>
              <Link href="/puntaje" className="mm-boton mm-contorno">
                <span>Calcula tu puntaje gratis</span>
              </Link>
            </div>
            <span className="mm-abierto">
              <i aria-hidden /> Abierto · acceso por invitación
            </span>
          </section>

          <div className="mm-flota" aria-hidden>
            <div className="mm-in" style={{ '--d': '0.8s' } as never}>
              <Insignia />
            </div>
            <span className="mm-chip mm-chip1">Express Entry</span>
            <span className="mm-chip mm-chip2">Provincias</span>
            <span className="mm-chip mm-chip3">Francés</span>
            <Arce className="mm-arce-v mm-arce-v1" />
            <Arce className="mm-arce-v mm-arce-v2" />
          </div>
        </div>
      </div>

      <div className="mm-montes" aria-hidden>
        <Paralaje velocidad={0.16} className="mm-pl">
          <Montanas capa="fondo" />
        </Paralaje>
        <Paralaje velocidad={0.08} className="mm-pl">
          <Montanas capa="medio" />
        </Paralaje>
        <Montanas capa="frente" />
      </div>

      <div className="mq mm-cinta" aria-hidden>
        <div className="mq-pista" style={{ '--mq-t': '38s' } as never}>
          {[0, 1].map((k) => (
            <div key={k} className="mm-cinta-g">
              {CINTA.map((x) => (
                <span key={x} className="mm-cinta-i">
                  {x}
                  <Arce className="mm-cinta-arce" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
