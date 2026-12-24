import {
  FUENTES_PROGRAMAS as F,
  REQUISITOS_2026_10 as R,
  type Teer,
} from '../datos/programas-2026-10'
import {
  educacionAlMenos,
  evaluacion,
  falta,
  francesAlcanza,
  type Oferta,
  type PerfilProgramas,
  parejo,
  pasoGrande,
  pregunta,
  type Requisito,
  requisitoFondos,
  requisitoIdioma,
  si,
} from './comun'

/**
 * Programas con oferta de un empleador designado: Atlántico y los dos pilotos de comunidades.
 * Son la vía más realista para perfiles sin título ni inglés avanzado, porque aceptan TEER 4
 * (y los pilotos, TEER 5) y piden idioma desde nivel 4.
 */

/** TEER con el que se mide el programa: el de la oferta si la hay; si no, el de la experiencia. */
const teerObjetivo = (p: PerfilProgramas, oferta: Oferta) =>
  p.oferta === oferta && p.oferta_teer !== null ? p.oferta_teer : p.teer

function requisitoOferta(p: PerfilProgramas, oferta: Oferta, texto: string, paso: string) {
  if (p.oferta !== oferta) return pasoGrande(falta(texto, paso))
  if (p.oferta_teer === null)
    return pregunta(texto, '¿Qué nivel (TEER) tiene el puesto que te ofrecen?')
  return si(true, texto, paso)
}

function requisitoExperiencia(
  p: PerfilProgramas,
  oferta: Oferta,
  anios: number | null,
  ventana: number,
  aceptadas: Partial<Record<Teer, Teer[]>>,
  texto: string,
): Requisito {
  const paso = `Sumar 1 año (1.560 horas) de trabajo pagado en los últimos ${ventana} años, en una ocupación de nivel parecido al puesto que buscas.`
  if (anios === null)
    return pregunta(texto, `¿Cuántos años trabajaste en los últimos ${ventana} años?`)
  if (anios < 1) return falta(texto, paso)
  if (p.teer === null) return pregunta(texto, '¿Qué nivel (TEER) tiene tu ocupación?')
  // Sin oferta todavía: la experiencia sirve si existe algún puesto que la acepte.
  const objetivo = p.oferta === oferta ? p.oferta_teer : null
  const sirve =
    objetivo === null
      ? Object.values(aceptadas).some((lista) => lista?.includes(p.teer as Teer))
      : (aceptadas[objetivo]?.includes(p.teer) ?? false)
  return si(sirve, texto, paso)
}

function requisitoIdiomaPorTeer(
  p: PerfilProgramas,
  teer: Teer | null,
  tabla: Partial<Record<Teer, number>>,
) {
  if (teer === null) {
    return pregunta(
      'Idioma según el nivel del puesto',
      '¿Qué nivel (TEER) tiene el puesto que buscas?',
    )
  }
  const nivel = tabla[teer]
  if (nivel === undefined) {
    return falta(
      'Idioma según el nivel del puesto',
      'Este programa no recibe puestos de ese nivel (TEER).',
    )
  }
  return requisitoIdioma(p, nivel)
}

export function evaluarAtlantico(p: PerfilProgramas) {
  const a = R.aip
  const teer = teerObjetivo(p, 'atlantico')
  const postsecundaria =
    teer !== null && (a.educacion_postsecundaria_teer as readonly number[]).includes(teer)
  return evaluacion({
    id: 'aip',
    nombre: 'Programa del Atlántico',
    oficial: 'Atlantic Immigration Program (AIP)',
    tipo: 'residencia',
    resumen:
      'Residencia con oferta de un empleador designado en Nuevo Brunswick, Nueva Escocia, Isla del Príncipe Eduardo o Terranova y Labrador. Acepta puestos TEER 4.',
    requisitos: [
      requisitoOferta(
        p,
        'atlantico',
        'Oferta de un empleador designado del Atlántico (tiempo completo, todo el año)',
        'Buscar empleo con los empleadores designados que publica cada provincia del Atlántico.',
      ),
      requisitoExperiencia(
        p,
        'atlantico',
        p.anios_5,
        a.ventana_anios,
        a.experiencia_por_oferta,
        '1 año (1.560 horas) de trabajo en los últimos 5 años, TEER 0 a 4',
      ),
      si(
        educacionAlMenos(p.educacion, postsecundaria ? 'postsecundaria_1' : 'secundaria'),
        postsecundaria
          ? '1 año de estudios postsecundarios (para puestos TEER 0 y 1)'
          : 'Secundaria terminada (para puestos TEER 2, 3 y 4)',
        postsecundaria
          ? 'Completar un programa postsecundario de al menos 1 año, o buscar un puesto TEER 2 a 4.'
          : 'Terminar la secundaria (bachillerato) y pedir su evaluación (ECA).',
      ),
      requisitoIdiomaPorTeer(p, teer, a.clb_por_teer),
      requisitoFondos(p, a.fondos, p.permiso_trabajo_canada),
    ],
    notas: [
      'Si te graduaste de un programa de 2 años o más en una institución del Atlántico, puedes estar exento de la experiencia.',
      'También pide un plan de instalación de una organización de servicios de asentamiento.',
    ],
    fuentes: [F.aip_oferta, F.aip_experiencia, F.aip_educacion, F.aip_idioma, F.aip_fondos],
  })
}

