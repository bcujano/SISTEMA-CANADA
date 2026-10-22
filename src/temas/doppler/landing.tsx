import type { DatosLanding } from '../tipos'
import { Asistente } from './asistente'
import './asistente.css'
import { Banner, Cabecera } from './cabecera'
import './doppler.css'
import { Cierre, Pie, Preguntas } from './final'
import './final.css'
import { inter } from './fuente'
import { Hero } from './hero'
import './hero.css'
import { Planes } from './planes'
import './planes.css'
import { Radar } from './radar'
import './radar.css'
import { Recorrido } from './recorrido'
import './recorrido.css'
import { Vias } from './vias'
import './vias.css'

export function LandingDoppler({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`doppler ${inter.variable}`}>
      <Banner />
      <Cabecera />
      <main>
        <Hero datos={datos} />
        <Vias datos={datos} />
        <Recorrido />
        <Radar datos={datos} />
        <Asistente />
        <Planes />
        <Preguntas />
        <Cierre />
      </main>
      <Pie />
    </div>
  )
}
