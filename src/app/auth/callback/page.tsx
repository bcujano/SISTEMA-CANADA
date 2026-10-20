import type { Metadata } from 'next'
import { Callback } from '@/modulos/cuenta/callback'

export const metadata: Metadata = { title: 'Entrando…', robots: { index: false } }

export default function PaginaCallback() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <Callback />
    </div>
  )
}
