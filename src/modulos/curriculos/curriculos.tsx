'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { variantesValidas } from '@/lib/curriculo/congruencia'
import type { Curriculos as TipoCurriculos } from '@/lib/curriculo/esquema'
import { curriculoAMarkdown } from '@/lib/curriculo/markdown'
import { IDIOMAS_CV, type IdiomaCv } from '@/lib/curriculo/prompt'
import {
  CONTACTO_INICIAL,
  type Contacto,
  leerContacto,
  leerTrayectoria,
  TRAYECTORIA_INICIAL,
  type Trayectoria,
} from '@/lib/curriculo/trayectoria'
import { guardarClave, obtenerCaso } from '@/lib/nube/caso'
import { useSesion } from '@/lib/nube/sesion'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { leerListaDeTextos } from '@/lib/validadores'
import { EstadoCuenta } from '../cuenta/estado'
import { HojaCurriculo } from './hoja'
import { ListaPerfiles } from './perfiles'
import { EditorTrayectoria } from './trayectoria'

const leerBooleano = (v: unknown) => (typeof v === 'boolean' ? v : null)
const leerCurriculos = (v: unknown) =>
  typeof v === 'object' && v !== null && Array.isArray((v as TipoCurriculos).variantes)
    ? (v as TipoCurriculos)
    : null

