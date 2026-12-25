'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import type { Estrategia as TipoEstrategia } from '@/lib/estrategia/esquema'
import {
  HISTORIA_INICIAL,
  HISTORIA_MINIMA,
  type Historia,
  historiaComoTexto,
  leerHistoria,
  SECCIONES_HISTORIA,
} from '@/lib/estrategia/historia'
import { estrategiaAMarkdown } from '@/lib/estrategia/markdown'
import { fechaLarga } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import { registrar } from '@/lib/medicion/registrar'
import { guardarClave, obtenerCaso } from '@/lib/nube/caso'
import { useSesion } from '@/lib/nube/sesion'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { leerListaDeTextos } from '@/lib/validadores'
import { EstadoCuenta } from '../cuenta/estado'
import { EVENTO_ESTRATEGIA } from '../empieza/usar-progreso'
import { AvisoRuta } from '../plan/solo-ruta'
import { usePlan } from '../plan/usar-plan'
import { Plan } from './plan'

type Version = { id: string; creado_en: string; resultado: TipoEstrategia }

/** Las versiones anteriores a esta fecha se calcularon con las reglas de puntaje viejas. */
const REGLAS_PUNTAJE_DESDE = '2026-12-25'

const leerBooleano = (v: unknown) => (typeof v === 'boolean' ? v : null)
const leerMarcas = (v: unknown) =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, boolean>) : null

