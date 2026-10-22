import Link from 'next/link'
import type { CSSProperties } from 'react'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Destello, DivisorDestellos, Hoja } from './ilustracion'
import { Burbuja } from './ilustracion2'
import { Linea } from './linea'

const SIN_Y = { '--rv-y': '0px' } as CSSProperties
const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VENTAJAS = [
  'Se presenta siempre como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

export function Asistente() {
  return (
    <section className="asistente">
      <div className="asistente-fondo">
        <p className="etq">[03-07 TU VENTAJA]</p>
        <div className="asistente-fila">
          <Revelar desde="izq" className="asistente-dibujo">
            <Paralaje velocidad={-0.05}>
              <Burbuja />
            </Paralaje>
          </Revelar>
          <div>
            <h2 className="h2" aria-label="Un asistente que conoce tu caso">
              Un asistente que conoce tu caso
            </h2>
            <ul className="pildoras">
              {VENTAJAS.map((v, i) => (
                <Revelar como="li" key={v} retraso={i * 0.1} className="pildora spot">
                  <Destello style={{ animationDelay: `${i * 0.4}s` }} />
                  <span>{v}</span>
                </Revelar>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="planes" id="planes">
      <p className="etq">[04-07 PLANES]</p>
      <Revelar como="h2" className="gigante" style={SIN_Y}>
        <Linea t="MENOS DE LO QUE" n={13} />
        <Linea t="CUESTA EQUIVOCARTE" n={17} d={0.1} />
      </Revelar>
      <Revelar>
        <p className="cuerpo centro">
          Hoy el acceso es por invitación y sin pagar. Estos son los precios de lanzamiento; te
          avisamos antes de cobrar.
        </p>
      </Revelar>
      <div className="vallas">
        {PLANES.map((p, i) => (
          <Revelar
            como="article"
            key={p.id}
            retraso={i * 0.15}
            className={`cartel inclina spot ${p.destacado ? 'tinta' : ''}`}
          >
            <div className="cartel-cara">
              <p className="etq">[{p.nombre}]</p>
              <p className="precio">{p.anual === 0 ? 'GRATIS' : usd(p.anual)}</p>
              {p.anual > 0 && (
                <p>
                  al año · ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                  {usd(ahorroAnual(p))}
                </p>
              )}
              <p>{p.para}</p>
              <ul className="lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                className="boton"
                data-evento={`clic_cta:bigpicture_plan_${p.id}`}
              >
                <span>{p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}</span>
              </Link>
            </div>
            <i className="poste" aria-hidden />
            <i className="poste p2" aria-hidden />
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="garantia" id="garantia">
      <p className="etq">[05-07 GARANTÍA]</p>
      <Revelar desde="zoom" className="arrugado">
        <Linea t={`${VENTANA_DIAS} DÍAS`} n={7} />
        <p className="cuerpo grande">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </p>
        <Hoja className="arrugado-hoja" />
      </Revelar>
      <ul className="notas">
        {[
          'Completas tu perfil y tu mapa, sin datos pendientes.',
          `Trabajas en el sistema al menos ${DIAS_ACTIVOS_MIN} de los ${VENTANA_DIAS} días.`,
          `Contactas a ${CONTACTOS_MIN} empleadores o más, en varias provincias.`,
        ].map((t, i) => (
          <Revelar
            como="li"
            key={t}
            retraso={i * 0.12}
            className="nota inclina"
            style={{ '--giro': `${[-2, 1.5, -1][i]}deg` } as CSSProperties}
          >
            <span className="nota-n">{String(i + 1).padStart(2, '0')}</span>
            {t}
          </Revelar>
        ))}
      </ul>
      <p className="cuerpo centro">
        No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
        funciona cuando la usas a fondo.
      </p>
      <p className="centro">
        <Link href="/garantia" className="boton">
          <span>Leer las condiciones</span>
        </Link>
      </p>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="preguntas">
      <div className="preguntas-cab">
        <p className="etq">[06-07 PREGUNTAS]</p>
        <Revelar como="h2" className="gigante" style={SIN_Y}>
          <Linea t="PREGUNTAS" n={10} />
        </Revelar>
        <DivisorDestellos />
      </div>
      <div className="faq">
        {PREGUNTAS.map((x) => (
          <Revelar como="details" key={x.p}>
            <summary>
              <span>{x.p}</span>
              <i className="mas" aria-hidden />
            </summary>
            <p className="cuerpo">{x.r}</p>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
