/** Cordillera en capas (corcho oscuro) con un lago y la luz de la brasa; parte del paralaje de la garantía. */
export function Montanas() {
  return (
    <svg viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id="oz-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#100904" stopOpacity="0" />
          <stop offset="1" stopColor="#382416" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect width="1600" height="520" fill="url(#oz-cielo)" />
      <circle cx="1220" cy="150" r="46" fill="#dc5000" opacity="0.55" />
      <path
        d="M0 380 L180 230 L300 320 L470 160 L640 330 L820 210 L1010 340 L1200 190 L1400 320 L1600 240 V520 H0Z"
        fill="#2a1b10"
      />
      <path
        d="M0 430 L140 340 L330 410 L520 290 L720 410 L930 300 L1130 420 L1330 320 L1600 410 V520 H0Z"
        fill="#40372e"
        opacity="0.9"
      />
      <path
        d="M0 480 L200 420 L420 470 L640 410 L880 475 L1100 420 L1350 470 L1600 430 V520 H0Z"
        fill="#100904"
      />
      <path
        d="M470 160 L440 205 L470 195 L495 210Z M1200 190 L1170 235 L1200 225 L1225 240Z"
        fill="#ffedd7"
        opacity="0.75"
      />
    </svg>
  )
}
