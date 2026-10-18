import type { Fuente } from '../tipos'

/**
 * Requisitos mínimos de cada vía, leídos en canada.ca el 2026-10-18. Cada valor tiene su
 * página oficial; lo que la página no dice (por ejemplo, si el piloto rural acepta experiencia
 * fuera de Canadá) no se asume: el motor lo deja como pregunta o como nota.
 */

const IRCC = 'https://www.canada.ca/en/immigration-refugees-citizenship/services'
const verificado = (titulo: string, ruta: string, fecha_pagina: string | null): Fuente => ({
  organismo: 'IRCC',
  titulo,
  url: `${IRCC}/${ruta}`,
  verificado_en: '2026-10-18',
  fecha_pagina,
})

export const FUENTES_PROGRAMAS = {
  idiomas_ee: verificado(
    'Language requirements – Express Entry',
    'immigrate-canada/express-entry/documents/language-requirements.html',
    '2026-10-16',
  ),
  fsw: verificado(
    'Federal Skilled Worker Program – eligibility',
    'immigrate-canada/express-entry/eligibility/federal-skilled-workers.html',
    '2026-10-16',
  ),
  cec: verificado(
    'Canadian Experience Class – eligibility',
    'immigrate-canada/express-entry/eligibility/canadian-experience-class.html',
    '2026-10-16',
  ),
  fst: verificado(
    'Federal Skilled Trades Program – eligibility',
    'immigrate-canada/express-entry/eligibility/skilled-trades.html',
    '2026-10-16',
  ),
  pnp: verificado(
    'Provincial Nominee Program',
    'immigrate-canada/provincial-nominees.html',
    '2026-09-14',
  ),
  aip_experiencia: verificado(
    'Atlantic Immigration Program – work experience',
    'immigrate-canada/atlantic-immigration/how-to-immigrate/work-experience.html',
    '2026-05-28',
  ),
  aip_idioma: verificado(
    'Atlantic Immigration Program – language testing',
    'immigrate-canada/atlantic-immigration/language-testing.html',
    '2026-05-28',
  ),
  aip_educacion: verificado(
    'Atlantic Immigration Program – education assessment',
    'immigrate-canada/atlantic-immigration/education-assessment.html',
    '2026-06-22',
  ),
  aip_fondos: verificado(
    'Atlantic Immigration Program – proof of funds',
    'immigrate-canada/atlantic-immigration/proof-funds.html',
    '2026-05-28',
  ),
  aip_oferta: verificado(
    'Atlantic Immigration Program – get a job offer',
    'immigrate-canada/atlantic-immigration/how-to-immigrate/job-offer.html',
    '2026-09-22',
  ),
  rcip_experiencia: verificado(
    'Rural Community Immigration Pilot – work experience',
    'immigrate-canada/rural-franco-pilots/rural-immigration/eligibility/work-experience.html',
    '2025-08-13',
  ),
  rcip_idioma: verificado(
    'Rural Community Immigration Pilot – language test',
    'immigrate-canada/rural-franco-pilots/rural-immigration/eligibility/language-test.html',
    '2025-08-13',
  ),
  rcip_educacion: verificado(
    'Rural Community Immigration Pilot – education assessment',
    'immigrate-canada/rural-franco-pilots/rural-immigration/eligibility/education-assessment.html',
    '2026-02-19',
  ),
  rcip_fondos: verificado(
    'Rural Community Immigration Pilot – proof of funds',
    'immigrate-canada/rural-franco-pilots/rural-immigration/eligibility/proof-funds.html',
    '2025-09-03',
  ),
  fcip_experiencia: verificado(
    'Francophone Community Immigration Pilot – work experience',
    'immigrate-canada/rural-franco-pilots/franco-immigration/eligibility/work-experience.html',
    '2025-08-13',
  ),
  fcip_idioma: verificado(
    'Francophone Community Immigration Pilot – language test',
    'immigrate-canada/rural-franco-pilots/franco-immigration/eligibility/language-test.html',
    '2025-09-08',
  ),
  fcip_educacion: verificado(
    'Francophone Community Immigration Pilot – education assessment',
    'immigrate-canada/rural-franco-pilots/franco-immigration/eligibility/education-assessment.html',
    '2026-02-19',
  ),
  fcip_fondos: verificado(
    'Francophone Community Immigration Pilot – proof of funds',
    'immigrate-canada/rural-franco-pilots/franco-immigration/eligibility/proof-funds.html',
    '2025-09-03',
  ),
  comunidades: verificado(
    'Rural and francophone community immigration pilots',
    'immigrate-canada/rural-franco-pilots.html',
    '2026-08-31',
  ),
  pgwp: verificado(
    'Post-graduation work permit – eligibility',
    'study-canada/work/after-graduation/eligibility.html',
    '2026-06-24',
  ),
  iec: verificado(
    'International Experience Canada – eligibility by country',
    'work-canada/iec/eligibility/eligibility-by-country.html',
    '2026-08-07',
  ),
} as const

