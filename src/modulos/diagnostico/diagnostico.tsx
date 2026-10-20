'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { Ayuda } from '@/components/ui/ayuda'
import { Lecturas } from '@/components/ui/lecturas'
import { Aviso, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { lecturasCaminos } from '@/lib/lecturas-caminos'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import {
  type FormularioDiagnostico as Datos,
  DIAGNOSTICO_INICIAL,
  diagnosticar,
  leerPerfil,
} from '@/lib/perfil-diagnostico'
import { aPerfilCRS, faltantes } from '@/lib/perfil-formulario'
import { calcularCRS } from '@/lib/reglas/crs'
import { EstadoCuenta } from '../cuenta/estado'
import { Formulario } from '../puntaje/formulario'
import { Camino } from './camino'
import { Preguntas } from './preguntas'

/**
 * Diagnóstico completo en el navegador: el motor evalúa cada vía con los requisitos oficiales y
 * arma el mapa. Nada de lo que la persona escribe sale de su dispositivo.
 */
export function Diagnostico() {
  const [datos, setDatos, estado] = useGuardadoCuenta<Datos>(
    'perfil',
    DIAGNOSTICO_INICIAL,
    leerPerfil,
  )
  const cambiar = (parcial: Partial<Datos>) => setDatos((d) => ({ ...d, ...parcial }))

  const pendientes = faltantes(datos)
  const resultado = useMemo(() => {
    if (pendientes.length > 0) return null
    const { caminos, fsw } = diagnosticar(datos)
    return {
      caminos,
      fsw,
      crs: calcularCRS(aPerfilCRS(datos)).total,
      lecturas: lecturasCaminos(caminos),
    }
  }, [datos, pendientes.length])

  const cuenta = (estado: string) =>
    resultado?.caminos.filter((c) => c.estado === estado).length ?? 0

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-start">
      <div className="space-y-4">
        <EstadoCuenta estado={estado} />
        <Formulario datos={datos} cambiar={cambiar} />
        <Preguntas datos={datos} cambiar={cambiar} />
      </div>

      <div id="caminos" className="scroll-mt-6 space-y-4">
        {resultado ? (
          <>
            <Tarjeta>
              <Etiqueta>Tu mapa de caminos</Etiqueta>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
                {[
                  { n: cuenta('cumples'), t: 'cumples' },
                  { n: cuenta('falta_dato'), t: 'falta un dato' },
                  { n: cuenta('te_falta'), t: 'con pasos' },
                ].map((x) => (
                  <div key={x.t} className="rounded-xl bg-superficie-2 px-2 py-3">
                    <dd className="cifra font-display text-3xl font-semibold">{x.n}</dd>
                    <dt className="text-xs text-tenue">{x.t}</dt>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-tenue">
                Puntaje CRS hoy:{' '}
                <span className="cifra font-semibold text-tinta">{resultado.crs}</span>
                <Ayuda termino="crs" /> · grilla FSW:{' '}
                <span className="cifra font-semibold text-tinta">{resultado.fsw.total}</span> de 67.{' '}
                <Link href="/puntaje" className="underline underline-offset-2">
                  Ver la cuenta
                </Link>
              </p>
            </Tarjeta>
            <Lecturas lecturas={resultado.lecturas} />
            <Tarjeta className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-xs text-sm">
                <strong>¿Quieres ir más allá del mapa?</strong> Cuenta tu historia y arma una
                estrategia con todas las puertas, también las poco comunes.
              </p>
              <Link href="/estrategia" className="text-sm font-semibold text-acento underline">
                Armar mi estrategia
              </Link>
            </Tarjeta>
            <div className="space-y-4">
              {resultado.caminos.map((c, i) => (
                <Camino key={c.id} camino={c} abierto={i < 2 && c.estado !== 'cerrado'} />
              ))}
            </div>
            <p className="text-xs text-tenue">
              Esto es información sobre los requisitos públicos de cada programa, no asesoría
              migratoria. Para decidir, consulta a un consultor licenciado (RCIC) o a un abogado.
            </p>
          </>
        ) : (
          <Tarjeta>
            <p className="font-display text-xl font-semibold">Tus caminos aparecen aquí</p>
            <p className="mt-2 text-sm text-tenue">Para armar tu mapa nos falta:</p>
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
              Sin prueba de idioma ni título también hay caminos: completa lo que sepas y te
              mostramos qué paso dar primero.
            </p>
          </Tarjeta>
        )}
      </div>

      {resultado && (
        <a
          href="#caminos"
          className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-2xl bg-tinta px-5 py-3 text-fondo shadow-tarjeta lg:hidden"
        >
          <span className="text-sm">
            {cuenta('cumples') > 0 ? 'Vías que ya cumples' : 'Caminos con pasos claros'}
          </span>
          <span className="flex items-baseline gap-3">
            <span className="cifra font-display text-2xl font-semibold">
              {cuenta('cumples') || cuenta('te_falta') + cuenta('falta_dato')}
            </span>
            <span className="text-xs underline underline-offset-2">Ver mapa</span>
          </span>
        </a>
      )}
    </div>
  )
}
