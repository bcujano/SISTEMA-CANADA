import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { BordeCordillera, Foto } from './foto'
import { Movimiento } from './movimiento'

const TITULAR = 'Tu camino a Canadá, con las reglas oficiales y sin inventos.'.split(' ')
const TAREAS = ['Reunir tus resultados de idioma', 'Revisar tus puertas', 'Contactar empleadores']

function TarjetaRonda({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  return (
    <aside className="s-vidrio s-vidrio-izq" aria-label="Ronda reciente de Express Entry">
      <div className="s-flota">
        <p className="s-mini">
          <span className="s-vivo" aria-hidden="true" /> Última ronda de Express Entry
        </p>
        {r ? (
          <>
            <p className="s-vidrio-t">{categoriaEnEspanol(r.categoria)}</p>
            <p className="s-vidrio-cifra">{r.corte}</p>
            <p className="s-mini">
              Puntaje de corte · {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
            </p>
          </>
        ) : (
          <>
            <p className="s-vidrio-cifra">{miles(datos.rondasTotal)}</p>
            <p className="s-mini">rondas revisadas en datos oficiales</p>
          </>
        )}
      </div>
    </aside>
  )
}

function TarjetaTarea() {
  return (
    <aside className="s-vidrio s-vidrio-der" aria-label="Ejemplo del tablero de tareas">
      <div className="s-flota s-flota-2">
        <p className="s-mini">Tu tablero</p>
        <ul>
          {TAREAS.map((t, i) => (
            <li key={t} style={{ '--i': i } as React.CSSProperties}>
              <span className="s-check" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

function Chip() {
  return (
    <aside className="s-vidrio s-vidrio-chip" aria-label="Asistente virtual automático">
      <div className="s-flota s-flota-3">
        <p className="s-mini">Asistente virtual automático</p>
        <p className="s-vidrio-t">
          Cita la fuente oficial <span className="s-teclea" aria-hidden="true" />
        </p>
      </div>
    </aside>
  )
}

/** Héroe cinematográfico: foto en capas, titular que se arma palabra por palabra y tarjetas de vidrio flotando. */
export function Heroe({ datos }: { datos: DatosLanding }) {
  return (
    <Movimiento className="s-heroe">
      <Foto />
      <div className="s-brillo" aria-hidden="true" />
      <div className="s-heroe-texto">
        <p className="s-eyebrow s-entra" style={{ '--i': 0 } as React.CSSProperties}>
          De cero hasta aterrizar en Canadá
        </p>
        <h1 className="s-display">
          {TITULAR.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lista fija de palabras
            <span key={`${w}-${i}`}>
              <span className="s-pal">
                <span style={{ '--i': i + 1 } as React.CSSProperties}>{w}</span>
              </span>{' '}
            </span>
          ))}
        </h1>
        <p className="s-sub s-entra" style={{ '--i': 9 } as React.CSSProperties}>
          Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
          primero.
        </p>
        <div className="s-botones s-entra" style={{ '--i': 10 } as React.CSSProperties}>
          <Link href="/ingresar" className="s-boton" data-evento="clic_cta:superhuman_hero">
            Crear mi cuenta <span aria-hidden="true">→</span>
          </Link>
          <Link href="/puntaje" className="s-boton-lila">
            Calcula tu puntaje gratis
          </Link>
        </div>
      </div>
      <TarjetaRonda datos={datos} />
      <TarjetaTarea />
      <Chip />
      <BordeCordillera />
    </Movimiento>
  )
}
