import Link from 'next/link'
import { MARCA } from '@/lib/marca'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Paralaje } from '../comun/paralaje'
import type { DatosLanding } from '../tipos'
import { Arce } from './arce'
import { Asistente } from './asistente'
import { Cabecera } from './cabecera'
import { geist } from './fuente'
import { Garantia } from './garantia'
import { Cordillera, Insignia, Lago } from './ilustraciones'
import { Pasos } from './pasos'
import { Planes } from './planes'
import { Preguntas } from './preguntas'
import { Datos } from './tabla'
import { Ventana } from './ventana'
import './shadcn.css'
import './shadcn-2.css'
import './shadcn-3.css'
import './shadcn-4.css'
import './shadcn-5.css'
import './shadcn-6.css'
import './shadcn-7.css'

const TITULAR = 'Tu camino a Canadá, con las reglas oficiales y sin inventos.'
  .split(' ')
  .map((w, i) => ({ w, i }))
const CINTA = [
  'Tarjetas',
  'Formularios',
  'Tablas',
  'Pestañas',
  'Comandos',
  'Temas',
  'Gráficas',
  'Alertas',
]

/** Landing «Plano clínico»: la página es un escaparate vivo de componentes que muestran el producto. */
export function LandingShadcn({ datos }: { datos: DatosLanding }) {
  const cinta = datos.rondas.length
    ? datos.rondas.map((r) => `${categoriaEnEspanol(r.categoria)} · corte ${r.corte}`)
    : CINTA
  return (
    <div className={`shadcn ${geist.variable}`} data-paleta="neutro">
      <Cabecera />
      <main>
        <section className="heroe">
          <div className="malla" aria-hidden />
          <Paralaje velocidad={-0.1} className="arce-flota">
            <Arce className="arce-giro" />
          </Paralaje>
          <div className="ancho heroe-in">
            <a href="#pasos" className="anuncio">
              <Insignia className="insignia" /> Hecho para quien parte de Latinoamérica →
            </a>
            <h1 aria-label={TITULAR.map((x) => x.w).join(' ')}>
              {TITULAR.map((x) => (
                <span
                  key={x.i}
                  className="pal"
                  aria-hidden
                  style={{ '--i': x.i } as React.CSSProperties}
                >
                  <span>{x.w}</span>
                </span>
              ))}
            </h1>
            <p className="sub ent" style={{ '--i': 9 } as React.CSSProperties}>
              Descubre cuántos puntos tienes hoy, qué puertas se abren para tu perfil, también las
              poco comunes, y qué hacer primero.
            </p>
            <div className="botones ent" style={{ '--i': 10 } as React.CSSProperties}>
              <Link href="/ingresar" className="btn btn-pri" data-evento="clic_cta:shadcn_hero">
                Crear mi cuenta
              </Link>
              <Link href="/puntaje" className="btn btn-con">
                Calcula tu puntaje gratis
              </Link>
            </div>
            <div className="ventana-ent" style={{ '--i': 11 } as React.CSSProperties}>
              <Ventana datos={datos} />
            </div>
          </div>
        </section>

        <div className="mq cinta" aria-hidden>
          <div className="mq-pista">
            {[0, 1].map((k) => (
              <div key={k} className="cinta-g">
                {cinta.map((c) => (
                  <span key={`${k}-${c}`}>
                    <Arce className="arce-sm" /> {c}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Pasos />
        <Datos datos={datos} />
        <Asistente />
        <Planes />
        <Garantia />
        <Preguntas />

        <section className="cierre">
          <div className="ancho cierre-in">
            <Arce className="arce-gr" />
            <h2>Tu viaje empieza aquí</h2>
            <p className="sub">Crea tu cuenta y mira tus puertas hoy.</p>
            <Link href="/ingresar" className="btn btn-pri" data-evento="clic_cta:shadcn_final">
              Crear mi cuenta
            </Link>
          </div>
          <Paralaje velocidad={0.12} className="cordillera">
            <Cordillera />
          </Paralaje>
          <Lago className="lago" />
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
