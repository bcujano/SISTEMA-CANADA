'use client'

import { Send } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Aviso, Boton, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { MARCA } from '@/lib/marca'
import { registrar } from '@/lib/medicion/registrar'
import { useSesion } from '@/lib/nube/sesion'
import { useGuardadoCuenta } from '@/lib/nube/usar-guardado-cuenta'
import { HablarConPersona } from '../contacto/soporte'
import { AvisoRuta } from '../plan/solo-ruta'
import { usePlan } from '../plan/usar-plan'
import { TextoAsistente } from './texto'

type Mensaje = { role: 'user' | 'assistant'; content: string }

const SUGERENCIAS = [
  'Revisa mi estrategia: ¿qué ruta debo atacar primero y qué me falta para que funcione?',
  'Revisa mi caso y dime las tres puertas más rápidas, en orden.',
  '¿Qué vías poco comunes podrían servirme, aunque parezcan raras?',
  '¿Algún tratado de libre comercio o una estructura de empresa me abre una puerta?',
  '¿Asilo o refugio podría ser una opción real en mi caso, y qué riesgos tiene?',
]

const leerBooleano = (v: unknown) => (typeof v === 'boolean' ? v : null)

/** Chat con el asistente. La conversación vive solo en pantalla; el servidor arma el contexto del caso. */
export function Asistente() {
  const { cliente, usuario, cargando } = useSesion()
  const [acepto, setAcepto] = useGuardadoCuenta('consentimiento_asistente', false, leerBooleano)
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [restantes, setRestantes] = useState<number | null>(null)
  const fin = useRef<HTMLDivElement>(null)
  const plan = usePlan()

  // biome-ignore lint/correctness/useExhaustiveDependencies: baja al final cuando llega un mensaje
  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [mensajes.length, enviando])

  if (plan === 'sin_plan') return <AvisoRuta que="El asistente" conSesion />
  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !cliente) {
    return (
      <Tarjeta className="space-y-3">
        <p className="font-semibold">Ingresa para usar el asistente</p>
        <p className="text-sm text-tenue">
          El asistente usa los datos de tu cuenta para revisar tu caso.
        </p>
        <Link href="/ingresar" className="text-sm font-semibold text-acento underline">
          Ingresar o crear cuenta
        </Link>
      </Tarjeta>
    )
  }

  async function enviar(contenido: string) {
    const pregunta = contenido.trim()
    if (!pregunta || enviando || !cliente) return
    const nuevos: Mensaje[] = [...mensajes, { role: 'user', content: pregunta }]
    setMensajes(nuevos)
    setTexto('')
    setError(null)
    setEnviando(true)
    try {
      const { data } = await cliente.auth.getSession()
      const r = await fetch('/api/asistente', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${data.session?.access_token ?? ''}`,
        },
        body: JSON.stringify({ mensajes: nuevos.slice(-20) }),
      })
      const cuerpo = (await r.json().catch(() => ({}))) as {
        texto?: string
        error?: string
        restantes?: number
      }
      if (!r.ok || !cuerpo.texto) {
        setError(cuerpo.error ?? 'No pudimos consultar al asistente.')
        setMensajes(mensajes)
        setTexto(pregunta)
        return
      }
      registrar('asistente_usado', {}, { unaVez: 'navegador' })
      setMensajes([...nuevos, { role: 'assistant', content: cuerpo.texto }])
      setRestantes(cuerpo.restantes ?? null)
    } catch {
      setError('No pudimos conectar. Revisa tu internet e intenta de nuevo.')
      setMensajes(mensajes)
      setTexto(pregunta)
    } finally {
      setEnviando(false)
    }
  }

  if (!acepto) {
    return (
      <Tarjeta className="space-y-4">
        <p className="font-display text-xl font-semibold">Antes de empezar</p>
        <p className="text-sm text-tenue">
          El asistente es una inteligencia artificial. Para revisar tu caso envía a un proveedor de
          IA el perfil que guardaste, el resumen de tu lista de empleadores y tus preguntas. No
          enviamos tu correo ni documentos, no se usan para publicidad y la conversación no se
          guarda en tu cuenta. Más detalle en el{' '}
          <Link href="/privacidad" className="underline">
            aviso de privacidad
          </Link>
          .
        </p>
        <Boton onClick={() => setAcepto(true)}>Entiendo y acepto</Boton>
      </Tarjeta>
    )
  }

  return (
    <div className="space-y-4">
      <Tarjeta className="space-y-2 bg-superficie-2">
        <p className="text-sm">
          <strong>Hola, soy el asistente virtual automático de {MARCA}.</strong> Conozco los datos
          de tu caso y reviso todas las puertas posibles, también las poco comunes. Doy información,
          no asesoría legal: para presentar una solicitud, consulta a un consultor regulado (RCIC) o
          un abogado. <HablarConPersona />
        </p>
      </Tarjeta>

      {mensajes.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {SUGERENCIAS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => enviar(s)}
              disabled={enviando}
              className="rounded-xl border border-borde bg-superficie px-3 py-2 text-left text-sm hover:bg-superficie-2"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <ul className="space-y-3">
        {mensajes.map((m, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: la conversación solo crece al final
            key={i}
            className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
          >
            <div
              className={
                m.role === 'user'
                  ? 'max-w-[90%] rounded-2xl bg-acento px-4 py-3 text-sm text-acento-tinta'
                  : 'max-w-[95%] rounded-2xl border border-borde bg-superficie px-4 py-3'
              }
            >
              {m.role === 'user' ? m.content : <TextoAsistente texto={m.content} />}
            </div>
          </li>
        ))}
        {enviando && (
          <li className="text-sm text-tenue" aria-live="polite">
            Revisando tu caso y las puertas posibles… puede tardar un minuto.
          </li>
        )}
      </ul>
      <div ref={fin} />

      {error && <Aviso>{error}</Aviso>}

      <form
        className="sticky bottom-4 flex gap-2 rounded-2xl border border-borde bg-superficie p-2 shadow-tarjeta"
        onSubmit={(e) => {
          e.preventDefault()
          enviar(texto)
        }}
      >
        <textarea
          aria-label="Tu pregunta"
          className={`${claseCampo} min-h-11 flex-1 resize-none border-0`}
          rows={2}
          maxLength={4000}
          placeholder="Escribe tu pregunta"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              enviar(texto)
            }
          }}
        />
        <Boton type="submit" disabled={enviando || texto.trim() === ''} aria-label="Enviar">
          <Send className="size-4" aria-hidden />
        </Boton>
      </form>
      {restantes !== null && (
        <p className="text-xs text-tenue">Te quedan {restantes} consultas hoy.</p>
      )}
    </div>
  )
}
