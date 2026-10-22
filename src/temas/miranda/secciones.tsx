import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce, Aviso, Edificio, Maleta, Mapa, Tren } from './ilustraciones'
import { Horizontal } from './movimiento'
import { Cresta, Escena } from './paisaje'

const PASOS = [
  {
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    Img: Maleta,
  },
  {
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés, pilotos y las vías poco comunes, con las reglas oficiales y su fecha.',
    Img: Mapa,
  },
  {
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    Img: Tren,
  },
]

/** Presentación: texto con capitular a la izquierda y tres recortes de periódico con cifras vivas. */
export function Presentacion({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const recortes = [
    {
      n: datos.rondasTotal,
      t: 'rondas de Express Entry',
      d: 'Cada una con su categoría, invitaciones y puntaje de corte.',
      Img: Arce,
    },
    {
      n: cifras.empleadores,
      t: 'empleadores',
      d: 'Con permiso para contratar del extranjero: sabes a quién escribir primero.',
      Img: Edificio,
    },
    {
      n: cifras.avisos,
      t: 'avisos de empleo',
      d: `Leídos en ${cifras.meses} meses, por ocupación, provincia y ciudad.`,
      Img: Aviso,
    },
  ]
  return (
    <section className="m-presenta" id="como">
      <Revelar desde="izq" className="m-texto">
        <p className="m-sec">
          <span className="m-pt" aria-hidden />
          La edición de hoy
        </p>
        <h2 className="m-h2">Tu ruta, hoja por hoja</h2>
        <div className="m-columnas">
          <p>
            Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
            poco comunes, y qué hacer primero. Cada número sale de las tablas oficiales con su
            fuente y su fecha, y ninguno lo inventa una máquina.
          </p>
          <p>
            Si tu perfil es difícil, nunca verás un simple «no calificas»: verás la escalera de
            pasos para subir. Y si prefieres hablar con una persona, el asistente te pasa con ella.
          </p>
        </div>
        <p className="m-enlaces">
          <Link href="/puntaje" className="m-enlace">
            Calcula tu puntaje gratis
          </Link>
        </p>
        <Paralaje velocidad={0.08} className="m-decor">
          <Arce />
        </Paralaje>
      </Revelar>
      <div className="m-recortes">
        {recortes.map((r, i) => (
          <Revelar key={r.t} desde="der" retraso={i * 0.12} className={`m-recorte m-rec-${i}`}>
            <article className="m-proyecto">
              <r.Img />
              <div className="m-proyecto-cuerpo">
                <p className="m-cifra">
                  <Contador valor={r.n} />
                </p>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
              <p className="m-meta">Fuente: Datos abiertos del Gobierno de Canadá</p>
            </article>
          </Revelar>
        ))}
        <p className="m-nota">
          Fuente: Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
        </p>
      </div>
    </section>
  )
}

/** Tres pasos en recorrido horizontal pegajoso, con numerales gigantes detrás de cada grabado. */
export function Pasos() {
  return (
    <section className="m-pasos" aria-labelledby="m-pasos-t">
      <Horizontal>
        <div className="m-paso-intro">
          <h2 className="m-h2" id="m-pasos-t">
            Tres pasos
          </h2>
          <p className="m-sub">De la primera pregunta al primer empleador.</p>
          <p className="m-guia" aria-hidden>
            Sigue bajando →
          </p>
        </div>
        {PASOS.map((p, i) => (
          <article key={p.t} className="m-paso">
            <span className="m-num" aria-hidden>
              {i + 1}
            </span>
            <div className="m-paso-img">
              <p.Img />
            </div>
            <h3 className="m-h3">{p.t}</h3>
            <p>{p.d}</p>
          </article>
        ))}
      </Horizontal>
    </section>
  )
}

/** Escena nocturna con montañas por capas y el teletipo de las últimas rondas. */
export function Noche({ datos }: { datos: DatosLanding }) {
  return (
    <>
      <Cresta color="#1d1d1b" />
      <section className="m-noche">
        <Escena />
        <div className="m-noche-in">
          <Revelar>
            <h2 className="m-h2">Últimas rondas</h2>
            <p className="m-sub">Lo que Canadá invitó de verdad, según datos abiertos.</p>
          </Revelar>
          {datos.rondas.length === 0 ? (
            <p className="m-sub">
              No pudimos leer las rondas en este momento; dentro de tu cuenta las ves al día.
            </p>
          ) : (
            <ol className="m-rondas">
              {datos.rondas.map((x, i) => (
                <Revelar como="li" key={x.etiqueta} retraso={i * 0.1}>
                  <span className="m-corte">{x.corte}</span>
                  <span className="m-ronda-t">
                    {categoriaEnEspanol(x.categoria)}
                    <small>
                      {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                    </small>
                  </span>
                  <span className="m-pts" aria-hidden>
                    puntos
                  </span>
                </Revelar>
              ))}
            </ol>
          )}
        </div>
      </section>
      <div className="m-fondo-tinta">
        <Cresta color="#e2dedb" arriba />
      </div>
    </>
  )
}
