'use client'

import { useEffect, useMemo, useState } from 'react'
import { Aviso, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { buscarPersonas, conRuta, contarPorRol, NOMBRE_ROL, type PersonaAdmin } from '@/lib/admin'
import { fechaLarga } from '@/lib/formato'
import { registrar } from '@/lib/medicion/registrar'
import { esRol, type Rol, useSesion } from '@/lib/nube/sesion'

type OpcionPlan = 'explorar' | 'ruta_invitado' | 'ruta_prueba' | 'ruta_mes' | 'ruta_anio'

/** Qué plan, de qué origen y por cuántos meses se concede. Un invitado no vence; un pago sí. */
const OPCIONES_PLAN: Record<
  OpcionPlan,
  { plan: 'explorar' | 'ruta'; origen: 'invitado' | 'pago'; meses: number | null }
> = {
  explorar: { plan: 'explorar', origen: 'invitado', meses: null },
  ruta_invitado: { plan: 'ruta', origen: 'invitado', meses: null },
  ruta_prueba: { plan: 'ruta', origen: 'invitado', meses: 1 },
  ruta_mes: { plan: 'ruta', origen: 'pago', meses: 1 },
  ruta_anio: { plan: 'ruta', origen: 'pago', meses: 12 },
}

const ROLES: Rol[] = ['super_admin', 'admin', 'profesional', 'usuario']

/**
 * Panel de personas para el equipo. Ver la lista lo permiten los roles admin y super admin; cambiar un
 * rol solo el super admin. Quien lo decide es la base de datos: esta pantalla solo refleja ese permiso.
 */
export function Personas() {
  const { cliente, usuario, rol, cargando } = useSesion()
  const [personas, setPersonas] = useState<PersonaAdmin[] | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const [error, setError] = useState<string | null>(null)
  const esEquipo = rol === 'super_admin' || rol === 'admin'

  useEffect(() => {
    if (!cliente || !esEquipo) return
    Promise.all([
      cliente
        .from('perfiles')
        .select('id, correo, rol, creado_en')
        .order('creado_en', { ascending: false })
        .limit(500),
      cliente.from('suscripciones').select('usuario_id, plan').limit(500),
    ]).then(([gente, planes]) => {
      if (gente.error) return setError('No pudimos cargar a las personas.')
      const plan = new Map(
        (planes.data ?? []).map((s) => [s.usuario_id as string, s.plan as string]),
      )
      setPersonas(
        (gente.data ?? []).map((f) => ({
          ...f,
          rol: esRol(f.rol) ? f.rol : 'usuario',
          plan: plan.get(f.id) === 'ruta' ? 'ruta' : 'explorar',
        })),
      )
    })
  }, [cliente, esEquipo])

  const visibles = useMemo(() => buscarPersonas(personas ?? [], busqueda), [personas, busqueda])
  const resumen = useMemo(() => contarPorRol(personas ?? []), [personas])

  if (cargando) return <p className="text-sm text-tenue">Un momento…</p>
  if (!usuario || !esEquipo) {
    return <Aviso>Esta sección es solo para el equipo.</Aviso>
  }

  async function cambiarPlan(id: string, opcion: OpcionPlan) {
    if (!cliente) return
    setError(null)
    const { plan: nuevo, origen, meses } = OPCIONES_PLAN[opcion]
    const vence = meses ? new Date(Date.now() + meses * 30.44 * 86_400_000).toISOString() : null
    const { error: e } = await cliente.from('suscripciones').upsert(
      {
        usuario_id: id,
        plan: nuevo,
        origen,
        vence_en: vence,
        actualizado_en: new Date().toISOString(),
      },
      { onConflict: 'usuario_id' },
    )
    if (e) return setError('No se pudo cambiar el plan.')
    setPersonas((lista) =>
      (lista ?? []).map((p) => (p.id === id ? { ...p, plan: nuevo, opcionPlan: opcion } : p)),
    )
    if (origen === 'pago') registrar('pago', { plan: nuevo, meses: meses ?? 0 })
  }

  async function cambiarRol(id: string, nuevo: Rol) {
    if (!cliente) return
    setError(null)
    const { data, error: e } = await cliente
      .from('perfiles')
      .update({ rol: nuevo })
      .eq('id', id)
      .select('id')
    if (e || !data || data.length === 0) {
      return setError('No se pudo cambiar el rol. Solo el super administrador puede hacerlo.')
    }
    setPersonas((lista) => (lista ?? []).map((p) => (p.id === id ? { ...p, rol: nuevo } : p)))
  }

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Tarjeta className="p-4 sm:p-4">
          <dd className="cifra font-display text-3xl font-semibold">{conRuta(personas ?? [])}</dd>
          <dt className="text-xs text-tenue">Con plan Ruta</dt>
        </Tarjeta>
        {ROLES.map((r) => (
          <Tarjeta key={r} className="p-4 sm:p-4">
            <dd className="cifra font-display text-3xl font-semibold">{resumen[r]}</dd>
            <dt className="text-xs text-tenue">{NOMBRE_ROL[r]}</dt>
          </Tarjeta>
        ))}
      </dl>
      {error && <Aviso>{error}</Aviso>}
      <Tarjeta className="space-y-4 p-0 sm:p-0">
        <div className="p-4 sm:p-5">
          <input
            aria-label="Buscar por correo"
            className={claseCampo}
            placeholder="Buscar por correo"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        {personas === null ? (
          <p className="px-5 pb-5 text-sm text-tenue">Cargando…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-sm">
              <thead>
                <tr className="border-y border-borde text-left">
                  <th className="etiqueta px-5 py-3">Correo</th>
                  <th className="etiqueta px-5 py-3">Desde</th>
                  <th className="etiqueta px-5 py-3">Plan</th>
                  <th className="etiqueta px-5 py-3">Rol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borde">
                {visibles.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3 break-all">{p.correo ?? 'Sin correo'}</td>
                    <td className="px-5 py-3 whitespace-nowrap text-tenue">
                      {fechaLarga(p.creado_en.slice(0, 10))}
                    </td>
                    <td className="px-5 py-3">
                      <select
                        aria-label={`Plan de ${p.correo ?? p.id}`}
                        className={`${claseCampo} min-h-9 py-1`}
                        value={p.opcionPlan ?? (p.plan === 'ruta' ? 'ruta_invitado' : 'explorar')}
                        onChange={(e) => cambiarPlan(p.id, e.target.value as OpcionPlan)}
                      >
                        <option value="explorar">Explorar</option>
                        <option value="ruta_invitado">Ruta (invitado, sin fecha)</option>
                        <option value="ruta_prueba">Ruta (invitado, 30 días de prueba)</option>
                        <option value="ruta_mes">Ruta (pagó 1 mes)</option>
                        <option value="ruta_anio">Ruta (pagó 1 año)</option>
                      </select>
                    </td>
                    <td className="px-5 py-3">
                      {rol === 'super_admin' && p.id !== usuario.id ? (
                        <select
                          aria-label={`Rol de ${p.correo ?? p.id}`}
                          className={`${claseCampo} min-h-9 py-1`}
                          value={p.rol}
                          onChange={(e) => cambiarRol(p.id, e.target.value as Rol)}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {NOMBRE_ROL[r]}
                            </option>
                          ))}
                        </select>
                      ) : (
                        NOMBRE_ROL[p.rol]
                      )}
                    </td>
                  </tr>
                ))}
                {visibles.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-tenue">
                      Nadie coincide con la búsqueda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Tarjeta>
    </div>
  )
}
