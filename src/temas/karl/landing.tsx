import Link from 'next/link'
import type { CSSProperties } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import { changa } from './fuente'
import { Arce, Cabana, Montanas, Nube, Pino } from './ilustraciones'
import './karl.css'
import { Recorrido } from './recorrido'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`
const v = (o: Record<string, string>) => o as CSSProperties

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

/** Portada: cielo amarillo, globo azul con el título en arco, casas, nubes y hojas de arce. */
function Portada() {
  return (
    <header className="escena hero" id="inicio">
      <div className="hero-cabeza">
        <p className="t kicker" data-pop style={v({ '--giro': '-2deg' })}>
          De cero hasta aterrizar en Canadá
        </p>
        <p className="sub" style={{ margin: '10px auto 0' }}>
          Tus puertas a Canadá, con las reglas oficiales y sin inventos.
        </p>
        <Link href="/ingresar" className="t sello" data-evento="clic_cta:karl_hero">
          Empieza
          <br />
          gratis
        </Link>
      </div>

      <Nube
        className="deco nube-d"
        style={v({
          left: '4%',
          top: '24%',
          width: '17vw',
          maxWidth: '210px',
          '--v': '0.06',
          '--d': '-4s',
        })}
      />
      <Nube
        className="deco nube-d"
        style={v({
          right: '6%',
          top: '34%',
          width: '14vw',
          maxWidth: '170px',
          '--v': '-0.04',
          '--d': '-12s',
        })}
      />
      <Nube
        className="deco nube-d"
        style={v({
          left: '62%',
          top: '14%',
          width: '11vw',
          maxWidth: '130px',
          '--v': '0.03',
          '--d': '-20s',
        })}
      />
      <Arce
        className="deco hoja"
        style={v({ left: '12%', top: '44%', width: '56px', '--r': '-18deg', '--d': '-2s' })}
      />
      <Arce
        className="deco hoja"
        style={v({ right: '14%', top: '20%', width: '44px', '--r': '24deg', '--d': '-5s' })}
      />
      <Arce
        className="deco hoja"
        style={v({ left: '30%', top: '30%', width: '34px', '--r': '8deg', '--d': '-8s' })}
      />
      <Arce
        className="deco hoja"
        style={v({ right: '28%', top: '48%', width: '40px', '--r': '-30deg', '--d': '-1s' })}
      />

      <svg className="hero-globo" viewBox="0 0 1000 620" role="img" aria-label="Tu camino a Canadá">
        <defs>
          <path id="arco1" d="M -48 1000 A 548 548 0 0 1 1048 1000" />
          <path id="arco2" d="M 22 1000 A 478 478 0 0 1 978 1000" />
        </defs>
        <circle cx="500" cy="1000" r="640" fill="#007fff" />
        <text className="t" fontSize="100" fill="#ffffff">
          <textPath href="#arco1" startOffset="50%" textAnchor="middle">
            TU CAMINO
          </textPath>
        </text>
        <text className="t" fontSize="100" fill="#ffffff">
          <textPath href="#arco2" startOffset="50%" textAnchor="middle">
            A CANADÁ
          </textPath>
        </text>
      </svg>

      <Cabana
        className="deco casa"
        style={v({ left: '1%', bottom: '1%', width: '19vw', maxWidth: '230px' })}
      />
      <Pino
        className="deco casa"
        style={v({ left: '17%', bottom: '0', width: '6vw', maxWidth: '70px' })}
      />
      <Pino
        className="deco casa"
        style={v({ right: '15%', bottom: '0', width: '7vw', maxWidth: '80px' })}
      />
      <Cabana
        className="deco casa"
        style={v({ right: '1%', bottom: '2%', width: '16vw', maxWidth: '200px' })}
      />
    </header>
  )
}

export function LandingKarl({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const ruta = PLANES.find((p) => p.destacado)
  return (
    <div className={`karl ${changa.variable}`}>
      <Recorrido />
      <nav className="nav" aria-label="Principal">
        <a href="#inicio">Inicio</a>
        <a href="#como">Cómo funciona</a>
        <a href="#planes">Planes</a>
        <a href="#garantia">Garantía</a>
        <Link href="/ingresar">Ingresar</Link>
      </nav>

      <Portada />

      <section className="escena" id="como" style={{ minHeight: 'auto' }}>
        <Nube
          className="deco nube-d"
          style={v({ right: '4%', top: '8%', width: '15vw', maxWidth: '180px', '--v': '0.05' })}
        />
        <Arce
          className="deco hoja"
          style={v({ left: '6%', bottom: '10%', width: '48px', '--r': '12deg' })}
        />
        <h2 className="t display">
          Tres pasos,
          <br />
          un solo viaje
        </h2>
        <div className="pasos">
          {PASOS.map((p, i) => (
            <div
              className="paso"
              key={p.n}
              data-pop
              style={v({ '--giro': `${[-4, 3, -3][i]}deg`, '--retardo': `${i * 0.12}s` })}
            >
              <div className="disco">
                <span className="t num">{p.n}</span>
                <span className="t tit">{p.t}</span>
              </div>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="escena" style={{ minHeight: 'auto', paddingBottom: 170 }}>
        <Montanas
          className="deco"
          style={v({ left: '0', bottom: '0', width: '100%', height: '120px' })}
        />
        <h2 className="t display">Datos reales, no promesas</h2>
        <div className="cifras">
          {[
            { n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
            {
              n: miles(cifras.empleadores),
              t: 'empleadores con permiso para contratar del extranjero',
            },
            { n: miles(cifras.avisos), t: `avisos de empleo leídos en ${cifras.meses} meses` },
          ].map((c) => (
            <div key={c.t} data-pop>
              <p className="t cifra-grande">{c.n}</p>
              <p className="etq">{c.t}</p>
            </div>
          ))}
        </div>
        {rondas.length > 0 && (
          <div className="rondas">
            <p className="etq" style={{ marginBottom: 6 }}>
              Últimas rondas de Express Entry · fuente: IRCC
              {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
            </p>
            {rondas.map((r) => (
              <div className="ronda" key={r.etiqueta}>
                <div>
                  <p style={{ fontWeight: 700, margin: 0 }}>{categoriaEnEspanol(r.categoria)}</p>
                  <p style={{ margin: 0, fontSize: 14 }}>
                    {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                  </p>
                </div>
                <p className="t corte" title="Puntaje de corte">
                  {r.corte}
                </p>
              </div>
            ))}
          </div>
        )}
        <p className="etq">Datos abiertos del Gobierno de Canadá</p>
      </section>

      <section className="escena" id="planes">
        <Nube
          className="deco nube-d"
          style={v({ left: '3%', top: '2%', width: '12vw', maxWidth: '130px', '--v': '0.05' })}
        />
        <Arce
          className="deco hoja"
          style={v({ right: '8%', top: '16%', width: '52px', '--r': '-14deg' })}
        />
        <h2 className="t display">Menos de lo que cuesta equivocarte</h2>
        <p className="sub">
          Hoy el acceso es por invitación y sin pagar. Estos son los precios de lanzamiento; te
          avisamos antes de cobrar.
        </p>
        <div className="planes">
          {PLANES.map((p) => (
            <div
              className="plan"
              key={p.id}
              data-pop
              style={v({ '--giro': p.destacado ? '2deg' : '-2deg' })}
            >
              <div className="disco" style={{ width: 210 }}>
                {p.anual === 0 ? (
                  <span className="t tit">Gratis</span>
                ) : (
                  <>
                    <span className="t num" style={{ fontSize: 56 }}>
                      {usd(p.anual)}
                    </span>
                    <span className="t tit" style={{ fontSize: 22 }}>
                      al año
                    </span>
                  </>
                )}
              </div>
              <h3 className="t titulo" style={{ fontSize: 32 }}>
                {p.nombre}
              </h3>
              <p style={{ margin: 0 }}>{p.para}</p>
              {p.anual > 0 && (
                <p style={{ margin: 0, fontSize: 14 }}>
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                  {usd(ahorroAnual(p))} al año
                </p>
              )}
              <ul>
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {p.id === ruta?.id ? (
                <Link
                  href="/ingresar"
                  className="t sello grande"
                  data-evento={`clic_cta:karl_plan_${p.id}`}
                >
                  Crear mi
                  <br />
                  cuenta
                </Link>
              ) : (
                <Link
                  href="/ingresar"
                  className="t boton-linea"
                  data-evento={`clic_cta:karl_plan_${p.id}`}
                >
                  Empezar gratis
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="escena" id="garantia" style={{ minHeight: 'auto' }}>
        <div className="ovalo" data-pop style={v({ '--giro': '-2deg' })}>
          <p className="t display" style={{ color: '#fff' }}>
            {VENTANA_DIAS} días
          </p>
          <p className="t titulo" style={{ color: '#fff', marginTop: 8 }}>
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero
          </p>
        </div>
        <ul className="sub" style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
          <li>• Completas tu perfil y tu mapa, sin datos pendientes.</li>
          <li>
            • Trabajas en el sistema al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
          </li>
          <li>• Contactas a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
        </ul>
        <p className="sub" style={{ fontSize: 14 }}>
          No es una garantía de visa: nadie puede prometerla. Es una garantía de que la herramienta
          funciona cuando la usas a fondo.
        </p>
        <Link href="/garantia" className="t boton-linea">
          Leer las condiciones
        </Link>
      </section>

      <section className="escena" style={{ minHeight: 'auto' }}>
        <h2 className="t display">Preguntas</h2>
        <div className="faq">
          {PREGUNTAS.map((x) => (
            <details key={x.p}>
              <summary className="t">{x.p}</summary>
              <p>{x.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="escena">
        <Cabana
          className="deco casa"
          style={v({ left: '2%', bottom: '2%', width: '17vw', maxWidth: '210px' })}
        />
        <Cabana
          className="deco casa"
          style={v({ right: '2%', bottom: '3%', width: '14vw', maxWidth: '170px' })}
        />
        <Pino
          className="deco casa"
          style={v({ right: '17%', bottom: '0', width: '6vw', maxWidth: '70px' })}
        />
        <Arce
          className="deco hoja"
          style={v({ left: '20%', top: '16%', width: '48px', '--r': '10deg' })}
        />
        <Arce
          className="deco hoja"
          style={v({ right: '22%', top: '22%', width: '38px', '--r': '-22deg' })}
        />
        <div className="ovalo" data-pop style={v({ '--giro': '2deg', padding: '64px 40px' })}>
          <p className="t display" style={{ color: '#fff' }}>
            Tu viaje empieza aquí
          </p>
        </div>
        <Link href="/ingresar" className="t sello grande" data-evento="clic_cta:karl_final">
          Crear mi
          <br />
          cuenta
        </Link>
      </section>

      <footer className="pie">
        <p>
          Herramienta de información y organización basada en fuentes oficiales del Gobierno de
          Canadá. No es asesoría migratoria ni representación legal.
        </p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>{' '}
          · <Link href="/garantia">Garantía</Link> · <Link href="/como-usar">Cómo usar</Link>
        </p>
        <p>No estamos afiliados al Gobierno de Canadá ni a IRCC.</p>
      </footer>
    </div>
  )
}
