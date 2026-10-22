/** Hoja de arce propia, de once puntas, para marca y cierre. */
export function Arce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden>
      <path d="M50 4l7 17 9-5-3 24 14-10-2 14 14-3-7 12 9 4-22 14 2 8-18-3V96h-6V73l-18 3 2-8-22-14 9-4-7-12 14 3-2-14 14 10-3-24 9 5z" />
    </svg>
  )
}

/** Icono de montaña para la marca de la navegación. */
export function Montana({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M2 27L12 8l5 9 3-5 10 15z" />
    </svg>
  )
}

/** Bloque firma: degradado violeta a ember, trama de puntos que respira, sol y cordillera. */
export function Halftone() {
  return (
    <div className="c-halftone" aria-hidden>
      <span className="c-ht-puntos" />
      <span className="c-ht-puntos c-ht-puntos-b" />
      <span className="c-ht-sol" />
      <svg className="c-ht-monte" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden>
        <path d="M0 140V80l70-60 60 50 50-36 80 70 60-40 80 56v20z" fill="#070607" />
        <path d="M70 20l-22 19 22-5 18 8zM180 34l-18 14 18-4 16 8z" fill="#f7f6f2" />
      </svg>
      <Arce className="c-ht-arce" />
    </div>
  )
}

/** Sello circular con texto que gira despacio. */
export function Sello({ texto }: { texto: string }) {
  return (
    <svg viewBox="0 0 200 200" className="c-sello" aria-hidden>
      <defs>
        <path id="c-circ" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
      </defs>
      <g className="c-sello-g">
        <text fontSize="16" textLength="470" lengthAdjust="spacing" fill="currentColor">
          <textPath href="#c-circ">{texto}</textPath>
        </text>
      </g>
      <path
        transform="translate(70 70) scale(0.6)"
        fill="#fc5000"
        d="M50 4l7 17 9-5-3 24 14-10-2 14 14-3-7 12 9 4-22 14 2 8-18-3V96h-6V73l-18 3 2-8-22-14 9-4-7-12 14 3-2-14 14 10-3-24 9 5z"
      />
    </svg>
  )
}

/** Cordillera en capas con lago: cada capa se mueve a distinta velocidad. */
export const CAPAS_PAISAJE = [
  {
    c: '#524ae9',
    d: 'M0 300V190L90 100L160 160L250 40L350 180L430 110L540 220L640 150L800 280L900 140L1040 220L1120 120L1200 200V300z',
  },
  {
    c: '#a94bb0',
    d: 'M0 300V230L120 150L200 210L310 120L430 220L520 170L650 260L760 190L900 250L1010 150L1110 230L1200 190V300z',
  },
  {
    c: '#fc5000',
    d: 'M0 300V260L150 200L250 240L390 170L510 240L650 210L800 270L940 190L1080 250L1200 220V300z',
  },
  { c: '#070607', d: 'M0 300V285L200 255L360 275L580 235L780 275L960 255L1200 285V300z' },
]

export function Paisaje() {
  return (
    <>
      {CAPAS_PAISAJE.map((k, i) => (
        <svg
          key={k.c}
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          className={`c-capa c-capa-${i}`}
          aria-hidden
        >
          <path d={k.d} fill={k.c} />
        </svg>
      ))}
    </>
  )
}

/** Ilustración del paso 1: ficha de perfil que se va llenando. */
export function IlusHistoria() {
  return (
    <svg viewBox="0 0 240 180" className="c-ilus" aria-hidden>
      <rect x="20" y="16" width="200" height="148" rx="22" fill="#f7f6f2" />
      <circle cx="62" cy="62" r="22" fill="#524ae9" />
      <circle cx="62" cy="56" r="8" fill="#f7f6f2" />
      <path d="M46 78a16 14 0 0 1 32 0z" fill="#f7f6f2" />
      <rect x="96" y="46" width="96" height="10" rx="5" fill="#070607" />
      <rect x="96" y="66" width="64" height="10" rx="5" fill="#070607" opacity=".35" />
      <rect x="36" y="102" width="168" height="10" rx="5" fill="#fc5000" className="c-barra" />
      <rect x="36" y="124" width="120" height="10" rx="5" fill="#070607" opacity=".2" />
      <rect x="36" y="142" width="90" height="10" rx="5" fill="#070607" opacity=".2" />
    </svg>
  )
}

/** Ilustración del paso 2: tres puertas, una entreabierta. */
export function IlusPuertas() {
  return (
    <svg viewBox="0 0 240 180" className="c-ilus" aria-hidden>
      <rect x="0" y="160" width="240" height="8" rx="4" fill="#070607" />
      {[22, 92, 162].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="30"
            width="56"
            height="130"
            rx="28"
            fill={i === 1 ? '#fc5000' : '#f7f6f2'}
          />
          {i === 1 ? (
            <path className="c-puerta" d="M92 58h28l12 12v90H92z" fill="#f5f28e" />
          ) : (
            <circle cx={x + 42} cy="100" r="4" fill="#070607" />
          )}
        </g>
      ))}
    </svg>
  )
}

/** Ilustración del paso 3: ruta punteada con alfileres. */
export function IlusRuta() {
  return (
    <svg viewBox="0 0 240 180" className="c-ilus" aria-hidden>
      <path
        className="c-trazo"
        d="M18 150C60 150 50 90 100 100s50 50 80 0 40-40 48-70"
        fill="none"
        stroke="#f7f6f2"
        strokeWidth="5"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <circle cx="18" cy="150" r="10" fill="#f5f28e" />
      <path
        d="M228 8c-12 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-8-20-20-20z"
        transform="translate(-14 0)"
        fill="#fc5000"
      />
      <circle cx="214" cy="28" r="7" fill="#f7f6f2" />
    </svg>
  )
}
