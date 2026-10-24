import { aplica, cerrada, noHoy, posible } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const REFUGIADOS =
  'https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees.html'
const IRB = 'https://irb-cisr.gc.ca/en/'
const LEY = 'https://laws-lois.justice.gc.ca/eng/acts/i-2.5'

/**
 * Asilo y refugio. Fuente: docs/investigacion/vias/asilo-y-refugio.md (2026-10-24). Solo se muestran si la
 * persona declara un temor real; nunca se sugieren como atajo: un reclamo falso cierra todas las puertas.
 */
const conTemor = (t: string) => t === 'si'

export const PROTECCION: Via[] = [
  {
    id: 'asilo-dentro',
    nombre: 'Solicitud de asilo en Canadá',
    grupo: 'proteccion',
    estado: 'limitada',
    resumen:
      'Para quien tiene un temor real de persecución, tortura o riesgo para su vida. Desde la ley C-12 (vigente el 2026-03-26, para reclamos desde el 2025-06-03), no pasan a la IRB los reclamos hechos más de un año después de la primera entrada a Canadá posterior al 2020-06-24; esas personas solo tienen la evaluación de riesgo (PRRA). La espera en la IRB es de unos 24 meses.',
    requisitos: [
      'Cumplir la definición de refugiado (art. 96) o de persona que necesita protección (art. 97): un riesgo personal que no enfrenta la población en general.',
      'Pedirlo dentro del año desde la primera entrada (C-12) y con pruebas; por tierra desde EE. UU., el Acuerdo de Tercer País Seguro lo impide salvo cuatro excepciones (familiar en Canadá, menor no acompañado, titular de visa o permiso canadiense, interés público).',
    ],
    falla:
      'Historia no creíble o inconsistente con la solicitud de visa; existe un lugar seguro dentro del país (alternativa de huida interna); violencia «general» y no personal; usarlo como plan B cuando vence el estatus. Un reclamo falso es tergiversación.',
    valida: 'Abogado o representante autorizado (hay clínicas legales gratuitas)',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      conTemor(e.temor_regresar)
        ? e.en_canada !== '' && e.en_canada !== 'no'
          ? aplica(
              'Si tu temor es real y personal, habla ya con un abogado: el plazo de un año desde tu entrada corre.',
            )
          : posible(
              'El asilo se pide en Canadá o en un puerto de entrada, no desde tu país. Un abogado debe evaluar tu caso antes de viajar.',
            )
        : e.temor_regresar === 'reservado'
          ? posible(
              'Si existe un riesgo real, hay protección. Habla en confianza con una clínica legal gratuita.',
            )
          : noHoy(
              'El asilo es solo para quien tiene un riesgo real; no es una vía migratoria.',
              '—',
            ),
  },
  {
    id: 'aceptacion-por-pais',
    nombre: 'Cómo le va a cada país en la IRB (datos oficiales)',
    grupo: 'proteccion',
    estado: 'abierta',
    resumen:
      'Tasa de aceptación 2025 (aceptados frente a rechazados, IRB): Nicaragua 90 %, Cuba 87 %, Colombia 80 %, Haití 78 %, Venezuela 72 %, Perú 68 %, México 62 %, Chile 61 %. El país no decide el caso: decide la prueba del riesgo personal.',
    requisitos: [],
    falla: 'Mucho abandono y retiro de casos (en México, más de la mitad de los cerrados en 2026).',
    valida: 'Abogado',
    fuente: { url: IRB, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      conTemor(e.temor_regresar) || e.en_canada === 'asilo'
        ? posible('Úsalo para entender, no para decidir: tu caso depende de tus pruebas.')
        : noHoy('Solo es relevante si hay un temor real.', '—'),
  },
  {
    id: 'prra',
    nombre: 'Evaluación de riesgo antes de la remoción (PRRA)',
    grupo: 'proteccion',
    estado: 'abierta',
    resumen:
      'Por escrito, para quien quedó fuera de la IRB por la ley C-12 o recibió una orden de remoción. Tras una negativa de asilo suele haber un bloqueo de 12 meses.',
    requisitos: ['Un riesgo nuevo o personal, con pruebas.'],
    falla: 'Repetir lo ya decidido sin pruebas nuevas.',
    valida: 'Abogado',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.en_canada === 'asilo' || e.en_canada === 'sin_estatus'
        ? posible(
            'Si te negaron el asilo o quedaste fuera por el plazo, esta es tu evaluación de riesgo.',
          )
        : noHoy('Es para personas en Canadá con orden de remoción.', '—'),
  },
  {
    id: 'apelacion-rad',
    nombre: 'Apelación ante la División de Apelación de Refugiados',
    grupo: 'proteccion',
    estado: 'abierta',
    resumen:
      'Contra un rechazo de la IRB. No hay apelación si el reclamo se calificó de «manifiestamente infundado» o «sin base creíble», ni si se declaró abandonado.',
    requisitos: ['Plazos cortos (15 días para avisar y 30 para completar, por verificar).'],
    falla: 'Perder el plazo; un reclamo calificado de infundado.',
    valida: 'Abogado',
    fuente: { url: `${LEY}/section-110.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.en_canada === 'asilo' && e.antecedentes === 'negativa'
        ? aplica('Si la IRB rechazó tu reclamo, revisa el plazo de apelación hoy mismo.')
        : noHoy('Es para reclamos rechazados.', '—'),
  },
  {
    id: 'residencia-protegidos',
    nombre: 'Residencia como persona protegida y familia (ventana de un año)',
    grupo: 'proteccion',
    estado: 'abierta',
    resumen:
      'Quien es reconocido pide la residencia en Canadá e incluye a su familia. Cónyuge e hijos declarados que quedaron fuera pueden venir en la ventana de un año, sin requisito económico.',
    requisitos: [
      'Declarar a TODOS los familiares en la solicitud inicial: uno no declarado ya no puede ser patrocinado después.',
    ],
    falla: 'Viajar al país de origen (puede hacer perder la protección); familiares no declarados.',
    valida: 'Abogado o RCIC',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      e.en_canada === 'asilo'
        ? posible('Si ya te reconocieron, declara a toda tu familia en tu residencia.')
        : noHoy('Es para personas reconocidas.', '—'),
  },
  {
    id: 'reasentamiento-acnur',
    nombre: 'Reasentamiento desde fuera (ACNUR y gobierno)',
    grupo: 'proteccion',
    estado: 'limitada',
    resumen:
      'Para refugiados reconocidos que viven fuera de su país (por ejemplo en un país vecino). No se puede pedir directamente: hay que ser remitido por ACNUR u otra organización. Meta 2026: 13.250.',
    requisitos: ['Remisión de ACNUR u organización designada.'],
    falla: 'Sin remisión no hay solicitud; cupos bajos.',
    valida: 'ACNUR',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      conTemor(e.temor_regresar) && (e.en_canada === 'no' || e.en_canada === '')
        ? posible('Si ya huiste a otro país, registrarte con ACNUR allí es el primer paso.')
        : noHoy('Es para refugiados fuera de su país.', '—'),
  },
  {
    id: 'patrocinio-privado-sah',
    nombre: 'Patrocinio privado de refugiados (organizaciones con acuerdo)',
    grupo: 'proteccion',
    estado: 'limitada',
    resumen:
      'Iglesias y asociaciones con acuerdo (SAH) patrocinan refugiados con su cupo (5.000 lugares). Meta 2026 de patrocinio privado: 16.000. Los grupos de cinco y patrocinadores comunitarios están pausados hasta el 2026-12-31.',
    requisitos: [
      'Una organización con acuerdo que acepte patrocinarte; situación de refugio reconocida.',
    ],
    falla: 'Cupo agotado; sin reconocimiento de refugiado.',
    valida: 'La organización patrocinadora',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: (e) =>
      conTemor(e.temor_regresar)
        ? posible(
            'Una comunidad de fe o asociación en Canadá podría patrocinarte si eres refugiado fuera de tu país.',
          )
        : noHoy('Es para refugiados.', '—'),
  },
  {
    id: 'grupo-de-cinco',
    nombre: 'Patrocinio por grupo de cinco o patrocinador comunitario',
    grupo: 'proteccion',
    estado: 'pausada',
    resumen: 'Pausado para solicitudes nuevas hasta el 2026-12-31. Las ya enviadas siguen.',
    requisitos: [],
    falla: 'Pausado.',
    valida: '—',
    fuente: { url: REFUGIADOS, fecha: F, verificacion: 'oficial' },
    evaluar: cerrada('Una organización con acuerdo (SAH) mientras tanto.'),
  },
]
