import {
  Activity,
  BookOpen,
  Bot,
  Building,
  Calculator,
  ChartColumn,
  Coins,
  Compass,
  DoorOpen,
  FileText,
  Funnel,
  ListChecks,
  type LucideIcon,
  Palette,
  Settings,
  Target,
  Users,
} from 'lucide-react'

export type Enlace = { href: string; texto: string; Icono: LucideIcon }

/** Menú de la barra lateral: lo que la persona usa para avanzar, en el orden en que lo necesita. */
export const GRUPOS: { titulo: string; enlaces: Enlace[] }[] = [
  {
    titulo: 'Tu plan',
    enlaces: [
      { href: '/empieza', texto: 'Empieza aquí', Icono: ListChecks },
      { href: '/estrategia', texto: 'Mi estrategia', Icono: Target },
      { href: '/curriculos', texto: 'Mis currículos', Icono: FileText },
      { href: '/diagnostico', texto: 'Mis caminos', Icono: Compass },
      { href: '/puertas', texto: 'Todas tus puertas', Icono: DoorOpen },
      { href: '/puntaje', texto: 'Mi puntaje', Icono: Calculator },
      { href: '/empleadores', texto: 'Empleadores', Icono: Building },
      { href: '/asistente', texto: 'Asistente', Icono: Bot },
    ],
  },
  {
    titulo: 'Datos oficiales',
    enlaces: [
      { href: '/mercado', texto: 'Mercado laboral', Icono: ChartColumn },
      { href: '/radar', texto: 'Rondas de invitación', Icono: Activity },
    ],
  },
  {
    titulo: 'Ayuda',
    enlaces: [{ href: '/ayuda', texto: 'Cómo usar el sistema', Icono: BookOpen }],
  },
]

export const ENLACES_EQUIPO: Enlace[] = [
  { href: '/admin', texto: 'Personas', Icono: Users },
  { href: '/admin/embudo', texto: 'Embudo', Icono: Funnel },
  { href: '/admin/tema', texto: 'Diseño', Icono: Palette },
  { href: '/admin/costos', texto: 'Costos', Icono: Coins },
  { href: '/admin/configuracion', texto: 'Configuración', Icono: Settings },
]
