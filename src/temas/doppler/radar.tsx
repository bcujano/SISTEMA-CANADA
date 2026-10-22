import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce, MapaPuntos } from './ilustraciones'

/** Banda clara-violeta con borde curvo: cifras reales y las rondas más recientes como un registro. */
export function Radar({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const cifrasLista: [number, string][] = [
    [datos.rondasTotal, 'rondas de Express Entry'],
    [cifras.empleadores, 'empleadores con aviso'],
    [cifras.avisos, 'avisos de contratación'],
    [cifras.meses, 'meses de datos'],
  ]
  return (
    <section className="dp-radar" id="radar">
      <div className="dp-radar-curva" aria-hidden />
      <div className="dp-sec">
        <Revelar>
          <p className="dp-etq">Radar de rondas</p>
          <h2 className="dp-h2">Los números, tal como los publica el Gobierno</h2>
        </Revelar>
        <div className="dp-cifras">
          {cifrasLista.map(([n, t], i) => (
            <Revelar key={t} retraso={i * 0.08} className="dp-cifra">
              <b>
                <Contador valor={n} />
              </b>
              <span>{t}</span>
            </Revelar>
          ))}
        </div>
        <div className="dp-radar-fila">
          {datos.rondas.length > 0 && (
            <Revelar className="dp-registro" desde="zoom">
              <p className="dp-registro-cab">
                <span>Últimas rondas</span>
                <span>Corte</span>
              </p>
              {datos.rondas.map((r) => (
                <div key={r.etiqueta} className="dp-reg-fila">
                  <div>
                    <p>
                      Ronda {r.etiqueta} · {categoriaEnEspanol(r.categoria)}
                    </p>
                    <p className="dp-cap">
                      {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                    </p>
                  </div>
                  <b>
                    <Contador valor={r.corte} />
                  </b>
                </div>
              ))}
            </Revelar>
          )}
          <Paralaje velocidad={-0.06} className="dp-radar-mapa">
            <MapaPuntos />
            <Arce className="dp-radar-arce" />
          </Paralaje>
        </div>
        <p className="dp-cap dp-fuente">
          Fuente: Datos abiertos del Gobierno de Canadá
          {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
        </p>
      </div>
    </section>
  )
}
