import { NextResponse } from 'next/server'
import { MensajesEntrada, responder } from '@/server/asistente'

export const maxDuration = 120

export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer /, '')
  if (!token)
    return NextResponse.json({ error: 'Ingresa para usar el asistente.' }, { status: 401 })

  const entrada = MensajesEntrada.safeParse(await req.json().catch(() => null))
  if (!entrada.success) return NextResponse.json({ error: 'Mensaje no válido.' }, { status: 400 })

  const r = await responder(token, entrada.data.mensajes)
  if (!r.ok) return NextResponse.json({ error: r.mensaje }, { status: r.estado })
  return NextResponse.json({ texto: r.texto, restantes: r.restantes })
}
