import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import type { DatosLanding } from '../tipos'

/** Captura del tablero hecha en HTML/CSS con los datos reales de IRCC y de datos abiertos. */
export function PanelProducto({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  const mini = [
    ['Rondas', datos.rondasTotal],
    ['Empleadores', cifras.empleadores],
    ['Avisos', cifras.avisos],
  ] as const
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
          <b className="dp-vivo">en vivo</b>
        </div>
        <div className="dp-marco-cuerpo">
          <div className="dp-mini">
            {mini.map(([t, n]) => (
              <div key={t}>
                <p className="dp-cap">{t}</p>
                <p className="dp-num">
                  <Contador valor={n} />
                </p>
              </div>
            ))}
          </div>
          {datos.rondas.length > 0 && (
            <ul className="dp-filas">
              {datos.rondas.map((r, i) => (
                <li key={r.etiqueta} style={{ '--i': i } as React.CSSProperties}>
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
