import type { DatosLanding } from '../tipos'
import './base.css'
import './hero.css'
import './secciones.css'
import './escenas.css'
import './planes.css'
import './final.css'
import { Datos } from './datos'
import { jakarta } from './fuente'
import { Hero, Nav } from './hero'
import { Movimiento } from './movimiento'
import { Asistente, Cierre, Garantia, Planes, Preguntas } from './secciones'
import { Tramo } from './tramo'

/** Café: papel crema, titular gigante, tarjetas que flotan, un riel pegajoso y una ventana de apoyo viva. */
export function LandingCafe({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`cafe ${jakarta.variable}`}>
      <Movimiento />
      <div className="cf-caja">
        <Nav />
        <Hero datos={datos} />
      </div>
      <Datos datos={datos} />
      <Tramo />
      <Asistente />
      <Planes datos={datos} />
      <Garantia />
      <Preguntas />
      <Cierre />
    </div>
  )
}
