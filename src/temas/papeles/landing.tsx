import type { DatosLanding } from '../tipos'
import { Asistente } from './asistente'
import { Final, Pie, Preguntas } from './cierre'
import { Datos } from './datos'
import { anton, dmSans, spaceMono } from './fuente'
import { Rasgado } from './ilustraciones'
import { Pasos } from './pasos'
import { Planes } from './planes'
import { Cinta, Nav, Portada } from './portada'
import { Vida } from './vida'
import './base.css'
import './portada.css'
import './secciones.css'
import './datos.css'
import './asistente.css'
import './vivo.css'
import './cierre.css'

export function LandingPapeles({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`papeles ${anton.variable} ${spaceMono.variable} ${dmSans.variable}`}>
      <Vida />
      <Nav />
      <Portada />
      <Cinta
        textos={['Reglas oficiales', 'Sin inventos', 'Express Entry', 'Rumbo a Canadá']}
        clase="pa-cinta-1"
      />
      <Pasos />
      <div className="pa-corte-sec pa-sec-datos">
        <Rasgado color="var(--dusk)" />
        <Datos datos={datos} />
      </div>
      <div className="pa-corte-sec pa-sec-asist">
        <Rasgado color="var(--buttery)" />
        <Asistente />
      </div>
      <div className="pa-corte-sec pa-sec-planes">
        <Rasgado color="var(--lilac)" />
        <Planes />
      </div>
      <div className="pa-corte-sec pa-sec-preg">
        <Rasgado color="var(--bone)" />
        <Preguntas />
      </div>
      <div className="pa-corte-sec pa-sec-final">
        <Rasgado color="var(--fire)" />
        <Final />
      </div>
      <Pie />
    </div>
  )
}
