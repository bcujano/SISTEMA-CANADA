import 'server-only'
import demanda from '../../public/datos/demanda.json'
import empleadores from '../../public/datos/empleadores.json'

/** Cifras reales de los datos oficiales que trae el sistema, para la página de inicio. */
export const cifrasOficiales = {
  empleadores: empleadores.empleadores.length,
  avisos: demanda.total_avisos as number,
  meses: demanda.meses.length,
}
