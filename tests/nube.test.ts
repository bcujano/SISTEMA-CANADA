import type { SupabaseClient } from '@supabase/supabase-js'
import { describe, expect, it } from 'vitest'
import { guardarClave, obtenerCaso, olvidarCasos } from '@/lib/nube/caso'
import { DIAGNOSTICO_INICIAL, leerPerfil } from '@/lib/perfil-diagnostico'

/**
 * Cliente de Supabase de mentira, en memoria, que imita solo las cadenas que usa `caso.ts`.
 * Las lecturas tardan un poco para que dos guardados a la vez se crucen si no van en cola.
 */
function clienteFalso() {
  const fila: { id: string; datos: Record<string, unknown> } = { id: 'caso-1', datos: {} }
  let insertados = 0
  const espera = () => new Promise((r) => setTimeout(r, 5))
  const c = {
    from: () => ({
      select: () => {
        const q = {
          is: () => q,
          order: () => q,
          limit: () => q,
          eq: () => q,
          maybeSingle: async () => ({ data: insertados > 0 ? fila : null, error: null }),
          single: async () => {
            await espera()
            return { data: structuredClone(fila), error: null }
          },
        }
        return q
      },
      insert: () => ({
        select: () => ({
          single: async () => {
            await espera()
            insertados += 1
            return { data: fila, error: null }
          },
        }),
      }),
      update: (cambios: { datos: Record<string, unknown> }) => ({
        eq: async () => {
          fila.datos = cambios.datos
          return { error: null }
        },
      }),
    }),
  }
  return { cliente: c as unknown as SupabaseClient, fila, insertados: () => insertados }
}

describe('caso en la nube', () => {
  it('varias pantallas piden el caso a la vez y se crea uno solo', async () => {
    olvidarCasos()
    const { cliente, insertados } = clienteFalso()
    await Promise.all([
      obtenerCaso(cliente, 'u1'),
      obtenerCaso(cliente, 'u1'),
      obtenerCaso(cliente, 'u1'),
    ])
    expect(insertados()).toBe(1)
  })

  it('dos guardados a la vez no se pisan', async () => {
    const { cliente, fila } = clienteFalso()
    await Promise.all([
      guardarClave(cliente, 'caso-1', 'ocupaciones', ['70010']),
      guardarClave(cliente, 'caso-1', 'prospectos', [{ id: 'a' }]),
    ])
    expect(fila.datos).toEqual({ ocupaciones: ['70010'], prospectos: [{ id: 'a' }] })
  })
})

describe('perfil guardado', () => {
  it('un perfil de una versión anterior se completa con los valores iniciales', () => {
    const viejo = { edad: '37', educacion: 'licenciatura' }
    const p = leerPerfil(viejo)
    expect(p?.edad).toBe('37')
    expect(p?.hijos).toBe(DIAGNOSTICO_INICIAL.hijos)
    expect(p?.oferta).toBe('ninguna')
  })
  it('descarta lo que no es un perfil y los campos con tipo equivocado', () => {
    expect(leerPerfil('texto')).toBeNull()
    expect(leerPerfil(null)).toBeNull()
    expect(leerPerfil([1, 2])).toBeNull()
    expect(leerPerfil({ edad: 37 })?.edad).toBe('')
  })
})
