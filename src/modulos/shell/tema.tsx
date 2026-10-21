'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cx } from '@/components/ui/primitivos'
import { atributoDeTema, CLAVE_TEMA, esTema, type Tema } from '@/lib/tema'

const OPCIONES: { tema: Tema; texto: string; Icono: typeof Sun }[] = [
  { tema: 'claro', texto: 'Claro', Icono: Sun },
  { tema: 'sistema', texto: 'Automático', Icono: Monitor },
  { tema: 'oscuro', texto: 'Oscuro', Icono: Moon },
]

/** Elige entre tema claro, oscuro o el del dispositivo, y lo recuerda. */
export function SelectorTema() {
  const [tema, setTema] = useState<Tema>('sistema')

  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_TEMA)
      if (esTema(guardado)) setTema(guardado)
    } catch {
      // Sin almacenamiento: queda el tema del dispositivo.
    }
  }, [])

  function elegir(nuevo: Tema) {
    setTema(nuevo)
    const atributo = atributoDeTema(nuevo)
    if (atributo) document.documentElement.setAttribute('data-theme', atributo)
    else document.documentElement.removeAttribute('data-theme')
    try {
      localStorage.setItem(CLAVE_TEMA, nuevo)
    } catch {
      // Ver arriba.
    }
  }

  return (
    <fieldset className="selector-modo flex rounded-xl border border-borde bg-superficie-2 p-1">
      <legend className="sr-only">Tema de color</legend>
      {OPCIONES.map(({ tema: t, texto, Icono }) => (
        <button
          key={t}
          type="button"
          aria-pressed={tema === t}
          aria-label={texto}
          title={texto}
          onClick={() => elegir(t)}
          className={cx(
            'flex min-h-9 flex-1 items-center justify-center rounded-lg transition-colors',
            tema === t ? 'bg-superficie text-tinta shadow-tarjeta' : 'text-tenue hover:text-tinta',
          )}
        >
          <Icono className="size-4" aria-hidden />
        </button>
      ))}
    </fieldset>
  )
}