export function Curriculos() {
  const { cliente, usuario, cargando } = useSesion()
  const router = useRouter()
  const [t, setT, estado] = useGuardadoCuenta<Trayectoria>(
    'trayectoria',
    TRAYECTORIA_INICIAL,
    leerTrayectoria,
  )
  const [c, setC] = useGuardadoCuenta<Contacto>('contacto_cv', CONTACTO_INICIAL, leerContacto)
  const [hechos, setHechos] = useGuardadoCuenta<TipoCurriculos | null>(
    'curriculos',
    null,
    leerCurriculos,
  )
  const [acepto, setAcepto] = useGuardadoCuenta('consentimiento_asistente', false, leerBooleano)
  const [ocupaciones, setOcupaciones] = useGuardadoCuenta<string[]>(
    'ocupaciones',
    [],
    leerListaDeTextos,
  )
  const [idioma, setIdioma] = useState<IdiomaCv>('en')
  const [elegido, setElegido] = useState<string | null>(null)
  const [armando, setArmando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !cliente) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-semibold">Ingresa para armar tus currículos</p>
        <Link href="/ingresar" className="text-sm font-semibold text-acento underline">
          Ingresar o crear cuenta
        </Link>
      </Tarjeta>
    )
  }

  async function llamar(cuerpo: object): Promise<{ ok: boolean; datos: Record<string, unknown> }> {
    const { data } = await cliente!.auth.getSession()
    const r = await fetch('/api/curriculos', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${data.session?.access_token ?? ''}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(295_000),
    })
    return { ok: r.ok, datos: (await r.json().catch(() => ({}))) as Record<string, unknown> }
  }

  /** Guarda ya en la cuenta: el servidor lee la trayectoria desde ahí. */
  async function guardarYa(clave: string, valor: unknown) {
    const caso = await obtenerCaso(cliente!, usuario!.id).catch(() => null)
    if (caso) await guardarClave(cliente!, caso.id, clave, valor).catch(() => undefined)
  }

  async function extraer(texto: string): Promise<string | null> {
    try {
      const r = await llamar({ accion: 'extraer', texto })
      if (!r.ok) return String(r.datos.error ?? 'No pudimos leer tu currículo.')
      const nueva = leerTrayectoria(r.datos.trayectoria)
      if (!nueva) return 'La respuesta no salió completa. Intenta de nuevo.'
      setT(nueva)
      await guardarYa('trayectoria', nueva)
      return null
    } catch {
      return 'No pudimos conectar. Revisa tu internet e intenta de nuevo.'
    }
  }

  async function armar() {
    setError(null)
    setArmando(true)
    try {
      await guardarYa('trayectoria', t)
      const r = await llamar({ accion: 'armar', idioma })
      if (!r.ok) setError(String(r.datos.error ?? 'No pudimos armar tus currículos.'))
      else {
        const nuevos = leerCurriculos(r.datos.curriculos)
        setHechos(nuevos)
        setElegido(nuevos?.variantes[0]?.id ?? null)
      }
    } catch (e) {
      setError(
        e instanceof DOMException && e.name === 'TimeoutError'
          ? 'Tardó más de lo permitido. Intenta de nuevo: suele funcionar a la segunda.'
          : 'No pudimos conectar. Revisa tu internet e intenta de nuevo.',
      )
    } finally {
      setArmando(false)
    }
  }

  async function usarNoc(noc: string) {
    const nuevas = [...new Set([noc, ...ocupaciones])].slice(0, 8)
    setOcupaciones(nuevas)
    await guardarYa('ocupaciones', nuevas)
    router.push('/empleadores')
  }

  const actual = hechos?.variantes.find((v) => v.id === elegido) ?? null
  const validas = hechos ? variantesValidas(hechos).length : 0
  const listos = t.puestos.filter((p) => p.cargo && p.funciones.trim().length > 30).length

  function descargar() {
    if (!actual) return
    const md = curriculoAMarkdown(actual, t, c, idioma)
    const url = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `curriculo-${actual.noc}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-end print:hidden">
        <EstadoCuenta estado={estado} />
      </div>
      <EditorTrayectoria t={t} cambiar={setT} extraer={extraer} />

      <Tarjeta className="space-y-4 print:hidden">
        <h2 className="font-display text-2xl font-semibold">Mis perfiles</h2>
        <p className="text-sm text-tenue">
          Desarmamos tu trayectoria en al menos 5 perfiles de búsqueda, cada uno con su ocupación
          NOC verificada en la lista oficial. Cada frase sale de algo que escribiste: lo que no se
          puede respaldar, se quita.
        </p>
        {!acepto ? (
          <div className="space-y-3 rounded-xl bg-superficie-2 p-4">
            <p className="text-sm">
              Los perfiles los arma una inteligencia artificial: enviamos tu trayectoria y tu perfil
              a un proveedor de IA. No enviamos tu nombre ni tus datos de contacto.{' '}
              <Link href="/privacidad" className="underline">
                Ver el aviso de privacidad
              </Link>
              .
            </p>
            <Boton onClick={() => setAcepto(true)}>Entiendo y acepto</Boton>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Idioma del currículo"
              className={`${claseCampo} w-auto`}
              value={idioma}
              onChange={(e) => setIdioma(e.target.value as IdiomaCv)}
            >
              {Object.entries(IDIOMAS_CV).map(([k, n]) => (
                <option key={k} value={k}>
                  Currículo en {n}
                </option>
              ))}
            </select>
            <Boton onClick={armar} disabled={armando || listos === 0}>
              {armando ? 'Armando tus perfiles…' : hechos ? 'Armar de nuevo' : 'Armar mis perfiles'}
            </Boton>
            {listos === 0 && (
              <span className="text-xs text-tenue">
                Agrega al menos un puesto con sus funciones.
              </span>
            )}
            {armando && (
              <span className="text-xs text-tenue" aria-live="polite">
                Puede tardar uno o dos minutos; no cierres esta página.
              </span>
            )}
          </div>
        )}
        {error && <Aviso>{error}</Aviso>}
        {hechos && (
          <p className="text-sm">
            {validas >= 5
              ? `${validas} perfiles listos.`
              : `Tu trayectoria hoy sostiene ${validas} perfil${validas === 1 ? '' : 'es'} con respaldo. Agrega más detalle real de tus funciones para sumar más.`}
          </p>
        )}
      </Tarjeta>

      {hechos && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div className="print:hidden">
            <ListaPerfiles c={hechos} elegido={elegido} elegir={setElegido} usarNoc={usarNoc} />
          </div>
          {actual && (
            <div className="space-y-4">
              <Tarjeta className="space-y-3 print:hidden">
                <p className="text-sm font-semibold">Tus datos de contacto (solo en tu cuenta)</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(
                    [
                      ['nombre', 'Nombre completo'],
                      ['ciudad', 'Ciudad'],
                      ['correo', 'Correo'],
                      ['telefono', 'Teléfono'],
                      ['enlace', 'LinkedIn o portafolio'],
                    ] as const
                  ).map(([k, n]) => (
                    <input
                      key={k}
                      aria-label={n}
                      placeholder={n}
                      className={claseCampo}
                      maxLength={k === 'enlace' ? 200 : 120}
                      value={c[k]}
                      onChange={(e) => setC((x) => ({ ...x, [k]: e.target.value }))}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Boton onClick={() => window.print()}>Imprimir o guardar PDF</Boton>
                  <Boton variante="secundario" onClick={descargar}>
                    Descargar texto
                  </Boton>
                </div>
              </Tarjeta>
              <HojaCurriculo v={actual} t={t} c={c} idioma={idioma} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
