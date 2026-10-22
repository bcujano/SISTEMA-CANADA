import type { CSSProperties } from 'react'
import type { ConfigLanding } from '../sistema/tipos'
import { Particulas } from './particulas'

type Generico = Extract<ConfigLanding, { tipo: 'generico' }>

const v = (o: Record<string, string>) => o as CSSProperties

/** Hoja de arce de un solo color (el del tema): el toque de Canadá que lleva toda página de inicio. */
export function HojaArce({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        fill="currentColor"
        d="M50 4 L58 22 L72 16 L68 36 L88 30 L80 48 L96 54 L74 70 L78 80 L56 76 L56 96 L44 96 L44 76 L22 80 L26 70 L4 54 L20 48 L12 30 L32 36 L28 16 L42 22 Z"
      />
    </svg>
  )
}

function Chispa({ estilo }: { estilo: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className="chispa" style={estilo} aria-hidden>
      <path d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z" fill="currentColor" />
    </svg>
  )
}

/** El rasgo decorativo del encabezado según el diseño, más una hoja de arce que flota en la esquina. */
export function Motivo({ cfg }: { cfg: Generico }) {
  return (
    <>
      {cfg.motivo === 'particulas' && <Particulas />}
      {cfg.motivo === 'puntos' && <div className="motivo motivo-puntos" aria-hidden />}
      {cfg.motivo === 'cuadricula' && <div className="motivo motivo-cuadricula" aria-hidden />}
      {cfg.motivo === 'chispas' && (
        <div className="motivo" aria-hidden>
          <Chispa estilo={v({ left: '8%', top: '22%', width: '40px' })} />
          <Chispa estilo={v({ right: '12%', top: '55%', width: '28px' })} />
          <Chispa estilo={v({ left: '46%', top: '12%', width: '20px' })} />
          <Chispa estilo={v({ right: '34%', bottom: '14%', width: '34px' })} />
        </div>
      )}
      <HojaArce
        className="hoja"
        style={v({ right: '6%', top: '14%', width: 'clamp(44px, 7vw, 96px)' })}
      />
      <HojaArce
        className="hoja"
        style={v({ right: '3%', bottom: '8%', width: 'clamp(26px, 3.5vw, 48px)', opacity: '0.6' })}
      />
    </>
  )
}
