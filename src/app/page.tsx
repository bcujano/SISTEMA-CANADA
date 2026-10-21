import { datosLanding } from '@/server/datos-landing'
import { temaActivo } from '@/server/tema-activo'
import { temaPorId } from '@/temas/registro'

// El diseño elegido y los datos se refrescan cada minuto: el cambio de diseño se nota casi al instante.
export const revalidate = 60

export default async function Inicio() {
  const [datos, id] = await Promise.all([datosLanding(), temaActivo()])
  const { Landing } = temaPorId(id)
  return <Landing datos={datos} />
}
