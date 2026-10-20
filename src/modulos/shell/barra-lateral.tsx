'use client'

import { LogOut, Menu, UserRound, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cx } from '@/components/ui/primitivos'
import { MARCA } from '@/lib/marca'
import { olvidarCasos } from '@/lib/nube/caso'
import { useSesion } from '@/lib/nube/sesion'
import { ENLACES_EQUIPO, type Enlace, GRUPOS } from './enlaces'
import { SelectorTema } from './tema'

const CLAVES_LOCALES = ['perfil', 'ocupaciones', 'prospectos', 'consentimiento']

function Item({ e, activo, alNavegar }: { e: Enlace; activo: boolean; alNavegar: () => void }) {
  return (
    <Link
      href={e.href}
      onClick={alNavegar}
      aria-current={activo ? 'page' : undefined}
      className={cx(
        'flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors',
        activo ? 'bg-tinta text-fondo' : 'text-tenue hover:bg-superficie-2 hover:text-tinta',
      )}
    >
      <e.Icono className="size-[18px] shrink-0" aria-hidden />
      {e.texto}
    </Link>
  )
}

function Contenido({ alNavegar }: { alNavegar: () => void }) {
  const ruta = usePathname()
  const { disponible, usuario, rol, cliente } = useSesion()
  const esEquipo = rol === 'super_admin' || rol === 'admin'

  async function salir() {
    await cliente?.auth.signOut()
    olvidarCasos()
    try {
      for (const c of CLAVES_LOCALES) localStorage.removeItem(`sc.${c}`)
    } catch {
      // Sin almacenamiento: nada que borrar.
    }
    window.location.replace('/')
  }

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
      <Link href="/" className="px-2 font-display text-xl font-semibold tracking-tight">
        {MARCA}
      </Link>
      <nav aria-label="Principal" className="flex-1 space-y-6">
        {GRUPOS.map((g) => (
          <div key={g.titulo}>
            <p className="etiqueta mb-2 px-3">{g.titulo}</p>
            <div className="space-y-1">
              {g.enlaces.map((e) => (
                <Item key={e.href} e={e} activo={ruta === e.href} alNavegar={alNavegar} />
              ))}
            </div>
          </div>
        ))}
        {esEquipo && (
          <div>
            <p className="etiqueta mb-2 px-3">Equipo</p>
            <div className="space-y-1">
              {ENLACES_EQUIPO.map((e) => (
                <Item key={e.href} e={e} activo={ruta.startsWith(e.href)} alNavegar={alNavegar} />
              ))}
            </div>
          </div>
        )}
      </nav>
      <div className="space-y-3 border-t border-borde pt-4">
        <SelectorTema />
        {disponible &&
          (usuario ? (
            <div className="space-y-1">
              <Link
                href="/cuenta"
                onClick={alNavegar}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm hover:bg-superficie-2"
              >
                <UserRound className="size-[18px] shrink-0 text-tenue" aria-hidden />
                <span className="min-w-0 flex-1 truncate">{usuario.correo}</span>
              </Link>
              <button
                type="button"
                onClick={salir}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-tenue hover:bg-superficie-2 hover:text-tinta"
              >
                <LogOut className="size-[18px] shrink-0" aria-hidden />
                Cerrar sesión
              </button>
            </div>
          ) : (
            <Link
              href="/ingresar"
              onClick={alNavegar}
              className="flex min-h-11 items-center justify-center rounded-xl bg-acento px-4 text-sm font-semibold text-acento-tinta hover:opacity-90"
            >
              Ingresar o crear cuenta
            </Link>
          ))}
      </div>
    </div>
  )
}

/** Barra lateral fija en pantallas grandes; en el celular se abre como un cajón desde un botón. */
export function BarraLateral() {
  const [abierta, setAbierta] = useState(false)
  const ruta = usePathname()

  // Al cambiar de página el cajón se cierra; con Escape también.
  // biome-ignore lint/correctness/useExhaustiveDependencies: cerrar cuando cambia la ruta
  useEffect(() => setAbierta(false), [ruta])
  useEffect(() => {
    if (!abierta) return
    const alTecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierta(false)
    window.addEventListener('keydown', alTecla)
    return () => window.removeEventListener('keydown', alTecla)
  }, [abierta])

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-borde bg-superficie lg:block">
        <Contenido alNavegar={() => undefined} />
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-borde bg-fondo/90 px-4 py-2 backdrop-blur lg:hidden">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight">
          {MARCA}
        </Link>
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={abierta}
          onClick={() => setAbierta(true)}
          className="flex size-11 items-center justify-center rounded-xl hover:bg-superficie-2"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </header>

      {abierta && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
        >
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setAbierta(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-superficie shadow-tarjeta">
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setAbierta(false)}
              className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-xl hover:bg-superficie-2"
            >
              <X className="size-5" aria-hidden />
            </button>
            <Contenido alNavegar={() => setAbierta(false)} />
          </div>
        </div>
      )}
    </>
  )
}
