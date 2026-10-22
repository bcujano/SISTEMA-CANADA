import Link from 'next/link'
import type { DatosLanding } from '../tipos'
import { Banner, Cabecera } from './cabecera'
import './doppler.css'
import './secciones.css'
import { inter } from './fuente'
import { PanelProducto } from './panel'
import { Cierre, Pie, Planes, PorQue, Preguntas, Vias } from './secciones'

const PASOS = ['Cuenta tu historia', 'Mira tus puertas', 'Muévete']

export function LandingDoppler({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`doppler ${inter.variable}`}>
      <Banner />
      <Cabecera />
      <main>
        <section className="dp-hero" id="inicio">
          <div className="dp-hero-txt">
            <p className="dp-etq">De cero hasta aterrizar en Canadá</p>
            <h1>
              Tu camino a Canadá, con las reglas oficiales y{' '}
              <span className="dp-grad">sin inventos</span>.
            </h1>
            <p className="dp-sub">
              Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil y qué hacer
              primero, en {PASOS.length} pasos: {PASOS.join(', ').toLowerCase()}.
            </p>
            <div className="dp-acc">
              <Link href="/ingresar" className="dp-verde" data-evento="clic_cta:doppler_hero">
                Crear mi cuenta →
              </Link>
              <Link href="/puntaje" className="dp-ghost dp-borde">
                Calcula tu puntaje gratis
              </Link>
            </div>
          </div>
          <PanelProducto datos={datos} />
        </section>
        <Vias />
        <PorQue />
        <Planes />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
