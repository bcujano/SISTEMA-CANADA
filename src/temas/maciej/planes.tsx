import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { Revelar } from '../comun/revelar'
import { Inclinar } from './movimiento'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  return (
    <section id="planes" className="mm-planes mm-banda mm-c0">
      <div className="mm-c">
        <Revelar>
          <p className="mm-mono mm-fog">Planes</p>
          <h2 className="mm-t56">Elige cuánto quieres ver</h2>
          <p className="mm-fog mm-t20 mm-nota">
            Hoy el acceso es por invitación y entras sin pagar. Estos son los precios de lanzamiento
            y se avisa con tiempo antes de cobrar.
          </p>
        </Revelar>
        <div className="mm-planes-g">
          {PLANES.map((p, i) => (
            <Revelar key={p.id} desde={i ? 'der' : 'izq'} retraso={0.1}>
              <Inclinar>
                <article className={`mm-plan mm-spot ${p.destacado ? 'mm-plan-d' : ''}`}>
                  <span className="mm-mono mm-plan-et">
                    {p.destacado ? '○ el que más se usa' : '○ base'}
                  </span>
                  <h3 className="mm-t56">{p.nombre}</h3>
                  <p className="mm-t20 mm-plan-p">{p.para}</p>
                  <p className="mm-t36">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
                  {p.anual > 0 && (
                    <p className="mm-meta">
                      ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                      {usd(ahorroAnual(p))} pagando al año
                    </p>
                  )}
                  <ul className="mm-lista">
                    {p.incluye.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <Link
                    href="/ingresar"
                    className="mm-boton mm-boton-c"
                    data-evento={`clic_cta:plan_${p.id}`}
                  >
                    <span>{p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'} →</span>
                  </Link>
                </article>
              </Inclinar>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Línea de tiempo horizontal de la garantía: se dibuja sola al entrar en pantalla. */
export function Garantia() {
  const hitos = [
    { d: 'Día 1', t: 'Completas tu perfil y tu mapa, sin datos pendientes.' },
    {
      d: `${DIAS_ACTIVOS_MIN} días`,
      t: `Trabajas al menos ${DIAS_ACTIVOS_MIN} de los ${VENTANA_DIAS} días.`,
    },
    {
      d: `${CONTACTOS_MIN} contactos`,
      t: `Contactas a ${CONTACTOS_MIN} empleadores o más, en varias provincias.`,
    },
    {
      d: `Día ${VENTANA_DIAS}`,
      t: 'Revisamos tu trabajo; si no hay resultados, te devolvemos tu dinero.',
    },
  ]
  return (
    <section className="mm-garantia mm-c" aria-labelledby="mm-gar-t">
      <Revelar>
        <p className="mm-mono mm-fog">Garantía de {VENTANA_DIAS} días</p>
        <h2 id="mm-gar-t" className="mm-t56">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h2>
        <p className="mm-fog mm-t20">No es una garantía de visa: nadie puede prometerla.</p>
      </Revelar>
      <Revelar className="mm-linea">
        <div className="mm-riel" aria-hidden>
          <i className="mm-relleno" />
        </div>
        <ol className="mm-hitos">
          {hitos.map((h) => (
            <li key={h.d}>
              <span className="mm-punto" aria-hidden />
              <strong className="mm-t28">{h.d}</strong>
              <p className="mm-fog">{h.t}</p>
            </li>
          ))}
        </ol>
      </Revelar>
      <Link href="/garantia" className="mm-enlace">
        Leer las condiciones
      </Link>
    </section>
  )
}
