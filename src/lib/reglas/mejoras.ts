import { calcularCRS, type PerfilCRS } from './crs'
import { HABILIDADES, type NivelesIdioma } from './tipos'

/**
 * Plan de mejora: para cada acción posible, el motor recalcula el CRS con el perfil cambiado y
 * mide la diferencia. Nada se estima: cada número es el resultado de volver a aplicar las
 * tablas oficiales. Así una persona sin título ni inglés ve qué escalón subir primero.
 */

export type Mejora = {
  id: string
  accion: string
  explicacion: string
  puntos: number
  /** Las de signo negativo son riesgos (ej.: cumplir años). */
  tipo: 'mejora' | 'riesgo'
}

const todos = (n: number): NivelesIdioma => ({ habla: n, escucha: n, lectura: n, escritura: n })
const minimo = (n: NivelesIdioma) => Math.min(...HABILIDADES.map((h) => n[h]))
const conPiso = (n: NivelesIdioma, piso: number) =>
  Object.fromEntries(HABILIDADES.map((h) => [h, Math.max(n[h], piso)])) as NivelesIdioma

export function planDeMejora(perfil: PerfilCRS): Mejora[] {
  const actual = calcularCRS(perfil).total
  const opciones: Omit<Mejora, 'puntos'>[] = []
  const variantes = new Map<string, PerfilCRS>()
  const agregar = (m: Omit<Mejora, 'puntos'>, p: PerfilCRS) => {
    opciones.push(m)
    variantes.set(m.id, p)
  }

  const primero = perfil.niveles_primer_idioma
  for (const meta of [7, 9, 10]) {
    if (minimo(primero) < meta) {
      agregar(
        {
          id: `idioma-${meta}`,
          accion: `Llegar a nivel ${meta} en las cuatro habilidades de tu primer idioma`,
          explicacion:
            meta === 7
              ? 'Es el mínimo para Federal Skilled Worker y abre los puntos combinados.'
              : 'Cada nivel extra se multiplica: suma por idioma y por combinación con estudios y experiencia.',
          tipo: 'mejora',
        },
        { ...perfil, niveles_primer_idioma: conPiso(primero, meta) },
      )
    }
  }

  const frances =
    perfil.primer_idioma === 'frances' ? primero : (perfil.niveles_segundo_idioma ?? todos(0))
  if (perfil.primer_idioma === 'ingles' && minimo(frances) < 7) {
    agregar(
      {
        id: 'frances-7',
        accion: 'Aprender francés hasta NCLC 7 (TEF o TCF Canada)',
        explicacion:
          'Suma puntos de segundo idioma y el bono de francés; además habilita las rondas de francés, que tienen cortes más bajos.',
        tipo: 'mejora',
      },
      { ...perfil, niveles_segundo_idioma: conPiso(frances, 7) },
    )
  }

  if (perfil.experiencia_extranjera_anios < 3) {
    agregar(
      {
        id: 'experiencia-extranjera',
        accion: 'Completar 3 años de experiencia calificada',
        explicacion:
          'Desde 3 años la experiencia fuera de Canadá vale el doble en las combinaciones.',
        tipo: 'mejora',
      },
      { ...perfil, experiencia_extranjera_anios: 3 },
    )
  }

  if (perfil.experiencia_canada_anios < 1) {
    agregar(
      {
        id: 'experiencia-canada',
        accion: 'Trabajar 1 año en Canadá con permiso de trabajo',
        explicacion: 'Suma por sí sola y además en las combinaciones con estudios y experiencia.',
        tipo: 'mejora',
      },
      { ...perfil, experiencia_canada_anios: 1 },
    )
  }

  if (perfil.estudios_canada === 'ninguno') {
    agregar(
      {
        id: 'estudios-canada',
        accion: 'Estudiar 2 años en Canadá',
        explicacion:
          'Suma por estudios en Canadá y suele abrir un permiso de trabajo al graduarte.',
        tipo: 'mejora',
      },
      { ...perfil, estudios_canada: '1_2' },
    )
  }

  if (!perfil.noc_oferta) {
    agregar(
      {
        id: 'oferta-salario-alto',
        accion: 'Conseguir una oferta de empleo en una ocupación de salario alto',
        explicacion:
          'Este número es el mínimo (nivel 1,3 veces la mediana); en ocupaciones mejor pagadas suma más. No cuenta si tu experiencia en Canadá ya suma igual o más.',
        tipo: 'mejora',
      },
      // 72014 es una ocupación del nivel más bajo de la lista: la cifra nunca se infla.
      { ...perfil, noc_oferta: '72014' },
    )
  }

  if (!perfil.nominacion_provincial) {
    agregar(
      {
        id: 'nominacion',
        accion: 'Conseguir una nominación provincial',
        explicacion:
          'Es el salto más grande del sistema: con ella casi cualquier puntaje recibe invitación.',
        tipo: 'mejora',
      },
      { ...perfil, nominacion_provincial: true },
    )
  }

  if (perfil.edad >= 29 && perfil.edad < 45) {
    agregar(
      {
        id: 'edad',
        accion: 'Esperar un año más',
        explicacion: 'Desde los 30 años cada cumpleaños resta puntos: el tiempo también cuenta.',
        tipo: 'riesgo',
      },
      { ...perfil, edad: perfil.edad + 1 },
    )
  }

  return opciones
    .map((m) => ({ ...m, puntos: calcularCRS(variantes.get(m.id) ?? perfil).total - actual }))
    .filter((m) => m.puntos !== 0)
    .sort((a, b) => b.puntos - a.puntos)
}
