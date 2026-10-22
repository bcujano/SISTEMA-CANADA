import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Hoja, Mapa } from './ilustraciones'

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const tarjetas = [
    { c: 'pa-bon', n: datos.rondasTotal, t: 'rondas de Express Entry registradas', g: -3 },
    {
      c: 'pa-mag',
      n: cifras.empleadores,
      t: 'empleadores con permiso para contratar del extranjero',
      g: 2,
    },
    {
      c: 'pa-mat',
      n: cifras.avisos,
      t: `avisos de empleo leídos en ${cifras.meses} meses`,
      g: -1.5,
    },
  ]
  return (
    <section className="pa-datos" id="datos">
      <Paralaje velocidad={-0.12} className="pa-datos-hoja">
        <Hoja color="#f9cc73" />
      </Paralaje>
      <Revelar como="h2" className="pa-h2">
        <span className="pa-y">Datos</span> <span className="pa-b">reales</span>
      </Revelar>
      <div className="pa-confeti">
        {tarjetas.map((x, i) => (
          <Revelar key={x.t} desde="zoom" retraso={i * 0.12} className="pa-conf-cel">
            <div className={`pa-carta ${x.c}`} style={{ '--giro': `${x.g}deg` } as never}>
              <p className="pa-mono pa-etiqueta">Dato {i + 1}</p>
              <p className="pa-cifra">
                <Contador valor={x.n} />
              </p>
              <p className="pa-mono">{x.t}</p>
              <span className="pa-esquina" aria-hidden />
            </div>
          </Revelar>
        ))}
      </div>
      {datos.rondas.length > 0 && (
        <div className="pa-boletos">
          <div className="pa-boletos-col">
            <Revelar>
              <p className="pa-mono pa-etiqueta pa-y">Últimas rondas de Express Entry</p>
            </Revelar>
            <ul className="pa-rondas">
              {datos.rondas.map((r, i) => (
                <Revelar
                  key={r.etiqueta}
                  como="li"
                  desde="der"
                  retraso={i * 0.1}
                  className="pa-ronda"
                >
                  <span className="pa-mono pa-ronda-t">
                    <strong>{categoriaEnEspanol(r.categoria)}</strong>
                    <br />
                    {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                  </span>
                  <span className="pa-corte">
                    <small className="pa-mono">Corte</small>
                    {r.corte}
                  </span>
                </Revelar>
              ))}
            </ul>
          </div>
          <Revelar desde="der" className="pa-mapa-caja">
            <Mapa />
          </Revelar>
        </div>
      )}
      <p className="pa-mono pa-fuente">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </section>
  )
}
