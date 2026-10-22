import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Constelacion } from './adornos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VENTAJAS = [
  'Un asistente que conoce tu caso. Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  'Usa los cálculos oficiales y no inventa números: cada cifra trae su cuenta.',
  'Cita la fuente oficial y su fecha en cada regla.',
  'Estrategia agresiva sí; ayudarte a falsear información, nunca.',
]

export function Ventaja() {
  return (
    <section className="da-fila">
      <div className="da-texto">
        <p className="da-etq">Tu ventaja</p>
        <h2 className="da-h2">Un asistente que conoce tu caso.</h2>
        {VENTAJAS.map((v) => (
          <p key={v} className="da-cuerpo">
            {v}
          </p>
        ))}
      </div>
      <div className="da-visual">
        <Constelacion forma="anillo" semilla={9} />
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="da-bloque" id="planes">
      <p className="da-etq">Planes</p>
      <h2 className="da-h2">Menos de lo que cuesta equivocarte una sola vez.</h2>
      <p className="da-cuerpo">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="da-planes">
        {PLANES.map((p) => (
          <div key={p.id}>
            <p className="da-etq">{p.nombre}</p>
            <p className="da-h2">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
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
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="da-fila da-inv">
      <div className="da-visual">
        <Constelacion forma="camino" semilla={11} />
      </div>
      <div className="da-texto">
        <p className="da-etq">Garantía de {VENTANA_DIAS} días</p>
        <h2 className="da-h2">
          Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
        </h2>
        <p className="da-cuerpo">
          No es una garantía de visa: nadie puede prometerla. Para pedirla, el sistema debe mostrar
          que completaste tu perfil y tu mapa, que trabajaste al menos {DIAS_ACTIVOS_MIN} de los{' '}
          {VENTANA_DIAS} días y que contactaste a {CONTACTOS_MIN} empleadores o más, en varias
          provincias.
        </p>
        <Link href="/garantia" className="da-enlace">
          Leer las condiciones
        </Link>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="da-bloque" id="preguntas">
      <p className="da-etq">Preguntas</p>
      <div className="da-faq">
        {PREGUNTAS.map((q) => (
          <details key={q.p}>
            <summary>{q.p}</summary>
            <p className="da-cuerpo">{q.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="da-bloque da-cierre">
      <h2 className="da-h1">Empieza hoy.</h2>
      <p className="da-cuerpo">Tu camino a Canadá, con las reglas oficiales y sin inventos.</p>
      <div className="da-acciones">
        <Link href="/ingresar" className="da-pildora" data-evento="clic_cta:dala_cierre">
          Crear mi cuenta
        </Link>
        <Link href="/puntaje" className="da-enlace">
          Calcula tu puntaje gratis
        </Link>
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="da-pie">
      <p className="da-cuerpo da-sec">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p>
        <Link href="/aviso-legal" className="da-enlace">
          Aviso legal
        </Link>
        <Link href="/privacidad" className="da-enlace">
          Privacidad
        </Link>
      </p>
    </footer>
  )
}
