import type { CSSProperties } from 'react'
import { miles } from '@/lib/formato'
import type { DatosLanding } from '../tipos'
import { Arce } from './foto'
import { Pegajosa } from './movimiento'

const PASOS = [
  {
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const PUERTAS = [
  'Express Entry',
  'Provincias',
  'Estudio',
  'Trabajo',
  'Francés',
  'Vías poco comunes',
]
const CAMPOS = [
  ['Ocupación', 78],
  ['Idiomas', 54],
  ['Estudios', 66],
  ['Experiencia', 40],
] as const
const COLUMNAS = [
  ['Por hacer', ['Resultados de idioma', 'Credenciales']],
  ['En curso', ['Contactar empleadores']],
  ['Hecho', ['Tu perfil']],
] as const

const i = (n: number) => ({ '--i': n }) as CSSProperties

function Historia() {
  return (
    <div className="s-pantalla" data-n="0">
      <div className="s-ventana">
        <p className="s-mini">Tu historia</p>
        {CAMPOS.map(([c, w], k) => (
          <div key={c} className="s-campo" style={i(k)}>
            <span>{c}</span>
            <span className="s-barra">
              <b style={{ '--w': `${w}%` } as CSSProperties} />
            </span>
          </div>
        ))}
        <p className="s-nota">Ejemplo ilustrativo de cómo se arma tu perfil.</p>
      </div>
    </div>
  )
}

function Puertas() {
  return (
    <div className="s-pantalla" data-n="1">
      <div className="s-ventana s-ventana-mapa">
        <p className="s-mini">Tus puertas</p>
        <div className="s-puertas">
          {PUERTAS.map((p, k) => (
            <span key={p} className="s-puerta" style={i(k)}>
              <Arce className="s-puerta-arce" />
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Tablero({ datos }: { datos: DatosLanding }) {
  return (
    <div className="s-pantalla" data-n="2">
      <div className="s-ventana">
        <p className="s-mini">Tu tablero</p>
        <div className="s-kanban">
          {COLUMNAS.map(([c, ts], k) => (
            <div key={c} className="s-col">
              <p className="s-mini">{c}</p>
              {ts.map((t, j) => (
                <p key={t} className="s-nota-tarea" style={i(k + j)}>
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
        <p className="s-nota">
          {miles(datos.cifras.empleadores)} empleadores con permiso para contratar del extranjero.
        </p>
      </div>
    </div>
  )
}

/** Tres pasos en una escena pegajosa: el texto cambia con el scroll y la pantalla de la derecha se rearma. */
export function Pasos({ datos }: { datos: DatosLanding }) {
  return (
    <div id="pasos">
      <Pegajosa pasos={3} className="s-pasos">
        <div className="s-pasos-pegado">
          <div className="s-pasos-texto">
            <h2 className="s-h2">Cómo funciona, en tres pasos.</h2>
            <div className="s-riel">
              {PASOS.map((p, k) => (
                <article key={p.t} className="s-paso" data-n={k}>
                  <span className="s-paso-n">0{k + 1}</span>
                  <div>
                    <h3 className="s-h3">{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </article>
              ))}
              <span className="s-progreso" aria-hidden="true" />
            </div>
          </div>
          <div className="s-escena" aria-hidden="true">
            <Historia />
            <Puertas />
            <Tablero datos={datos} />
          </div>
        </div>
      </Pegajosa>
    </div>
  )
}
