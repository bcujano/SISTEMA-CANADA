'use client'

import { useMemo } from 'react'
import { Tarjeta } from '@/components/ui/primitivos'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { leerPerfil } from '@/lib/perfil-diagnostico'
import { escalera, puertas } from '@/lib/vias'
import { leerSenales, SENALES_INICIALES, type Senales } from '@/lib/vias/senales'
import { EstadoCuenta } from '../cuenta/estado'
import { ListaPuertas } from './lista'
import { PreguntasPuertas } from './preguntas'

const leerPerfilGuardado = (v: unknown) => leerPerfil(v)

/** Todas las vías conocidas leídas contra el caso: nadie se queda sin ver qué puede hacer. */
export function Puertas() {
  const [s, setS, estado] = useGuardadoCuenta<Senales>('senales', SENALES_INICIALES, leerSenales)
  const [perfil] = useGuardadoCuenta('perfil', null, leerPerfilGuardado)
  const edad = perfil ? Number.parseInt(String(perfil.edad), 10) : Number.NaN
  const lista = useMemo(
    () => puertas({ ...s, edad: Number.isFinite(edad) ? edad : null }),
    [s, edad],
  )
  const pasos = useMemo(() => escalera(lista), [lista])
  const abiertas = lista.filter(
    (p) => p.lectura.nivel === 'aplica' || p.lectura.nivel === 'posible',
  ).length

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <EstadoCuenta estado={estado} />
      </div>
      <PreguntasPuertas s={s} cambiar={setS} />

      <Tarjeta className="space-y-3">
        <p className="font-display text-2xl font-semibold">
          {abiertas > 0
            ? `Tienes ${abiertas} puertas para trabajar.`
            : 'Hoy ninguna puerta se abre sola, pero hay una escalera.'}
        </p>
        {pasos.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold">Los cambios que más puertas abren:</p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              {pasos.map((p) => (
                <li key={p.cambio}>
                  {p.cambio} <span className="text-tenue">(abre: {p.vias.join(', ')})</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        <p className="text-xs text-tenue">
          Es información, no asesoría legal. Las reglas cambian: cada vía dice de dónde sale y
          cuándo se revisó. Para decidir y presentar, consulta a un consultor regulado (RCIC) o a un
          abogado.
        </p>
      </Tarjeta>

      <ListaPuertas lista={lista} nivel="aplica" />
      <ListaPuertas lista={lista} nivel="posible" />
      <ListaPuertas lista={lista} nivel="falta_dato" />
      <ListaPuertas lista={lista} nivel="no_hoy" />
    </div>
  )
}
