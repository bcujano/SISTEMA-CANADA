/** Sello redondo con texto que gira despacio alrededor de una hoja de arce. */
export function SelloGiro({
  texto,
  id,
  className = '',
  hoja = true,
}: {
  texto: string
  id: string
  className?: string
  hoja?: boolean
}) {
  return (
    <svg viewBox="0 0 200 200" className={`m-giro ${className}`} aria-hidden>
      <circle cx="100" cy="100" r="96" fill="#c03f13" />
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke="#e2dedb"
        strokeWidth="1.5"
        strokeDasharray="2 5"
      />
      <defs>
        <path id={id} d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0" />
      </defs>
      <text className="m-giro-t" fill="#e2dedb">
        <textPath href={`#${id}`}>{texto}</textPath>
      </text>
      {hoja && (
        <path
          className="m-giro-arce"
          transform="translate(58 66) scale(.28)"
          d="M100 62l7 16 9-5-3 24 14-10-2 14 14-3-6 12 10 4-22 14 2 8-18-3v20h-6v-20l-18 3 2-8-22-14 10-4-6-12 14 3-2-14 14 10-3-24 9 5z"
          fill="#e2dedb"
        />
      )}
    </svg>
  )
}

/** Hoja de arce suelta, sin marco, para las que caen. */
export function Hoja() {
  return (
    <svg viewBox="0 0 300 220" aria-hidden>
      <path
        d="M150 20l12 32 17-9-6 44 26-18-4 26 26-5-12 22 18 8-40 26 4 14-34-5v34h-12v-34l-34 5 4-14-40-26 18-8-12-22 26 5-4-26 26 18-6-44 17 9z"
        fill="#c03f13"
      />
    </svg>
  )
}
