import { aplica, noHoy, posible } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const CA = 'https://www.canada.ca/en/immigration-refugees-citizenship'
const LEY = 'https://laws-lois.justice.gc.ca/eng/acts/i-2.5'

const enCanada = (en: string) => en !== '' && en !== 'no'

export const HUMANITARIAS: Via[] = [
  {
    id: 'humanitaria-h-c',
    nombre: 'Razones humanitarias y compasivas (art. 25)',
    grupo: 'humanitaria',
    estado: 'abierta',
    resumen:
      'Residencia por razones excepcionales cuando no hay otra vía: arraigo largo en Canadá, hijos afectados (interés superior del niño), salud. No sirve para alegar riesgos de asilo.',
    requisitos: [
      'Pedirla con pruebas de arraigo y dificultad; no hay plazo, pero tras una negativa de asilo hay que esperar 12 meses (con excepciones).',
    ],
    falla: 'Usarla como atajo cuando sí existe otra vía; pocas pruebas.',
    valida: 'Abogado',
    fuente: { url: `${LEY}/section-25.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      enCanada(e.en_canada)
        ? posible('Si llevas tiempo en Canadá y sin otra vía, un abogado puede evaluarla.')
        : noHoy(
            'Desde fuera es aún más excepcional.',
            'Arraigo real en Canadá o una situación humanitaria documentada.',
          ),
  },
  {
    id: 'permiso-residencia-temporal',
    nombre: 'Permiso de residencia temporal (art. 24)',
    grupo: 'humanitaria',
    estado: 'abierta',
    resumen:
      'Para quien es inadmisible (por ejemplo por antecedentes) y tiene una razón imperiosa para entrar o quedarse. Discrecional.',
    requisitos: [
      'Razón imperiosa y pruebas de la dificultad; no basta explicar el incumplimiento.',
    ],
    falla: 'Existe otra opción razonable; falta de pruebas.',
    valida: 'Abogado o RCIC',
    fuente: { url: `${LEY}/section-24.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.antecedentes === 'penales' || e.antecedentes === 'tergiversacion'
        ? posible('Puede abrirte la entrada mientras no puedas rehabilitarte.')
        : noHoy('Es para personas inadmisibles.', '—'),
  },
  {
    id: 'victimas-trata',
    nombre: 'Permiso para víctimas de trata',
    grupo: 'humanitaria',
    estado: 'abierta',
    resumen:
      'Para quien fue captado con engaño o coerción y forzado a trabajar. Permiso inicial de al menos 12 meses, sin tasas, con permiso de trabajo o estudio y salud.',
    requisitos: ['Motivos razonables para creer que la persona es o puede ser víctima.'],
    falla: 'No está pensado como vía a la residencia; requiere evaluación.',
    valida: 'Una organización de apoyo y un abogado',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.abuso_en_canada === 'si'
        ? aplica(
            'Si viviste trata o abuso laboral en Canadá, hay protección para ti. Habla con una organización de apoyo.',
          )
        : noHoy('Aplica solo a víctimas.', '—'),
  },
  {
    id: 'violencia-familiar',
    nombre: 'Permiso por violencia familiar',
    grupo: 'humanitaria',
    estado: 'abierta',
    resumen:
      'Para quien depende de una pareja o patrocinador que la maltrata. El mínimo recomendado subió a 12 meses y no tiene tasas (2025).',
    requisitos: ['Pruebas o relato de la violencia; estar en Canadá.'],
    falla: 'Plazos y pruebas.',
    valida: 'Una organización contra la violencia y un abogado',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.abuso_en_canada === 'si'
        ? aplica(
            'Si sufres violencia de tu pareja o patrocinador, tu estatus no depende de quedarte. Pide ayuda.',
          )
        : noHoy('Aplica solo a víctimas.', '—'),
  },
  {
    id: 'trabajador-vulnerable',
    nombre: 'Permiso abierto para trabajadores vulnerables',
    grupo: 'humanitaria',
    estado: 'abierta',
    resumen:
      'Si tu permiso está atado a un empleador que abusa de ti, puedes pedir un permiso abierto para cambiar de trabajo. Cubre a tu familia.',
    requisitos: ['Pedirlo en línea desde Canadá; motivos razonables de abuso o riesgo de abuso.'],
    falla: 'Pedirlo en la frontera o desde fuera; pruebas débiles.',
    valida: 'RCIC u organización de apoyo',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.en_canada === 'trabajador' && e.abuso_en_canada === 'si'
        ? aplica('Puedes salir de un empleador abusivo sin perder tu estatus.')
        : noHoy('Es para trabajadores con permiso atado y abuso.', '—'),
  },
  {
    id: 'transicion-protegidos',
    nombre: 'Iniciativa única: personas protegidas a residencia (2026-27)',
    grupo: 'humanitaria',
    estado: 'temporal',
    resumen:
      'Plan de niveles 2026: objetivo de 46.000 admisiones de personas protegidas en 2026; a junio ya iban 15.000. Criterios finos sin confirmar.',
    requisitos: ['Ser persona protegida reconocida en Canadá.'],
    falla: 'Criterios sin publicar o sin verificar.',
    valida: 'Abogado',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.en_canada === 'asilo'
        ? posible('Si ya te reconocieron como persona protegida, vigila esta iniciativa.')
        : noHoy('Es para personas protegidas en Canadá.', '—'),
  },
  {
    id: 'medidas-especiales',
    nombre: 'Medidas especiales por crisis (Haití, Sudán, Ucrania…)',
    grupo: 'humanitaria',
    estado: 'temporal',
    resumen:
      'Facilidades temporales para extender o cambiar estatus sin tasas. Las de Haití vencen alrededor del 2026-10-27 (prensa) y las de Sudán el 2026-10-28.',
    requisitos: [
      'Estar en Canadá con estatus vigente y ser de la nacionalidad cubierta, en las fechas de la medida.',
    ],
    falla: 'Estatus vencido; llegar fuera de las fechas.',
    valida: 'RCIC',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.nacionalidades.includes('ht') && e.en_canada !== '' && e.en_canada !== 'no'
        ? aplica('Eres haitiano y estás en Canadá: actúa antes de que venza la medida.')
        : noHoy('Aplica a nacionalidades y fechas concretas.', '—'),
  },
]

export const RECURSOS: Via[] = [
  {
    id: 'revision-judicial',
    nombre: 'Revisión judicial en la Corte Federal',
    grupo: 'recurso',
    estado: 'abierta',
    resumen:
      'Contra casi cualquier negativa, con permiso de la Corte. Plazo: 15 días si el asunto ocurrió en Canadá; 60 días si fuera.',
    requisitos: [
      'Pedir permiso (leave) dentro del plazo; la Corte revisa si la decisión fue razonable, no vuelve a decidir.',
    ],
    falla: 'Dejar pasar el plazo; esperar que la Corte valore de nuevo los hechos.',
    valida: 'Abogado',
    fuente: { url: `${LEY}/section-72.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.antecedentes === 'negativa'
        ? posible('Si tu negativa es reciente, revisa el plazo con un abogado ya.')
        : noHoy('Es para negativas.', '—'),
  },
  {
    id: 'rehabilitacion',
    nombre: 'Rehabilitación por antecedentes penales',
    grupo: 'recurso',
    estado: 'abierta',
    resumen:
      'Tras 5 años de cumplida la pena, puedes pedir que se levante la inadmisibilidad. Antes, solo un permiso de residencia temporal.',
    requisitos: ['5 años desde el fin de la pena; se evalúa el delito equivalente en Canadá.'],
    falla: 'Delitos graves; conducir bajo efectos del alcohol también cuenta.',
    valida: 'Abogado',
    fuente: {
      url: 'https://www.canada.ca/en/immigration-refugees-citizenship.html',
      fecha: F,
      verificacion: 'sin_verificar',
    },
    evaluar: (e) =>
      e.antecedentes === 'penales'
        ? posible('Tus antecedentes no cierran todo: hay una vía para levantarlos.')
        : noHoy('Es para antecedentes penales.', '—'),
  },
  {
    id: 'prohibicion-tergiversacion',
    nombre: 'Prohibición por tergiversación (art. 40)',
    grupo: 'recurso',
    estado: 'abierta',
    resumen:
      'Quien dio información falsa u ocultó algo importante queda 5 años sin poder pedir residencia. La defensa es la equidad procesal o que no era importante.',
    requisitos: ['Esperar los 5 años o impugnar la decisión con abogado.'],
    falla: 'Repetir la falta: se reinicia y empeora.',
    valida: 'Abogado',
    fuente: { url: `${LEY}/section-40.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.antecedentes === 'tergiversacion'
        ? posible('Revisa con un abogado la fecha exacta en que vence tu prohibición.')
        : noHoy('No aplica.', '—'),
  },
]
