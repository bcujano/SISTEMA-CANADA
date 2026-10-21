import { CLARO } from './claros'
import { OSCURO } from './oscuros'
import type { Fuentes, Radios, TemaSistema, Tokens } from './tipos'

/** Un tema de un solo modo usa la misma paleta en los dos: así nunca depende de la preferencia del dispositivo. */
const claro = (
  id: string,
  nombre: string,
  referencia: string,
  t: Tokens,
  radios: Radios,
  fuentes: Fuentes,
): TemaSistema => ({ id, nombre, referencia, modo: 'claro', claro: t, oscuro: t, radios, fuentes })

const oscuro = (
  id: string,
  nombre: string,
  referencia: string,
  t: Tokens,
  radios: Radios,
  fuentes: Fuentes,
): TemaSistema => ({ id, nombre, referencia, modo: 'oscuro', claro: t, oscuro: t, radios, fuentes })

const f = (titulos: string, texto: string, peso: number, espaciado: number): Fuentes => ({
  titulos,
  texto,
  peso,
  espaciado,
})

export const TEMAS_SISTEMA: TemaSistema[] = [
  {
    id: 'arce-sobrio',
    nombre: 'Arce sobrio',
    referencia: 'Diseño original de Ruta Canadá',
    modo: 'ambos',
    claro: CLARO.arce,
    oscuro: OSCURO.arce,
    radios: { tarjeta: 16, boton: 12 },
    fuentes: f('Fraunces', 'Inter', 600, -0.025),
  },
  claro(
    'postal',
    'Postal de Canadá',
    'Karl',
    CLARO.postal,
    { tarjeta: 0, boton: 9999 },
    f('Changa One', 'Inter', 400, 0),
  ),
  oscuro(
    'atlantic',
    'Observatorio',
    'Atlantic.vc',
    OSCURO.atlantic,
    { tarjeta: 16, boton: 8 },
    f('Inter', 'Inter', 400, -0.03),
  ),
  oscuro(
    'athletics',
    'Monografía',
    'Athletics',
    OSCURO.athletics,
    { tarjeta: 8, boton: 9999 },
    f('Cormorant Garamond', 'Inter', 300, -0.015),
  ),
  oscuro(
    'oryzo',
    'Cuarto oscuro',
    'ORYZO AI',
    OSCURO.oryzo,
    { tarjeta: 12, boton: 36 },
    f('Inter', 'Inter', 500, 0),
  ),
  oscuro(
    'dala',
    'Constelación',
    'Dala',
    OSCURO.dala,
    { tarjeta: 24, boton: 24 },
    f('Inter', 'Inter', 400, -0.04),
  ),
  oscuro(
    'auros',
    'Abismo',
    'Auros',
    OSCURO.auros,
    { tarjeta: 16, boton: 6 },
    f('DM Sans', 'DM Sans', 500, -0.03),
  ),
  claro(
    'superhuman',
    'Pergamino',
    'Superhuman',
    CLARO.superhuman,
    { tarjeta: 16, boton: 16 },
    f('Inter', 'Inter', 500, -0.028),
  ),
  claro(
    'shadcn',
    'Plano clínico',
    'shadcn/ui',
    CLARO.shadcn,
    { tarjeta: 24, boton: 18 },
    f('Geist', 'Geist', 600, -0.05),
  ),
  oscuro(
    'authkit',
    'Catedral de cristal',
    'AuthKit',
    OSCURO.authkit,
    { tarjeta: 16, boton: 9999 },
    f('Space Grotesk', 'Inter', 500, 0),
  ),
  claro(
    'caldera',
    'Caldera',
    'Caldera',
    CLARO.caldera,
    { tarjeta: 40, boton: 9999 },
    f('Bebas Neue', 'DM Sans', 400, 0.02),
  ),
  claro(
    'miranda',
    'Periódico',
    'Miranda',
    CLARO.miranda,
    { tarjeta: 12, boton: 3 },
    f('Bodoni Moda', 'Source Serif 4', 600, -0.04),
  ),
  claro(
    'papeles',
    'Papeles voladores',
    'Flying Papers',
    CLARO.papeles,
    { tarjeta: 6, boton: 9999 },
    f('Archivo Black', 'DM Sans', 400, 0.02),
  ),
  oscuro(
    'doppler',
    'Bóveda violeta',
    'Doppler',
    OSCURO.doppler,
    { tarjeta: 20, boton: 12 },
    f('Inter', 'Inter', 600, -0.02),
  ),
  claro(
    'timescale',
    'Papel milimetrado',
    'Timescale',
    CLARO.timescale,
    { tarjeta: 12, boton: 9999 },
    f('Geist', 'Geist', 600, -0.03),
  ),
  claro(
    'bigpicture',
    'Prensa',
    'Bigpicture',
    CLARO.bigpicture,
    { tarjeta: 20, boton: 20 },
    f('Inter', 'Inter', 700, -0.04),
  ),
  oscuro(
    'maciej',
    'Galería',
    'Maciej Zadykowicz',
    OSCURO.maciej,
    { tarjeta: 16, boton: 24 },
    f('Inter', 'Inter', 400, -0.014),
  ),
  claro(
    'cafe',
    'Café',
    'Buy Me a Coffee',
    CLARO.cafe,
    { tarjeta: 24, boton: 9999 },
    f('Plus Jakarta Sans', 'Plus Jakarta Sans', 700, -0.04),
  ),
]

export const TEMA_SISTEMA_INICIAL = TEMAS_SISTEMA[0] as TemaSistema

export const temaSistemaPorId = (id: string | null | undefined) =>
  TEMAS_SISTEMA.find((t) => t.id === id) ?? TEMA_SISTEMA_INICIAL
