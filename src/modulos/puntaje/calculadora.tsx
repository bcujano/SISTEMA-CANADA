'use client'

import { useMemo } from 'react'
import { Aviso, Tarjeta } from '@/components/ui/primitivos'
import { lecturasPuntaje } from '@/lib/lecturas-puntaje'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import {
  type FormularioDiagnostico as Datos,
  DIAGNOSTICO_INICIAL,
  leerPerfil,
} from '@/lib/perfil-diagnostico'
import { aPerfilCRS, aPerfilFSW, faltantes } from '@/lib/perfil-formulario'
import { calcularCRS } from '@/lib/reglas/crs'
import { calcularFSW, fondosRequeridos } from '@/lib/reglas/fsw'
import { planDeMejora } from '@/lib/reglas/mejoras'
import type { Ronda } from '@/lib/rondas'
import { EstadoCuenta } from '../cuenta/estado'
import { Formulario } from './formulario'
import { Resultado } from './resultado'

/**
 * La calculadora corre entera en el navegador: el motor es puro, así nada de lo que la persona
 * escribe sale de su dispositivo hasta que decida crear su cuenta.
 */
export function Calculadora({ rondas }: { rondas: Ronda[] }) {
  const [datos, setDatos, estado] = useGuardadoCuenta<Datos>(
    'perfil',
    DIAGNOSTICO_INICIAL,
    leerPerfil,
  )
  const cambiar = (parcial: Partial<Datos>) => setDatos((d) => ({ ...d, ...parcial }))

  const pendientes = faltantes(datos)
  const calculo = useMemo(() => {
    if (pendientes.length > 0) return null
    const perfil = aPerfilCRS(datos)
    const crs = calcularCRS(perfil)
    const mejoras = planDeMejora(perfil)
    const miembros = 1 + (datos.con_pareja ? 1 : 0)
    return {
      crs,
      fsw: calcularFSW(aPerfilFSW(datos)),
      fondos: fondosRequeridos(miembros),
      mejoras,
      lecturas: lecturasPuntaje(crs.total, rondas, mejoras),
    }
  }, [datos, pendientes.length, rondas])

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-start">
      <div className="space-y-3">
        <EstadoCuenta estado={estado} />
        <Formulario datos={datos} cambiar={cambiar} />
      </div>
      <div id="resultado" className="scroll-mt-6 lg:sticky lg:top-6">
        {calculo ? (
          <Resultado {...calculo} />
        ) : (
          <Tarjeta>
            <p className="font-display text-xl font-semibold">Tu puntaje aparece aquí</p>
            <p className="mt-2 text-sm text-tenue">Para calcularlo nos falta:</p>
            <div className="mt-3">
              <Aviso>
                {pendientes.map((p) => (
                  <span key={p} className="block">
                    {p}
                  </span>
                ))}
              </Aviso>
            </div>
            <p className="mt-4 text-xs text-tenue">
              ¿Aún no tienes prueba de idioma? Elige «Todavía no tengo prueba»: igual verás tu
              puntaje y cuánto sube con cada nivel.
            </p>
          </Tarjeta>
        )}
      </div>
      {calculo && (
        // En el celular el resultado queda debajo del formulario: esta barra muestra el puntaje en vivo.
        <a
          href="#resultado"
          className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-2xl bg-tinta px-5 py-3 text-fondo shadow-tarjeta lg:hidden"
        >
          <span className="text-sm">Tu puntaje CRS</span>
          <span className="flex items-baseline gap-3">
            <span className="cifra font-display text-2xl font-semibold">{calculo.crs.total}</span>
            <span className="text-xs underline underline-offset-2">Ver detalle</span>
          </span>
        </a>
      )}
    </div>
  )
}
