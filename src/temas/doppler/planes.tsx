import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import { Foco } from './foco'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

/** Planes (el destacado con borde de luz que gira) y la garantía como una banda con el anillo de días. */
export function Planes() {
  return (
    <section className="dp-sec" id="planes">
      <Revelar>
        <p className="dp-etq">Planes y garantía</p>
        <h2 className="dp-h2">Hoy entras sin pagar</h2>
        <p className="dp-lead">
          Acceso por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa con
          tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="dp-planes">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.12} desde={i ? 'der' : 'izq'}>
            <Foco className={`dp-plan ${p.destacado ? 'dest' : ''}`}>
              <div className="dp-plan-in">
                <p className="dp-etq">{p.destacado ? 'El que más se usa' : p.para}</p>
                <h3>{p.nombre}</h3>
                <p className="dp-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
                {p.anual > 0 && (
                  <p className="dp-cap">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Ahorras{' '}
                    {usd(ahorroAnual(p))} pagando al año.
                  </p>
                )}
                <ul>
                  {p.incluye.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <Link href="/ingresar" className={p.destacado ? 'dp-verde' : 'dp-ghost dp-borde'}>
                  Crear mi cuenta
                </Link>
              </div>
            </Foco>
          </Revelar>
        ))}
      </div>
      <Revelar desde="zoom" className="dp-garantia">
        <div className="dp-g-anillo">
          <svg viewBox="0 0 120 120" aria-hidden>
            <circle cx="60" cy="60" r="52" className="dp-g-giro" />
          </svg>
          <p>
            <b>
              <Contador valor={VENTANA_DIAS} />
            </b>
            <span>días</span>
          </p>
        </div>
        <div>
          <p className="dp-etq">Garantía de {VENTANA_DIAS} días</p>
          <h3>Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.</h3>
          <ul>
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más.</li>
          </ul>
          <Link href="/garantia" className="dp-mas">
            Leer las condiciones →
          </Link>
        </div>
      </Revelar>
    </section>
  )
}
