/** Cordillera en capas: tres siluetas que se apilan, para la transición hacia el cierre. */
export function Cordillera({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        className="mt-3"
        d="M0 150 140 90 230 130 360 60 470 120 600 70 720 125 860 50 980 118 1100 80 1240 130 1340 95 1440 130V220H0Z"
      />
      <path
        className="mt-2"
        d="M0 175 120 130 220 165 340 110 460 160 590 120 700 170 840 105 960 165 1090 125 1210 170 1330 135 1440 165V220H0Z"
      />
      <path
        className="mt-1"
        d="M0 200 150 170 260 195 400 160 520 192 660 165 780 198 920 162 1050 196 1180 168 1300 195 1440 175V220H0Z"
      />
    </svg>
  )
}

/** Olas de un lago: dos trazos largos que corren en bucle. */
export function Lago({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      <g className="ola ola-a">
        <path d="M0 20Q60 4 120 20T240 20T360 20T480 20T600 20T720 20T840 20T960 20T1080 20T1200 20T1320 20T1440 20T1560 20T1680 20T1800 20T1920 20T2040 20T2160 20T2280 20T2400 20T2520 20T2640 20T2760 20T2880 20" />
      </g>
      <g className="ola ola-b">
        <path d="M0 30Q80 18 160 30T320 30T480 30T640 30T800 30T960 30T1120 30T1280 30T1440 30T1600 30T1760 30T1920 30T2080 30T2240 30T2400 30T2560 30T2720 30T2880 30" />
      </g>
    </svg>
  )
}

/** Bandera mínima como detalle de insignia: dos franjas y una hoja. */
export function Insignia({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden="true">
      <rect width="48" height="32" rx="4" fill="currentColor" opacity="0.12" />
      <rect x="0" width="12" height="32" rx="4" fill="currentColor" opacity="0.5" />
      <rect x="36" width="12" height="32" rx="4" fill="currentColor" opacity="0.5" />
      <path
        d="M24 6 26 11 29 9 28.5 15 33 13.5 31 17.5 35 19 30 21 31 23 25 22 25 28 23 28 23 22 17 23 18 21 13 19 17 17.5 15 13.5 19.5 15 19 9 22 11Z"
        fill="currentColor"
      />
    </svg>
  )
}
