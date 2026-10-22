'use client'

import { Search } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { MARCA } from '@/lib/marca'
import { Arce } from './arce'

const TEMAS = [
  { id: 'neutro', nombre: 'Neutro', color: '#171717' },
  { id: 'arce', nombre: 'Rojo arce', color: '#d52b1e' },
  { id: 'lago', nombre: 'Azul lago', color: '#2563eb' },
  { id: 'bosque', nombre: 'Verde bosque', color: '#15803d' },
]

type Orden = { t: string; grupo: string; ir: string }
const ORDENES: Orden[] = [
  { t: 'Calcular mi puntaje', grupo: 'Ir a', ir: '/puntaje' },
  { t: 'Crear mi cuenta', grupo: 'Ir a', ir: '/ingresar' },
  { t: 'Ingresar', grupo: 'Ir a', ir: '/ingresar' },
  { t: 'Los tres pasos', grupo: 'En esta página', ir: '#pasos' },
  { t: 'Rondas de Express Entry', grupo: 'En esta página', ir: '#datos' },
  { t: 'Planes', grupo: 'En esta página', ir: '#planes' },
  { t: 'Garantía', grupo: 'En esta página', ir: '#garantia' },
  { t: 'Preguntas frecuentes', grupo: 'En esta página', ir: '#preguntas' },
  ...TEMAS.map((x) => ({ t: `Tema ${x.nombre}`, grupo: 'Apariencia', ir: `tema:${x.id}` })),
]

/** Cabecera pegajosa: progreso de lectura, selector de tema y comando ⌘K que sí abre. */
export function Cabecera() {
  const router = useRouter()
  const [tema, setTema] = useState('neutro')
  const [abierto, setAbierto] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const entrada = useRef<HTMLInputElement>(null)

  const lista = ORDENES.filter((o) => o.t.toLowerCase().includes(q.trim().toLowerCase()))

  function aplicarTema(id: string) {
    setTema(id)
    document.querySelector<HTMLElement>('.shadcn')?.setAttribute('data-paleta', id)
  }

  function ejecutar(o: Orden) {
    setAbierto(false)
    setQ('')
    if (o.ir.startsWith('tema:')) return aplicarTema(o.ir.slice(5))
    if (o.ir.startsWith('#'))
      return document.querySelector(o.ir)?.scrollIntoView({ behavior: 'smooth' })
    router.push(o.ir)
  }

  useEffect(() => {
    const raiz = document.querySelector<HTMLElement>('.shadcn')
    if (!raiz) return
    const alTeclado = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setAbierto((a) => !a)
      } else if (e.key === 'Escape') setAbierto(false)
    }
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const total = document.documentElement.scrollHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, window.scrollY / total) : 0
      raiz.style.setProperty('--p', p.toFixed(4))
      raiz.classList.toggle('bajo', window.scrollY > 8)
    }
    const alScroll = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    // Cursor con brillo: las tarjetas con .glow reciben la posición del puntero.
    const alPuntero = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.glow')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    medir()
    window.addEventListener('keydown', alTeclado)
    window.addEventListener('scroll', alScroll, { passive: true })
    raiz.addEventListener('pointermove', alPuntero)
    return () => {
      window.removeEventListener('keydown', alTeclado)
      window.removeEventListener('scroll', alScroll)
      raiz.removeEventListener('pointermove', alPuntero)
    }
  }, [])

  useEffect(() => {
    if (abierto) entrada.current?.focus()
    setSel(0)
  }, [abierto])

  return (
    <>
      <header className="cab">
        <div className="ancho cab-fila">
          <Link href="/" className="logo">
            <Arce className="arce-sm" /> {MARCA}
          </Link>
          <nav aria-label="Principal" className="cab-nav">
            <a href="#pasos" className="oculta-m">
              Cómo funciona
            </a>
            <a href="#datos" className="oculta-m">
              Datos
            </a>
            <a href="#planes" className="oculta-m">
              Planes
            </a>
            <Link href="/ingresar" className="oculta-m">
              Ingresar
            </Link>
            <button type="button" className="busca" onClick={() => setAbierto(true)}>
              <Search size={14} aria-hidden />
              <span>Buscar…</span>
              <kbd>⌘K</kbd>
            </button>
            <div className="temas">
              {TEMAS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={tema === x.id}
                  aria-label={x.nombre}
                  title={x.nombre}
                  className="punto"
                  style={{ background: x.color }}
                  onClick={() => aplicarTema(x.id)}
                />
              ))}
            </div>
          </nav>
        </div>
        <i className="progreso-lectura" aria-hidden />
      </header>

      {abierto && (
        <div className="cmd-fondo">
          <button
            type="button"
            className="cmd-cierra"
            tabIndex={-1}
            aria-label="Cerrar"
            onClick={() => setAbierto(false)}
          />
          <div className="cmd" role="dialog" aria-modal="true" aria-label="Comandos">
            <div className="cmd-in">
              <Search size={16} aria-hidden />
              <input
                ref={entrada}
                value={q}
                placeholder="Escribe un comando o busca…"
                aria-label="Buscar comando"
                onChange={(e) => {
                  setQ(e.target.value)
                  setSel(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') setSel((s) => Math.min(lista.length - 1, s + 1))
                  if (e.key === 'ArrowUp') setSel((s) => Math.max(0, s - 1))
                  if (e.key === 'Enter' && lista[sel]) ejecutar(lista[sel])
                }}
              />
              <kbd>Esc</kbd>
            </div>
            <ul className="cmd-lista">
              {lista.length === 0 && <li className="cmd-vacio">Sin resultados.</li>}
              {lista.map((o, i) => (
                <li key={o.t}>
                  {(i === 0 || lista[i - 1]?.grupo !== o.grupo) && <p className="cap">{o.grupo}</p>}
                  <button
                    type="button"
                    className={i === sel ? 'on' : ''}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => ejecutar(o)}
                  >
                    {o.t}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}
