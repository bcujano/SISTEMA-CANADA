type P = { className?: string }

/** Taza de café plana y redondeada, en amarillo y terracota. */
export function Taza({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 120 110" aria-hidden>
      <path
        d="M30 10c-6 8 6 12 0 22M52 6c-6 8 6 12 0 22M74 10c-6 8 6 12 0 22"
        fill="none"
        stroke="#f7d046"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M22 40h76v22a30 30 0 0 1-30 30H52a30 30 0 0 1-30-30z" fill="#f7d046" />
      <path
        d="M98 48h6a12 12 0 0 1 0 24h-8"
        fill="none"
        stroke="#d8573f"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect x="12" y="98" width="96" height="8" rx="4" fill="#d8573f" />
      <path d="M40 58h40" stroke="#d8573f" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Granos({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden>
      <g fill="#d8573f">
        <ellipse cx="35" cy="40" rx="24" ry="16" transform="rotate(-30 35 40)" />
        <ellipse cx="82" cy="38" rx="24" ry="16" transform="rotate(25 82 38)" />
      </g>
      <g fill="none" stroke="#f7d046" strokeWidth="4" strokeLinecap="round">
        <path d="M18 50c14-6 24-18 34-24" />
        <path d="M66 24c10 8 22 20 34 24" />
      </g>
    </svg>
  )
}

export function Arce({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 1.5l2.2 4.3 2.5-1-1 5 3.3-2.6.6 2.4 3.4-.5-1.6 3.4 1.6 1-5.2 4.6.7 2.2-5-.9.2 4.1h-1.4l.2-4.1-5 .9.7-2.2L2.2 15l1.6-1-1.6-3.4 3.4.5.6-2.4 3.3 2.6-1-5 2.5 1z" />
    </svg>
  )
}

export function Estrellas() {
  return (
    <span className="cf-estrellas" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" width="20" height="20" aria-hidden>
          <path
            d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15l-5.3 3 1.1-6L1.4 7.8l6-.8z"
            fill="#22c55e"
          />
        </svg>
      ))}
    </span>
  )
}
