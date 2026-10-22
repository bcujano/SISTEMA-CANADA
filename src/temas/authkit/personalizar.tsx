import { VIAS } from './iconos'

const MUESTRAS = [
  ['#05060f', 'Lienzo'],
  ['#2f343e', 'Steel'],
  ['#98c0ef', 'Skywash'],
  ['#d1e4fa', 'Cuerpo'],
]

export function Interruptor() {
  return (
    <div className="interruptor" aria-hidden>
      <span>Claro</span>
      <i>
        <b />
      </i>
      <span className="on">Oscuro</span>
    </div>
  )
}

export function Vias() {
  return (
    <section className="seccion">
      <h2 className="h-sec">Seis vías para llegar a Canadá</h2>
      <ol className="vias">
        {VIAS.map((v) => (
          <li key={v.t}>
            <span className="circulo">{v.i}</span>
            <b>{v.t}</b>
            <small>{v.d}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Personaliza() {
  return (
    <section className="seccion">
      <h2 className="h-sec">Tu tablero, a tu manera</h2>
      <p className="medio">Tu ruta se adapta a tu perfil y la ves como prefieras.</p>
      <div className="ventana-zona">
        <div className="ventana cristal">
          <div className="ventana-barra">
            <i />
            <i />
            <i />
            <span>tablero</span>
          </div>
          <div className="ventana-cuerpo">
            <div className="mini-lat" />
            <div className="mini-col">
              <div className="mini-lin w60" />
              <div className="mini-lin w90" />
              <div className="mini-lin w40" />
              <div className="mini-tarjs">
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
        <div className="panel cristal p-color">
          <p className="mono-s">Color</p>
          <ul>
            {MUESTRAS.map(([c, n]) => (
              <li key={c}>
                <i style={{ background: c }} />
                <span>{n}</span>
                <code>{c}</code>
              </li>
            ))}
          </ul>
        </div>
        <div className="panel cristal p-radio">
          <p className="mono-s">Radio</p>
          <input type="range" min={0} max={24} defaultValue={16} aria-label="Radio de esquinas" />
          <p className="ayuda">Esquinas de tarjetas: 16 px</p>
        </div>
      </div>
    </section>
  )
}
