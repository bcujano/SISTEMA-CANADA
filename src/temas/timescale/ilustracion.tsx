/** Ilustraciones de línea del plano: cubos isométricos, montañas, hoja de arce e iconos. */
const L = { fill: 'none', stroke: '#000', strokeWidth: 2, strokeLinejoin: 'round' as const }
const HOJA =
  'M35 0 L41 14 L53 10 L49 26 L65 22 L57 38 L69 44 L51 56 L55 66 L39 62 L39 80 L31 80 L31 62 L15 66 L19 56 L1 44 L13 38 L5 22 L21 26 L17 10 L29 14 Z'

/** Cubo isométrico de lado s con la esquina superior en (x, y). */
function Cubo({
  x,
  y,
  s = 60,
  relleno,
  i,
}: {
  x: number
  y: number
  s?: number
  relleno?: string
  i: number
}) {
  const h = s * 0.5
  const w = s * 0.87
  return (
    <g {...L} className="cubo" style={{ ['--i' as string]: i }}>
      <path d={`M${x - w} ${y + h} v${s} l${w} ${h} l${w} -${h} v-${s}`} fill="#fafafa" />
      <path d={`M${x} ${y + 2 * h} v${s}`} />
      <path d={`M${x} ${y} l${w} ${h} l-${w} ${h} l-${w} -${h} Z`} fill={relleno ?? '#fafafa'} />
    </g>
  )
}

/** Figura del héroe: los bloques caen y se arman, la ruta fluye y la hoja flota. */
export function Isometrica() {
  return (
    <svg
      viewBox="0 0 460 400"
      className="iso"
      role="img"
      aria-label="Bloques apilados unidos por una ruta de datos que termina en una hoja de arce"
    >
      <g fill="none" stroke="#000" strokeWidth="1" opacity=".16">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${i * 60} 0 V400 M0 ${i * 50} H460`} />
        ))}
      </g>
      <Cubo x={110} y={230} s={50} i={0} />
      <Cubo x={110} y={180} s={50} i={1} />
      <Cubo x={110} y={130} s={50} i={2} relleno="#f5ff80" />
      <Cubo x={230} y={290} s={44} i={3} />
      <Cubo x={230} y={246} s={44} i={4} />
      <Cubo x={350} y={250} s={40} i={5} relleno="#ff5b29" />
      <path
        d="M110 112 C 160 40, 300 40, 350 150"
        {...L}
        strokeDasharray="3 8"
        strokeLinecap="round"
        className="iso-ruta"
      />
      <path d="M230 232 L230 176 L350 218" {...L} strokeDasharray="6 6" className="iso-ruta" />
      <g transform="translate(318 56)">
        <g className="iso-hoja">
          <path d={HOJA} {...L} fill="#ff5b29" />
        </g>
      </g>
      <circle cx="110" cy="112" r="6" fill="#000" className="iso-punto" />
      <circle cx="350" cy="150" r="6" fill="#000" className="iso-punto" />
      <text x="24" y="380" fontFamily="var(--fuente-geist-mono)" fontSize="11" fill="#000">
        FIG. 01 · RUTA DE DATOS
      </text>
    </svg>
  )
}

const LOSAS = ['Tu historia', 'Tus puertas', 'Tu movimiento']

/** Tres losas apiladas: la del paso activo se levanta, se pinta y se conecta con la hoja. */
export function Losas({ activo }: { activo: number }) {
  return (
    <svg
      viewBox="0 0 470 380"
      className="iso"
      role="img"
      aria-label={`Paso ${activo + 1} de 3: ${LOSAS[activo]}`}
    >
      <g fill="none" stroke="#000" strokeWidth="1" opacity=".14">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${i * 70} 0 V380 M0 ${i * 55} H420`} />
        ))}
      </g>
      {[2, 1, 0].map((k) => {
        const y = 250 - k * 70 - (k === activo ? 22 : 0)
        const col = k === activo ? (k === 2 ? '#ff5b29' : '#f5ff80') : '#fafafa'
        return (
          <g key={k} {...L} className="losa" style={{ transform: 'none' }}>
            <path d={`M170 ${y} l110 55 l-110 55 l-110 -55 Z`} fill={col} className="losa-top" />
            <path d={`M60 ${y + 55} v26 l110 55 l110 -55 v-26`} fill="#fafafa" />
            <path d={`M170 ${y + 110} v26`} />
            <text
              x="318"
              y={y + 66}
              fontFamily="var(--fuente-geist-mono)"
              fontSize="11"
              fill="#000"
              stroke="none"
            >
              {`0${k + 1} ${(LOSAS[k] ?? '').toUpperCase()}`}
            </text>
            <path d={`M290 ${y + 62} H312`} strokeDasharray="2 4" />
          </g>
        )
      })}
      <g transform="translate(150 12) scale(.6)" opacity={activo === 2 ? 1 : 0.35}>
        <g className="iso-hoja">
          <path d={HOJA} {...L} fill={activo === 2 ? '#ff5b29' : '#fafafa'} />
        </g>
      </g>
    </svg>
  )
}

/** Dos filas de montañas de línea para el cierre; cada capa se mueve con su propio paralaje. */
export function Montanas({ capa }: { capa: 1 | 2 }) {
  const d =
    capa === 1
      ? 'M0 200 L120 80 L200 150 L300 40 L420 170 L520 90 L640 190 L760 60 L900 180 L1000 110 L1200 200'
      : 'M0 200 L90 140 L180 185 L290 120 L380 190 L520 130 L620 195 L740 135 L860 195 L1000 150 L1200 200'
  return (
    <svg
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      className={`monte monte-${capa}`}
      aria-hidden
    >
      <path
        d={d}
        fill={capa === 1 ? '#2e2e2e' : '#242424'}
        stroke={capa === 1 ? '#6c6c6c' : '#ff5b29'}
        strokeWidth="2"
      />
    </svg>
  )
}

export function Icono({ n }: { n: 'mapa' | 'reloj' | 'escudo' | 'lista' | 'chat' | 'sello' }) {
  const d = {
    mapa: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
    reloj: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
    escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
    lista: 'M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01',
    chat: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
    sello: 'M12 3l2.4 4.8 5.3.8-3.8 3.7.9 5.3-4.8-2.5-4.8 2.5.9-5.3L4.3 8.6l5.3-.8z',
  }[n]
  return (
    <svg viewBox="0 0 24 24" className="icono" aria-hidden>
      <path d={d} {...L} strokeWidth={1.6} />
    </svg>
  )
}

export function HojaArce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 80" className={className} aria-hidden>
      <path d={HOJA} {...L} />
    </svg>
  )
}
