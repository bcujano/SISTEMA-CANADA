import { aplica, cerrada, falta, noHoy, posible } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const CA = 'https://www.canada.ca/en/immigration-refugees-citizenship'

export const FAMILIA: Via[] = [
  {
    id: 'ciudadania-descendencia',
    nombre: 'Ciudadanía por descendencia (ley C-3)',
    grupo: 'familia',
    estado: 'abierta',
    resumen:
      'Desde el 2025-12-15, hijos y nietos de canadienses nacidos fuera pueden ser ciudadanos aunque antes los excluía el límite de la primera generación. No es inmigrar: es reconocer que ya eres canadiense.',
    requisitos: [
      'Nacidos antes del 2025-12-15 que habrían sido ciudadanos salvo por el límite: reconocidos.',
      'Nacidos después: el padre o madre canadiense debe tener 1.095 días de presencia física en Canadá antes del nacimiento.',
    ],
    falla: 'Actas faltantes o cadena de filiación que no se puede probar.',
    valida: 'Abogado o RCIC',
    fuente: {
      url: `${CA}/news/2025/12/bill-c-3-an-act-to-amend-the-citizenship-act-2025-comes-into-effect.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.ascendencia_canadiense === 'si'
        ? aplica(
            'Tu ascendencia canadiense puede hacerte ciudadano: pide el certificado de ciudadanía.',
          )
        : e.ascendencia_canadiense === ''
          ? falta('¿Tu padre, madre, abuelo o abuela es o fue canadiense?')
          : noHoy('No aplica sin ascendencia canadiense.', '—'),
  },
  {
    id: 'pareja',
    nombre: 'Patrocinio de cónyuge o pareja',
    grupo: 'familia',
    estado: 'abierta',
    resumen:
      'Tu pareja ciudadana o residente permanente te patrocina, desde fuera o dentro de Canadá. Desde dentro, puede haber permiso de trabajo abierto.',
    requisitos: [
      'Relación genuina (no hecha para migrar); el patrocinador firma un compromiso de 3 años.',
    ],
    falla:
      'Respuestas contradictorias en entrevista; relación corta sin pruebas; matrimonio por conveniencia (fraude grave).',
    valida: 'RCIC o abogado',
    fuente: {
      url: `${CA}/services/immigrate-canada/family-sponsorship/spouse-partner-children.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.pareja_canadiense === 'si'
        ? aplica('Tu pareja puede patrocinarte.')
        : e.pareja_canadiense === ''
          ? falta('¿Tu pareja es ciudadana o residente permanente de Canadá?')
          : noHoy('Necesita una pareja ciudadana o residente.', '—'),
  },
  {
    id: 'super-visa',
    nombre: 'Súper Visa para padres y abuelos',
    grupo: 'familia',
    estado: 'abierta',
    resumen:
      'Visa de 10 años con estancias de hasta 5 años para padres y abuelos de ciudadanos o residentes. Desde el 2026-03-31 el ingreso del anfitrión se puede probar con cualquiera de los dos años fiscales previos.',
    requisitos: [
      'Seguro médico privado de al menos un año; carta de invitación; ingreso mínimo del anfitrión; examen médico.',
    ],
    falla: 'Seguro mal contratado; ingreso bajo el mínimo.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/visit-canada/parent-grandparent-super-visa/eligibility.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.familia_canadiense === 'si'
        ? posible('Si tu hijo o nieto es ciudadano o residente, te puede invitar.')
        : noHoy('Necesita un hijo o nieto ciudadano o residente.', '—'),
  },
  {
    id: 'padres-abuelos-pr',
    nombre: 'Residencia para padres y abuelos (PGP)',
    grupo: 'familia',
    estado: 'pausada',
    resumen:
      'Hoy no recibe solicitudes nuevas; quedan 15.000 admisiones por año para lo ya recibido. Tiempos oficiales: 23 meses (46 en Quebec).',
    requisitos: [],
    falla: 'Sin recepción de solicitudes.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/corporate/transparency/committees/cimm-mar-23-2026/family-reunification.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: cerrada('La Súper Visa mientras tanto.'),
  },
  {
    id: 'ultimo-familiar',
    nombre: 'Patrocinio del «último familiar»',
    grupo: 'familia',
    estado: 'abierta',
    resumen:
      'Un ciudadano o residente sin ningún otro familiar patrocinable (ni en Canadá) puede patrocinar a un pariente. Muy excepcional y difícil de probar.',
    requisitos: [
      'Que el patrocinador no tenga cónyuge, hijos, padres, abuelos, hermanos, sobrinos ni tíos patrocinables.',
    ],
    falla: 'Existe cualquier otro pariente elegible.',
    valida: 'Abogado',
    fuente: {
      url: `${CA}/services/immigrate-canada/family-sponsorship.html`,
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.familia_canadiense === 'si'
        ? posible('Si tu familiar en Canadá no tiene a nadie más, pregunta a un abogado.')
        : noHoy('Necesita un familiar ciudadano o residente.', '—'),
  },
]
