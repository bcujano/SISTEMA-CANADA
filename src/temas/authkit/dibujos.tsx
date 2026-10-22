/** Montañas de plano técnico: trazo que se dibuja, cotas y una hoja de arce. */
export function Montanas({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 260" className={className} fill="none" aria-hidden="true">
      <path
        className="trazo-dib"
        pathLength={1}
        d="M0 230 90 170 150 195 260 90 330 150 400 110 520 210 610 130 700 60 790 150 860 120 960 200 1050 140 1200 230"
      />
      <path
        className="trazo-dib t2"
        pathLength={1}
        d="M260 90 245 118 275 112 260 90M700 60 684 90 712 84 700 60"
      />
      <path className="cota" d="M0 250H1200" />
      {[0, 200, 400, 600, 800, 1000, 1200].map((x) => (
        <path key={x} className="cota" d={`M${x} 244V256`} />
      ))}
      <path className="cota" d="M700 60V250" strokeDasharray="3 5" />
    </svg>
  )
}

/** Anillo de brújula con marcas: gira muy lento detrás de las tarjetas. */
export function Brujula({ className }: { className?: string }) {
  const marcas = Array.from({ length: 72 }, (_, i) => i)
  return (
    <svg viewBox="-250 -250 500 500" className={className} fill="none" aria-hidden="true">
      <circle r="240" className="cota" />
      <circle r="200" className="cota" strokeDasharray="2 6" />
      {marcas.map((i) => (
        <path
          key={i}
          className="cota"
          d={i % 9 === 0 ? 'M0 -240V-218' : 'M0 -240V-231'}
          transform={`rotate(${i * 5})`}
        />
      ))}
      <path className="cota" d="M-250 0H250M0 -250V250" strokeDasharray="1 7" />
    </svg>
  )
}

const CIUDADES: [string, number, number, number, number][] = [
  ['Vancouver', 112, 292, 10, -8],
  ['Calgary', 172, 304, 8, -9],
  ['Winnipeg', 272, 310, 8, -9],
  ['Toronto', 396, 316, -8, 16],
  ['Montreal', 440, 298, 9, -8],
  ['Halifax', 546, 306, 9, 16],
]

/** Mapa esquemático de Canadá con puntos que laten. No es cartografía oficial. */
export function Mapa() {
  return (
    <svg viewBox="0 0 640 380" className="mapa" role="img" aria-label="Mapa esquemático de Canadá">
      <defs>
        <pattern id="ak-malla" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" className="cota" fill="none" />
        </pattern>
      </defs>
      <rect width="640" height="380" fill="url(#ak-malla)" />
      <path
        className="mapa-forma"
        fillRule="evenodd"
        d="M70 74 120 56 190 50 250 60 300 70 360 66 410 80 470 74 500 100 530 120 540 150 520 170 540 190 560 230 584 260 560 282 520 276 540 300 584 308 562 332 500 322 470 338 430 322 390 332 340 322 330 342 270 332 150 332 120 302 90 272 112 250 70 210 80 170 50 130ZM410 112 450 104 474 150 462 200 430 214 410 180 420 146Z"
      />
      <path
        className="mapa-forma"
        d="M596 250 616 244 624 258 604 268ZM300 20 350 14 380 30 330 40ZM430 30 480 20 540 34 520 56 460 52Z"
      />
      <path className="mapa-ruta" d="M112 292C200 250 300 330 396 316S480 280 546 306" />
      {CIUDADES.map(([n, x, y, dx, dy], i) => (
        <g key={n} transform={`translate(${x} ${y})`}>
          <circle r="4" className="punto" />
          <circle r="4" className="onda" style={{ animationDelay: `${i * 0.5}s` }} />
          <text x={dx} y={dy} textAnchor={dx < 0 ? 'end' : 'start'} className="mapa-t">
            {n}
          </text>
        </g>
      ))}
    </svg>
  )
}
