import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { Arce } from './arce'
import { Brujula, Montanas } from './dibujos'
import { Foco } from './foco'
import { Eyebrow } from './heroe'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  return (
    <section className="seccion" id="planes">
      <Revelar>
        <Eyebrow>Planes</Eyebrow>
        <h2 className="h-sec">Menos de lo que cuesta equivocarte una sola vez</h2>
        <p className="medio centro">
          Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se
          avisa con tiempo antes de cobrar.
        </p>
      </Revelar>
      <div className="planes">
        {PLANES.map((p, i) => (
          <Revelar key={p.id} desde={i ? 'der' : 'izq'}>
            <Foco className={`cristal plan${p.destacado ? ' plan-dest' : ''}`}>
              <h3 className="g-t">{p.nombre}</h3>
              <p className="medio">{p.para}</p>
              {p.anual === 0 ? (
                <p className="cifra">Gratis</p>
              ) : (
                <>
                  <p className="cifra">
                    {usd(p.anual)} <small>al año</small>
                  </p>
                  <p className="ayuda">
                    ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                    {usd(ahorroAnual(p))}.
                  </p>
                </>
              )}
              <ul className="lista">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                data-evento={`clic_cta:plan_${p.id}`}
                className={`btn ${p.destacado ? 'btn-solido' : 'btn-fantasma'}`}
              >
                {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
              </Link>
            </Foco>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  const dias = Array.from({ length: VENTANA_DIAS }, (_, i) => i)
  return (
    <section className="seccion">
      <Revelar desde="zoom" className="cristal garantia">
        <div>
          <Eyebrow>{`Garantía de ${VENTANA_DIAS} días`}</Eyebrow>
          <h2 className="h-med">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h2>
          <p className="ayuda">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
          <div className="ventana" role="img" aria-label={`${VENTANA_DIAS} días de ventana`}>
            {dias.map((d) => (
              <i
                key={d}
                className={d < DIAS_ACTIVOS_MIN ? 'act' : ''}
                style={{ '--i': d } as React.CSSProperties}
              />
            ))}
          </div>
          <p className="mono-s">
            {DIAS_ACTIVOS_MIN} de {VENTANA_DIAS} días con trabajo real
          </p>
        </div>
        <div>
          <p>Para pedirla, el sistema debe mostrar que:</p>
          <ul className="lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="btn btn-fantasma">
            Leer las condiciones
          </Link>
        </div>
      </Revelar>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="seccion faq-sec">
      <Revelar>
        <Eyebrow>Preguntas frecuentes</Eyebrow>
      </Revelar>
      <div className="faq">
        {PREGUNTAS.map((x, i) => (
          <Revelar key={x.p} retraso={(i % 4) * 0.05}>
            <details className="cristal">
              <summary>{x.p}</summary>
              <p className="medio">{x.r}</p>
            </details>
          </Revelar>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="cierre">
      <div className="plano plano-cierre" aria-hidden />
      <Revelar desde="zoom">
        <Arce className="arce-gr" />
        <h2 className="wordmark cierre-t">Tu viaje empieza aquí</h2>
        <Link href="/ingresar" className="btn btn-solido" data-evento="clic_cta:authkit_final">
          Crear mi cuenta
        </Link>
      </Revelar>
      <Brujula className="brujula brujula-c" />
      <Paralaje velocidad={-0.1} className="par-mont">
        <Montanas className="montanas" />
      </Paralaje>
    </section>
  )
}
