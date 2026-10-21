'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Aviso, Boton, claseCampo, cx, Tarjeta } from '@/components/ui/primitivos'
import { registrar as medir } from '@/lib/medicion/registrar'
import { entrar, pedirRecuperacion, registrar } from '@/lib/nube/autenticacion'
import { useSesion } from '@/lib/nube/sesion'
import { VERSION_PRIVACIDAD } from '@/lib/privacidad'

type Modo = 'entrar' | 'crear' | 'recuperar'

const TITULOS: Record<Modo, string> = {
  entrar: 'Ingresar',
  crear: 'Crear cuenta',
  recuperar: 'Recuperar contraseña',
}

/** Ingreso y registro con correo y contraseña, y recuperación de contraseña por correo. */
export function Ingresar() {
  const { disponible, cliente, usuario, cargando } = useSesion()
  const router = useRouter()
  const [modo, setModo] = useState<Modo>('entrar')
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [trabajando, setTrabajando] = useState(false)
  const [mensaje, setMensaje] = useState<{ tono: 'aviso' | 'ok'; texto: string } | null>(null)

  if (!disponible) {
    return (
      <Aviso>
        Las cuentas todavía no están activas en este sitio. Puedes usar todo igual: lo que escribes
        se queda en tu dispositivo.
      </Aviso>
    )
  }
  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (usuario) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-display text-xl font-semibold">Ya ingresaste</p>
        <p className="text-sm text-tenue">Sesión iniciada como {usuario.correo}.</p>
        <Link href="/empieza" className="text-sm font-semibold text-acento underline">
          Ir a mi plan
        </Link>
      </Tarjeta>
    )
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (!cliente) return
    setTrabajando(true)
    setMensaje(null)
    try {
      if (modo === 'recuperar') {
        const r = await pedirRecuperacion(cliente, correo)
        setMensaje(
          r.ok
            ? {
                tono: 'ok',
                texto:
                  'Si ese correo tiene cuenta, te enviamos un enlace para elegir una contraseña nueva.',
              }
            : { tono: 'aviso', texto: r.mensaje },
        )
        return
      }
      const r =
        modo === 'crear'
          ? await registrar(cliente, { correo, clave, version_privacidad: VERSION_PRIVACIDAD })
          : await entrar(cliente, { correo, clave })
      if (!r.ok) setMensaje({ tono: 'aviso', texto: r.mensaje })
      else if (r.confirmar) {
        setMensaje({
          tono: 'ok',
          texto: `Te enviamos un enlace a ${correo} para confirmar tu cuenta. Ábrelo y vuelve a ingresar.`,
        })
      } else {
        medir(modo === 'crear' ? 'registro' : 'ingreso')
        router.push('/empieza')
      }
    } finally {
      setTrabajando(false)
    }
  }

  const cambiar = (m: Modo) => {
    setModo(m)
    setMensaje(null)
  }
  const bloqueado = trabajando || (modo === 'crear' && !acepta)

  return (
    <Tarjeta className="space-y-5">
      {modo !== 'recuperar' ? (
        <div
          role="tablist"
          aria-label="Acceso"
          className="grid grid-cols-2 gap-1 rounded-xl bg-superficie-2 p-1"
        >
          {(['entrar', 'crear'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={modo === m}
              onClick={() => cambiar(m)}
              className={cx(
                'min-h-11 rounded-lg text-sm font-semibold transition-colors',
                modo === m ? 'bg-superficie shadow-tarjeta' : 'text-tenue hover:text-tinta',
              )}
            >
              {TITULOS[m]}
            </button>
          ))}
        </div>
      ) : (
        <h2 className="font-display text-xl font-semibold">{TITULOS.recuperar}</h2>
      )}

      <form onSubmit={enviar} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Tu correo</span>
          <input
            type="email"
            required
            autoComplete="email"
            className={claseCampo}
            value={correo}
            placeholder="nombre@correo.com"
            onChange={(e) => setCorreo(e.target.value)}
          />
        </label>
        {modo !== 'recuperar' && (
          <label className="block space-y-1.5">
            <span className="text-sm font-medium">Contraseña</span>
            <input
              type="password"
              required
              autoComplete={modo === 'crear' ? 'new-password' : 'current-password'}
              className={claseCampo}
              value={clave}
              onChange={(e) => setClave(e.target.value)}
            />
            {modo === 'crear' && (
              <span className="block text-xs text-tenue">
                Al menos 8 caracteres, con letras y números.
              </span>
            )}
          </label>
        )}
        {modo === 'crear' && (
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={acepta}
              onChange={(e) => setAcepta(e.target.checked)}
              className="mt-1 size-4 accent-[var(--acento)]"
            />
            <span>
              Acepto que guarden los datos que escribo para armar mi plan, según el{' '}
              <Link href="/privacidad" className="underline underline-offset-2">
                aviso de privacidad
              </Link>
              .
            </span>
          </label>
        )}
        <Boton type="submit" disabled={bloqueado} className="w-full">
          {trabajando
            ? 'Un momento…'
            : modo === 'crear'
              ? 'Crear mi cuenta'
              : modo === 'entrar'
                ? 'Ingresar'
                : 'Enviarme el enlace'}
        </Boton>
        {mensaje && <Aviso tono={mensaje.tono}>{mensaje.texto}</Aviso>}
      </form>

      <p className="text-center text-sm text-tenue">
        {modo === 'entrar' && (
          <button
            type="button"
            onClick={() => cambiar('recuperar')}
            className="underline underline-offset-2"
          >
            Olvidé mi contraseña
          </button>
        )}
        {modo === 'recuperar' && (
          <button
            type="button"
            onClick={() => cambiar('entrar')}
            className="underline underline-offset-2"
          >
            Volver a ingresar
          </button>
        )}
      </p>
    </Tarjeta>
  )
}
