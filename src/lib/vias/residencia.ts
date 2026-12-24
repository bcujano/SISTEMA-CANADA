import { aplica, cerrada, falta, frances, noHoy, posible } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const CA = 'https://www.canada.ca/en/immigration-refugees-citizenship'

export const RESIDENCIA: Via[] = [
  {
    id: 'express-entry',
    nombre: 'Express Entry (FSW, CEC, oficios)',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'El sistema federal de puntos (CRS). Invita por rondas generales y por categorías. Tu cálculo exacto está en «Mi puntaje» y «Mis caminos».',
    requisitos: [
      'Requisitos de cada programa calculados por el sistema con sus fuentes oficiales.',
      'Desde el 2026-11-03 una oferta de empleo suma 50, 70 o 100 puntos CRS solo si la ocupación está en la lista oficial de salario alto; ya no pide LMIA.',
    ],
    falla:
      'Puntaje por debajo de los cortes; experiencia mal asignada a una NOC; idioma sin examen.',
    valida: 'RCIC o abogado',
    fuente: {
      url: `${CA}/services/immigrate-canada/express-entry.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.ingles === 'ninguno' && !frances(e)
        ? noHoy(
            'Sin un examen de inglés o francés no se puede entrar al grupo.',
            'Un examen oficial de idioma (IELTS, CELPIP, PTE, TEF o TCF).',
          )
        : posible('Revisa tu puntaje y los caminos que el sistema ya calculó.'),
  },
  {
    id: 'ee-categoria-frances',
    nombre: 'Express Entry · categoría francés',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Rondas solo para quien demuestra francés. En 2026 fueron las de cortes más bajos (prensa: entre 393 y 419 en el primer semestre).',
    requisitos: [
      'Nivel NCLC 7 en las cuatro habilidades de francés, con examen reconocido (TEF o TCF).',
    ],
    falla: 'Francés sin examen o por debajo del nivel; reglas que cambian cada año.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.frances === 'avanzado'
        ? aplica('Tu francés puede abrir la categoría con los cortes más bajos.')
        : e.frances === ''
          ? falta('¿Qué nivel de francés tienes?')
          : posible(
              'El francés es la palanca más grande disponible hoy.',
              'Llegar a NCLC 7 en francés y presentar el TEF o el TCF.',
            ),
  },
  {
    id: 'ee-categorias-ocupacion',
    nombre: 'Express Entry · categorías por ocupación',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Rondas para salud, STEM, oficios, educación y transporte, entre otras (10 categorías en 2026). Exigen 12 meses en una ocupación de la lista en los últimos 3 años.',
    requisitos: [
      '12 meses de experiencia en una ocupación de la lista (en Canadá o fuera, según la categoría).',
    ],
    falla: 'Ocupación fuera de la lista; experiencia que no coincide con las funciones de la NOC.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      ['salud', 'stem', 'oficios', 'educacion', 'transporte'].includes(e.area)
        ? posible(
            'Tu área está entre las categorías con rondas propias. Confirma que tu NOC esté en la lista.',
          )
        : e.area === ''
          ? falta('¿En qué área trabajas?')
          : noHoy(
              'Tu área no tiene categoría propia.',
              'Una ocupación de la lista con 12 meses de experiencia, o la categoría de francés.',
            ),
  },
  {
    id: 'pnp',
    nombre: 'Nominación provincial (PNP)',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Cada provincia elige gente para sus necesidades. Asignación federal 2026: 91.500 (plan de niveles). Varias corrientes se cerraron o rediseñaron en 2026 (Ontario, Manitoba, Nueva Escocia).',
    requisitos: [
      'Depende de cada corriente: casi siempre oferta de empleo, estudio o experiencia en la provincia, o sector prioritario.',
    ],
    falla: 'Corriente cerrada o con cupo lleno; sin oferta ni arraigo en la provincia.',
    valida: 'La provincia y un RCIC',
    fuente: {
      url: `${CA}/services/immigrate-canada/provincial-nominees.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.oferta_empleo === 'si'
        ? aplica('Con oferta de empleo se abren corrientes provinciales de empleadores.')
        : posible(
            'Buscar una oferta en provincias con corrientes abiertas es la vía más usada.',
            'Una oferta de empleo de un empleador de la provincia (usa «Empleadores»).',
          ),
  },
  {
    id: 'atlantico',
    nombre: 'Programa de Inmigración del Atlántico',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Residencia con oferta de un empleador designado en Nuevo Brunswick, Nueva Escocia, Isla del Príncipe Eduardo o Terranova y Labrador. 4.000 lugares en 2026.',
    requisitos: ['Oferta de un empleador designado y respaldo de la provincia.'],
    falla: 'Empleador no designado; cambiar de empleador sin carta nueva.',
    valida: 'La provincia',
    fuente: {
      url: `${CA}/services/immigrate-canada/atlantic-immigration.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.oferta_empleo === 'si'
        ? posible('Si tu oferta es de un empleador designado del Atlántico, aplica.')
        : posible(
            'Es de las vías más accesibles si consigues oferta allí.',
            'Una oferta de un empleador designado del Atlántico.',
          ),
  },
  {
    id: 'pilotos-comunidades',
    nombre: 'Pilotos de comunidades rurales y francófonas',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Comunidades participantes recomiendan a candidatos con oferta local. El francófono es para fuera de Quebec.',
    requisitos: [
      'Oferta en una comunidad participante y su recomendación; el francófono exige francés.',
    ],
    falla: 'Cupo de la comunidad lleno; sector no cubierto.',
    valida: 'La organización de desarrollo económico de la comunidad',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: (e) =>
      frances(e)
        ? posible('Con francés, el piloto francófono suma una vía con menos competencia.')
        : posible(
            'Comunidades pequeñas buscan gente; requiere oferta local.',
            'Una oferta en una comunidad participante.',
          ),
  },
  {
    id: 'quebec-pstq',
    nombre: 'Quebec · PSTQ',
    grupo: 'residencia',
    estado: 'limitada',
    resumen:
      'Quebec selecciona por su cuenta. El PEQ terminó; el PSTQ exige francés y residencia en Quebec (prensa, 2026).',
    requisitos: [
      'Francés (por ejemplo oral 7 y escrito 5 para TEER 0-2 en la ronda del 2026-02-23, según prensa); 12 meses de experiencia en los últimos 5 años.',
    ],
    falla: 'Sin francés; no vivir en Quebec.',
    valida: 'El MIFI de Quebec y un RCIC',
    fuente: { url: 'https://www.quebec.ca/en/immigration', fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      e.frances === 'avanzado'
        ? posible('Tu francés hace viable Quebec.')
        : noHoy('Quebec exige francés.', 'Llegar a un nivel intermedio-avanzado de francés.'),
  },
  {
    id: 'transicion-trabajadores',
    nombre: 'Iniciativa única: trabajadores temporales a residencia',
    grupo: 'residencia',
    estado: 'temporal',
    resumen:
      'Plan de niveles 2026: hasta 33.000 trabajadores en dos años, en sectores en demanda y zonas rurales. Criterios finos sin confirmar.',
    requisitos: [
      'Estar en Canadá con permiso de trabajo (criterios por publicar o sin verificar).',
    ],
    falla: 'No estar en Canadá con permiso de trabajo.',
    valida: 'RCIC',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.en_canada === 'trabajador'
        ? posible('Si trabajas en Canadá, vigila esta iniciativa.')
        : noHoy('Es para quien ya trabaja en Canadá.', 'Entrar primero con un permiso de trabajo.'),
  },
  {
    id: 'start-up-visa',
    nombre: 'Start-up Visa',
    grupo: 'residencia',
    estado: 'cerrada',
    resumen:
      'Cerrada a solicitudes nuevas desde el 2025-12-31. Anunciaron un piloto de reemplazo sin fechas ni criterios (prensa).',
    requisitos: [],
    falla: 'Cerrada.',
    valida: 'Abogado',
    fuente: {
      url: `${CA}/services/immigrate-canada/start-visa.html`,
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: cerrada(
      'Emprender por una corriente provincial de empresarios o por un tratado (inversionista).',
    ),
  },
  {
    id: 'autoempleo',
    nombre: 'Personas autoempleadas (artistas, atletas)',
    grupo: 'residencia',
    estado: 'pausada',
    resumen: 'Pausado desde el 2024-04-30, sin fecha de reapertura (prensa).',
    requisitos: [],
    falla: 'Pausado.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/immigrate-canada/self-employed.html`,
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: cerrada('Otras vías de trabajo o de provincia para tu área.'),
  },
  {
    id: 'cuidadores-pr',
    nombre: 'Cuidadores en el hogar (residencia)',
    grupo: 'residencia',
    estado: 'pausada',
    resumen:
      'Sin solicitudes nuevas; las instrucciones vigentes llegan a 2030 según prensa. El permiso de trabajo con LMIA sigue existiendo.',
    requisitos: [],
    falla: 'Pausado.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/immigrate-canada/caregivers.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.area === 'cuidado'
        ? noHoy(
            'La vía de residencia está pausada.',
            'Un permiso de trabajo con LMIA como cuidador y luego Express Entry o provincia.',
          )
        : cerrada('—')(),
  },
  {
    id: 'agroalimentario',
    nombre: 'Piloto agroalimentario',
    grupo: 'residencia',
    estado: 'cerrada',
    resumen: 'Terminó el 2025-05-14; solo se procesan las solicitudes ya recibidas.',
    requisitos: [],
    falla: 'Cerrado.',
    valida: '—',
    fuente: {
      url: `${CA}/services/immigrate-canada/agri-food-pilot.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: cerrada(
      'Trabajo agrícola temporal (SAWP o LMIA agrícola) y luego una corriente provincial.',
    ),
  },
]
