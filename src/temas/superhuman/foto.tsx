/** Hoja de arce propia. */
export function Arce({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d="M50 4 L58 22 L72 16 L68 42 L90 34 L82 54 L96 60 L68 74 L72 84 L54 80 L54 98 L46 98 L46 80 L28 84 L32 74 L4 60 L18 54 L10 34 L32 42 L28 16 L42 22 Z" />
    </svg>
  )
}

/** «Fotografía» de hora dorada hecha en SVG: cielo desaturado, sol bajo, montañas, lago y un arce en silueta. */
export function Foto() {
  return (
    <svg
      className="s-foto"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="s-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9cfb8" />
          <stop offset="0.55" stopColor="#ecd9ae" />
          <stop offset="1" stopColor="#f2dfb4" />
        </linearGradient>
        <radialGradient id="s-sol" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3d0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff3d0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="s-lago" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9b29f" />
          <stop offset="1" stopColor="#6f7478" />
        </linearGradient>
      </defs>
      <rect width="1440" height="760" fill="url(#s-cielo)" />
      <circle cx="760" cy="470" r="260" fill="url(#s-sol)" />
      <path
        d="M0 470 L130 380 L230 440 L380 330 L520 450 L640 400 L760 470 L900 360 L1040 450 L1180 340 L1300 430 L1440 380 V560 H0Z"
        fill="#a29c92"
        opacity="0.55"
      />
      <path
        d="M0 520 L160 430 L290 500 L450 410 L600 520 L760 450 L930 530 L1090 430 L1250 510 L1440 440 V600 H0Z"
        fill="#7a7a7c"
        opacity="0.8"
      />
      <path
        d="M0 580 L200 510 L340 570 L520 500 L700 590 L900 520 L1100 590 L1280 530 L1440 580 V640 H0Z"
        fill="#4d5558"
      />
      <rect y="590" width="1440" height="170" fill="url(#s-lago)" />
      <path d="M0 640 H1440 M0 676 H1440 M0 716 H1440" stroke="#f2dfb4" strokeOpacity="0.28" />
      <ellipse cx="760" cy="650" rx="190" ry="8" fill="#fff3d0" opacity="0.35" />
      <g fill="#2f3437" opacity="0.95">
        <path d="M1180 600 h14 v-90 h-14z" />
        <g transform="translate(1100 380) scale(1.7)">
          <path d="M50 4 L58 22 L72 16 L68 42 L90 34 L82 54 L96 60 L68 74 L72 84 L54 80 L54 98 L46 98 L46 80 L28 84 L32 74 L4 60 L18 54 L10 34 L32 42 L28 16 L42 22 Z" />
        </g>
      </g>
      <path d="M0 760 V690 L120 640 L260 700 L330 760Z" fill="#2f3437" />
    </svg>
  )
}
