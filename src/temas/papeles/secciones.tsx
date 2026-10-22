import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  return (
    <section className="pa-seccion" id="planes">
      <h2 className="pa-h2">
        <span className="pa-y">Planes</span> <span className="pa-b">y garantía</span>
      </h2>
      <p className="pa-mono pa-intro">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento; se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="pa-confeti">
        {PLANES.map((p) => (
          <div key={p.id} className={`pa-carta ${p.destacado ? 'pa-bub' : 'pa-bon'}`}>
            <p className="pa-mono pa-etiqueta">
              {p.destacado ? 'El que más se usa' : 'Para empezar'}
            </p>
            <h3 className="pa-h3">{p.nombre}</h3>
            <p className="pa-mono">{p.para}</p>
            <p className="pa-cifra">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
            {p.anual > 0 && (
              <p className="pa-mono">
                ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Ahorras {usd(ahorroAnual(p))}{' '}
                pagando al año.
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
        ))}
        <div className="pa-carta pa-mat">
          <p className="pa-mono pa-etiqueta">Garantía de {VENTANA_DIAS} días</p>
          <h3 className="pa-h3">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h3>
          <ul className="pa-lista">
            <li className="pa-mono">Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li className="pa-mono">
              Trabajaste al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li className="pa-mono">Contactaste a {CONTACTOS_MIN} empleadores o más.</li>
          </ul>
          <Link href="/garantia" className="pa-mono pa-enlace">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="pa-seccion" id="preguntas">
      <h2 className="pa-h2">
        <span className="pa-y">Preguntas</span> <span className="pa-b">frecuentes</span>
      </h2>
      <div className="pa-bloque">
        {PREGUNTAS.map((x) => (
          <details key={x.p} className="pa-det">
            <summary className="pa-resumen">{x.p}</summary>
            <p className="pa-mono">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Final() {
  return (
    <section className="pa-seccion pa-final">
      <h2 className="pa-titular pa-chico">
        <span className="pa-y">Tu viaje</span>
        <span className="pa-b">empieza aquí</span>
      </h2>
      <Link href="/ingresar" className="pa-boton pa-crema" data-evento="clic_cta:papeles_final">
        Crear mi cuenta
      </Link>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="pa-pie">
      <p className="pa-mono">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p className="pa-mono">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
      </p>
    </footer>
  )
}
