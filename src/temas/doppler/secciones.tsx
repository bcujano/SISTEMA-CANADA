import Link from 'next/link'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { MARCA } from '@/lib/marca'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Asterisco } from './cabecera'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const VIAS = [
  {
    t: 'Express Entry',
    d: 'Tu puntaje con la cuenta completa y el radar de rondas de IRCC.',
    h: '/puntaje',
  },
  {
    t: 'Programas provinciales',
    d: 'Las provincias que buscan tu perfil, con la regla oficial y su fecha.',
    h: '/ingresar',
  },
  {
    t: 'Estudio y trabajo',
    d: 'Permisos de estudio y trabajo, francés y las vías poco comunes.',
    h: '/ingresar',
  },
  {
    t: 'Empleadores',
    d: 'Quienes ya contrataron del extranjero para tu ocupación, en datos abiertos.',
    h: '/ingresar',
  },
]

const PORQUE = [
  {
    t: 'Un asistente que conoce tu caso',
    d: 'Se presenta como asistente virtual automático y puedes pasar con una persona.',
  },
  {
    t: 'Cálculos oficiales',
    d: 'Usa tus datos y las tablas oficiales; no inventa números y cita la fuente.',
  },
  {
    t: 'Siempre honesto',
    d: 'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
  },
]

export function Vias() {
  return (
    <section className="dp-sec" id="vias">
      <p className="dp-etq">Vías y fuentes oficiales</p>
      <h2 className="dp-h2">Todas tus puertas, en un solo lugar</h2>
      <div className="dp-g4">
        {VIAS.map((v) => (
          <div key={v.t} className="dp-card">
            <Asterisco className="dp-ast dp-icono" />
            <h3>{v.t}</h3>
            <p>{v.d}</p>
            <Link href={v.h} className="dp-mas">
              Más información →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export function PorQue() {
  return (
    <section className="dp-sec" id="por-que">
      <p className="dp-etq">Tu ventaja</p>
      <h2 className="dp-h2">Por qué elegir {MARCA}</h2>
      <div className="dp-g3">
        {PORQUE.map((v) => (
          <div key={v.t} className="dp-card">
            <h3>{v.t}</h3>
            <p>{v.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="dp-sec" id="planes">
      <p className="dp-etq">Planes y garantía</p>
      <h2 className="dp-h2">Hoy entras sin pagar</h2>
      <p className="dp-sub dp-centro">
        Acceso por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa con
        tiempo antes de cobrar.
      </p>
      <div className="dp-g3">
        {PLANES.map((p) => (
          <div key={p.id} className="dp-card">
            <p className="dp-etq">{p.destacado ? 'El que más se usa' : p.para}</p>
            <h3>{p.nombre}</h3>
            <p className="dp-precio">{p.anual === 0 ? 'Gratis' : `${usd(p.anual)} al año`}</p>
            {p.anual > 0 && (
              <p className="dp-cap">
                ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Ahorras {usd(ahorroAnual(p))}{' '}
                pagando al año.
              </p>
            )}
            <ul>
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="dp-card">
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
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="dp-sec dp-estrecho" id="preguntas">
      <p className="dp-etq">Preguntas frecuentes</p>
      <h2 className="dp-h2">Lo que más nos preguntan</h2>
      {PREGUNTAS.map((x) => (
        <details key={x.p} className="dp-det">
          <summary>{x.p}</summary>
          <p>{x.r}</p>
        </details>
      ))}
    </section>
  )
}

export function Cierre() {
  return (
    <section className="dp-sec dp-cierre">
      <h2 className="dp-h2">Tu viaje empieza aquí</h2>
      <Link href="/ingresar" className="dp-verde" data-evento="clic_cta:doppler_final">
        Crear mi cuenta →
      </Link>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="dp-pie">
      <p className="dp-cap">
        {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
        No estamos afiliados al Gobierno de Canadá ni a IRCC.
      </p>
      <p className="dp-cap">
        <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
      </p>
    </footer>
  )
}
