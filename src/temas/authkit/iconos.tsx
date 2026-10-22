import type { ReactNode } from 'react'

const trazo = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...trazo} aria-hidden="true">
    {children}
  </svg>
)

/** Las 6 vías de Canadá, con iconos de línea de 1.5 px. */
export const VIAS = [
  {
    t: 'Express Entry',
    d: 'Puntaje y rondas',
    i: (
      <I>
        <path d="M4 17 9 11l4 4 7-9" />
        <path d="M15 6h5v5" />
      </I>
    ),
  },
  {
    t: 'Provincias',
    d: 'Nominación provincial',
    i: (
      <I>
        <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </I>
    ),
  },
  {
    t: 'Estudio',
    d: 'Permiso de estudio',
    i: (
      <I>
        <path d="m3 9 9-4 9 4-9 4-9-4Z" />
        <path d="M7 11v5c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-5" />
      </I>
    ),
  },
  {
    t: 'Trabajo',
    d: 'Oferta y permiso',
    i: (
      <I>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5h6v2M3 13h18" />
      </I>
    ),
  },
  {
    t: 'Francés',
    d: 'Vías francófonas',
    i: (
      <I>
        <path d="M4 5h16v11H9l-5 4V5Z" />
        <path d="M8 9h8M8 12h5" />
      </I>
    ),
  },
  {
    t: 'Poco comunes',
    d: 'Pilotos y nichos',
    i: (
      <I>
        <path d="m12 3 2.2 5.6L20 9.3l-4.4 3.9L17 19l-5-3.1L7 19l1.4-5.8L4 9.3l5.8-.7L12 3Z" />
      </I>
    ),
  },
]

export const Lupa = () => (
  <I>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-4.2-4.2" />
  </I>
)
