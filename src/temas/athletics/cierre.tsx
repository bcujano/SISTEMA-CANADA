import Link from 'next/link'
import type { CSSProperties } from 'react'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { HojaLinea, HojaTextura } from './hoja'
import { Palabras } from './secciones'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VENTAJAS = [
  'Se presenta siempre como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

/** Banda clara con borde curvo: el cambio de fondo que separa el recorrido del asistente. */
export function Asistente() {
  return (
    <section className="ath-clara">
      <div className="ath-clara-in">
        <div className="ath-izq">
          <Revelar>
            <p className="ath-etiqueta">Tu ventaja</p>
            <h2 className="ath-h2">Un asistente que conoce tu caso.</h2>
          </Revelar>
          <svg className="ath-sello" viewBox="0 0 200 200" aria-hidden>
            <defs>
              <path id="ath-circ" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
            </defs>
            <text>
              <textPath href="#ath-circ" textLength="485" lengthAdjust="spacing">
                asistente virtual automático ·
              </textPath>
            </text>
            <path
              d="M100 70 105 82 112 78 110 94 122 90 118 100 128 103 116 112 119 120 106 117 106 132H94V117L81 120 84 112 72 103 82 100 78 90 90 94 88 78 95 82Z"
              fill="#d4163c"
            />
          </svg>
        </div>
        <ul className="ath-ventajas">
          {VENTAJAS.map((v, k) => (
            <Revelar como="li" key={v} retraso={k * 0.1} desde="der">
              <span className="ath-etiqueta">0{k + 1}</span>
              {v}
            </Revelar>
          ))}
        </ul>
      </div>
      <Paralaje velocidad={-0.08} className="ath-lago">
        <svg viewBox="0 0 1200 120" fill="none" aria-hidden preserveAspectRatio="none">
          <path
            d="M0 120 140 50 230 90 380 10 520 80 640 30 790 90 920 25 1060 70 1200 20V120Z"
            fill="#000"
          />
        </svg>
      </Paralaje>
    </section>
  )
}

export function Planes() {
  return (
    <section id="planes" className="ath-seccion">
      <div className="ath-dos">
        <Revelar>
          <p className="ath-etiqueta">Planes</p>
          <h2 className="ath-h2">Menos de lo que cuesta equivocarte una vez.</h2>
        </Revelar>
        <Revelar retraso={0.1}>
          <p className="ath-lead">
            Estamos en acceso por invitación: hoy entras sin pagar. Estos son los precios de
            lanzamiento y se avisa con tiempo antes de cobrar.
          </p>
        </Revelar>
      </div>
      <div className="ath-planes" style={{ '--n': PLANES.length } as CSSProperties}>
        {PLANES.map((p, k) => (
          <Revelar key={p.id} retraso={k * 0.1} desde="zoom">
            <article className="ath-tarjeta ath-glow">
              <div className="ath-fila">
                <h3 className="ath-h3">{p.nombre}</h3>
                {p.destacado && <span className="ath-pildora">El que más se usa</span>}
              </div>
              <p className="ath-tenue">{p.para}</p>
              {p.anual === 0 ? (
                <p className="ath-precio">Gratis</p>
              ) : (
                <div>
                  <p className="ath-precio">
                    {usd(p.anual)} <span className="ath-tenue">al año</span>
                  </p>
                  <p className="ath-tenue">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                    {usd(ahorroAnual(p))}.
                  </p>
                </div>
              )}
              <ul className="ath-lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:plan_${p.id}`}
                className={p.destacado ? 'ath-boton' : 'ath-boton ath-vacio'}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

/** Anillo que se dibuja: los días de trabajo que pide la garantía sobre la ventana completa. */
export function Garantia() {
  const frac = DIAS_ACTIVOS_MIN / VENTANA_DIAS
  return (
    <section id="garantia" className="ath-seccion ath-banda">
      <div className="ath-dos">
        <Revelar desde="izq" className="ath-anillo-c">
          <svg
            className="ath-anillo"
            viewBox="0 0 200 200"
            style={{ '--f': frac } as CSSProperties}
            role="img"
            aria-label={`${DIAS_ACTIVOS_MIN} de ${VENTANA_DIAS} días activos`}
          >
            <circle cx="100" cy="100" r="90" className="ath-a-fondo" />
            <circle cx="100" cy="100" r="90" pathLength={1} className="ath-a-arco" />
          </svg>
          <div className="ath-anillo-n">
            <span className="ath-cifra">
              <Contador valor={VENTANA_DIAS} />
            </span>
            <span className="ath-etiqueta">días</span>
          </div>
        </Revelar>
        <Revelar retraso={0.1}>
          <p className="ath-etiqueta">Garantía de {VENTANA_DIAS} días</p>
          <h2 className="ath-h2">Si trabajas de verdad, te respaldamos.</h2>
          <p className="ath-lead">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero. No es una garantía
            de visa: nadie puede prometerla. Es una garantía de que la herramienta funciona cuando
            la usas a fondo.
          </p>
          <p className="ath-etiqueta ath-sep">Para pedirla, el sistema debe mostrar que</p>
          <ul className="ath-lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="ath-boton ath-vacio ath-sep">
            Leer las condiciones
          </Link>
        </Revelar>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section id="preguntas" className="ath-seccion">
      <div className="ath-dos">
        <Revelar>
          <p className="ath-etiqueta">Preguntas frecuentes</p>
          <h2 className="ath-h2">Lo que casi todos preguntan.</h2>
        </Revelar>
        <div className="ath-preguntas">
          {PREGUNTAS.map((x, k) => (
            <Revelar key={x.p} retraso={k * 0.05}>
              <details>
                <summary>{x.p}</summary>
                <p>{x.r}</p>
              </details>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Cierre: la hoja gigante sube con paralaje detrás del titular. */
export function Cierre() {
  return (
    <section className="ath-cierre">
      <Paralaje velocidad={0.18} className="ath-cierre-hoja">
        <HojaTextura uid="c" className="ath-hoja-gigante" />
      </Paralaje>
      <Revelar como="h2" className="ath-h1">
        <Palabras texto="Tu viaje empieza aquí." />
      </Revelar>
      <Revelar retraso={0.2}>
        <Link
          href="/ingresar"
          className="ath-boton ath-grande"
          data-evento="clic_cta:athletics_final"
        >
          Crear mi cuenta
        </Link>
      </Revelar>
      <HojaLinea className="ath-hoja-pie" />
    </section>
  )
}
