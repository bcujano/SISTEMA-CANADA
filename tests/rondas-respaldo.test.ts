import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

// El radar nunca queda vacío: si IRCC no responde se usa la última copia validada y se dice de cuándo es.
describe('lectura de rondas con respaldo', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('usa la copia guardada, rotulada como copia, cuando IRCC no responde', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('sin red')))
    const { leerRondas } = await import('@/server/rondas')
    const r = await leerRondas()
    expect(r.ok).toBe(true)
    if (r.ok) {
      expect(r.origen).toBe('copia')
      expect(r.rondas.length).toBeGreaterThan(100)
      expect(r.leido_en).toMatch(/^\d{4}-\d{2}-\d{2}T/)
    }
  })

  it('usa los datos en vivo cuando IRCC responde', async () => {
    const feed = {
      rounds: [
        {
          drawNumber: '1',
          drawDate: '2026-01-01',
          drawName: 'General',
          drawSize: '10',
          drawCRS: '500',
        },
      ],
    }
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(feed))))
    const { leerRondas } = await import('@/server/rondas')
    const r = await leerRondas()
    expect(r.ok && r.origen).toBe('en_vivo')
  })
})