export function Estrategia() {
  const { cliente, usuario, cargando } = useSesion()
  const [historia, setHistoria, estado] = useGuardadoCuenta<Historia>(
    'historia',
    HISTORIA_INICIAL,
    leerHistoria,
  )
  const [acepto, setAcepto] = useGuardadoCuenta('consentimiento_asistente', false, leerBooleano)
  const [hechas, setHechas] = useGuardadoCuenta<Record<string, boolean>>('tablero', {}, leerMarcas)
  const [ocupaciones, setOcupaciones] = useGuardadoCuenta<string[]>(
    'ocupaciones',
    [],
    leerListaDeTextos,
  )
  const router = useRouter()
  const plan = usePlan()
  const [versiones, setVersiones] = useState<Version[]>([])
  const [elegida, setElegida] = useState(0)
  const [generando, setGenerando] = useState(false)
  const [segundos, setSegundos] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const cargar = useCallback(async () => {
    if (!cliente || !usuario) return
    const { data } = await cliente
      .from('estrategias')
      .select('id, creado_en, resultado')
      .order('creado_en', { ascending: false })
      .limit(10)
    setVersiones((data ?? []) as Version[])
    setElegida(0)
  }, [cliente, usuario])

  useEffect(() => {
    cargar()
  }, [cargar])

  useEffect(() => {
    if (!generando) return setSegundos(0)
    const t = setInterval(() => setSegundos((n) => n + 1), 1000)
    return () => clearInterval(t)
  }, [generando])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !cliente) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-semibold">Ingresa para armar tu estrategia</p>
        <Link href="/ingresar" className="text-sm font-semibold text-acento underline">
          Ingresar o crear cuenta
        </Link>
      </Tarjeta>
    )
  }

  const largo = historiaComoTexto(historia).length
  const actual = versiones[elegida]

  async function generar() {
    if (!cliente) return
    setError(null)
    setGenerando(true)
    try {
      const { data } = await cliente.auth.getSession()
      const r = await fetch('/api/estrategia', {
        method: 'POST',
        headers: { Authorization: `Bearer ${data.session?.access_token ?? ''}` },
        signal: AbortSignal.timeout(295_000),
      })
      const cuerpo = (await r.json().catch(() => ({}))) as { error?: string }
      if (!r.ok) setError(cuerpo.error ?? 'No pudimos armar tu estrategia.')
      else {
        await cargar()
        registrar('estrategia_armada')
        window.dispatchEvent(new Event(EVENTO_ESTRATEGIA))
      }
    } catch (e) {
      setError(
        e instanceof DOMException && e.name === 'TimeoutError'
          ? 'Tardó más de lo permitido. Intenta de nuevo: suele funcionar a la segunda.'
          : 'No pudimos conectar. Revisa tu internet e intenta de nuevo.',
      )
    } finally {
      setGenerando(false)
    }
  }

  /** Lleva los códigos de la ruta a «Mis ocupaciones»: Empleadores y Mercado ya los traen puestos. */
  async function usarRuta(nocs: string[]) {
    const nuevas = [...new Set([...nocs, ...ocupaciones])].slice(0, 8)
    setOcupaciones(nuevas)
    // Se guarda ya en la cuenta: al cambiar de pantalla el guardado con pausa se perdería.
    if (cliente && usuario) {
      const caso = await obtenerCaso(cliente, usuario.id).catch(() => null)
      if (caso) await guardarClave(cliente, caso.id, 'ocupaciones', nuevas).catch(() => undefined)
    }
    router.push('/empleadores')
  }

  function descargar(v: Version) {
    const md = estrategiaAMarkdown(v.resultado, MARCA, fechaLarga(v.creado_en.slice(0, 10)))
    const url = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'mi-estrategia.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      {plan === 'sin_plan' && <AvisoRuta que="Armar tu estrategia" conSesion />}
      <Tarjeta className="space-y-5 print:hidden">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Mi historia</h2>
          <EstadoCuenta estado={estado} />
        </div>
        <p className="text-sm text-tenue">
          Cuéntalo con tus palabras y con cifras reales. Entre más concreto, mejor la estrategia. Lo
          que escribes aquí se suma a tu perfil de «Mis caminos».
        </p>
        {SECCIONES_HISTORIA.map((s) => (
          <label key={s.id} className="block space-y-1">
            <span className="text-sm font-semibold">{s.titulo}</span>
            <span className="block text-xs text-tenue">{s.ayuda}</span>
            <textarea
              className={`${claseCampo} min-h-24`}
              maxLength={6000}
              value={historia[s.id]}
              onChange={(e) => setHistoria((h) => ({ ...h, [s.id]: e.target.value }))}
            />
          </label>
        ))}

        {plan === 'sin_plan' ? (
          <p className="text-sm text-tenue">Tu historia queda guardada en tu cuenta.</p>
        ) : !acepto ? (
          <div className="space-y-3 rounded-xl bg-superficie-2 p-4">
            <p className="text-sm">
              La estrategia la arma una inteligencia artificial: envía tu historia y tu perfil a un
              proveedor de IA para responderte. No enviamos tu correo ni documentos.{' '}
              <Link href="/privacidad" className="underline">
                Ver el aviso de privacidad
              </Link>
              .
            </p>
            <Boton onClick={() => setAcepto(true)}>Entiendo y acepto</Boton>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <Boton onClick={generar} disabled={generando || largo < HISTORIA_MINIMA}>
              {generando
                ? 'Armando tu estrategia…'
                : versiones.length
                  ? 'Armar una versión nueva'
                  : 'Armar mi estrategia'}
            </Boton>
            {largo < HISTORIA_MINIMA && (
              <span className="text-xs text-tenue">
                Escribe un poco más de tu historia para empezar.
              </span>
            )}
            {generando && (
              <span className="text-xs text-tenue" aria-live="polite">
                Revisa todas las puertas y cruza tus datos con las cifras oficiales. Lleva{' '}
                {segundos} s de unos 60 a 180; no cierres esta página.
              </span>
            )}
          </div>
        )}
        {error && <Aviso>{error}</Aviso>}
      </Tarjeta>

      {actual && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold">Mi estrategia</h2>
              {versiones.length > 1 && (
                <select
                  aria-label="Versión"
                  className={`${claseCampo} min-h-9 w-auto py-1`}
                  value={elegida}
                  onChange={(e) => setElegida(Number(e.target.value))}
                >
                  {versiones.map((v, i) => (
                    <option key={v.id} value={i}>
                      {fechaLarga(v.creado_en.slice(0, 10))}
                      {i === 0 ? ' (la más reciente)' : ''}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="flex gap-2">
              <Boton variante="secundario" onClick={() => descargar(actual)}>
                Descargar
              </Boton>
              <Boton variante="secundario" onClick={() => window.print()}>
                Imprimir
              </Boton>
            </div>
          </div>
          {actual.creado_en < REGLAS_PUNTAJE_DESDE && (
            <Aviso>
              Esta versión se armó antes de que actualizáramos las reglas de puntaje y las rondas.
              No te guíes por sus números: arma una versión nueva.
            </Aviso>
          )}
          <Plan
            e={actual.resultado}
            hechas={hechas}
            alMarcar={(clave, valor) => setHechas((h) => ({ ...h, [clave]: valor }))}
            alUsarRuta={usarRuta}
          />
          <p className="text-xs text-tenue">
            Es información basada en tu caso y en datos oficiales, no asesoría legal. Para decidir y
            presentar, consulta a un consultor regulado (RCIC) o a un abogado.
          </p>
        </div>
      )}
    </div>
  )
}
