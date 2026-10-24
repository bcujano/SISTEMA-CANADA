import { z } from 'zod'

/**
 * «Mi trayectoria»: los puestos reales de la persona, con sus palabras. Es la ÚNICA fuente de los
 * currículos: cargos, empresas y fechas salen de aquí, nunca del modelo, para que todas las versiones
 * sean coherentes entre sí y con lo que se declare ante IRCC.
 */

const Texto = (max: number) => z.string().trim().max(max)

export const Puesto = z.object({
  id: z.string().regex(/^p[0-9a-z]{1,12}$/),
  cargo: Texto(120),
  empresa: Texto(120),
  lugar: Texto(120),
  /** Mes y año de inicio (AAAA-MM). */
  desde: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
    .or(z.literal('')),
  /** Mes y año de fin (AAAA-MM); vacío = sigue en el puesto. */
  hasta: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
    .or(z.literal('')),
  funciones: Texto(4000),
  logros: Texto(3000),
})

export const Trayectoria = z.object({
  puestos: z.array(Puesto).max(15),
  formacion: Texto(3000),
  habilidades: Texto(2000),
  idiomas: Texto(500),
})

export type Puesto = z.infer<typeof Puesto>
export type Trayectoria = z.infer<typeof Trayectoria>

export const TRAYECTORIA_INICIAL: Trayectoria = {
  puestos: [],
  formacion: '',
  habilidades: '',
  idiomas: '',
}

export function leerTrayectoria(v: unknown): Trayectoria | null {
  const r = Trayectoria.safeParse(v)
  return r.success ? r.data : null
}

export const nuevoPuesto = (): Puesto => ({
  id: `p${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`.slice(0, 13),
  cargo: '',
  empresa: '',
  lugar: '',
  desde: '',
  hasta: '',
  funciones: '',
  logros: '',
})

/** Datos de contacto: viven solo en la cuenta de la persona y NUNCA se envían al modelo. */
export const Contacto = z.object({
  nombre: Texto(120),
  ciudad: Texto(120),
  correo: Texto(120),
  telefono: Texto(40),
  enlace: Texto(200),
})
export type Contacto = z.infer<typeof Contacto>
export const CONTACTO_INICIAL: Contacto = {
  nombre: '',
  ciudad: '',
  correo: '',
  telefono: '',
  enlace: '',
}
export function leerContacto(v: unknown): Contacto | null {
  const r = Contacto.safeParse(v)
  return r.success ? r.data : null
}

/** El texto de un puesto que el modelo puede citar. */
export const textoDePuesto = (p: Puesto) => `${p.funciones}\n${p.logros}`

/** Lo que se le manda al modelo: los puestos con su id, sin datos de contacto. */
export function trayectoriaComoTexto(t: Trayectoria): string {
  const puestos = t.puestos.map(
    (p) =>
      `### Puesto ${p.id}: ${p.cargo} · ${p.empresa}${p.lugar ? ` (${p.lugar})` : ''} · ${p.desde || '?'} a ${p.hasta || 'actual'}\nFunciones: ${p.funciones || '(sin escribir)'}\nLogros: ${p.logros || '(sin escribir)'}`,
  )
  return [
    ...puestos,
    t.formacion && `## Formación\n${t.formacion}`,
    t.habilidades && `## Habilidades\n${t.habilidades}`,
    t.idiomas && `## Idiomas\n${t.idiomas}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** Meses completos entre dos fechas AAAA-MM (hasta vacío = hoy), para los años de experiencia. */
export function mesesDePuesto(p: Puesto, hoy: Date): number {
  const [a, m] = p.desde.split('-').map(Number)
  if (!a || !m) return 0
  const fin = p.hasta ? p.hasta.split('-').map(Number) : [hoy.getFullYear(), hoy.getMonth() + 1]
  return Math.max(0, ((fin[0] ?? a) - a) * 12 + ((fin[1] ?? m) - m) + 1)
}
