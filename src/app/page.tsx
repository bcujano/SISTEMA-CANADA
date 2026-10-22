import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'
import { datosLanding } from '@/server/datos-landing'
import { landingDeTema } from '@/temas/landing-de-tema'
import { temaSistemaPorId } from '@/temas/sistema/temas'

// El diseño elegido y los datos se refrescan cada minuto: el cambio se nota casi al instante.
export const revalidate = 60

/** La página de inicio es la del diseño activo: tema del sistema y landing son una sola elección. */
export default async function Inicio() {
  const [datos, ajustes] = await Promise.all([datosLanding(), leerAjustes()])
  return landingDeTema(temaSistemaPorId(ajustes[CLAVES_AJUSTE.sistema]), datos)
}
