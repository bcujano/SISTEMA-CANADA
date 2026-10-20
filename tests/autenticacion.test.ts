import type { SupabaseClient } from '@supabase/supabase-js'
import { describe, expect, it, vi } from 'vitest'
import {
  cambiarClave,
  entrar,
  pedirRecuperacion,
  registrar,
  revisarClave,
} from '@/lib/nube/autenticacion'

vi.stubGlobal('window', { location: { origin: 'https://sitio.test' } })

// Cliente de mentira: cada prueba decide qué responde el proveedor.
const cliente = (auth: Record<string, unknown>) =>
  ({ auth, from: vi.fn() }) as unknown as SupabaseClient

describe('contraseñas', () => {
  it('pide largo y mezcla de letras y números', () => {
    expect(revisarClave('corta1')).toMatch(/al menos 8/)
    expect(revisarClave('12345678')).toMatch(/letras y números/)
    expect(revisarClave('soloLetrasAqui')).toMatch(/letras y números/)
    expect(revisarClave('buena-clave-2026')).toBeNull()
  })
})

describe('registro e ingreso', () => {
  it('no llama al proveedor con una contraseña débil', async () => {
    const signUp = vi.fn()
    const r = await registrar(cliente({ signUp }), {
      correo: 'a@b.com',
      clave: '1234',
      version_privacidad: 'v1',
    })
    expect(r.ok).toBe(false)
    expect(signUp).not.toHaveBeenCalled()
  })

  it('con la confirmación de correo encendida avisa que hay que confirmar', async () => {
    const signUp = vi
      .fn()
      .mockResolvedValue({ data: { session: null, user: { id: 'u' } }, error: null })
    const r = await registrar(cliente({ signUp }), {
      correo: ' a@b.com ',
      clave: 'clave-segura-1',
      version_privacidad: 'v1',
    })
    expect(r).toEqual({ ok: true, confirmar: true })
    expect(signUp.mock.calls[0]?.[0].email).toBe('a@b.com')
  })

  it('traduce los errores del proveedor sin mostrarlos crudos', async () => {
    const signInWithPassword = vi
      .fn()
      .mockResolvedValue({ error: { message: 'Invalid login credentials' } })
    const r = await entrar(cliente({ signInWithPassword }), { correo: 'a@b.com', clave: 'x' })
    expect(r).toEqual({ ok: false, mensaje: 'El correo o la contraseña no coinciden.' })
    const registrado = vi
      .fn()
      .mockResolvedValue({ data: {}, error: { message: 'User already registered' } })
    const r2 = await registrar(cliente({ signUp: registrado }), {
      correo: 'a@b.com',
      clave: 'clave-segura-1',
      version_privacidad: 'v1',
    })
    expect(r2.ok === false && r2.mensaje).toMatch(/ya tiene cuenta/)
  })

  it('la recuperación responde igual exista o no el correo', async () => {
    const resetPasswordForEmail = vi
      .fn()
      .mockResolvedValue({ error: { message: 'User not found' } })
    const r = await pedirRecuperacion(cliente({ resetPasswordForEmail }), 'nadie@b.com')
    expect(r).toEqual({ ok: true })
    expect(resetPasswordForEmail.mock.calls[0]?.[1].redirectTo).toBe(
      'https://sitio.test/auth/callback?siguiente=/cuenta/clave',
    )
  })

  it('cambiar la contraseña revisa la nueva antes de enviarla', async () => {
    const updateUser = vi.fn().mockResolvedValue({ error: null })
    expect((await cambiarClave(cliente({ updateUser }), '123')).ok).toBe(false)
    expect(updateUser).not.toHaveBeenCalled()
    expect((await cambiarClave(cliente({ updateUser }), 'nueva-clave-77')).ok).toBe(true)
  })
})
