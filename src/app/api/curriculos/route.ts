import { NextResponse } from 'next/server'
import { atenderCurriculos, Pedido } from '@/server/curriculos'

export const maxDuration = 300

export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer /, '')
  if (!token)
    return NextResponse.json({ error: 'Ingresa para armar tus currículos.' }, { status: 401 })
  const pedido = Pedido.safeParse(await req.json().catch(() => null))
  if (!pedido.success) return NextResponse.json({ error: 'Pedido no válido.' }, { status: 400 })
  const r = await atenderCurriculos(token, pedido.data)
  if (!r.ok) return NextResponse.json({ error: r.mensaje }, { status: r.estado })
  return NextResponse.json(r)
}
