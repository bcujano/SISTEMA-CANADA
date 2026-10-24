'use client'

import { useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { nuevoPuesto, type Puesto, type Trayectoria } from '@/lib/curriculo/trayectoria'

type Props = {
  t: Trayectoria
  cambiar: (f: (t: Trayectoria) => Trayectoria) => void
  /** Pide al servidor que pase un currículo pegado a puestos; devuelve el error si falla. */
  extraer: (texto: string) => Promise<string | null>
}

const CAMPOS: { k: keyof Puesto; t: string; ayuda?: string; largo?: boolean }[] = [
  { k: 'cargo', t: 'Cargo' },
  { k: 'empresa', t: 'Empresa' },
  { k: 'lugar', t: 'Ciudad y país' },
  { k: 'desde', t: 'Desde (mes)' },
  { k: 'hasta', t: 'Hasta (vacío si sigues)' },
  {
    k: 'funciones',
    t: 'Qué hacías',
    ayuda:
      'Tus funciones reales, con tus palabras. Entre más detalle, más perfiles se pueden armar.',
    largo: true,
  },
  {
    k: 'logros',
    t: 'Qué lograste',
    ayuda: 'Resultados con cifras reales: proyectos, montos, equipos, plazos.',
    largo: true,
  },
]

/** «Mi trayectoria»: los puestos reales, única fuente de todos los currículos. */
export function EditorTrayectoria({ t, cambiar, extraer }: Props) {
  const [pegado, setPegado] = useState('')
  const [abrirPegar, setAbrirPegar] = useState(false)
  const [extrayendo, setExtrayendo] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cambiarPuesto = (id: string, k: keyof Puesto, v: string) =>
    cambiar((x) => ({
      ...x,
      puestos: x.puestos.map((p) => (p.id === id ? { ...p, [k]: v } : p)),
    }))

  async function pasar() {
    setExtrayendo(true)
    setError(await extraer(pegado))
    setExtrayendo(false)
  }

  return (
    <Tarjeta className="space-y-5 print:hidden">
      <div>
        <h2 className="font-display text-2xl font-semibold">Mi trayectoria</h2>
        <p className="mt-1 text-sm text-tenue">
          Tus puestos reales. Todos tus currículos salen de aquí: los cargos, empresas y fechas
          nunca cambian entre versiones; solo cambia qué se destaca.
        </p>
      </div>

      {!abrirPegar ? (
        <Boton variante="secundario" onClick={() => setAbrirPegar(true)}>
          Pegar mi currículo actual para llenarlo más rápido
        </Boton>
      ) : (
        <div className="space-y-2 rounded-xl bg-superficie-2 p-4">
          <label className="block text-sm font-semibold" htmlFor="cv-pegado">
            Pega el texto de tu currículo (sin tus datos de contacto)
          </label>
          <textarea
            id="cv-pegado"
            className={`${claseCampo} min-h-40 py-2`}
            maxLength={12000}
            value={pegado}
            onChange={(e) => setPegado(e.target.value)}
          />
          <p className="text-xs text-tenue">
            Se separan tus puestos sin agregar nada; revisa y completa lo que falte. Reemplaza lo
            que ya escribiste abajo.
          </p>
          <div className="flex gap-2">
            <Boton onClick={pasar} disabled={extrayendo || pegado.trim().length < 80}>
              {extrayendo ? 'Leyendo…' : 'Separar en puestos'}
            </Boton>
            <Boton variante="secundario" onClick={() => setAbrirPegar(false)}>
              Cerrar
            </Boton>
          </div>
          {error && <Aviso>{error}</Aviso>}
        </div>
      )}

      {t.puestos.map((p, i) => (
        <fieldset key={p.id} className="space-y-3 rounded-xl border border-borde p-4">
          <legend className="px-1 text-sm font-semibold">
            Puesto {i + 1}
            {p.cargo ? ` · ${p.cargo}` : ''}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {CAMPOS.map((c) => (
              <label
                key={c.k}
                htmlFor={`${p.id}-${c.k}`}
                className={`block space-y-1 ${c.largo ? 'sm:col-span-2' : ''}`}
              >
                <span className="text-sm font-medium">{c.t}</span>
                {c.ayuda && <span className="block text-xs text-tenue">{c.ayuda}</span>}
                {c.largo ? (
                  <textarea
                    id={`${p.id}-${c.k}`}
                    className={`${claseCampo} min-h-24 py-2`}
                    maxLength={c.k === 'funciones' ? 4000 : 3000}
                    value={p[c.k]}
                    onChange={(e) => cambiarPuesto(p.id, c.k, e.target.value)}
                  />
                ) : (
                  <input
                    id={`${p.id}-${c.k}`}
                    className={claseCampo}
                    type={c.k === 'desde' || c.k === 'hasta' ? 'month' : 'text'}
                    maxLength={120}
                    value={p[c.k]}
                    onChange={(e) => cambiarPuesto(p.id, c.k, e.target.value)}
                  />
                )}
              </label>
            ))}
          </div>
          <button
            type="button"
            className="text-sm text-tenue underline"
            onClick={() =>
              cambiar((x) => ({ ...x, puestos: x.puestos.filter((q) => q.id !== p.id) }))
            }
          >
            Quitar este puesto
          </button>
        </fieldset>
      ))}
      {t.puestos.length < 15 && (
        <Boton
          variante="secundario"
          onClick={() => cambiar((x) => ({ ...x, puestos: [...x.puestos, nuevoPuesto()] }))}
        >
          Agregar un puesto
        </Boton>
      )}

      {(
        [
          ['formacion', 'Formación', 'Títulos, institución y año; cursos y certificaciones.'],
          ['habilidades', 'Habilidades y herramientas', 'Separadas por comas.'],
          ['idiomas', 'Idiomas', 'Y tu nivel o examen (IELTS, CELPIP, TEF…).'],
        ] as const
      ).map(([k, titulo, ayuda]) => (
        <label key={k} className="block space-y-1">
          <span className="text-sm font-semibold">{titulo}</span>
          <span className="block text-xs text-tenue">{ayuda}</span>
          <textarea
            className={`${claseCampo} min-h-16 py-2`}
            maxLength={k === 'idiomas' ? 500 : 3000}
            value={t[k]}
            onChange={(e) => cambiar((x) => ({ ...x, [k]: e.target.value }))}
          />
        </label>
      ))}
    </Tarjeta>
  )
}
