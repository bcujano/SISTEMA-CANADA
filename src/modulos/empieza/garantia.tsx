'use client'

import { Check, X } from 'lucide-react'
import { useMemo } from 'react'
import { Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { FILTROS_INICIALES, filtrarEmpleadores } from '@/lib/empleadores-filtro'
import { evaluarGarantia, VENTANA_DIAS } from '@/lib/garantia'
import type { ArchivoEmpleadores } from '@/lib/ingesta/tipos'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { DIAGNOSTICO_INICIAL, leerPerfil } from '@/lib/perfil-diagnostico'
import { leerProspectos, type Prospecto } from '@/lib/prospectos'
import { useDatos } from '@/lib/usar-datos'
import { leerListaDeTextos } from '@/lib/validadores'

/** Avance de la persona contra las condiciones de la garantía de devolución. */
export function AvanceGarantia() {
  const [perfil] = useGuardadoCuenta('perfil', DIAGNOSTICO_INICIAL, leerPerfil)
  const [lista] = useGuardadoCuenta<Prospecto[]>('prospectos', [], leerProspectos)
  const [nocs] = useGuardadoCuenta<string[]>('ocupaciones', [], leerListaDeTextos)
  const carga = useDatos<ArchivoEmpleadores>('/datos/empleadores.json')
  const disponibles = useMemo(() => {
    if (carga.estado !== 'listo' || nocs.length === 0) return null
    return filtrarEmpleadores(carga.datos.empleadores, { ...FILTROS_INICIALES, nocs }).length
  }, [carga, nocs])
  const g = useMemo(
    () => evaluarGarantia(perfil, lista, new Date().toISOString().slice(0, 10), disponibles),
    [perfil, lista, disponibles],
  )

  return (
    <Tarjeta className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <Etiqueta>Tu garantía</Etiqueta>
        <p className="cifra text-sm text-tenue">
          {g.inicio
            ? `Día ${g.diaDeVentana} de ${VENTANA_DIAS}`
            : 'Empieza cuando muevas tu primer empleador'}
        </p>
      </div>
      <ul className="space-y-3">
        {g.condiciones.map((c) => (
          <li key={c.id} className="flex items-start gap-3">
            <span
              className={
                c.cumple
                  ? 'flex size-6 shrink-0 items-center justify-center rounded-full bg-ok-suave text-ok'
                  : 'flex size-6 shrink-0 items-center justify-center rounded-full bg-superficie-2 text-tenue'
              }
            >
              {c.cumple ? (
                <Check className="size-3.5" aria-label="Cumplida" />
              ) : (
                <X className="size-3.5" aria-label="Pendiente" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{c.titulo}</p>
              {c.meta > 1 && (
                <p className="cifra text-xs text-tenue">
                  {c.actual} de {c.meta}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-tenue">
        {g.cumpleTodo
          ? 'Cumples todas las condiciones. Si pasados los 14 días no ves resultados, puedes pedir la devolución desde Cuenta.'
          : 'La devolución se revisa solo si cumples todas las condiciones. Es trabajo real, no un trámite.'}
      </p>
    </Tarjeta>
  )
}
