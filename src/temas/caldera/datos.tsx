import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce } from './motivos'

export function Fuente({ datos, claro }: { datos: DatosLanding; claro?: boolean }) {
  return (
    <p className={`c-cap ${claro ? 'c-cap-claro' : ''}`}>
      Fuente: Datos abiertos del Gobierno de Canadá
      {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
    </p>
  )
}

/** Cuatro tarjetas ember a distintas alturas, con contador y brillo que sigue al mouse. */
export function Cifras({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const lista = [
    { n: datos.rondasTotal, t: 'rondas de Express Entry registradas' },
    { n: cifras.empleadores, t: 'empleadores con permiso para contratar del extranjero' },
    { n: cifras.avisos, t: 'avisos de empleo leídos' },
    { n: cifras.meses, t: 'meses de avisos en la lectura' },
  ]
  return (
    <section className="c-seccion c-cifras" id="datos">
      <Revelar className="c-cifras-cab">
        <p className="c-tag c-sulfur">Datos reales, no promesas</p>
        <h2 className="c-h2">
          Más datos.
          <br />
          <span className="c-ember-t">Menos inventos.</span>
        </h2>
      </Revelar>
      <div className="c-cuatro">
        {lista.map((c, i) => (
          <Revelar key={c.t} retraso={i * 0.1} desde="zoom" className={`c-alt c-alt-${i}`}>
            <div className="c-tarjeta c-ember c-glow c-cifra-t">
              <Arce className="c-cifra-arce" />
              <p className="c-cifra">
                <Contador valor={c.n} />
              </p>
              <p>{c.t}</p>
            </div>
          </Revelar>
        ))}
      </div>
      <Fuente datos={datos} />
    </section>
  )
}

/** Últimas rondas como lista de noticias: etiqueta amarilla, fecha y corte grande a la derecha. */
export function Rondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <section className="c-seccion c-rondas" id="rondas">
      <Revelar className="c-rondas-cab">
        <h2 className="c-h2">Últimas rondas</h2>
        <p className="c-sub">Lo último que invitó Canadá, tal como lo publica el Gobierno.</p>
      </Revelar>
      <div className="c-noticias">
        {datos.rondas.map((x, i) => (
          <Revelar key={x.etiqueta} desde="izq" retraso={i * 0.1} como="article" className="c-fila">
            <p className="c-tag c-sulfur">{categoriaEnEspanol(x.categoria)}</p>
            <p className="c-fila-t">
              {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
            </p>
            <p className="c-corte">{x.corte}</p>
            <span className="c-flecha" aria-hidden>
              →
            </span>
          </Revelar>
        ))}
      </div>
      <Fuente datos={datos} />
    </section>
  )
}
