import { z } from 'zod'
import { familiaCss, urlGoogleFonts } from './fuentes'
import { TEMA_SISTEMA_INICIAL, temaSistemaPorId } from './temas'
import type { AjusteTema, TemaSistema, Tokens } from './tipos'

/**
 * Del tema (y de lo que el super admin le cambió) salen las variables CSS que usa toda la aplicación.
 * Todo valor se valida antes de entrar al CSS: un color o una fuente mal escritos no pueden romper el
 * sitio ni inyectar estilos.
 */

const COLOR = /^#[0-9a-f]{6}$/i
const Color = z.string().regex(COLOR)
const Sombra = z
  .string()
  .max(200)
  .regex(/^[0-9a-z#.,()\s/-]+$/i)

const TokensParciales = z
  .object({
    fondo: Color,
    superficie: Color,
    superficie2: Color,
    borde: Color,
    tinta: Color,
    tenue: Color,
    acento: Color,
    acentoTinta: Color,
    acentoSuave: Color,
    ok: Color,
    okSuave: Color,
    aviso: Color,
    avisoSuave: Color,
    sombra: Sombra,
  })
  .partial()

export const EsquemaAjuste = z.object({
  claro: TokensParciales.optional(),
  oscuro: TokensParciales.optional(),
  radios: z
    .object({ tarjeta: z.number().min(0).max(60), boton: z.number().min(0).max(9999) })
    .partial()
    .optional(),
  fuentes: z
    .object({
      titulos: z.string().max(40),
      texto: z.string().max(40),
      peso: z.number().min(300).max(900),
      espaciado: z.number().min(-0.08).max(0.2),
    })
    .partial()
    .optional(),
})

/** Lo guardado en la base como texto; si no es un ajuste válido se ignora entero. */
export function leerAjuste(texto: string | null | undefined): AjusteTema {
  if (!texto) return {}
  try {
    const r = EsquemaAjuste.safeParse(JSON.parse(texto))
    return r.success ? r.data : {}
  } catch {
    return {}
  }
}

const NOMBRES_VAR: Record<keyof Tokens, string> = {
  fondo: '--fondo',
  superficie: '--superficie',
  superficie2: '--superficie-2',
  borde: '--borde',
  tinta: '--tinta',
  tenue: '--tenue',
  acento: '--acento',
  acentoTinta: '--acento-tinta',
  acentoSuave: '--acento-suave',
  ok: '--ok',
  okSuave: '--ok-suave',
  aviso: '--aviso',
  avisoSuave: '--aviso-suave',
  sombra: '--sombra',
}

const bloque = (t: Tokens, esOscuro: boolean) =>
  `${(Object.keys(NOMBRES_VAR) as (keyof Tokens)[]).map((k) => `${NOMBRES_VAR[k]}:${t[k]}`).join(';')};color-scheme:${esOscuro ? 'dark' : 'light'}`

/** El tema con los ajustes del super admin ya aplicados. */
export function temaConAjuste(tema: TemaSistema, ajuste: AjusteTema): TemaSistema {
  return {
    ...tema,
    claro: { ...tema.claro, ...ajuste.claro },
    oscuro: { ...tema.oscuro, ...ajuste.oscuro },
    radios: { ...tema.radios, ...ajuste.radios },
    fuentes: { ...tema.fuentes, ...ajuste.fuentes },
  }
}

/** CSS completo del tema: variables claras, oscuras (automáticas y forzadas), radios y tipografía. */
export function cssDelTema(tema: TemaSistema): string {
  const s = `html:root[data-tema=${tema.id}]`
  const { radios, fuentes } = tema
  const medio = Math.min(radios.boton, 16)
  const comunes = [
    `--r-tarjeta:${radios.tarjeta}px`,
    `--r-boton:${radios.boton}px`,
    `--r-medio:${Math.min(medio, Math.max(radios.tarjeta, 4))}px`,
    `--fuente-titulos:${familiaCss(fuentes.titulos)}`,
    `--fuente-texto:${familiaCss(fuentes.texto)}`,
    `--peso-titulos:${fuentes.peso}`,
    `--espaciado-titulos:${fuentes.espaciado}em`,
  ].join(';')
  // Un tema de un solo modo usa la misma paleta (y el mismo esquema) en los dos.
  const claroFinal = tema.modo === 'oscuro' ? tema.oscuro : tema.claro
  const oscuroFinal = tema.modo === 'claro' ? tema.claro : tema.oscuro
  const esquemaClaro = tema.modo !== 'oscuro'
  const esquemaOscuro = tema.modo !== 'claro'
  return [
    `${s}{${bloque(claroFinal, !esquemaClaro)};${comunes}}`,
    `@media (prefers-color-scheme:dark){${s}:not([data-theme=light]){${bloque(oscuroFinal, esquemaOscuro)}}}`,
    `${s}[data-theme=dark]{${bloque(oscuroFinal, esquemaOscuro)}}`,
  ].join('\n')
}

export const fuentesDelTema = (t: TemaSistema) => [t.fuentes.titulos, t.fuentes.texto]

export { TEMA_SISTEMA_INICIAL, temaSistemaPorId, urlGoogleFonts }
