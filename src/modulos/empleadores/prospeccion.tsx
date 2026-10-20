'use client'

import { useMemo, useState } from 'react'
import { Ayuda } from '@/components/ui/ayuda'
import { Aviso, Boton, cx, Tarjeta } from '@/components/ui/primitivos'
import {
  FILTROS_INICIALES,
  type Filtros,
  filtrarEmpleadores,
  opcionesDe,
} from '@/lib/empleadores-filtro'
import { fechaLarga, periodoEnEspanol } from '@/lib/formato'
import type { ArchivoEmpleadores } from '@/lib/ingesta/tipos'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import {
  actualizar,
  agregar,
  idEmpleador,
  leerProspectos,
  type Prospecto,
  quitar,
} from '@/lib/prospectos'
import { useDatos } from '@/lib/usar-datos'
import { leerListaDeTextos } from '@/lib/validadores'
import { EstadoCuenta } from '../cuenta/estado'
import { PanelFiltros } from './filtros'
import { Mensaje } from './mensaje'
import { MiLista } from './mi-lista'
import { TarjetaEmpleador } from './tarjeta'

const POR_PAGINA = 30
const hoy = () => new Date().toISOString().slice(0, 10)

/**
 * Prospección de empleadores: la lista oficial de quienes recibieron un LMIA positivo, con
 * filtros por ocupación, provincia y ciudad, y un seguimiento de a quién escribió la persona.
 * Los datos son de ESDC (open.canada.ca); el contacto no viene en el archivo oficial.
 */
export function Prospeccion() {
  const carga = useDatos<ArchivoEmpleadores>('/datos/empleadores.json')
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES)
  const [nocs, setNocs] = useGuardadoCuenta<string[]>('ocupaciones', [], leerListaDeTextos)
  const [lista, setLista, estadoLista] = useGuardadoCuenta<Prospecto[]>(
    'prospectos',
    [],
    leerProspectos,
  )
  const [pestana, setPestana] = useState<'buscar' | 'lista'>('buscar')
  const [visibles, setVisibles] = useState(POR_PAGINA)

  const datos = carga.estado === 'listo' ? carga.datos : null
  const efectivos = useMemo(() => ({ ...filtros, nocs }), [filtros, nocs])
  const resultados = useMemo(
    () => (datos ? filtrarEmpleadores(datos.empleadores, efectivos) : []),
    [datos, efectivos],
  )
  const ocupaciones = useMemo(
    () => Object.entries(datos?.nocs ?? {}).map(([noc, nombre]) => ({ noc, nombre })),
    [datos],
  )
  const provincias = useMemo(
    () => (datos ? opcionesDe(datos.empleadores, 'provincia') : []),
    [datos],
  )
  const corrientes = useMemo(
    () => (datos ? opcionesDe(datos.empleadores, 'corriente') : []),
    [datos],
  )
  const enLista = useMemo(() => new Set(lista.map((p) => p.id)), [lista])

  if (carga.estado === 'cargando') {
    return (
      <Tarjeta>
        <p className="text-sm text-tenue">Cargando la lista oficial de empleadores…</p>
      </Tarjeta>
    )
  }
  if (!datos) {
    return (
      <Aviso>No pudimos cargar la lista de empleadores. Recarga la página en unos minutos.</Aviso>
    )
  }

  const fuente = datos.fuentes[datos.fuentes.length - 1]
  const cambiar = (parcial: Partial<Filtros>) => {
    setFiltros((f) => ({ ...f, ...parcial }))
    setVisibles(POR_PAGINA)
  }
  const nombreOcupacion = nocs[0] ? (datos.nocs[nocs[0]] ?? '') : ''

  return (
    <div className="space-y-6">
      <EstadoCuenta estado={estadoLista} />
      <div role="tablist" aria-label="Empleadores" className="flex gap-2">
        {(
          [
            ['buscar', 'Buscar empleadores'],
            ['lista', `Mi lista (${lista.length})`],
          ] as const
        ).map(([id, texto]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={pestana === id}
            onClick={() => setPestana(id)}
            className={cx(
              'min-h-11 rounded-xl px-4 text-sm font-semibold',
              pestana === id ? 'bg-tinta text-fondo' : 'border border-borde bg-superficie',
            )}
          >
            {texto}
          </button>
        ))}
      </div>

      {pestana === 'lista' ? (
        <div className="space-y-4">
          <MiLista
            lista={lista}
            cambiar={(id, c) => setLista((l) => actualizar(l, id, c, hoy()))}
            quitar={(id) => setLista((l) => quitar(l, id))}
          />
          <Mensaje ocupacion={nombreOcupacion} />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start">
          <PanelFiltros
            filtros={efectivos}
            cambiar={(p) => {
              const { nocs: nuevas, ...resto } = p
              if (nuevas) setNocs(nuevas)
              cambiar(resto)
            }}
            ocupaciones={ocupaciones}
            provincias={provincias}
            corrientes={corrientes}
          />
          <div className="space-y-4">
            <Tarjeta>
              <p className="text-sm">
                <span className="cifra font-display text-2xl font-semibold">
                  {resultados.length.toLocaleString('es').replace(/,/g, '.')}
                </span>{' '}
                empleadores con <strong>LMIA</strong> positivo <Ayuda termino="lmia" /> que
                coinciden.
              </p>
              <p className="mt-2 text-xs text-tenue">
                Fuente: ESDC, datos abiertos de Canadá
                {fuente
                  ? `, ${datos.fuentes.length} trimestres hasta ${periodoEnEspanol(fuente.periodo)}`
                  : ''}
                . Leído el {fuente ? fechaLarga(fuente.leido_en) : ''}. Estar en la lista no
                significa que hoy busquen gente: es la señal de que ya contrataron del extranjero.
              </p>
            </Tarjeta>
            <Mensaje ocupacion={nombreOcupacion} />
            {resultados.length === 0 && (
              <Aviso>
                Ningún empleador coincide. Quita un filtro: por ejemplo, la ciudad o los trimestres.
              </Aviso>
            )}
            {resultados.slice(0, visibles).map(({ empleador, puestosRelevantes }) => (
              <TarjetaEmpleador
                key={idEmpleador(empleador)}
                empleador={empleador}
                nocs={datos.nocs}
                elegidas={nocs}
                puestosRelevantes={puestosRelevantes}
                enLista={enLista.has(idEmpleador(empleador))}
                onAgregar={() => setLista((l) => agregar(l, empleador, hoy()))}
              />
            ))}
            {resultados.length > visibles && (
              <Boton variante="secundario" onClick={() => setVisibles((v) => v + POR_PAGINA)}>
                Ver más empleadores
              </Boton>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
