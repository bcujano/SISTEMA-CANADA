import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { Arce } from './arce'
import './authkit.css'
import './authkit-2.css'
import './authkit-3.css'
import './authkit-4.css'
import { grotesk, inter, mono } from './fuente'
import { Heroe } from './heroe'
import { Interruptor, Personaliza, Vias } from './personalizar'
import { Datos, Garantia, Pasos, Planes, Preguntas, Ventaja } from './secciones'

/** Landing «Catedral de cristal»: oscura, con plano de fondo, halo y tarjetas de cristal esmerilado. */
export function LandingAuthkit({ datos }: { datos: DatosLanding }) {
  return (
    <div className={`authkit ${grotesk.variable} ${inter.variable} ${mono.variable}`}>
      <div className="fondo" aria-hidden />
      <div className="halo" aria-hidden />
      <div className="contenido">
        <nav className="nav" aria-label="Principal">
          <Link href="/" className="logo">
            <Arce className="arce-sm" /> {MARCA}
          </Link>
          <div className="nav-der">
            <a href="#planes">Planes</a>
            <Link href="/puntaje">Puntaje</Link>
            <Link href="/ingresar" className="btn btn-blanco btn-sm">
              Crear mi cuenta
            </Link>
          </div>
        </nav>

        <Heroe />
        <Interruptor />
        <Vias />
        <Datos datos={datos} />
        <Pasos />
        <Personaliza />
        <Ventaja />
        <Planes />
        <Garantia />
        <Preguntas />

        <section className="seccion cierre">
          <Arce className="arce-gr" />
          <h2 className="h-sec">Tu viaje empieza aquí</h2>
          <Link href="/ingresar" className="btn btn-blanco" data-evento="clic_cta:authkit_final">
            Crear mi cuenta
          </Link>
        </section>

        <footer className="pie">
          <p>
            {MARCA} es una herramienta de información, no asesoría migratoria ni representación
            legal. No estamos afiliados al Gobierno de Canadá ni a IRCC.
          </p>
          <p>
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link>
          </p>
        </footer>
      </div>
    </div>
  )
}
