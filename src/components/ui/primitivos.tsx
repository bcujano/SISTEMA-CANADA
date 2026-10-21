import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

export function cx(...clases: (string | false | null | undefined)[]) {
  return clases.filter(Boolean).join(' ')
}

const BOTON = {
  primario: 'bg-acento text-acento-tinta hover:opacity-90',
  secundario: 'border border-borde bg-superficie text-tinta hover:bg-superficie-2',
  fantasma: 'text-tinta hover:bg-superficie-2',
} as const

const baseBoton =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--r-boton,12px)] px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50'

export function Boton({
  variante = 'primario',
  className,
  ...props
}: ComponentProps<'button'> & { variante?: keyof typeof BOTON }) {
  return <button type="button" className={cx(baseBoton, BOTON[variante], className)} {...props} />
}

export function Enlace({
  variante = 'primario',
  className,
  ...props
}: ComponentProps<typeof Link> & { variante?: keyof typeof BOTON }) {
  return <Link className={cx(baseBoton, BOTON[variante], className)} {...props} />
}

export function Tarjeta({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cx(
        'rounded-2xl border border-borde bg-superficie p-5 shadow-tarjeta sm:p-6',
        className,
      )}
      {...props}
    />
  )
}

export function Etiqueta({ children }: { children: ReactNode }) {
  return <p className="etiqueta">{children}</p>
}

export function Aviso({
  tono = 'aviso',
  children,
}: {
  tono?: 'aviso' | 'ok' | 'acento'
  children: ReactNode
}) {
  const tonos = {
    aviso: 'bg-aviso-suave text-aviso',
    ok: 'bg-ok-suave text-ok',
    acento: 'bg-acento-suave text-acento',
  }
  return <div className={cx('rounded-xl px-4 py-3 text-sm', tonos[tono])}>{children}</div>
}

export const claseCampo =
  'min-h-11 w-full rounded-xl border border-borde bg-superficie px-3 text-sm text-tinta'
