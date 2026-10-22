import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'

export const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    tags: ['perfil', 'idioma', 'experiencia'],
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    tags: ['express entry', 'provincias', 'vías poco comunes'],
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    tags: ['tareas', 'empleadores', 'seguimiento'],
  },
]

export function Fuente({ datos }: { datos: DatosLanding }) {
  return (
    <p className="mm-meta">
      Datos abiertos del Gobierno de Canadá
      {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
    </p>
  )
}

/** Tarjetas de ruta: año | nombre | descripción | tags, con datos reales. */
export function Rutas({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const filas = [
    {
      k: 'Rondas',
      t: `${miles(datos.rondasTotal)} rondas`,
      d: 'de Express Entry registradas, con su corte y sus invitaciones.',
      tags: ['ircc', 'cortes'],
    },
    {
      k: 'Empleo',
      t: `${miles(cifras.empleadores)} empleadores`,
      d: 'con permiso para contratar del extranjero, listos para buscar por ocupación.',
      tags: ['empleadores', 'lmia'],
    },
    {
      k: 'Avisos',
      t: `${miles(cifras.avisos)} avisos`,
      d: `de empleo leídos en ${cifras.meses} meses para ver el mercado real.`,
      tags: ['mercado', `${cifras.meses} meses`],
    },
    {
      k: 'Ruta',
      t: 'Tu mapa',
      d: 'Los caminos posibles para tu perfil, con la escalera de qué hacer en cada uno.',
      tags: ['mapa', 'estrategia'],
    },
  ]
  return (
    <div className="mm-rutas">
      {filas.map((f) => (
        <article key={f.k} className="mm-tarjeta mm-ruta">
          <span className="mm-mono mm-fog">{f.k}</span>
          <h3 className="mm-t36">{f.t}</h3>
          <p className="mm-t20 mm-fog">{f.d}</p>
          <ul className="mm-tags">
            {f.tags.map((x) => (
              <li key={x} className="mm-mono">
                ○ {x}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export function PanelRondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <section className="mm-panel" aria-label="Últimas rondas de Express Entry">
      <p className="mm-mono mm-fog">Últimas rondas de Express Entry · IRCC</p>
      <ul>
        {datos.rondas.map((x) => (
          <li key={x.etiqueta}>
            <span className="mm-t24">{categoriaEnEspanol(x.categoria)}</span>
            <span className="mm-meta">
              {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
            </span>
            <span className="mm-t36">{x.corte}</span>
          </li>
        ))}
      </ul>
      <Fuente datos={datos} />
    </section>
  )
}
