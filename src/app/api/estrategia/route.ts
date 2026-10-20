import { NextResponse } from 'next/server'
import { generarEstrategia } from '@/server/estrategia'

// Vercel Hobby permite hasta 300 s por función; el análisis completo tarda unos minutos.
export const maxDuration = 300

export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer /, '')
  if (!token)
    return NextResponse.json({ error: 'Ingresa para armar tu estrategia.' }, { status: 401 })
  const r = await generarEstrategia(token)
  if (!r.ok) return NextResponse.json({ error: r.mensaje }, { status: r.estado })
  return NextResponse.json({
    id: r.id,
    creado_en: r.creado_en,
    estrategia: r.estrategia,
    restantes: r.restantes,
  })
}
