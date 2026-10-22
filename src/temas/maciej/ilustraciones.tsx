const ARCE =
  'M12 1.5l2.2 4.3 2.5-1-1 5 3.3-2.6.6 2.4 3.4-.5-1.6 3.4 1.6 1-5.2 4.6.7 2.2-5-.9.2 4.1h-1.4l.2-4.1-5 .9.7-2.2L2.2 15l1.6-1-1.6-3.4 3.4.5.6-2.4 3.3 2.6-1-5 2.5 1z'

export function Arce({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d={ARCE} />
    </svg>
  )
}

/** Sello giratorio con texto en círculo y la hoja de arce al centro. */
export function Insignia() {
  return (
    <div className="mm-insignia" aria-hidden>
      <svg viewBox="0 0 200 200" className="mm-gira" aria-hidden>
        <path id="mm-circ" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" fill="none" />
        <text className="mm-mono" fontSize="13" fill="#f2f2f3">
          <textPath href="#mm-circ" textLength="456">
            RUTA CANADÁ · REGLAS OFICIALES · SIN INVENTOS ·
          </textPath>
        </text>
      </svg>
      <Arce className="mm-insignia-arce" />
    </div>
  )
}

/** Tres capas de montañas con nieve; cada capa se mueve a otra velocidad con el scroll. */
export function Montanas({ capa }: { capa: 'fondo' | 'medio' | 'frente' }) {
  const capas = {
    fondo: {
      c: '#2f3140',
      d: 'M0,260 L0,150 L110,95 L190,135 L330,40 L450,140 L560,100 L700,170 L830,60 L960,150 L1080,90 L1210,150 L1330,80 L1440,130 L1440,260Z',
      nieve:
        'M330,40 L300,72 L322,66 L336,82 L352,64 L368,72Z M830,60 L800,92 L822,86 L838,102 L852,84 L870,92Z M1330,80 L1305,104 L1325,99 L1338,112 L1352,98 L1368,104Z',
    },
    medio: {
      c: '#262833',
      d: 'M0,260 L0,190 L140,130 L250,180 L400,110 L520,190 L660,150 L790,205 L930,130 L1060,195 L1200,140 L1330,190 L1440,160 L1440,260Z',
      nieve:
        'M400,110 L378,134 L396,130 L406,142 L418,128 L430,134Z M930,130 L908,154 L926,150 L936,162 L948,148 L960,154Z',
    },
    frente: {
      c: '#1b1c22',
      d: 'M0,260 L0,225 L170,190 L320,230 L520,180 L700,235 L900,190 L1100,238 L1280,195 L1440,225 L1440,260Z',
      nieve: '',
    },
  }[capa]
  return (
    <svg className="mm-monte" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden>
      <path d={capas.d} fill={capas.c} />
      {capas.nieve && <path d={capas.nieve} fill="#f2f2f3" opacity="0.5" />}
    </svg>
  )
}

/** Mapa de puntos de Canadá con una ruta que se dibuja sola y un destino que late. */
export function MapaRuta() {
  return (
    <svg className="mm-mapa" viewBox="0 0 600 380" aria-hidden>
      <defs>
        <pattern id="mm-pt" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="2" fill="#858893" />
        </pattern>
        <mask id="mm-mk">
          <path
            d="M60,175 L105,125 L185,105 L255,62 L330,82 L398,52 L470,92 L545,112 L525,152 L470,172 L505,212 L452,262 L400,250 L360,300 L300,278 L250,300 L200,262 L130,262 L92,222Z"
            fill="#fff"
          />
          <ellipse cx="400" cy="150" rx="34" ry="26" fill="#000" />
        </mask>
      </defs>
      <rect width="600" height="380" fill="url(#mm-pt)" mask="url(#mm-mk)" opacity="0.7" />
      <path className="mm-ruta-trazo" d="M40,360 C150,310 190,190 300,222 S 410,230 440,232" />
      <circle cx="40" cy="360" r="6" fill="#ee7fb2" />
      <circle className="mm-pulso" cx="440" cy="232" r="8" fill="#f2c230" />
      <circle cx="440" cy="232" r="6" fill="#f2c230" />
      <text x="58" y="378" className="mm-mono" fontSize="13" fill="#f2f2f3">
        tú, hoy
      </text>
      <text x="454" y="218" className="mm-mono" fontSize="13" fill="#f2f2f3">
        Canadá
      </text>
    </svg>
  )
}

/** Tres dibujos, uno por paso: tu historia, tus puertas, tu movimiento. */
export function IconoPaso({ n }: { n: 0 | 1 | 2 }) {
  if (n === 0)
    return (
      <svg className="mm-icono" viewBox="0 0 120 90" aria-hidden>
        <circle cx="34" cy="30" r="18" fill="#ee7fb2" />
        <path d="M6,88 C8,58 60,58 62,88Z" fill="#2f6fe0" />
        <rect x="70" y="16" width="44" height="8" rx="4" fill="#f2c230" />
        <rect x="70" y="34" width="34" height="8" rx="4" fill="#858893" />
        <rect x="70" y="52" width="40" height="8" rx="4" fill="#858893" />
      </svg>
    )
  if (n === 1)
    return (
      <svg className="mm-icono" viewBox="0 0 120 90" aria-hidden>
        <path d="M6,88 V40 a20,20 0 0 1 40,0 V88Z" fill="#e0443e" />
        <path d="M50,88 V28 a20,20 0 0 1 40,0 V88Z" fill="#3cae5c" className="mm-puerta" />
        <path d="M92,88 V50 a14,14 0 0 1 28,0 V88Z" fill="#7a4be0" />
        <circle cx="82" cy="60" r="3" fill="#f2f2f3" />
      </svg>
    )
  return (
    <svg className="mm-icono" viewBox="0 0 120 90" aria-hidden>
      <path
        d="M6,76 C30,70 36,30 62,40 S96,20 112,14"
        fill="none"
        stroke="#f2c230"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />
      <path d="M100,6 L116,14 L100,24Z" fill="#f2c230" />
      <circle cx="10" cy="76" r="8" fill="#27c2c2" />
      <circle cx="64" cy="40" r="6" fill="#ff8a2b" />
    </svg>
  )
}
