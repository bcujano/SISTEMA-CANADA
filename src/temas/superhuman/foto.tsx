const ARCE =
  'M50 4 L58 22 L72 16 L68 42 L90 34 L82 54 L96 60 L68 74 L72 84 L54 80 L54 98 L46 98 L46 80 L28 84 L32 74 L4 60 L18 54 L10 34 L32 42 L28 16 L42 22 Z'

/** Hoja de arce propia. */
export function Arce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d={ARCE} />
    </svg>
  )
}

/**
 * «Fotografía» cinematográfica de hora dorada en SVG, en capas que se mueven con el mouse y el scroll:
 * cielo, sol que respira, tres cordilleras, neblina a la deriva, lago con destellos, un arce y pájaros.
 */
export function Foto() {
  return (
    <svg
      className="s-foto"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="s-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfc6b4" />
          <stop offset="0.5" stopColor="#ecd9ae" />
          <stop offset="1" stopColor="#f5e1b6" />
        </linearGradient>
        <radialGradient id="s-sol" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="1" />
          <stop offset="0.35" stopColor="#fff0c4" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff0c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s-lago" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4bba5" />
          <stop offset="1" stopColor="#5f666a" />
        </linearGradient>
        <linearGradient id="s-niebla" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f7ead0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f7ead0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f7ead0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1440" height="800" fill="url(#s-cielo)" />
      <g className="s-capa s-capa-sol">
        <circle className="s-sol" cx="760" cy="500" r="300" fill="url(#s-sol)" />
      </g>
      <g className="s-capa s-capa-1">
        <path
          d="M-60 500 L110 392 L230 456 L390 330 L540 466 L650 410 L780 500 L930 366 L1070 462 L1210 340 L1330 440 L1500 380 V620 H-60Z"
          fill="#aaa397"
          opacity="0.6"
        />
        <path d="M390 330 L350 372 L378 366 L402 384 L424 360Z" fill="#f3ead6" opacity="0.7" />
        <path d="M1210 340 L1168 384 L1196 378 L1222 396 L1244 372Z" fill="#f3ead6" opacity="0.7" />
      </g>
      <g className="s-niebla s-niebla-1">
        <rect x="-300" y="470" width="1100" height="70" fill="url(#s-niebla)" />
        <rect x="900" y="450" width="1000" height="60" fill="url(#s-niebla)" />
      </g>
      <g className="s-capa s-capa-2">
        <path
          d="M-60 560 L150 446 L290 520 L460 424 L620 540 L780 460 L960 548 L1120 440 L1280 524 L1500 450 V680 H-60Z"
          fill="#7d7d7e"
          opacity="0.85"
        />
      </g>
      <g className="s-niebla s-niebla-2">
        <rect x="-200" y="560" width="1200" height="64" fill="url(#s-niebla)" />
        <rect x="1000" y="540" width="900" height="64" fill="url(#s-niebla)" />
      </g>
      <g className="s-capa s-capa-3">
        <path
          d="M-60 640 L180 540 L340 612 L530 524 L720 626 L930 536 L1130 622 L1320 548 L1500 620 V700 H-60Z"
          fill="#4a5457"
        />
        <g fill="#3a4448">
          {[120, 150, 176, 880, 906, 934, 962].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${612 + (i % 3) * 8} l9 -${46 + (i % 2) * 14} l9 ${46 + (i % 2) * 14}z`}
            />
          ))}
        </g>
      </g>
      <g className="s-capa s-capa-lago">
        <rect y="640" width="1440" height="200" fill="url(#s-lago)" />
        <ellipse
          className="s-reflejo"
          cx="760"
          cy="700"
          rx="200"
          ry="9"
          fill="#fff3d0"
          opacity="0.5"
        />
        <g stroke="#f5e1b6" strokeOpacity="0.32" strokeWidth="1.5" className="s-ondas">
          <path d="M0 690 H1440" />
          <path d="M0 728 H1440" />
          <path d="M0 770 H1440" />
        </g>
      </g>
      <g className="s-capa s-capa-4">
        <path d="M-40 800 V730 L120 676 L270 740 L360 800Z" fill="#2a3033" />
        <path d="M1480 800 V744 L1330 690 L1200 748 L1100 800Z" fill="#2a3033" />
        <g fill="#2a3033" className="s-arce-sway">
          <path d="M1230 702 h12 v-130 h-12z" />
          <g transform="translate(1160 430) scale(2.1)">
            <path d={ARCE} />
          </g>
        </g>
      </g>
      <g
        className="s-capa s-capa-pajaros"
        fill="none"
        stroke="#3a4448"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path className="s-pajaro" d="M170 150 q14 -14 28 0 q14 -14 28 0" />
        <path className="s-pajaro s-pajaro-2" d="M250 118 q10 -10 20 0 q10 -10 20 0" />
        <path className="s-pajaro s-pajaro-3" d="M120 200 q8 -8 16 0 q8 -8 16 0" />
      </g>
    </svg>
  )
}

/** Borde de cordillera que une el héroe con la página clara. */
export function BordeCordillera({ color = 'var(--pergamino)' }: { color?: string }) {
  return (
    <svg className="s-borde" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 90 V60 L90 38 L180 58 L300 20 L420 56 L540 30 L660 62 L780 24 L900 58 L1020 18 L1140 54 L1260 28 L1360 52 L1440 36 V90Z"
        fill={color}
      />
    </svg>
  )
}
