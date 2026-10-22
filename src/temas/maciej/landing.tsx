import type { DatosLanding } from '../tipos'
import { Asistente } from './asistente'
import { Cierre, Preguntas } from './cierre'
import { Cifras, Rondas } from './cifras'
import { Escena } from './escena'
import { inter, mono } from './fuente'
import { Heroe } from './heroe'
import { Movimiento } from './movimiento'
import { Garantia, Planes } from './planes'
import './base.css'
import './heroe.css'
import './escena.css'
import './secciones.css'
import './asistente.css'
import './final.css'
import './cierre.css'

/** Galería de medianoche: lienzo grafito, mural de color vivo en el titular y un recorrido por secciones. */
export function LandingMaciej({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`maciej ${inter.variable} ${mono.variable}`}>
      <div className="mm-prog" aria-hidden />
      <div className="mm-cursor" aria-hidden />
      <Movimiento />
      <Heroe />
      <Escena />
      <Cifras datos={datos} />
      <Rondas datos={datos} />
      <Asistente />
      <Planes />
      <Garantia />
      <Preguntas />
      <Cierre />
    </div>
  )
}
