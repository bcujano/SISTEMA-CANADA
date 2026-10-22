import { type CSSProperties, Fragment } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { HojaLinea, HojaTextura } from './hoja'
import { Escena } from './movimiento'

const i = (n: number) => ({ '--i': n }) as CSSProperties

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const VIAS = [
  {
    l: 'A',
    t: 'Express Entry',
    d: 'Puntaje, rondas y cortes oficiales',
    f: 'M4 40 40 4m0 0H16m24 0v24',
  },
  {
    l: 'B',
    t: 'Provincias',
    d: 'Las nominaciones provinciales',
    f: 'M6 30 14 8 30 4 42 16 34 40 12 42Z',
  },
  {
    l: 'C',
    t: 'Estudio y trabajo',
    d: 'Permisos para empezar desde adentro',
    f: 'M2 18 24 6l22 12-22 12ZM12 24v10c6 6 18 6 24 0V24',
  },
  {
    l: 'D',
    t: 'Vías poco comunes',
    d: 'Las que casi nadie te cuenta',
    f: 'M24 3l6 14 15 1-11 10 4 15-14-8-14 8 4-15L3 18l15-1Z',
  },
]

const CINTA = ['Express Entry', 'Provincias', 'Estudio', 'Trabajo', 'Francés', 'Vías poco comunes']

/** Palabras que suben desde una máscara, una tras otra, al cargar la página. */
export function Palabras({ texto, desde = 0 }: { texto: string; desde?: number }) {
  return texto.split(' ').map((w, k) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: las palabras son fijas y pueden repetirse
    <Fragment key={`${w}${k}`}>
      <span className="ath-m">
        <span className="ath-p" style={i(k + desde)}>
          {w}
        </span>
      </span>{' '}
    </Fragment>
  ))
}

/** Cinta doble: dos líneas de serif gigante que corren en sentidos contrarios. */
export function Cinta() {
  const fila = (clase: string) => (
    <div className={`mq ath-cinta ${clase}`} aria-hidden>
      <div className="mq-pista">
        {[0, 1].map((c) => (
          <span key={c} className="ath-cinta-bloque">
            {CINTA.map((x) => (
              <span key={x}>
                {x}
                <HojaLinea className="ath-cinta-hoja" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
  return (
    <div className="ath-cintas">
      {fila('')}
      {fila('ath-inversa')}
    </div>
  )
}

/** Índice A/B/C/D: filas enormes que se rellenan con la textura de la hoja al pasar el mouse. */
export function Indice() {
  return (
    <section id="vias" className="ath-seccion ath-indice-sec">
      <Revelar>
        <p className="ath-etiqueta">Tus puertas · índice</p>
      </Revelar>
      <ol className="ath-indice">
        {VIAS.map((v, k) => (
          <Revelar como="li" key={v.l} retraso={k * 0.08} className="ath-fila-via ath-glow">
            <span className="ath-letra">{v.l}</span>
            <span className="ath-via">{v.t}</span>
            <span className="ath-via-d">{v.d}</span>
            <svg className="ath-via-i" viewBox="0 0 48 48" fill="none" aria-hidden>
              <path d={v.f} stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </Revelar>
        ))}
      </ol>
    </section>
  )
}

/** Escena pegajosa: una montaña se dibuja y una hoja la recorre mientras cambian los pasos. */
export function Pasos() {
  return (
    <Escena id="como" pasos={3} className="ath-pasos-esc">
      <div className="ath-fijo">
        <p className="ath-etiqueta ath-ancla">Cómo funciona · tres pasos</p>
        <div className="ath-pasos-txt">
          {PASOS.map((p, k) => (
            <article key={p.n} className="ath-paso" data-k={k}>
              <span className="ath-paso-n">{p.n}</span>
              <h2 className="ath-h2">{p.t}</h2>
              <p>{p.d}</p>
            </article>
          ))}
        </div>
        <svg
          className="ath-cordillera"
          viewBox="0 0 800 300"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden
        >
          <path
            id="ath-ruta"
            className="ath-trazo"
            pathLength={1}
            d="M0 270 90 180 160 230 290 70 380 170 450 120 560 210 650 110 800 250"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M0 290H800" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          <g className="ath-marcador">
            <path
              d="M0 -14 4 -6 11 -9 9 1 17 -2 14 5 22 7 12 12 14 17 3 15 3 24H-3V15L-14 17-12 12-22 7-14 5-17-2-9 1-11-9-4-6Z"
              fill="#d4163c"
            />
          </g>
        </svg>
        <div className="ath-progreso" aria-hidden>
          <span />
        </div>
      </div>
    </Escena>
  )
}

/** Recorrido horizontal: la página avanza de lado con las cifras y las rondas reales. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const filas = [
    { n: datos.rondasTotal, t: 'rondas de Express Entry registradas' },
    { n: cifras.empleadores, t: 'empleadores con permiso para contratar del extranjero' },
    { n: cifras.avisos, t: `avisos de empleo leídos en ${cifras.meses} meses` },
  ]
  return (
    <Escena id="datos" className="ath-datos-esc">
      <div className="ath-fijo">
        <div className="ath-pista">
          <div className="ath-panel ath-panel-t">
            <p className="ath-etiqueta">Datos reales</p>
            <h2 className="ath-h2">Lo que ya pasó, sin promesas.</h2>
            <p className="ath-tenue">Desliza hacia abajo y el recorrido avanza de lado.</p>
          </div>
          {filas.map((f) => (
            <div className="ath-panel" key={f.t}>
              <span className="ath-cifra">
                <Contador valor={f.n} />
              </span>
              <span className="ath-cifra-t">{f.t}</span>
            </div>
          ))}
          {rondas.length > 0 && (
            <div className="ath-panel ath-panel-r">
              <p className="ath-etiqueta">Últimas rondas de Express Entry · IRCC</p>
              <ul>
                {rondas.map((x) => (
                  <li key={x.etiqueta}>
                    <div>
                      <p className="ath-ronda-c">{categoriaEnEspanol(x.categoria)}</p>
                      <p className="ath-tenue">
                        {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                      </p>
                    </div>
                    <span className="ath-corte">{x.corte}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="ath-panel ath-panel-f">
            <HojaTextura uid="d" className="ath-hoja-mini" />
            <p className="ath-tenue">
              Datos abiertos del Gobierno de Canadá
              {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
            </p>
          </div>
        </div>
        <div className="ath-progreso" aria-hidden>
          <span />
        </div>
      </div>
    </Escena>
  )
}
