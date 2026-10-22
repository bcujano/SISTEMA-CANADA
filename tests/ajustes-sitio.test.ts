import { describe, expect, it } from 'vitest'
import { contactoValido, enlacePagoValido, pixelValido } from '@/lib/ajustes-sitio'

describe('ajustes del sitio', () => {
  it('acepta un píxel de solo dígitos y rechaza lo demás', () => {
    expect(pixelValido(' 943860315036010 ')).toBe('943860315036010')
    expect(pixelValido('abc123')).toBe('')
    expect(pixelValido("1');alert(1)//")).toBe('')
    expect(pixelValido(undefined)).toBe('')
  })
  it('solo acepta enlaces de pago https', () => {
    expect(enlacePagoValido('https://ppls.me/abc')).toBe('https://ppls.me/abc')
    expect(enlacePagoValido('http://ppls.me/abc')).toBe('')
    expect(enlacePagoValido('javascript:alert(1)')).toBe('')
    expect(enlacePagoValido('')).toBe('')
  })
  it('el contacto es texto corto sin etiquetas', () => {
    expect(contactoValido('hola@ejemplo.com')).toBe('hola@ejemplo.com')
    expect(contactoValido('<b>x</b>')).toBe('')
    expect(contactoValido('x'.repeat(121))).toBe('')
  })
})
