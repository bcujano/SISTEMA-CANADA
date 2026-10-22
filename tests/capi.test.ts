import { describe, expect, it } from 'vitest'
import { armarEventoCapi } from '@/lib/medicion/capi'

describe('API de conversiones', () => {
  it('arma el evento con el id compartido y sin datos personales', () => {
    const e = armarEventoCapi({
      nombre: 'Lead',
      id: 'abc12345',
      url: 'https://sistema-canada.vercel.app/',
      agente: 'UA',
      ip: '1.2.3.4',
      fbp: 'fb.1.1.1',
      tiempo: 1_700_000_000,
    })
    expect(e).toMatchObject({ event_name: 'Lead', event_id: 'abc12345', action_source: 'website' })
    expect(Object.keys(e.user_data).sort()).toEqual([
      'client_ip_address',
      'client_user_agent',
      'fbp',
    ])
  })
  it('omite lo que no hay', () => {
    const e = armarEventoCapi({
      nombre: 'Purchase',
      id: 'abc12345',
      url: 'https://x.co',
      agente: 'UA',
      ip: null,
      tiempo: 1,
    })
    expect(e.user_data).toEqual({ client_user_agent: 'UA' })
  })
})
