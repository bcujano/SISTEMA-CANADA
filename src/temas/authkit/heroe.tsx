'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'
import { MARCA } from '@/lib/marca'
import { Arce } from './arce'
import { Brujula, Montanas } from './dibujos'

type Tarjeta = { clase: string; titulo: string; campos: [string, string][]; ayuda: string }

const TARJETAS: Tarjeta[] = [
  {
    clase: 'izq',
    titulo: 'Tu historia',
    ayuda: 'Cuéntanos quién eres.',
    campos: [
      ['País', 'Dónde vives hoy'],
      ['Ocupación', 'A qué te dedicas'],
    ],
  },
  {
    clase: 'cen',
    titulo: 'Tu puntaje',
    ayuda: 'Con la cuenta oficial completa.',
    campos: [
      ['Idioma', 'Inglés o francés'],
      ['Estudios', 'Tu mayor título'],
      ['Experiencia', 'Años trabajados'],
    ],
  },
  {
    clase: 'der',
    titulo: 'Tu estrategia',
    ayuda: 'Qué hacer primero.',
    campos: [
      ['Meta', 'Residir o estudiar'],
      ['Provincia', 'Donde te gustaría'],
    ],
  },
]

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <span aria-hidden />
      {children}
      <span aria-hidden />
    </p>
  )
}

function mover(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--cx', `${e.clientX - r.left}px`)
  el.style.setProperty('--cy', `${e.clientY - r.top}px`)
  el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
  el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
}

function salir(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--px', '0')
  e.currentTarget.style.setProperty('--py', '0')
}

export function Heroe() {
  return (
    <header className="heroe" onPointerMove={mover} onPointerLeave={salir}>
      <div className="plano" aria-hidden />
      <div className="plano plano-vivo" aria-hidden />
      <div className="halo" aria-hidden />
      <Brujula className="brujula" />
      <Arce className="arce-fl" />
      <Eyebrow>De cero hasta aterrizar en Canadá</Eyebrow>
      <h1 className="wordmark" aria-label={MARCA}>
        {MARCA.split('').map((c, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: letras fijas de un título
            key={i}
            aria-hidden
            className="letra"
            style={{ '--i': i } as CSSProperties}
          >
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </h1>
      <p className="h-sub">Tu camino a Canadá, con las reglas oficiales y sin inventos.</p>
      <div className="botones">
        <Link href="/ingresar" className="btn btn-solido" data-evento="clic_cta:authkit_hero">
          Crear mi cuenta
        </Link>
        <Link href="/puntaje" className="btn btn-fantasma">
          Calcula tu puntaje gratis
        </Link>
      </div>
      <div className="abanico">
        {TARJETAS.map((t) => (
          <form key={t.titulo} className={`cristal tarj ${t.clase}`} action="/ingresar">
            <h2 className="g-t">{t.titulo}</h2>
            <p className="ayuda">{t.ayuda}</p>
            {t.campos.map(([e, p]) => (
              <label key={e} className="campo">
                <span>{e}</span>
                <input type="text" name={e} placeholder={p} tabIndex={t.clase === 'cen' ? 0 : -1} />
              </label>
            ))}
            <Link href="/ingresar" className="btn btn-acento">
              Continuar
            </Link>
          </form>
        ))}
      </div>
      <Montanas className="montanas" />
    </header>
  )
}
