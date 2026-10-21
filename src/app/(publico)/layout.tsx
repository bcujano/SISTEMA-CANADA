import type { ReactNode } from 'react'
import { MarcoPublico } from '@/modulos/shell/marco-publico'

export default function LayoutPublico({ children }: { children: ReactNode }) {
  return <MarcoPublico>{children}</MarcoPublico>
}
