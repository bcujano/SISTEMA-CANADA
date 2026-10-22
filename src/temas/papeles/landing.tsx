import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { anton, dmSans, spaceMono } from './fuente'
import { Avion, HojaMascota } from './mascota'
import './animacion.css'
import './papeles.css'
import { Final, Pie, Planes, Preguntas } from './secciones'

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    c: 'bub',
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    c: 'mat',
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    c: 'bon',
  },
]

const VENTAJAS = [
  'Se presenta siempre como asistente virtual automático y puedes pasar con una persona.',
  'Usa tus datos y los cálculos oficiales; no inventa números.',
  'Cita la fuente oficial y dice qué debe revisar un profesional regulado.',
  'Nunca te ayuda a falsear información: eso cierra todas las puertas.',
]

function Portada() {
  return (
    <header className="pa-hero" id="inicio">
      <p className="pa-wordmark">{MARCA}</p>
      <div className="pa-hero-cuerpo">
        <HojaMascota className="pa-mascota" />
        <Avion className="pa-avion" />
        <h1 className="pa-titular">
          <span className="pa-y">Tu camino</span>
          <span className="pa-b">a Canadá</span>
        </h1>
      </div>
      <div className="pa-hero-pie">
        <p className="pa-mono pa-sub">
          Con las reglas oficiales y sin inventos. Descubre cuántos puntos tienes hoy y qué puertas
          se abren para tu perfil.
        </p>
        <div className="pa-acciones">
          <Link href="/ingresar" className="pa-boton pa-crema" data-evento="clic_cta:papeles_hero">
            Crear mi cuenta
          </Link>
          <Link href="/puntaje" className="pa-boton pa-contorno">
            Calcula tu puntaje gratis
          </Link>
          <a href="#datos" className="pa-mono pa-enlace">
            Ver los datos reales
          </a>
        </div>
      </div>
    </header>
  )
}

function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const tarjetas = [
    { c: 'bon', n: miles(datos.rondasTotal), t: 'rondas de Express Entry registradas' },
    {
      c: 'mag',
      n: miles(cifras.empleadores),
      t: 'empleadores con permiso para contratar del extranjero',
    },
    { c: 'mat', n: miles(cifras.avisos), t: `avisos de empleo leídos en ${cifras.meses} meses` },
  ]
  return (
    <section className="pa-seccion" id="datos">
      <h2 className="pa-h2">
        <span className="pa-y">Datos</span> <span className="pa-b">reales</span>
      </h2>
      <div className="pa-confeti">
        {tarjetas.map((x, i) => (
          <div
            key={x.t}
            className={`pa-carta pa-${x.c}`}
            style={{ '--giro': `${i - 1}deg` } as never}
          >
            <p className="pa-mono pa-etiqueta">Dato {i + 1}</p>
            <p className="pa-cifra">{x.n}</p>
            <p className="pa-mono">{x.t}</p>
          </div>
        ))}
      </div>
      {datos.rondas.length > 0 && (
        <div className="pa-bloque">
          <p className="pa-mono pa-etiqueta">Últimas rondas de Express Entry</p>
          <ul className="pa-rondas">
            {datos.rondas.map((r) => (
              <li key={r.etiqueta} className="pa-ronda">
                <span className="pa-mono">
                  {categoriaEnEspanol(r.categoria)}
                  <br />
                  {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                </span>
                <span className="pa-corte">{r.corte}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="pa-mono pa-fuente">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </section>
  )
}

export function LandingPapeles({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`papeles ${anton.variable} ${spaceMono.variable} ${dmSans.variable}`}>
      <Portada />
      <Datos datos={datos} />

      <section className="pa-seccion" id="como">
        <h2 className="pa-h2">
          <span className="pa-y">Tres</span> <span className="pa-b">pasos</span>
        </h2>
        <div className="pa-confeti">
          {PASOS.map((p, i) => (
            <div
              key={p.n}
              className={`pa-carta pa-${p.c}`}
              style={{ '--giro': `${1 - i}deg` } as never}
            >
              <p className="pa-mono pa-etiqueta">Paso {p.n}</p>
              <h3 className="pa-h3">{p.t}</h3>
              <p className="pa-mono">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pa-seccion">
        <h2 className="pa-h2">
          <span className="pa-y">Tu</span> <span className="pa-b">ventaja</span>
        </h2>
        <div className="pa-bloque">
          <ul className="pa-lista">
            {VENTAJAS.map((v) => (
              <li key={v} className="pa-mono">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Planes />
      <Preguntas />
      <Final />
      <Pie />
    </div>
  )
}
