import { aplica, falta, noHoy, posible } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const CA = 'https://www.canada.ca/en/immigration-refugees-citizenship'
const TOPE = `${CA}/news/notices/2026-provincial-territorial-allocations-under-international-student-cap.html`

export const ESTUDIO: Via[] = [
  {
    id: 'estudio-permiso',
    nombre: 'Permiso de estudio (con carta PAL/TAL)',
    grupo: 'estudio',
    estado: 'limitada',
    resumen:
      'Tope nacional 2026: hasta 408.000 permisos. Casi todos necesitan la carta de atestación provincial (PAL/TAL) que da la escuela según su cupo.',
    requisitos: [
      'Carta de aceptación de una institución designada (DLI) y su carta PAL/TAL.',
      'Prueba de fondos: 23.448 CAD para vivir (una persona, fuera de Quebec) más matrícula y transporte, desde el 2026-09-01 (prensa; confirmar en canada.ca).',
    ],
    falla: 'Cupo agotado en la escuela; dinero sin origen claro; dudas de que saldrás al terminar.',
    valida: 'RCIC y la escuela',
    fuente: { url: TOPE, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.dinero === 'poco'
        ? noHoy(
            'Sin fondos suficientes, la negativa es muy probable.',
            'Ahorro con origen claro, una beca o un posgrado financiado.',
          )
        : e.dinero === ''
          ? falta('¿Con cuánto dinero cuentas?')
          : posible('Estudiar abre trabajo después (PGWP) y puntos por educación canadiense.'),
  },
  {
    id: 'posgrado-sin-pal',
    nombre: 'Maestría o doctorado en institución pública',
    grupo: 'estudio',
    estado: 'abierta',
    resumen:
      'Desde el 2026-01-01, maestría y doctorado en una institución pública no necesitan carta PAL/TAL. Un posgrado de investigación con estipendio puede cubrir la prueba de fondos.',
    requisitos: [
      'Admisión a un posgrado en institución pública; prueba de fondos e intención de estudio genuina.',
    ],
    falla: 'Sin carta de supervisor no hay admisión en investigación.',
    valida: 'La universidad y un RCIC',
    fuente: { url: TOPE, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.universitario === 'si'
        ? posible(
            'Con título universitario, el posgrado es una puerta sin carta provincial.',
            'Admisión y, si el dinero es poco, un posgrado de investigación con estipendio.',
          )
        : e.universitario === ''
          ? falta('¿Tienes título universitario?')
          : noHoy('Pide título universitario.', 'Terminar una licenciatura.'),
  },
  {
    id: 'pgwp',
    nombre: 'Permiso de trabajo posgraduación (PGWP)',
    grupo: 'estudio',
    estado: 'limitada',
    resumen:
      'Tras estudiar 8 meses o más en un programa elegible. La lista de campos de estudio para diplomas no universitarios está congelada todo 2026 (prensa).',
    requisitos: ['Programa elegible; resultado de idioma; un solo PGWP en la vida.'],
    falla: 'Programa fuera de la lista; idioma insuficiente; pedirlo tarde.',
    valida: 'RCIC',
    fuente: {
      url: `${CA}/services/study-canada/work/after-graduation/about.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.en_canada === 'estudiante'
        ? aplica('Estás estudiando en Canadá: planifica tu PGWP desde ya.')
        : posible(
            'Es el paso que convierte el estudio en experiencia canadiense.',
            'Estudiar un programa elegible.',
          ),
  },
  {
    id: 'beca-elap',
    nombre: 'Beca ELAP (intercambio corto)',
    grupo: 'estudio',
    estado: 'limitada',
    resumen:
      'Becas de 4 a 6 meses para estudiantes de universidades de Latinoamérica y el Caribe. No da residencia por sí sola, pero abre contactos y experiencia en Canadá. El ciclo 2026-27 cerró el 2026-03-31.',
    requisitos: [
      'Estar matriculado a tiempo completo en una universidad de tu país; lo tramita la universidad canadiense.',
    ],
    falla: 'Solo se pide desde la universidad de origen.',
    valida: 'La oficina internacional de tu universidad',
    fuente: {
      url: 'https://www.educanada.ca/scholarships-bourses/news-nouvelles/2026/2026-01-22.aspx?lang=eng',
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.estudia_hoy === 'si'
        ? posible('Estás estudiando: pregunta en tu universidad por ELAP para el próximo ciclo.')
        : noHoy(
            'Es para estudiantes universitarios activos.',
            'Estar matriculado en una universidad de tu país.',
          ),
  },
  {
    id: 'credenciales',
    nombre: 'Reconocimiento de títulos y profesiones reguladas',
    grupo: 'estudio',
    estado: 'abierta',
    resumen:
      'La evaluación de credenciales (ECA: WES, ICAS, IQAS, CES, ICES) suma puntos. Médicos, enfermería, ingeniería, docencia y abogacía necesitan además la licencia del colegio provincial.',
    requisitos: [
      'ECA para Express Entry; licencia del colegio para ejercer una profesión regulada.',
    ],
    falla: 'Documentos no enviados directo por la universidad; ejercer sin licencia es ilegal.',
    valida: 'El organismo de evaluación y el colegio profesional',
    fuente: {
      url: `${CA}/corporate/partners-service-providers/foreign-educational-credential-assessment.html`,
      fecha: F,
      verificacion: 'oficial',
    },
    evaluar: (e) =>
      e.universitario === 'si'
        ? posible('Evalúa tu título: suma puntos y ordena tu plan de licencia.')
        : noHoy('Aplica a títulos postsecundarios.', 'Un título técnico o universitario.'),
  },
]
