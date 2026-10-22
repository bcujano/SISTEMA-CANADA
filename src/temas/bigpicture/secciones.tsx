import type { CSSProperties } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Horizontal } from './horizontal'
import { DivisorDestellos, Hoja } from './ilustracion'
import { MapaCanada, PilarCamino, PilarHistoria, PilarPuertas } from './ilustracion2'
import { Linea } from './linea'

const SIN_Y = { '--rv-y': '0px' } as CSSProperties

const PASOS = [
  {
    n: '01',
    t: 'Cuenta tu historia',
    d: 'Quién eres, qué has construido y qué puertas crees que tienes. Es lo que más mejora todo lo demás.',
    Dibujo: PilarHistoria,
  },
  {
    n: '02',
    t: 'Mira tus puertas',
    d: 'Express Entry, provincias, estudio, trabajo, francés y las vías poco comunes, con las reglas oficiales y su fecha.',
    Dibujo: PilarPuertas,
  },
  {
    n: '03',
    t: 'Muévete',
    d: 'Tu estrategia, un tablero de tareas y los empleadores que ya contrataron del extranjero para tu ocupación.',
    Dibujo: PilarCamino,
  },
]

/** «Somos»: tres pilares en un recorrido horizontal que avanza con el scroll. */
export function Pasos() {
  return (
    <section className="pasos" id="como">
      <Horizontal>
        <div className="panel panel-intro">
          <p className="etq">[01-07 CÓMO FUNCIONA]</p>
          <Revelar como="h2" className="gigante" style={SIN_Y}>
            <Linea t="TRES PASOS," n={11} />
            <Linea t="UN SOLO VIAJE" n={13} d={0.1} />
          </Revelar>
          <p className="desliza" aria-hidden>
            Sigue bajando <i />
          </p>
        </div>
        {PASOS.map(({ n, t, d, Dibujo }) => (
          <article className="panel pilar inclina" key={n}>
            <span className="pilar-n" aria-hidden>
              {n}
            </span>
            <Dibujo />
            <h3 className="h3">{t}</h3>
            <p>{d}</p>
          </article>
        ))}
        <div className="panel panel-fin">
          <Hoja className="fin-hoja" />
          <p className="h3">Y así, paso a paso, aterrizas.</p>
        </div>
      </Horizontal>
    </section>
  )
}

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras, rondas } = datos
  const filas: [number, string][] = [
    [datos.rondasTotal, 'rondas de Express Entry registradas'],
    [cifras.empleadores, 'empleadores con permiso para contratar del extranjero'],
    [cifras.avisos, `avisos de empleo leídos en ${cifras.meses} meses`],
  ]
  return (
    <section className="oscura datos" id="datos">
      <p className="etq">[02-07 DATOS REALES]</p>
      <div className="datos-cab">
        <Revelar como="h2" className="gigante" style={SIN_Y}>
          <Linea t="DATOS REALES," n={13} />
          <Linea t="NO PROMESAS" n={12} d={0.1} />
        </Revelar>
      </div>
      <div className="datos-cuerpo">
        <ul className="cifras">
          {filas.map(([n, t], i) => (
            <Revelar como="li" key={t} retraso={i * 0.12} className="spot cifra">
              <span className="num">
                <Contador valor={n} duracion={1600} />
              </span>
              <span className="cifra-t">{t}</span>
            </Revelar>
          ))}
        </ul>
        <Revelar desde="zoom" className="datos-mapa">
          <MapaCanada claro />
        </Revelar>
      </div>
      {rondas.length > 0 && (
        <>
          <p className="etq rondas-t">[ÚLTIMAS RONDAS · IRCC]</p>
          <div className="rondas">
            {rondas.map((r, i) => (
              <Revelar
                como="article"
                key={r.etiqueta}
                retraso={i * 0.12}
                className="valla inclina spot"
                style={{ '--giro': `${(i - 1) * 1.2}deg` } as CSSProperties}
              >
                <p className="etq">
                  [{categoriaEnEspanol(r.categoria)}] · {fechaLarga(r.fecha)}
                </p>
                <p className="valla-corte">{r.corte}</p>
                <p className="valla-pie">
                  {miles(r.invitaciones)} invitaciones · puntaje mínimo de la ronda
                </p>
              </Revelar>
            ))}
          </div>
        </>
      )}
      <p className="etq fuente">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
      <DivisorDestellos blancas />
    </section>
  )
}
