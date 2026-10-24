import { falta, noHoy, posible, sinNac, tieneNac } from './ayudas'
import type { Entrada } from './senales'
import { FECHA_REVISION as F, type Lectura, type Via } from './tipos'

/** La lista oficial de códigos de exención cambia de dirección: se enlaza la portada de IRCC. */
const CODIGOS = 'https://www.canada.ca/en/immigration-refugees-citizenship.html'

const porTratado = (
  e: Entrada,
  paises: Parameters<typeof tieneNac>[1][],
  texto: string,
): Lectura => {
  if (sinNac(e)) return falta('¿Cuál es tu nacionalidad?')
  if (!tieneNac(e, ...paises))
    return noHoy(
      'Tu nacionalidad no está en este tratado.',
      'Otra nacionalidad cubierta por el tratado.',
    )
  if (e.universitario === 'no')
    return noHoy(
      'Las categorías de profesionales piden título.',
      'Un título o la credencial que pida la profesión.',
    )
  return posible(texto, 'Una oferta de un empleador canadiense en una profesión cubierta.')
}

export const TRATADOS: Via[] = [
  {
    id: 't-mec',
    nombre: 'T-MEC (CUSMA) · profesionales mexicanos',
    grupo: 'tratado',
    estado: 'abierta',
    resumen:
      'Ciudadanos mexicanos con oferta en una de las más de 60 profesiones de la lista (Apéndice 2 del Anexo 16-A) trabajan sin LMIA, hasta 3 años.',
    requisitos: ['Profesión de la lista y la credencial mínima que pide; sin autoempleo.'],
    falla: 'Profesión fuera de la lista o título que no corresponde.',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      porTratado(
        e,
        ['mx'],
        'Eres mexicano: si tu profesión está en la lista, un empleador te contrata sin LMIA.',
      ),
  },
  {
    id: 'cptpp',
    nombre: 'CPTPP · Chile, Perú y México',
    grupo: 'tratado',
    estado: 'abierta',
    resumen:
      'Inversionistas, transferidos intraempresa y profesionales o técnicos de países del CPTPP. Los códigos y listas cambian: confirmar.',
    requisitos: ['Categoría del tratado y oferta o inversión.'],
    falla: 'Ocupación excluida.',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      porTratado(
        e,
        ['cl', 'pe', 'mx'],
        'Tu país está en el CPTPP: revisa la categoría de profesionales y técnicos.',
      ),
  },
  {
    id: 'tlc-chile',
    nombre: 'Tratado Canadá-Chile',
    grupo: 'tratado',
    estado: 'abierta',
    resumen:
      'Profesionales, comerciantes, inversionistas y transferidos chilenos, hasta 3 años (prensa; la página oficial no abrió).',
    requisitos: ['Profesión elegible con la educación y licencia que pida.'],
    falla: 'Profesión no elegible.',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      porTratado(e, ['cl'], 'Eres chileno: el tratado bilateral abre categorías sin LMIA.'),
  },
  {
    id: 'tlc-colombia-peru-panama',
    nombre: 'Tratados con Colombia, Perú y Panamá',
    grupo: 'tratado',
    estado: 'abierta',
    resumen:
      'Colombia y Perú: comerciantes, inversionistas, profesionales y técnicos, transferidos. Panamá: profesionales y técnicos. El cónyuge colombiano puede tener permiso abierto.',
    requisitos: ['Categoría del tratado y oferta; confirmar los códigos actuales.'],
    falla: 'Ocupación excluida; empresa sin comercio sustancial (comerciantes).',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      porTratado(
        e,
        ['co', 'pe', 'pa'],
        'Tu país tiene tratado con Canadá: revisa la categoría de profesionales y técnicos.',
      ),
  },
  {
    id: 'tlc-ecuador',
    nombre: 'Tratado Canadá-Ecuador',
    grupo: 'tratado',
    estado: 'pausada',
    resumen:
      'Firmado el 2026-07-24 en Ottawa; entra en vigor cuando ambos países terminen la ratificación, sin fecha anunciada. No se ha confirmado que incluya un capítulo de entrada temporal de profesionales.',
    requisitos: [],
    falla: 'Aún no está vigente: hoy no da ningún permiso.',
    valida: 'Abogado o RCIC, cuando entre en vigor',
    fuente: {
      url: 'https://www.canada.ca/en/global-affairs/news/2026/07/canada-and-ecuador-sign-a-free-trade-agreement.html',
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      tieneNac(e, 'ec')
        ? noHoy(
            'Eres ecuatoriano: el tratado está firmado pero todavía no vigente.',
            'Que entre en vigor; mientras, una oferta con LMIA o una provincia.',
          )
        : noHoy('Es para ecuatorianos.', '—'),
  },
  {
    id: 'ceta',
    nombre: 'CETA (Unión Europea)',
    grupo: 'tratado',
    estado: 'abierta',
    resumen:
      'Solo para ciudadanos de la UE. Aplica a latinoamericanos con doble nacionalidad europea.',
    requisitos: ['Ciudadanía de un país de la UE.'],
    falla: 'Sin nacionalidad europea.',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'sin_verificar' },
    evaluar: (e) =>
      tieneNac(e, 'es')
        ? posible('Tu nacionalidad europea abre CETA y también Experiencia Internacional.')
        : noHoy(
            'Es solo para ciudadanos de la UE.',
            'Una ciudadanía europea por ascendencia (España, Italia, Portugal…).',
          ),
  },
]
