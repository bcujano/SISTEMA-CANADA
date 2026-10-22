import Link from 'next/link'
import type { CSSProperties } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce } from './diagrama'
import { Brillo, Progreso } from './movimiento'
import { Paisaje } from './paisaje'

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

const VENTAJAS = [
  'Se presenta como asistente virtual automático; puedes pasar con una persona cuando quieras.',
  'Usa los cálculos oficiales y no inventa números: cada cifra trae su cuenta.',
  'Cita la fuente oficial y su fecha de verificación en cada regla.',
  'Nunca te ayuda a falsear información: estrategia agresiva sí, mentir nunca.',
]

const FRASE = 'Reglas oficiales que mantienen tu camino en movimiento.'.split(' ')

export function Cifras({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const items = [
    { v: datos.rondasTotal, t: 'Rondas de Express Entry revisadas' },
    { v: cifras.empleadores, t: 'Empleadores con permiso para contratar' },
    { v: cifras.avisos, t: `Avisos en ${cifras.meses} meses` },
  ]
  return (
    <section className="a-claro" id="cifras">
      <div className="a-claro-int">
        <Revelar>
          <p className="a-etiqueta">Ruta Canadá en números</p>
        </Revelar>
        <div className="a-stats">
          {items.map((x, i) => (
            <Revelar key={x.t} retraso={i * 0.12}>
              <Brillo className="a-stat">
                <p className="a-cifra">
                  <Contador valor={x.v} />
                </p>
                <p className="a-etiqueta-chica">{x.t}</p>
              </Brillo>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Rondas({ datos }: { datos: DatosLanding }) {
  const fuente = `Datos abiertos del Gobierno de Canadá${
    datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''
  }`
  return (
    <Progreso modo="pegajoso" className="a-horiz">
      <div className="a-horiz-fijo">
        <div className="a-pista">
          <div className="a-panel a-panel-intro">
            <p className="a-etiqueta">Últimas rondas de Express Entry</p>
            <h2 className="a-h2">El corte real, ronda por ronda.</h2>
            <p className="a-nota">Sigue desplazándote →</p>
          </div>
          {datos.rondas.map((x) => (
            <Brillo key={x.etiqueta} como="article" className="a-panel a-ronda">
              <p className="a-etiqueta-chica">{categoriaEnEspanol(x.categoria)}</p>
              <p className="a-cifra a-cifra-gigante">{x.corte}</p>
              <p className="a-realce">Puntaje de corte</p>
              <p className="a-nota">
                {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
              </p>
            </Brillo>
          ))}
          <div className="a-panel a-panel-fin">
            <p className="a-nota">Fuente: {fuente}</p>
            <Link href="/puntaje" className="a-boton a-boton-aurora">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </div>
      </div>
    </Progreso>
  )
}

export function Pasos() {
  return (
    <section className="a-pasos" id="pasos">
      <Paisaje />
      <Progreso className="a-ruta">
        <p className="a-etiqueta">Cómo funciona</p>
        <h2 className="a-h2">Tres pasos, sin vueltas.</h2>
        <div className="a-camino">
          <svg
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            className="a-hilo"
            aria-hidden="true"
          >
            <path d="M0 20C160 -6 340 46 500 20S840 -6 1000 20" pathLength="1" />
          </svg>
          {PASOS.map((p, i) => (
            <Revelar key={p.n} retraso={i * 0.15} className="a-paso-caja">
              <Brillo como="article" className="a-tarjeta a-paso">
                <span className="a-hito">
                  <Arce className="a-hito-arce" />
                </span>
                <p className="a-cifra a-cifra-med">{p.n}</p>
                <h3 className="a-h3">{p.t}</h3>
                <p>{p.d}</p>
              </Brillo>
            </Revelar>
          ))}
        </div>
      </Progreso>
    </section>
  )
}

export function Asistente() {
  return (
    <section className="a-seccion a-asistente">
      <div className="a-asis-izq">
        <Revelar>
          <p className="a-etiqueta">Tu ventaja</p>
          <h2 className="a-h2">Un asistente que sabe de tu caso y no inventa nada.</h2>
        </Revelar>
        <ul className="a-ventajas">
          {VENTAJAS.map((x, i) => (
            <Revelar como="li" key={x} retraso={i * 0.1}>
              <Arce className="a-check" />
              <span>{x}</span>
            </Revelar>
          ))}
        </ul>
      </div>
      <Revelar desde="der" className="a-terminal">
        <div className="a-term-barra" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>asistente · en vivo</span>
        </div>
        <div className="a-chat">
          <p className="a-msg a-msg-ia" style={{ '--i': 0 } as CSSProperties}>
            Hola, soy el asistente virtual automático. Si prefieres, te paso con una persona.
          </p>
          <p className="a-msg a-msg-yo" style={{ '--i': 1 } as CSSProperties}>
            ¿Cuántos puntos tengo?
          </p>
          <p className="a-msg a-msg-ia" style={{ '--i': 2 } as CSSProperties}>
            Se calculan con la tabla oficial y te muestro la cuenta completa, sin inventar números.
          </p>
          <p className="a-msg a-msg-fuente" style={{ '--i': 3 } as CSSProperties}>
            Fuente: datos abiertos del Gobierno de Canadá
          </p>
          <p className="a-msg a-msg-ia a-escribiendo" aria-hidden="true">
            <i />
            <i />
            <i />
          </p>
        </div>
      </Revelar>
    </section>
  )
}

/** Frase grande que se enciende palabra por palabra con el scroll. */
export function Frase() {
  return (
    <Progreso className="a-frase-caja">
      <p className="a-frase" style={{ '--n': FRASE.length } as CSSProperties}>
        {FRASE.map((w, i) => (
          <span key={w} style={{ '--i': i } as CSSProperties}>
            {w}{' '}
          </span>
        ))}
      </p>
    </Progreso>
  )
}
