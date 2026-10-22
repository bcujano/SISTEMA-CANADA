import Link from 'next/link'
import type { ReactNode } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
  },
]

const VIAS = [
  { l: 'A', t: 'Express Entry', d: 'Puntaje, rondas y cortes oficiales' },
  { l: 'B', t: 'Provincias', d: 'Las nominaciones provinciales' },
  { l: 'C', t: 'Estudio y trabajo', d: 'Permisos para empezar desde adentro' },
  { l: 'D', t: 'Vías poco comunes', d: 'Las que casi nadie te cuenta' },
]

const VENTAJAS = [
  'Se presenta siempre como asistente virtual automático y puedes pasar con una persona.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

/** Sección de dos columnas: etiqueta y titular a la izquierda, cuerpo a la derecha. */
function Dos({
  id,
  etiqueta,
  titular,
  banda,
  children,
}: {
  id?: string
  etiqueta: string
  titular: ReactNode
  banda?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`ath-seccion${banda ? ' ath-banda' : ''}`}>
      <div className="ath-dos">
        <div className="ath-izq">
          <p className="ath-etiqueta">{etiqueta}</p>
          <h2 className="ath-h2">{titular}</h2>
        </div>
        <div className="ath-der">{children}</div>
      </div>
    </section>
  )
}

export function Indice() {
  return (
    <section id="vias" className="ath-seccion">
      <p className="ath-etiqueta">Tus puertas</p>
      <ol className="ath-indice">
        {VIAS.map((v) => (
          <li key={v.l}>
            <span className="ath-letra">{v.l}</span>
            <span className="ath-via">{v.t}</span>
            <span className="ath-via-d">{v.d}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const filas = [
    { n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
    { n: miles(cifras.empleadores), t: 'empleadores con permiso para contratar del extranjero' },
    { n: miles(cifras.avisos), t: `avisos de empleo leídos en ${cifras.meses} meses` },
  ]
  return (
    <Dos id="datos" etiqueta="Datos reales" titular="Lo que ya pasó, sin promesas.">
      <ul className="ath-cifras">
        {filas.map((f) => (
          <li key={f.t}>
            <span className="ath-cifra">{f.n}</span>
            <span>{f.t}</span>
          </li>
        ))}
      </ul>
      {datos.rondas.length > 0 && (
        <div className="ath-rondas">
          <p className="ath-etiqueta">Últimas rondas de Express Entry · IRCC</p>
          <ul>
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <div>
                  <p>{categoriaEnEspanol(x.categoria)}</p>
                  <p className="ath-tenue">
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </p>
                </div>
                <span className="ath-corte">{x.corte}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="ath-tenue ath-fuente">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </Dos>
  )
}

export function Pasos() {
  return (
    <Dos id="como" etiqueta="Cómo funciona" titular="Tres pasos, un solo viaje.">
      <ol className="ath-pasos">
        {PASOS.map((p) => (
          <li key={p.n}>
            <span className="ath-etiqueta">{p.n}</span>
            <h3 className="ath-h3">{p.t}</h3>
            <p>{p.d}</p>
          </li>
        ))}
      </ol>
    </Dos>
  )
}

export function Ventaja() {
  return (
    <Dos etiqueta="Tu ventaja" titular="Un asistente que conoce tu caso.">
      <ul className="ath-etiquetas">
        {VENTAJAS.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    </Dos>
  )
}

export function Planes() {
  return (
    <section id="planes" className="ath-seccion ath-banda">
      <div className="ath-dos">
        <div className="ath-izq">
          <p className="ath-etiqueta">Planes</p>
          <h2 className="ath-h2">Menos de lo que cuesta equivocarte una vez.</h2>
        </div>
        <p className="ath-der">
          Estamos en acceso por invitación: hoy entras sin pagar. Estos son los precios de
          lanzamiento y se avisa con tiempo antes de cobrar.
        </p>
      </div>
      <div className="ath-planes">
        {PLANES.map((p) => (
          <article key={p.id} className="ath-tarjeta">
            <div className="ath-fila">
              <h3 className="ath-h3">{p.nombre}</h3>
              {p.destacado && <span className="ath-pildora">El que más se usa</span>}
            </div>
            <p className="ath-tenue">{p.para}</p>
            {p.anual === 0 ? (
              <p className="ath-precio">Gratis</p>
            ) : (
              <div>
                <p className="ath-precio">
                  {usd(p.anual)} <span className="ath-tenue">al año</span>
                </p>
                <p className="ath-tenue">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              </div>
            )}
            <ul className="ath-lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:plan_${p.id}`}
              className={p.destacado ? 'ath-boton' : 'ath-boton ath-vacio'}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <Dos
      etiqueta={`Garantía de ${VENTANA_DIAS} días`}
      titular="Si trabajas de verdad, te respaldamos."
    >
      <p>
        Si trabajas de verdad y no ves resultados, te devolvemos tu dinero. No es una garantía de
        visa: nadie puede prometerla. Es una garantía de que la herramienta funciona cuando la usas
        a fondo.
      </p>
      <p className="ath-etiqueta ath-sep">Para pedirla, el sistema debe mostrar que</p>
      <ul className="ath-lista">
        <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
        <li>
          Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
        </li>
        <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
      </ul>
      <Link href="/garantia" className="ath-boton ath-vacio ath-sep">
        Leer las condiciones
      </Link>
    </Dos>
  )
}

export function Preguntas() {
  return (
    <Dos id="preguntas" etiqueta="Preguntas frecuentes" titular="Lo que casi todos preguntan.">
      <div className="ath-preguntas">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p>{x.r}</p>
          </details>
        ))}
      </div>
    </Dos>
  )
}
