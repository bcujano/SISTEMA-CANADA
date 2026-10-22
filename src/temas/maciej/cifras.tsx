import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Fuente } from './datos'

/** Banda índigo con tres cifras enormes sobre manchas que se transforman sin parar. */
export function Cifras({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const items = [
    {
      v: datos.rondasTotal,
      t: 'rondas',
      d: 'de Express Entry registradas, con su corte y sus invitaciones.',
      v1: 0.05,
    },
    {
      v: cifras.empleadores,
      t: 'empleadores',
      d: 'con permiso para contratar del extranjero, listos para buscar por ocupación.',
      v1: -0.07,
    },
    {
      v: cifras.avisos,
      t: 'avisos',
      d: `de empleo leídos en ${cifras.meses} meses para ver el mercado real.`,
      v1: 0.03,
    },
  ]
  return (
    <section className="mm-banda mm-cifras" aria-label="Lo que hay detrás de tu mapa">
      <div className="mm-c">
        <Revelar>
          <p className="mm-mono mm-cifras-cab">Lo que ya está leído para ti</p>
        </Revelar>
        <div className="mm-cifras-grid">
          {items.map((x, i) => (
            <Paralaje key={x.t} velocidad={x.v1}>
              <Revelar desde="zoom" retraso={i * 0.12}>
                <article className={`mm-cifra mm-spot mm-forma${i}`}>
                  <span className="mm-mancha" aria-hidden />
                  <p className="mm-gigante">
                    <Contador valor={x.v} />
                  </p>
                  <h3 className="mm-t28">{x.t}</h3>
                  <p className="mm-t20">{x.d}</p>
                </article>
              </Revelar>
            </Paralaje>
          ))}
        </div>
        <Fuente datos={datos} />
      </div>
    </section>
  )
}

/** Lista al estilo de proyectos: fecha, nombre, descripción y etiquetas, con datos reales de IRCC. */
export function Rondas({ datos }: { datos: DatosLanding }) {
  return (
    <section id="rondas" className="mm-rondas mm-c" aria-labelledby="mm-rondas-t">
      <Revelar>
        <p className="mm-mono mm-fog">Últimas rondas de Express Entry · IRCC</p>
        <h2 id="mm-rondas-t" className="mm-t56">
          Así se mueven las invitaciones
        </h2>
      </Revelar>
      {datos.rondas.length === 0 ? (
        <p className="mm-fog mm-t20">
          Ahora mismo no pudimos leer las rondas del Gobierno de Canadá. Vuelve en un rato.
        </p>
      ) : (
        <ul className="mm-lista-p">
          {datos.rondas.map((x, i) => (
            <Revelar como="li" key={x.etiqueta} retraso={i * 0.1} className="mm-fila">
              <span className="mm-mono mm-fog mm-fila-f">{fechaLarga(x.fecha)}</span>
              <span className="mm-t36 mm-fila-n">{categoriaEnEspanol(x.categoria)}</span>
              <span className="mm-fog mm-fila-d">
                {miles(x.invitaciones)} invitaciones · ronda {x.etiqueta}
              </span>
              <span className="mm-fila-t mm-mono">corte {x.corte}</span>
            </Revelar>
          ))}
        </ul>
      )}
      <Fuente datos={datos} />
    </section>
  )
}
