import { Revelar } from '../comun/revelar'
import { HojaOrbita } from './adornos'

const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']

const VENTAJAS = [
  {
    t: 'Un asistente que conoce tu caso',
    d: 'Se presenta como asistente virtual automático y puedes pasar con una persona cuando quieras.',
  },
  {
    t: 'Cálculos oficiales, sin inventar números',
    d: 'Usa los cálculos oficiales y cada cifra trae su cuenta.',
  },
  {
    t: 'Cada regla con su fuente',
    d: 'Cita la fuente oficial y su fecha en cada regla.',
  },
  {
    t: 'Estrategia agresiva, nunca falsa',
    d: 'Estrategia agresiva sí; ayudarte a falsear información, nunca.',
  },
]

/** Triángulo subdividido: más niveles, más malla. Se abre al pasar el mouse. */
function Malla({ nivel, color }: { nivel: number; color: string }) {
  const lineas: string[] = []
  const sub = (x: number, y: number, s: number, n: number) => {
    if (n === 0) {
      lineas.push(`${x},${y - s} ${x + s * 0.87},${y + s * 0.5} ${x - s * 0.87},${y + s * 0.5}`)
      return
    }
    const h = s / 2
    sub(x, y - h, h, n - 1)
    sub(x + h * 0.87, y + h * 0.5, h, n - 1)
    sub(x - h * 0.87, y + h * 0.5, h, n - 1)
  }
  sub(0, 0, 46, nivel)
  return (
    <svg className="da-malla" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
      <g className="da-malla-g" fill="none" stroke={color} strokeWidth="0.5">
        {lineas.map((p) => (
          <polygon key={p} points={p} />
        ))}
      </g>
    </svg>
  )
}

export function Ventaja() {
  return (
    <section className="da-ventaja" id="ventaja">
      <Revelar className="da-ventaja-cab">
        <p className="da-etq">Tu ventaja</p>
        <h2 className="da-h2">Cuatro reglas que no se negocian.</h2>
      </Revelar>
      {VENTAJAS.map((v, i) => (
        <div key={v.t} className={`da-zig ${i % 2 ? 'da-zig-inv' : ''}`}>
          <Revelar desde={i % 2 ? 'der' : 'izq'} className="da-zig-texto">
            <span className="da-num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="da-h3">{v.t}</h3>
            <p className="da-cuerpo da-sec">{v.d}</p>
          </Revelar>
          <Revelar desde="zoom" retraso={0.1} className="da-zig-visual">
            {i === 0 ? (
              <HojaOrbita />
            ) : (
              <Malla nivel={i + 1} color={COLORES[(i + 2) % COLORES.length] ?? '#fff'} />
            )}
          </Revelar>
        </div>
      ))}
    </section>
  )
}
