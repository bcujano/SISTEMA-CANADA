import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Foco } from './interactivo'
import { Visor } from './motivos'

const PROVINCIAS = [
  'Columbia Británica',
  'Alberta',
  'Saskatchewan',
  'Manitoba',
  'Ontario',
  'Quebec',
  'Nueva Brunswick',
  'Nueva Escocia',
  'Isla del Príncipe Eduardo',
  'Terranova y Labrador',
]

/** Cinta de provincias entre secciones. */
export function Cinta() {
  const fila = PROVINCIAS.map((p) => (
    <span key={p} className="atl-mono atl-cinta-i">
      {p} <i aria-hidden>✦</i>
    </span>
  ))
  return (
    <div className="mq atl-cinta" aria-hidden>
      <div className="mq-pista" style={{ '--mq-t': '45s' } as React.CSSProperties}>
        <div>{fila}</div>
        <div>{fila}</div>
      </div>
    </div>
  )
}

/** Como la grilla de empresas del sitio original: celdas con brillo que sigue al cursor. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const celdas = [
    { n: datos.rondasTotal, t: 'rondas de Express Entry registradas', k: 'Express Entry' },
    {
      n: cifras.empleadores,
      t: 'empleadores con permiso para contratar del extranjero',
      k: 'Empleo',
    },
    { n: cifras.avisos, t: `avisos de empleo leídos en ${cifras.meses} meses`, k: 'Mercado' },
  ]
  return (
    <section id="datos" className="atl-seccion">
      <Revelar className="atl-titular">
        <span className="atl-mono atl-tenue">Datos reales, no promesas</span>
        <h2 className="atl-h2">
          Lo que ya <b className="atl-cobalto">pasó</b>, medido
        </h2>
      </Revelar>
      <Foco className="atl-grilla">
        {celdas.map((c, i) => (
          <Revelar key={c.t} retraso={i * 0.12} desde="zoom">
            <div className="atl-celda" data-foco>
              <span className="atl-mono atl-cobalto">{c.k}</span>
              <p className="atl-cifra">
                <Contador valor={c.n} />
              </p>
              <p className="atl-celda-txt">{c.t}</p>
            </div>
          </Revelar>
        ))}
      </Foco>
      {datos.rondas.length > 0 && (
        <Revelar>
          <Visor className="atl-rondas">
            <p className="atl-mono atl-tenue">Últimas rondas de Express Entry · IRCC</p>
            <ul>
              {datos.rondas.map((x) => (
                <li key={x.etiqueta}>
                  <div>
                    <p>{categoriaEnEspanol(x.categoria)}</p>
                    <p className="atl-mono atl-tenue">
                      {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                    </p>
                  </div>
                  <p className="atl-corte">{x.corte}</p>
                </li>
              ))}
            </ul>
          </Visor>
        </Revelar>
      )}
      <p className="atl-mono atl-tenue atl-fuente">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
    </section>
  )
}
