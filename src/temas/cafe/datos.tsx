import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce, Granos, Montanas, Ola } from './ilustraciones'

const CINTA = [
  'Express Entry',
  'Provincias',
  'Empleadores',
  'Avisos de empleo',
  'Francés',
  'Estudio',
]

/** Franja amarilla con cinta infinita, contadores y recibos de rondas. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const cifrasLista: [number, string][] = [
    [datos.rondasTotal, 'rondas de Express Entry registradas'],
    [cifras.empleadores, 'empleadores con permiso para contratar del extranjero'],
    [cifras.avisos, `avisos de empleo leídos en ${cifras.meses} meses`],
  ]
  return (
    <section id="datos" className="cf-datos">
      <Ola className="cf-ola cf-ola-arriba" />
      <div className="mq cf-cinta" aria-hidden>
        <div className="mq-pista" style={{ '--mq-t': '28s' } as React.CSSProperties}>
          {[0, 1].map((k) => (
            <span key={k} className="cf-cinta-fila">
              {CINTA.map((t) => (
                <span key={`${k}${t}`}>
                  {t} <Arce className="cf-cinta-arce" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="cf-ancho">
        <Revelar className="cf-cab">
          <p className="cf-etiqueta">Datos reales</p>
          <h2>Cifras abiertas, no promesas</h2>
        </Revelar>
        <div className="cf-cifras">
          {cifrasLista.map(([n, t], i) => (
            <Revelar key={t} desde="zoom" retraso={i * 0.12} className="cf-cifra">
              <div className="cf-tarjeta" data-brillo>
                <Granos className="cf-deco" />
                <p className="cf-num">
                  <Contador valor={n} />
                </p>
                <p>{t}</p>
              </div>
            </Revelar>
          ))}
        </div>
        {datos.rondas.length > 0 && (
          <Revelar className="cf-recibos">
            <p className="cf-etiqueta">Últimas rondas de Express Entry · IRCC</p>
            <ul>
              {datos.rondas.map((x, i) => (
                <li
                  key={x.etiqueta}
                  className="cf-recibo"
                  style={{ rotate: `${[-1.4, 0.8, -0.6][i % 3]}deg` }}
                >
                  <b>{categoriaEnEspanol(x.categoria)}</b>
                  <small>
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </small>
                  <span className="cf-corte">{x.corte}</span>
                  <span className="cf-corte-et">puntos de corte</span>
                </li>
              ))}
            </ul>
          </Revelar>
        )}
        <p className="cf-micro cf-fuente">
          Fuente: Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
        </p>
      </div>
      <Montanas className="cf-ola cf-mont-abajo" />
    </section>
  )
}
