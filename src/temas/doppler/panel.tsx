import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'

/** Captura del tablero hecha en HTML/CSS con los datos reales de IRCC y de datos abiertos. */
export function PanelProducto({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <div className="dp-halo">
      <div
        className="dp-marco"
        role="img"
        aria-label="Tablero con rondas de Express Entry y cifras"
      >
        <div className="dp-marco-cab">
          <span />
          <span />
          <span />
          <p>Tablero · Express Entry</p>
        </div>
        <div className="dp-marco-cuerpo">
          <div className="dp-mini">
            <div>
              <p className="dp-cap">Rondas</p>
              <p className="dp-num">{miles(datos.rondasTotal)}</p>
            </div>
            <div>
              <p className="dp-cap">Empleadores</p>
              <p className="dp-num">{miles(cifras.empleadores)}</p>
            </div>
            <div>
              <p className="dp-cap">Avisos</p>
              <p className="dp-num">{miles(cifras.avisos)}</p>
            </div>
          </div>
          {datos.rondas.length > 0 && (
            <ul className="dp-filas">
              {datos.rondas.map((r) => (
                <li key={r.etiqueta}>
                  <div>
                    <p>{categoriaEnEspanol(r.categoria)}</p>
                    <p className="dp-cap">
                      {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                    </p>
                  </div>
                  <p className="dp-corte">{r.corte}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="dp-cap">
            Datos abiertos del Gobierno de Canadá
            {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
          </p>
        </div>
      </div>
    </div>
  )
}
