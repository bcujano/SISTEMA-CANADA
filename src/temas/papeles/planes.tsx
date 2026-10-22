import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Hoja } from './ilustraciones'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

function Sello() {
  return (
    <div className="pa-sello" aria-hidden>
      <svg viewBox="0 0 200 200" className="pa-sello-giro" aria-hidden>
        <defs>
          <path id="pa-circ" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="#f4ed36" stroke="#000" strokeWidth="3" />
        <text fontFamily="var(--fuente-anton)" fontSize="19" letterSpacing="3.2" fill="#000">
          <textPath href="#pa-circ">
            GARANTÍA · TRABAJA DE VERDAD · GARANTÍA · TRABAJA DE VERDAD ·
          </textPath>
        </text>
      </svg>
      <span className="pa-sello-n">
        {VENTANA_DIAS}
        <small className="pa-mono">días</small>
      </span>
    </div>
  )
}

export function Planes() {
  return (
    <section className="pa-planes" id="planes">
      <Revelar como="h2" className="pa-h2">
        <span className="pa-y">Planes</span> <span className="pa-b">y garantía</span>
      </Revelar>
      <p className="pa-mono pa-intro">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento; se avisa
        con tiempo antes de cobrar.
      </p>
      <Paralaje velocidad={-0.1} className="pa-planes-hoja">
        <Hoja color="#f8c1ba" />
      </Paralaje>
      <div className="pa-planes-fila">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} retraso={i * 0.12} className="pa-conf-cel">
            <div
              className={`pa-carta pa-plan ${p.destacado ? 'pa-bub' : 'pa-bon'}`}
              style={{ '--giro': `${p.destacado ? 1.5 : -2}deg` } as never}
            >
              <p className="pa-mono pa-etiqueta">
                {p.destacado ? 'El que más se usa' : 'Para empezar'}
              </p>
              <h3 className="pa-h3">{p.nombre}</h3>
              <p className="pa-mono">{p.para}</p>
              <p className="pa-cifra">
                {p.anual === 0 ? 'Gratis' : usd(p.anual)}
                {p.anual > 0 && <small className="pa-mono"> al año</small>}
              </p>
              {p.anual > 0 && (
                <p className="pa-mono">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Ahorras{' '}
                  {usd(ahorroAnual(p))} pagando al año.
                </p>
              )}
              <ul className="pa-lista">
                {p.incluye.map((x) => (
                  <li key={x} className="pa-mono">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Revelar>
        ))}
      </div>
      <Revelar desde="zoom" className="pa-garantia">
        <Sello />
        <div>
          <h3 className="pa-h3 pa-y">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h3>
          <ul className="pa-lista pa-bone">
            <li className="pa-mono">Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li className="pa-mono">
              Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li className="pa-mono">Contactaste a {CONTACTOS_MIN} empleadores o más.</li>
          </ul>
          <Link href="/garantia" className="pa-mono pa-enlace">
            Leer las condiciones de la garantía de {VENTANA_DIAS} días
          </Link>
        </div>
      </Revelar>
    </section>
  )
}
