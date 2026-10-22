/** Ilustración isométrica de línea: bloques apilados, ruta de datos punteada y una hoja de arce. */
const L = { fill: 'none', stroke: '#000', strokeWidth: 2, strokeLinejoin: 'round' as const }

/** Cubo isométrico de lado s con la esquina superior en (x, y). */
function Cubo({ x, y, s = 60, relleno }: { x: number; y: number; s?: number; relleno?: string }) {
  const h = s * 0.5
  const w = s * 0.87
  return (
    <g {...L}>
      <path d={`M${x} ${y} l${w} ${h} l-${w} ${h} l-${w} -${h} Z`} fill={relleno ?? '#fafafa'} />
      <path d={`M${x - w} ${y + h} v${s} l${w} ${h} l${w} -${h} v-${s}`} />
      <path d={`M${x} ${y + 2 * h} v${s}`} />
    </g>
  )
}

export function Isometrica() {
  return (
    <svg
      viewBox="0 0 460 400"
      className="iso"
      role="img"
      aria-label="Bloques apilados unidos por una ruta de datos que termina en una hoja de arce"
    >
      <g fill="none" stroke="#000" strokeWidth="1" opacity=".18">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${i * 60} 0 V400 M0 ${i * 50} H460`} />
        ))}
      </g>
      <Cubo x={110} y={230} s={50} />
      <Cubo x={110} y={180} s={50} />
      <Cubo x={110} y={130} s={50} relleno="#f5ff80" />
      <Cubo x={230} y={290} s={44} />
      <Cubo x={230} y={246} s={44} />
      <Cubo x={350} y={250} s={40} />
      <path
        d="M110 112 C 160 40, 300 40, 350 150"
        {...L}
        strokeDasharray="3 8"
        strokeLinecap="round"
        className="iso-ruta"
      />
      <path d="M230 232 L230 176 L350 218" {...L} strokeDasharray="6 6" />
      <g transform="translate(318 56)" {...L}>
        <path d="M32 0 L38 14 L50 10 L46 26 L62 22 L54 38 L66 44 L48 56 L52 66 L36 62 L36 80 L28 80 L28 62 L12 66 L16 56 L-2 44 L10 38 L2 22 L18 26 L14 10 L26 14 Z" />
      </g>
      <circle cx="110" cy="112" r="6" fill="#000" />
      <circle cx="350" cy="150" r="6" fill="#000" />
      <text x="24" y="380" fontFamily="var(--fuente-geist-mono)" fontSize="11" fill="#000">
        FIG. 01 · RUTA DE DATOS
      </text>
    </svg>
  )
}

/** Iconos de línea de 24 px para las tarjetas y la rejilla circular. */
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
      <path
        d="M35 0 L41 14 L53 10 L49 26 L65 22 L57 38 L69 44 L51 56 L55 66 L39 62 L39 80 L31 80 L31 62 L15 66 L19 56 L1 44 L13 38 L5 22 L21 26 L17 10 L29 14 Z"
        {...L}
      />
    </svg>
  )
}
