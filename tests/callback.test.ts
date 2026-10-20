import { describe, expect, it } from 'vitest'
import { rutaSegura } from '@/modulos/cuenta/callback'

describe('ruta de vuelta del enlace del correo', () => {
  it('solo acepta rutas internas del sitio', () => {
    expect(rutaSegura('/cuenta/clave')).toBe('/cuenta/clave')
    expect(rutaSegura('/empieza')).toBe('/empieza')
  })
  it('descarta direcciones de otros sitios y rutas vacías', () => {
    expect(rutaSegura('https://malo.com')).toBe('/empieza')
    expect(rutaSegura('//malo.com')).toBe('/empieza')
    expect(rutaSegura('/\\malo.com')).toBe('/empieza')
    expect(rutaSegura(null)).toBe('/empieza')
    expect(rutaSegura('')).toBe('/empieza')
  })
})
