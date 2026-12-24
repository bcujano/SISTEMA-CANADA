import { FUENTES_PROGRAMAS as F, REQUISITOS_2026_10 as R } from '../datos/programas-2026-10'
import {
  cumple,
  evaluacion,
  falta,
  idiomaAlcanza,
  type PerfilProgramas,
  parejo,
  pasoGrande,
  si,
} from './comun'

/**
 * Puentes temporales: no dan la residencia, pero dan la experiencia canadiense que abre CEC y
 * las corrientes provinciales. Para quien hoy no llega a ninguna vía directa, suelen ser el
 * primer escalón.
 */

export function evaluarEstudio(p: PerfilProgramas) {
  const g = R.pgwp
  return evaluacion({
    id: 'estudio',
    nombre: 'Estudiar y trabajar al graduarte',
    oficial: 'Study permit + Post-Graduation Work Permit (PGWP)',
    tipo: 'puente',
    resumen:
      'Estudias en Canadá y al terminar pides un permiso de trabajo abierto. Ese trabajo en Canadá abre la Experiencia Canadiense y muchas corrientes provinciales.',
    requisitos: [
      pasoGrande(
        falta(
          `Admisión en un programa de ${g.programa_minimo_meses} meses o más en una institución que da derecho al permiso de graduado`,
          `Elegir un programa de ${g.programa_minimo_meses} meses o más en una institución con derecho a PGWP y pedir el permiso de estudios.`,
        ),
      ),
      si(
        idiomaAlcanza(p, parejo(g.clb_college)),
        `Idioma nivel ${g.clb_college} para graduados de college o nivel ${g.clb_universidad} para universidad, al pedir el permiso de trabajo`,
        `Llegar a nivel ${g.clb_college} (college) o ${g.clb_universidad} (universidad) en las cuatro habilidades antes de graduarte.`,
      ),
    ],
    notas: [
      'Licenciaturas, maestrías y doctorados no tienen requisito de campo de estudio; los demás programas sí (lista oficial de campos elegibles).',
      'El permiso de trabajo se pide dentro de los 180 días después de terminar el programa.',
    ],
    fuentes: [F.pgwp],
  })
}

export function evaluarIEC(p: PerfilProgramas) {
  const pais = R.iec.paises[p.pais]
  const base = {
    id: 'iec',
    nombre: 'Experiencia Internacional Canadá',
    oficial: 'International Experience Canada (IEC)',
    tipo: 'puente' as const,
    fuentes: [F.iec],
  }
  if (!pais) {
    return evaluacion(
      {
        ...base,
        resumen:
          'Permiso de trabajo para jóvenes de países con convenio. Hoy la lista oficial no incluye a tu país.',
        requisitos: [
          falta('Ciudadanía de un país con convenio', 'No depende de ti: sigue otra vía.'),
        ],
        notas: ['En Latinoamérica la lista oficial incluye hoy a Chile y Costa Rica.'],
      },
      true,
    )
  }
  const enRango = p.edad >= pais.edad_min && p.edad <= pais.edad_max
  return evaluacion(
    {
      ...base,
      resumen: `Permiso de trabajo para jóvenes de ${pais.edad_min} a ${pais.edad_max} años de tu país: Working Holiday, Young Professionals o prácticas.`,
      requisitos: [
        cumple('Ciudadanía de un país con convenio'),
        enRango
          ? cumple(`Edad entre ${pais.edad_min} y ${pais.edad_max} años`)
          : falta(`Edad entre ${pais.edad_min} y ${pais.edad_max} años`, 'Ya no aplica por edad.'),
      ],
      notas: [
        'Los cupos se reparten por sorteo entre quienes entran al grupo. Un año trabajando en Canadá en TEER 0 a 3 abre la Experiencia Canadiense.',
      ],
    },
    !enRango && p.edad > pais.edad_max,
  )
}
