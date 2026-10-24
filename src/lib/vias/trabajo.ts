import { aplica, falta, frances, noHoy, posible, sinNac, tieneNac } from './ayudas'
import { FECHA_REVISION as F, type Via } from './tipos'

const CA = 'https://www.canada.ca/en/immigration-refugees-citizenship'
/** La lista oficial de códigos de exención cambia de dirección: se enlaza la portada de IRCC. */
const CODIGOS = 'https://www.canada.ca/en/immigration-refugees-citizenship.html'

export const TRABAJO: Via[] = [
  {
    id: 'lmia-alto-salario',
    nombre: 'Permiso con LMIA · salario alto',
    grupo: 'trabajo',
    estado: 'abierta',
    resumen:
      'Un empleador canadiense demuestra que no encontró a nadie en Canadá y te contrata. Salario alto = desde el 120 % de la mediana provincial (umbrales desde el 2026-07-17, según prensa).',
    requisitos: [
      'Oferta real de un empleador canadiense con LMIA positiva.',
      'Plan de transición del empleador.',
    ],
    falla: 'Pagar por una oferta (es ilegal y suele ser estafa); empleador sin capacidad de pago.',
    valida: 'RCIC o abogado, con el empleador',
    fuente: {
      url: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers.html',
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: (e) =>
      e.oferta_empleo === 'si'
        ? aplica('Tienes oferta: el empleador puede pedir la LMIA.')
        : posible(
            'Los ~31.900 empleadores con LMIA positiva están en «Empleadores».',
            'Una oferta real: contacta empleadores que ya contrataron del extranjero.',
          ),
  },
  {
    id: 'lmia-bajo-salario',
    nombre: 'Permiso con LMIA · salario bajo',
    grupo: 'trabajo',
    estado: 'limitada',
    resumen:
      'Para puestos bajo la mediana. Se niega en zonas con desempleo de 6 % o más; tope por empleador; Montreal y Laval congeladas hasta el 2026-12-31 (prensa).',
    requisitos: ['Oferta en una zona y sector no restringidos; máximo un año por permiso.'],
    falla: 'Zona en la lista de rechazo; empleador sobre el tope.',
    valida: 'RCIC',
    fuente: {
      url: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers.html',
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: (e) =>
      e.oferta_empleo === 'si'
        ? posible('Depende de la zona y el sector de tu oferta.')
        : posible(
            'Sectores exentos de las restricciones: agricultura, construcción, alimentos, hospitales y residencias (prensa).',
            'Una oferta en un sector o zona sin restricción.',
          ),
  },
  {
    id: 'agricola-sawp',
    nombre: 'Trabajo agrícola temporal (SAWP y LMIA agrícola)',
    grupo: 'trabajo',
    estado: 'abierta',
    resumen:
      'El Programa de Trabajadores Agrícolas de Temporada funciona con México y el Caribe a través de sus gobiernos (en México, la STPS).',
    requisitos: ['Inscribirse por el gobierno de origen (SAWP) o tener oferta agrícola con LMIA.'],
    falla: 'Intermediarios que cobran: el reclutamiento por el gobierno es gratuito.',
    valida: 'El gobierno de origen',
    fuente: {
      url: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers/agricultural/seasonal-agricultural.html',
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: (e) =>
      tieneNac(e, 'mx', 'do', 'ht')
        ? posible('Tu país participa o puede participar: consulta a tu gobierno.')
        : e.area === 'agricultura'
          ? posible(
              'Con experiencia agrícola, la LMIA agrícola se procesa más rápido.',
              'Una oferta agrícola.',
            )
          : noHoy('Es para trabajo agrícola.', 'Experiencia agrícola y una oferta del sector.'),
  },
  {
    id: 'global-talent',
    nombre: 'Global Talent Stream',
    grupo: 'trabajo',
    estado: 'abierta',
    resumen:
      'Vía rápida para tecnología, ingeniería y ciencias con empresas referidas o en ocupaciones de la lista.',
    requisitos: [
      'Oferta de una empresa referida o en una ocupación de la lista; plan de beneficios laborales.',
    ],
    falla: 'Empresa sin referencia; ocupación fuera de la lista.',
    valida: 'RCIC con el empleador',
    fuente: {
      url: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers/global-talent.html',
      fecha: F,
      verificacion: 'prensa',
    },
    evaluar: (e) =>
      e.area === 'stem'
        ? posible(
            'Tu área encaja con esta vía rápida.',
            'Una oferta de una empresa tecnológica en Canadá.',
          )
        : noHoy(
            'Es para tecnología, ingeniería y ciencias.',
            'Experiencia en una ocupación de la lista.',
          ),
  },
  {
    id: 'intraempresa',
    nombre: 'Transferencia dentro de la empresa',
    grupo: 'trabajo',
    estado: 'abierta',
    resumen:
      'Si trabajas en una empresa con filial, sucursal o matriz en Canadá, te pueden trasladar sin LMIA (ejecutivos, gerentes o conocimiento especializado).',
    requisitos: [
      'Un año continuo en la empresa en los últimos tres; empresa canadiense real y operando.',
    ],
    falla:
      'Filial recién creada sin actividad; conocimiento «especializado» no demostrado (varios fallos de la Corte Federal en 2026).',
    valida: 'Abogado o RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      e.multinacional === 'si'
        ? aplica(
            'Trabajas en una empresa con presencia en Canadá: esta puede ser tu vía más directa.',
          )
        : e.multinacional === ''
          ? falta('¿Trabajas en una empresa con filial, sucursal o matriz en Canadá?')
          : noHoy(
              'Necesita una empresa con presencia en Canadá.',
              'Trabajar un año en una multinacional con sede en Canadá, o abrir una filial real.',
            ),
  },
  {
    id: 'movilidad-francofona',
    nombre: 'Movilidad Francófona (C16)',
    grupo: 'trabajo',
    estado: 'abierta',
    resumen:
      'Permiso sin LMIA para francófonos con oferta fuera de Quebec, en casi cualquier ocupación.',
    requisitos: ['NCLC 5 en expresión y comprensión oral de francés; oferta fuera de Quebec.'],
    falla: 'Oferta en Quebec; nivel de francés insuficiente.',
    valida: 'RCIC',
    fuente: { url: CODIGOS, fecha: F, verificacion: 'prensa' },
    evaluar: (e) =>
      frances(e)
        ? posible(
            'Con tu francés, un empleador fuera de Quebec te contrata sin LMIA.',
            'Una oferta fuera de Quebec.',
          )
        : noHoy('Exige francés.', 'Llegar a NCLC 5 oral en francés.'),
  },
  {
    id: 'iec',
    nombre: 'Experiencia Internacional Canadá (vacaciones y trabajo)',
    grupo: 'trabajo',
    estado: 'limitada',
    resumen:
      'Permiso de trabajo para jóvenes de países con convenio. De Latinoamérica solo Chile y Costa Rica; las bolsas de 2026 cerraron y vuelven en 2027.',
    requisitos: ['Ser de un país con convenio y tener la edad del convenio (18 a 35 o a 30).'],
    falla: 'Cupos pequeños por sorteo.',
    valida: 'IRCC',
    fuente: { url: `${CA}/services/work-canada/iec.html`, fecha: F, verificacion: 'oficial' },
    evaluar: (e) => {
      if (sinNac(e)) return falta('¿Cuál es tu nacionalidad?')
      if (!tieneNac(e, 'cl', 'cr', 'es'))
        return noHoy(
          'Tu país no tiene convenio.',
          'Otra nacionalidad con convenio (por ejemplo europea).',
        )
      if (e.edad !== null && e.edad > 35) return noHoy('Pasaste la edad del convenio.', '—')
      return posible('Tu país tiene convenio: prepárate para las bolsas de 2027.')
    },
  },
]
