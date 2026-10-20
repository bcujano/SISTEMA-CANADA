import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

const anthropicFalla = vi.fn()
vi.mock('@anthropic-ai/sdk', () => {
  class APIError extends Error {
    status = 529
  }
  class Anthropic {
    static APIError = APIError
    messages = { stream: () => ({ finalMessage: anthropicFalla }) }
  }
  return { default: Anthropic }
})

const openaiResponde = vi.fn()
vi.mock('openai', () => {
  class APIError extends Error {
    status = 500
  }
  class OpenAI {
    static APIError = APIError
    responses = { create: openaiResponde }
  }
  return { default: OpenAI }
})

const pedido = {
  sistema: ['a', 'b'],
  mensajes: [{ role: 'user' as const, content: 'hola' }],
  maxTokens: 100,
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.clearAllMocks()
})

describe('respaldo entre proveedores de IA', () => {
  it('si Anthropic falla, responde OpenAI', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'a')
    vi.stubEnv('OPENAI_API_KEY', 'o')
    anthropicFalla.mockRejectedValue(new Error('sobrecargado'))
    openaiResponde.mockResolvedValue({
      output_text: ' respuesta ',
      usage: { input_tokens: 3, output_tokens: 4 },
      model: 'gpt-x',
      status: 'completed',
    })
    const { generarTexto } = await import('@/server/modelo')
    const r = await generarTexto(pedido)
    expect(r.proveedor).toBe('openai')
    expect(r.texto).toBe('respuesta')
    expect(r.salida).toBe(4)
  })

  it('si fallan todos, lanza con el detalle de cada uno', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'a')
    vi.stubEnv('OPENAI_API_KEY', 'o')
    anthropicFalla.mockRejectedValue(new Error('uno'))
    openaiResponde.mockRejectedValue(new Error('dos'))
    const { generarTexto } = await import('@/server/modelo')
    await expect(generarTexto(pedido)).rejects.toThrow(/anthropic.*uno.*openai.*dos/)
  })

  it('sin llaves no intenta nada', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '')
    vi.stubEnv('OPENAI_API_KEY', '')
    const { generarTexto } = await import('@/server/modelo')
    await expect(generarTexto(pedido)).rejects.toThrow(/llave/)
    expect(anthropicFalla).not.toHaveBeenCalled()
  })
})
