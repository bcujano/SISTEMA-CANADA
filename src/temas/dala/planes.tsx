import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  return (
    <section className="da-planes-sec" id="planes">
      <Revelar>
        <p className="da-etq">Planes</p>
        <h2 className="da-h2">Menos de lo que cuesta equivocarte una sola vez.</h2>
        <p className="da-cuerpo da-sec da-aviso">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="da-planes">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.14} className="da-plan">
            <div data-luz className={`da-plan-in ${p.destacado ? 'da-plan-dest' : ''}`}>
              <p className="da-etq">{p.nombre}</p>
              <p className="da-h3">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
              <p className="da-cuerpo da-sec">{p.para}</p>
              {p.anual > 0 && (
                <p className="da-cuerpo da-sec">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              )}
              <ul>
                {p.incluye.map((x) => (
                  <li key={x} className="da-cuerpo">
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:dala_plan_${p.id}`}
                className={p.destacado ? 'da-pildora' : 'da-enlace'}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </div>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  const frac = DIAS_ACTIVOS_MIN / VENTANA_DIAS
  const circ = 2 * Math.PI * 44
  return (
    <section className="da-garantia" id="garantia">
      <Revelar desde="zoom" className="da-anillo-caja">
        <svg viewBox="-50 -50 100 100" className="da-anillo" aria-hidden="true" focusable="false">
          <circle r="44" fill="none" stroke="#2a2a2a" strokeWidth="0.8" />
          <circle
            r="44"
            fill="none"
            stroke="#ffb829"
            strokeWidth="1.2"
            strokeLinecap="round"
            transform="rotate(-90)"
            className="da-anillo-p"
            style={{ ['--circ' as string]: circ, ['--llen' as string]: circ * (1 - frac) }}
            strokeDasharray={circ}
          />
        </svg>
        <p className="da-anillo-n">
          <Contador valor={VENTANA_DIAS} />
          <span className="da-etq">días</span>
        </p>
      </Revelar>
      <Revelar desde="der" className="da-garantia-texto">
        <p className="da-etq">Garantía de {VENTANA_DIAS} días</p>
        <h2 className="da-h2">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h2>
        <p className="da-cuerpo da-sec">
          No es una garantía de visa: nadie puede prometerla. Para pedirla, el sistema debe mostrar
          que completaste tu perfil y tu mapa, que trabajaste al menos {DIAS_ACTIVOS_MIN} de los{' '}
          {VENTANA_DIAS} días y que contactaste a {CONTACTOS_MIN} empleadores o más, en varias
          provincias.
        </p>
        <Link href="/garantia" className="da-enlace">
          Leer las condiciones
        </Link>
      </Revelar>
    </section>
  )
}
