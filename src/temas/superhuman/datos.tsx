import type { CSSProperties } from 'react'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Arce } from './foto'

/** Arte geométrico de la banda verde: cuadrados y anillos que giran despacio, con una hoja al centro. */
function ArteGeometrico() {
  return (
    <div className="s-geo" aria-hidden="true">
      <Paralaje velocidad={0.04} className="s-geo-par">
        <span className="s-giro s-giro-1" />
        <span className="s-giro s-giro-2" />
        <span className="s-giro s-giro-3" />
        <span className="s-anillo" />
        <span className="s-anillo s-anillo-2" />
        <span className="s-media" />
        <Arce className="s-geo-arce" />
      </Paralaje>
    </div>
  )
}

/** Banda verde oscura: cifras reales que suben y las últimas rondas con barras proporcionales al corte. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const fuente = `Datos abiertos del Gobierno de Canadá${
    datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''
  }`
  const max = Math.max(1, ...datos.rondas.map((r) => r.corte))
  return (
    <section className="s-laguna" id="datos">
      <div className="s-laguna-int">
        <div className="s-laguna-cab">
          <Revelar>
            <p className="s-eyebrow s-claro">Los números son reales</p>
            <h2 className="s-h2 s-blanco">Lo que dicen los datos abiertos, sin adornos.</h2>
          </Revelar>
          <ArteGeometrico />
        </div>
        <div className="s-cifras">
          {[
            [datos.rondasTotal, 'rondas de Express Entry revisadas.'],
            [datos.cifras.empleadores, 'empleadores con permiso para contratar del extranjero.'],
            [datos.cifras.avisos, `avisos de empleo en ${datos.cifras.meses} meses.`],
          ].map(([n, t], k) => (
            <Revelar key={String(t)} retraso={k * 0.12} className="s-cifra-caja">
              <p className="s-cifra">
                <Contador valor={Number(n)} />
              </p>
              <p>{t}</p>
            </Revelar>
          ))}
        </div>
        {datos.rondas.length > 0 && (
          <Revelar className="s-rondas">
            <p className="s-mini s-claro">Últimas rondas de Express Entry</p>
            <ul>
              {datos.rondas.map((x, k) => (
                <li key={x.etiqueta} style={{ '--k': k } as CSSProperties}>
                  <div className="s-ronda-t">
                    <p className="s-fuerte">{categoriaEnEspanol(x.categoria)}</p>
                    <p className="s-mini s-claro">
                      {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                    </p>
                  </div>
                  <span className="s-pista">
                    <b style={{ '--w': `${(x.corte / max) * 100}%` } as CSSProperties} />
                  </span>
                  <p className="s-cifra s-cifra-med">{x.corte}</p>
                </li>
              ))}
            </ul>
          </Revelar>
        )}
        <p className="s-mini s-claro">Fuente: {fuente}</p>
      </div>
    </section>
  )
}