function experienciaPilotos(p: PerfilProgramas, oferta: Oferta) {
  return requisitoExperiencia(
    p,
    oferta,
    p.anios_3,
    R.pilotos.ventana_anios,
    R.pilotos.experiencia_por_oferta,
    '1 año (1.560 horas) de trabajo relacionado en los últimos 3 años',
  )
}

const educacionPilotos = (p: PerfilProgramas) =>
  si(
    educacionAlMenos(p.educacion, 'secundaria'),
    'Secundaria terminada o más, con evaluación (ECA) si estudiaste fuera de Canadá',
    'Terminar la secundaria (bachillerato) y pedir su evaluación (ECA).',
  )

const NOTA_EXTRANJERO =
  'La página oficial no dice si la experiencia tiene que ser en Canadá: aquí se cuenta toda, confírmalo antes de decidir.'

const NOTA_GRADUADOS =
  'Quien se graduó en una institución pública de la comunidad puede estar exento de la experiencia.'

export function evaluarRural(p: PerfilProgramas) {
  const s = R.pilotos
  return evaluacion({
    id: 'rcip',
    nombre: 'Piloto de comunidades rurales',
    oficial: 'Rural Community Immigration Pilot (RCIP)',
    tipo: 'residencia',
    resumen: `Residencia con oferta de un empleador designado en una de ${s.comunidades_rurales.length} comunidades rurales. Acepta todos los niveles de puesto, desde idioma nivel 4.`,
    requisitos: [
      requisitoOferta(
        p,
        'rural',
        'Oferta de un empleador designado por la comunidad',
        `Buscar empleo con los empleadores que publica cada comunidad: ${s.comunidades_rurales.join(', ')}.`,
      ),
      experienciaPilotos(p, 'rural'),
      educacionPilotos(p),
      requisitoIdiomaPorTeer(p, teerObjetivo(p, 'rural'), s.rcip_clb_por_teer),
      requisitoFondos(p, s.fondos, p.permiso_trabajo_canada),
    ],
    notas: [
      NOTA_GRADUADOS,
      NOTA_EXTRANJERO,
      'La comunidad revisa que el puesto esté en un sector prioritario antes de recomendarte.',
    ],
    fuentes: [F.comunidades, F.rcip_experiencia, F.rcip_educacion, F.rcip_idioma, F.rcip_fondos],
  })
}

export function evaluarFrancofono(p: PerfilProgramas) {
  const s = R.pilotos
  return evaluacion({
    id: 'fcip',
    nombre: 'Piloto de comunidades francófonas',
    oficial: 'Francophone Community Immigration Pilot (FCIP)',
    tipo: 'residencia',
    resumen: `Residencia con oferta de un empleador designado en una de ${s.comunidades_francofonas.length} comunidades francófonas fuera de Quebec. Pide francés nivel 5.`,
    requisitos: [
      requisitoOferta(
        p,
        'francofona',
        'Oferta de un empleador designado por la comunidad',
        `Buscar empleo con los empleadores que publica cada comunidad: ${s.comunidades_francofonas.join(', ')}.`,
      ),
      experienciaPilotos(p, 'francofona'),
      educacionPilotos(p),
      si(
        francesAlcanza(p, parejo(s.fcip_nclc)),
        `Francés nivel ${s.fcip_nclc} (NCLC) en las cuatro habilidades`,
        `Aprender francés hasta NCLC ${s.fcip_nclc} y rendir TEF o TCF Canada.`,
      ),
      requisitoFondos(p, s.fondos, p.permiso_trabajo_canada),
    ],
    notas: [NOTA_GRADUADOS, NOTA_EXTRANJERO],
    fuentes: [F.comunidades, F.fcip_experiencia, F.fcip_educacion, F.fcip_idioma, F.fcip_fondos],
  })
}
