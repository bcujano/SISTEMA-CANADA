import type { Fuente } from '../tipos'

// Cada fuente se leyó en canada.ca en la fecha indicada. Si una página cambia, se agrega una
// versión nueva de la regla con su propia fuente: nunca se edita una ya publicada.

export const FUENTE_CRS: Fuente = {
  organismo: 'IRCC',
  titulo: 'Comprehensive Ranking System (CRS) criteria – Express Entry',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html',
  verificado_en: '2026-12-24',
  fecha_pagina: '2026-11-03',
}

export const FUENTE_SALARIO_ALTO: Fuente = {
  organismo: 'IRCC',
  titulo: 'High-wage occupations – Express Entry',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/high-wage.html',
  verificado_en: '2026-12-24',
  fecha_pagina: '2026-11-23',
}

export const FUENTE_IDIOMAS: Fuente = {
  organismo: 'IRCC',
  titulo: 'Language test equivalency charts – Express Entry',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-requirements/language-testing.html',
  verificado_en: '2026-10-18',
  fecha_pagina: '2026-10-16',
}

export const FUENTE_FSW: Fuente = {
  organismo: 'IRCC',
  titulo: 'Six selection factors – Federal Skilled Worker Program',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers/six-selection-factors-federal-skilled-workers.html',
  verificado_en: '2026-10-18',
  fecha_pagina: '2026-10-16',
}

export const FUENTE_FSW_EDUCACION: Fuente = {
  organismo: 'IRCC',
  titulo: 'Federal skilled workers selection criteria: Education (instrucciones operativas)',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/permanent-residence/economic-classes/federal-skilled-workers/selection-criteria-education.html',
  verificado_en: '2026-10-18',
  fecha_pagina: null,
}

export const FUENTE_FONDOS: Fuente = {
  organismo: 'IRCC',
  titulo: 'Proof of funds – Express Entry',
  url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html',
  verificado_en: '2026-10-18',
  fecha_pagina: '2026-10-16',
}

export const FUENTE_RONDAS: Fuente = {
  organismo: 'IRCC',
  titulo: 'Rondas de invitaciones de Express Entry (datos oficiales en JSON)',
  url: 'https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json',
  verificado_en: '2026-10-18',
  fecha_pagina: null,
}
