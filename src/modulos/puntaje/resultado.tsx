'use client'

import { Ayuda } from '@/components/ui/ayuda'
import { Lecturas } from '@/components/ui/lecturas'
import { Aviso, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { dinero } from '@/lib/formato'
import type { Lectura } from '@/lib/lecturas'
import type { ResultadoFSW } from '@/lib/reglas/fsw'
import type { Mejora } from '@/lib/reglas/mejoras'
import type { Resultado as ResultadoCRS } from '@/lib/reglas/tipos'

type Props = {
  crs: ResultadoCRS
  fsw: ResultadoFSW
  fondos: { monto: number; moneda: string }
  mejoras: Mejora[]
  lecturas: Lectura[]
}

export function Resultado({ crs, fsw, fondos, mejoras, lecturas }: Props) {
  const fuente = crs.fuentes[0]
  return (
    <div className="space-y-4">
      <Tarjeta>
        <Etiqueta>
          Tu puntaje CRS hoy <Ayuda termino="crs" />
        </Etiqueta>
        <p className="cifra mt-2 font-display text-7xl font-semibold tracking-tight">{crs.total}</p>
        <p className="mt-1 text-sm text-tenue">de 1.200 posibles</p>
        <details className="mt-5 border-t border-borde pt-4">
          <summary className="cursor-pointer text-sm font-semibold">Ver la cuenta completa</summary>
          <table className="mt-3 w-full text-sm">
            <tbody className="divide-y divide-borde">
              {crs.lineas.map((l) => (
                <tr key={l.factor}>
                  <td className="py-2 pr-3">{l.factor}</td>
                  <td className="cifra py-2 text-right font-medium">{l.puntos}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {fuente && (
            <p className="mt-3 text-xs text-tenue">
              Tablas oficiales de IRCC, página del {fuente.fecha_pagina}, verificada el{' '}
              {fuente.verificado_en}.{' '}
              <a href={fuente.url} className="underline" target="_blank" rel="noreferrer">
                Ver fuente
              </a>
            </p>
          )}
        </details>
      </Tarjeta>

      <Lecturas lecturas={lecturas} />

      <Tarjeta>
        <Etiqueta>Tu escalera de puntos</Etiqueta>
        <p className="mt-1 text-sm text-tenue">
          Cada número sale de recalcular tu puntaje con las tablas oficiales.
        </p>
        <ul className="mt-4 space-y-3">
          {mejoras.map((m) => (
            <li key={m.id} className="flex items-start justify-between gap-4">
              <div className="text-sm">
                <p className="font-medium">{m.accion}</p>
                <p className="text-tenue">{m.explicacion}</p>
              </div>
              <span
                className={`cifra shrink-0 rounded-lg px-2 py-1 text-sm font-semibold ${
                  m.puntos > 0 ? 'bg-ok-suave text-ok' : 'bg-aviso-suave text-aviso'
                }`}
              >
                {m.puntos > 0 ? `+${m.puntos}` : m.puntos}
              </span>
            </li>
          ))}
        </ul>
      </Tarjeta>

      <Tarjeta>
        <Etiqueta>
          Federal Skilled Worker <Ayuda termino="fsw" />
        </Etiqueta>
        <p className="mt-2 font-display text-3xl font-semibold">
          <span className="cifra">{fsw.total}</span>
          <span className="text-base font-normal text-tenue"> de {fsw.aprobatorio} necesarios</span>
        </p>
        <div className="mt-3">
          {fsw.elegible ? (
            <Aviso tono="ok">Con estos datos cumples la grilla de FSW.</Aviso>
          ) : (
            <Aviso>
              {fsw.bloqueos.map((b) => (
                <span key={b} className="block">
                  {b}
                </span>
              ))}
            </Aviso>
          )}
        </div>
        <p className="mt-3 text-xs text-tenue">
          Estimación rápida: toma tu experiencia como continua y, si elegiste la ocupación de una
          oferta, la toma como válida. El diagnóstico completo lo confirma.
        </p>
      </Tarjeta>

      <Tarjeta>
        <Etiqueta>
          Fondos que tendrías que demostrar <Ayuda termino="fondos" />
        </Etiqueta>
        <p className="cifra mt-2 font-display text-3xl font-semibold">
          {dinero(fondos.monto, fondos.moneda)}
        </p>
        <p className="mt-1 text-xs text-tenue">
          Tabla oficial de IRCC actualizada el 7 de julio de 2025. No aplica a la Experiencia
          Canadiense (CEC).
        </p>
      </Tarjeta>
    </div>
  )
}
