import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Garantia } from '@/modulos/inicio/garantia'
import { Planes } from '@/modulos/inicio/planes'
import { Preguntas } from '@/modulos/inicio/preguntas'
import { MarcoPublico } from '@/modulos/shell/marco-publico'
import type { ConfigLanding, TemaSistema } from '../sistema/tipos'
import type { DatosLanding } from '../tipos'
import './generico.css'
import { HojaArce, Motivo } from './motivos'

type Generico = Extract<ConfigLanding, { tipo: 'generico' }>

const FUENTES_EN_MAYUSCULAS = new Set(['Bebas Neue', 'Anton', 'Archivo Black', 'Changa One'])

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

const Etiqueta = ({ mono, children }: { mono: boolean; children: string }) => (
  <p className={mono ? 'mono text-tenue' : 'etiqueta'}>{children}</p>
)

function Botones() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link href="/ingresar" className="boton boton-lleno" data-evento="clic_cta:gen_hero">
        Crear mi cuenta
      </Link>
      <Link href="/puntaje" className="boton boton-vacio">
        Calcula tu puntaje gratis
      </Link>
    </div>
  )
}

function PanelRondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <div className="tarjeta">
      <p className="etiqueta">Últimas rondas de Express Entry · IRCC</p>
      <ul className="mt-3 divide-y divide-borde">
        {datos.rondas.map((x) => (
          <li key={x.etiqueta} className="flex items-baseline justify-between gap-4 py-3">
            <div>
              <p className="font-medium">{categoriaEnEspanol(x.categoria)}</p>
              <p className="text-sm text-tenue">
                {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
              </p>
            </div>
            <p className="cifra font-display text-3xl font-semibold">{x.corte}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Portada({ cfg, datos, mayus }: { cfg: Generico; datos: DatosLanding; mayus: boolean }) {
  const titulo = `font-display ${mayus ? 'mayus' : ''}`
  const clase = {
    gigante: 'titulo-gigante',
    centrado: 'titulo-centrado',
    dividido: 'titulo-dividido',
  }[cfg.hero]
  const h1 = (
    <h1 className={`${titulo} ${clase} text-balance`}>
      Tu camino a <span className="acento-texto">Canadá</span>, con las reglas oficiales y sin
      inventos.
    </h1>
  )
  const sub = (
    <p className="mt-6 max-w-xl text-lg text-tenue text-pretty">
      Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil —también las poco
      comunes— y qué hacer primero.
    </p>
  )
  return (
    <section className="hero">
      <Motivo cfg={cfg} />
      <div className="hero-contenido mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Etiqueta mono={cfg.mono}>De cero hasta aterrizar en Canadá</Etiqueta>
        {cfg.hero === 'dividido' ? (
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              {h1}
              {sub}
              <Botones />
            </div>
            <PanelRondas datos={datos} />
          </div>
        ) : (
          <div className={cfg.hero === 'centrado' ? 'mt-6 text-center' : 'mt-6'}>
            {h1}
            <div className={cfg.hero === 'centrado' ? 'mx-auto flex flex-col items-center' : ''}>
              {sub}
              <Botones />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/** Página de inicio genérica: la estructura es la misma y cada diseño aporta su tema y sus rasgos. */
export function LandingGenerica({
  datos,
  tema,
  cfg,
}: {
  datos: DatosLanding
  tema: TemaSistema
  cfg: Generico
}) {
  const mayus = FUENTES_EN_MAYUSCULAS.has(tema.fuentes.titulos)
  const { cifras } = datos
  return (
    <MarcoPublico>
      <div className="gen">
        <Portada cfg={cfg} datos={datos} mayus={mayus} />

        {cfg.banda && (
          <div className="banda" aria-hidden>
            <p className={`banda-texto font-display ${mayus ? '' : 'mayus'}`}>Canadá</p>
          </div>
        )}

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Etiqueta mono={cfg.mono}>Datos reales, no promesas</Etiqueta>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
              {
                n: miles(cifras.empleadores),
                t: 'empleadores con permiso para contratar del extranjero',
              },
              { n: miles(cifras.avisos), t: `avisos de empleo leídos en ${cifras.meses} meses` },
            ].map((c) => (
              <div key={c.t} className="tarjeta">
                <p className="cifra-enorme font-display font-semibold">{c.n}</p>
                <p className="mt-2 text-sm text-tenue">{c.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-tenue">
            Datos abiertos del Gobierno de Canadá
            {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
          </p>
        </section>

        <section id="como" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <Etiqueta mono={cfg.mono}>Cómo funciona</Etiqueta>
          <h2 className={`font-display mt-3 text-3xl sm:text-5xl ${mayus ? 'mayus' : ''}`}>
            Tres pasos, un solo viaje
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PASOS.map((p) => (
              <div key={p.n} className="tarjeta">
                <p className="cifra font-display text-2xl acento-texto">{p.n}</p>
                <h3 className="font-display mt-3 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-tenue">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="tarjeta grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Etiqueta mono={cfg.mono}>Tu ventaja</Etiqueta>
              <h2 className={`font-display mt-3 text-3xl sm:text-4xl ${mayus ? 'mayus' : ''}`}>
                Un asistente que conoce tu caso y revisa todas las puertas
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-tenue">
              <li>
                • Se presenta siempre como asistente virtual automático y puedes pasar con una
                persona.
              </li>
              <li>• Usa tus datos y los cálculos oficiales; no inventa números.</li>
              <li>• Cita la fuente oficial y dice qué debe revisar un profesional regulado.</li>
              <li>• Nunca te ayuda a falsear información: eso cierra todas las puertas.</li>
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Planes />
          <Garantia />
          <Preguntas />
        </div>

        <section className="px-4 py-16 text-center sm:px-6">
          <HojaArce className="mx-auto mb-4 w-12 acento-texto" />
          <h2 className={`font-display text-3xl sm:text-5xl ${mayus ? 'mayus' : ''}`}>
            Tu viaje empieza aquí
          </h2>
          <Link
            href="/ingresar"
            className="boton boton-lleno mt-6"
            data-evento="clic_cta:gen_final"
          >
            Crear mi cuenta
          </Link>
        </section>
      </div>
    </MarcoPublico>
  )
}
