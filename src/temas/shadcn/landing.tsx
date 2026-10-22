import Link from 'next/link'
import { miles } from '@/lib/formato'
import { MARCA } from '@/lib/marca'
import type { DatosLanding } from '../tipos'
import { Arce } from './arce'
import {
  Barra,
  Formulario,
  ListaRondas,
  Navegacion,
  Progreso,
  TarjetaEstadistica,
} from './componentes'
import { geist } from './fuente'
import './shadcn.css'
import './shadcn-2.css'
import './shadcn-3.css'
import { Garantia, Planes, Preguntas, Ventaja } from './secciones'

/** Landing «Plano clínico»: la página es un escaparate de componentes que muestran el producto. */
export function LandingShadcn({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <div className={`shadcn ${geist.variable}`}>
      <header className="cab">
        <div className="ancho cab-fila">
          <Link href="/" className="logo">
            <Arce className="arce-sm" /> {MARCA}
          </Link>
          <nav aria-label="Principal" className="cab-nav">
            <a href="#componentes">Producto</a>
            <a href="#planes">Planes</a>
            <Link href="/puntaje">Puntaje</Link>
            <Link href="/ingresar" className="btn btn-pri btn-sm">
              Crear mi cuenta
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="ancho heroe">
          <span className="badge b-suave">De cero hasta aterrizar en Canadá</span>
          <h1>Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
          <p className="sub">
            Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
            poco comunes, y qué hacer primero.
          </p>
          <div className="botones">
            <Link href="/ingresar" className="btn btn-pri" data-evento="clic_cta:shadcn_hero">
              Crear mi cuenta
            </Link>
            <Link href="/puntaje" className="btn btn-con">
              Calcula tu puntaje gratis
            </Link>
          </div>
        </section>

        <section className="ancho" id="componentes" aria-label="El producto">
          <div className="rejilla tres">
            <TarjetaEstadistica
              etiqueta="Rondas registradas"
              valor={miles(datos.rondasTotal)}
              nota="rondas de Express Entry"
            />
            <TarjetaEstadistica
              etiqueta="Empleadores"
              valor={miles(cifras.empleadores)}
              nota="con permiso para contratar del extranjero"
            />
            <TarjetaEstadistica
              etiqueta="Avisos de empleo"
              valor={miles(cifras.avisos)}
              nota={`leídos en ${cifras.meses} meses`}
            />
          </div>
          <div className="bento">
            <Barra />
            <div className="col">
              <ListaRondas datos={datos} />
              <Navegacion />
            </div>
            <div className="col">
              <Formulario />
              <Progreso />
            </div>
          </div>
        </section>

        <div className="ancho">
          <Ventaja />
          <Planes />
          <Garantia />
          <Preguntas />
        </div>

        <section className="ancho cierre">
          <Arce className="arce-gr" />
          <h2>Tu viaje empieza aquí</h2>
          <Link href="/ingresar" className="btn btn-pri" data-evento="clic_cta:shadcn_final">
            Crear mi cuenta
          </Link>
        </section>
      </main>

      <footer className="pie">
        <div className="ancho">
          <p>
            {MARCA} es una herramienta de información, no asesoría migratoria ni representación
            legal. No estamos afiliados al Gobierno de Canadá ni a IRCC.
          </p>
          <p>
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link>
          </p>
        </div>
      </footer>
    </div>
  )
}