/** TEER 0 a 5 de la NOC 2021: 0 gerencia, 1 universidad, 2–3 técnico u oficio, 4–5 sin estudios. */
export type Teer = 0 | 1 | 2 | 3 | 4 | 5

export const REQUISITOS_2026_10 = {
  id: 'programas-2026-10-18',
  fsw: { clb_minimo: 7, experiencia_anios: 1, ventana_anios: 10, teer: [0, 1, 2, 3] },
  cec: {
    /** CLB 7 para TEER 0 y 1; CLB 5 para TEER 2 y 3. */
    clb_por_teer: { 0: 7, 1: 7, 2: 5, 3: 5 } as Partial<Record<Teer, number>>,
    experiencia_anios: 1,
    ventana_anios: 3,
  },
  fst: {
    /** Habla y escucha CLB 5; lectura y escritura CLB 4. */
    clb: { habla: 5, escucha: 5, lectura: 4, escritura: 4 },
    experiencia_anios: 2,
    ventana_anios: 5,
  },
  aip: {
    clb_por_teer: { 0: 5, 1: 5, 2: 5, 3: 5, 4: 4 } as Partial<Record<Teer, number>>,
    experiencia_anios: 1,
    ventana_anios: 5,
    /** Experiencia aceptada según el TEER de la oferta: el mismo TEER o uno de nivel más alto. */
    experiencia_por_oferta: {
      0: [0, 1, 2, 3, 4],
      1: [1, 2, 3, 4],
      2: [2, 3, 4],
      3: [3, 4],
      4: [4],
    } as Partial<Record<Teer, Teer[]>>,
    /** TEER 0 y 1 piden 1 año de postsecundaria; TEER 2 a 4, secundaria. */
    educacion_postsecundaria_teer: [0, 1],
    fondos: {
      moneda: 'CAD',
      por_tamano: [3815, 4750, 5840, 7090, 8042, 9070, 10098],
      adicional: 1028,
    },
  },
  /** Piloto rural (RCIP) y francófono (FCIP): misma experiencia y fondos; idioma distinto. */
  pilotos: {
    experiencia_anios: 1,
    ventana_anios: 3,
    experiencia_por_oferta: {
      0: [0, 1, 2, 3],
      1: [0, 1, 2, 3],
      2: [1, 2, 3, 4],
      3: [2, 3, 4],
      4: [2, 3, 4],
      // TEER 5: misma ocupación de 5 dígitos; se pregunta aparte.
      5: [5],
    } as Partial<Record<Teer, Teer[]>>,
    rcip_clb_por_teer: { 0: 6, 1: 6, 2: 5, 3: 5, 4: 4, 5: 4 } as Partial<Record<Teer, number>>,
    fcip_nclc: 5,
    fondos: {
      moneda: 'CAD',
      por_tamano: [10507, 13080, 16080, 19524, 22143, 24975, 27806],
      adicional: 2831,
    },
    comunidades_rurales: [
      'Pictou County (NS)',
      'North Bay (ON)',
      'Sudbury (ON)',
      'Timmins (ON)',
      'Sault Ste. Marie (ON)',
      'Thunder Bay (ON)',
      'Steinbach (MB)',
      'Altona/Rhineland (MB)',
      'Brandon (MB)',
      'Moose Jaw (SK)',
      'Claresholm (AB)',
      'West Kootenay (BC)',
      'North Okanagan Shuswap (BC)',
      'Peace Liard (BC)',
    ],
    comunidades_francofonas: [
      'Península Acadia (NB)',
      'Sudbury (ON)',
      'Timmins (ON)',
      'Superior East (ON)',
      'St. Pierre Jolys (MB)',
      'Kelowna (BC)',
    ],
  },
  pgwp: { clb_universidad: 7, clb_college: 5, programa_minimo_meses: 8 },
  /** Solo los países de Latinoamérica que la página oficial lista hoy, con su rango de edad. */
  iec: {
    paises: { CL: { edad_min: 18, edad_max: 35 }, CR: { edad_min: 18, edad_max: 35 } } as Record<
      string,
      { edad_min: number; edad_max: number }
    >,
  },
} as const
