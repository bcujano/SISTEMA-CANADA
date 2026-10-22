import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { Asistente } from './asistente'
import './base.css'
import './heroe.css'
import './secciones.css'
import './escenas.css'
import './final.css'
import { Cinta } from './cinta'
import { Datos } from './datos-sec'
import { Cierre, Garantia, Planes, Preguntas } from './final'
import { Heroe } from './heroe'
import { Marco } from './marco'
import { Personaliza } from './personalizar'
import { Recorrido } from './recorrido'
import { Vias } from './vias'

/** Landing «Plano de cristal»: cuadrícula de plano, tarjetas de cristal que siguen al mouse y modo claro/oscuro. */
export function LandingAuthkit({ datos }: { datos: DatosLanding }) {
  return (
    <Marco>
      <Heroe />
      <Cinta />
      <div className="contenido">
        <Datos datos={datos} />
        <Vias />
        <Recorrido />
        <Personaliza />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />
      </div>
      <Cierre />
      <footer className="pie contenido">
        <p>
          {MARCA} es una herramienta de información, no asesoría migratoria ni representación legal.
          No estamos afiliados al Gobierno de Canadá ni a IRCC.
        </p>
        <p>
          <Link href="/aviso-legal">Aviso legal</Link> · <Link href="/privacidad">Privacidad</Link>
        </p>
      </footer>
    </Marco>
  )
}
