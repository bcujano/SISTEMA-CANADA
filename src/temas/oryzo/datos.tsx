import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'

const FRASES = ['Reglas oficiales', 'Sin inventos', 'Cada cifra con su cuenta', 'Fuente y fecha']

function Cinta() {
  const fila = (
    <span className="oz-cinta-fila">
      {FRASES.map((f) => (
        <span key={f}>
          {f} <i aria-hidden>✦</i>
        </span>
      ))}
    </span>
  )
  return (
    <div className="mq oz-cinta" aria-hidden>
      <div className="mq-pista" style={{ '--mq-t': '28s' } as React.CSSProperties}>
        {fila}
        {fila}
      </div>
    </div>
  )
}

/** Bloque editorial «Edición Nº»: número gigante, ficha técnica de rondas y medidor de empleadores. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <>
      <Cinta />
      <section className="oz-edicion" id="datos" aria-label="Datos reales">
        <Revelar className="oz-edicion-cab">
          <p className="oz-etq">Edición Nº</p>
          <p className="oz-gigante">
            <Contador valor={datos.rondasTotal} />
          </p>
          <p className="oz-cuerpo oz-s">
            rondas de Express Entry registradas. Datos reales, no promesas.
          </p>
        </Revelar>
        <div className="oz-ficha">
          {datos.rondas.length > 0 && (
            <ul className="oz-rondas">
              {datos.rondas.map((x, i) => (
                <Revelar como="li" key={x.etiqueta} retraso={i * 0.12} desde="der">
                  <span>{categoriaEnEspanol(x.categoria)}</span>
                  <span>
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </span>
                  <span className="oz-corte">{x.corte}</span>
                </Revelar>
              ))}
            </ul>
          )}
          <div className="oz-medidores">
            <Revelar className="oz-medidor" desde="zoom">
              <svg viewBox="0 0 120 120" aria-hidden>
                <circle cx="60" cy="60" r="52" className="oz-anillo-fondo" />
                <circle cx="60" cy="60" r="52" className="oz-anillo" pathLength="100" />
              </svg>
              <p className="oz-num">
                <Contador valor={cifras.empleadores} />
              </p>
              <p className="oz-etq">empleadores con permiso para contratar del extranjero</p>
            </Revelar>
            <Revelar className="oz-medidor" desde="zoom" retraso={0.15}>
              <svg viewBox="0 0 120 120" aria-hidden>
                <circle cx="60" cy="60" r="52" className="oz-anillo-fondo" />
                <circle cx="60" cy="60" r="52" className="oz-anillo oz-anillo2" pathLength="100" />
              </svg>
              <p className="oz-num">
                <Contador valor={cifras.avisos} />
              </p>
              <p className="oz-etq">avisos de empleo en {cifras.meses} meses</p>
            </Revelar>
          </div>
        </div>
        <p className="oz-etq oz-fuente">
          Fuente: Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
        </p>
      </section>
    </>
  )
}
