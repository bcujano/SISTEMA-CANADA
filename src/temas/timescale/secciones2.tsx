import Link from 'next/link'
import { fechaLarga } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Contador } from '../comun/contador'
import { Paralaje } from '../comun/paralaje'
import { Revelar } from '../comun/revelar'
import { HojaArce, Montanas } from './ilustracion'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Planes() {
  const ruta = PLANES.find((p) => p.destacado)
  return (
    <section id="planes" className="seccion papel">
      <div className="ancho">
        <Revelar>
          <p className="mono-etq">[ 04 · Planes ]</p>
          <h2 className="h2">Menos de lo que cuesta equivocarte</h2>
          <p className="sec grande">
            Hoy el acceso es por invitación y sin pagar. Estos son los precios de lanzamiento; te
            avisamos antes de cobrar.
          </p>
        </Revelar>
        <div className="cols-2">
          {PLANES.map((p, k) => (
            <Revelar
              como="article"
              desde={k === 0 ? 'izq' : 'der'}
              className={`tarjeta sombra viva ${p.id === ruta?.id ? 'dest' : ''}`}
              key={p.id}
            >
              {p.id === ruta?.id && <span className="cinta-plan">Recomendado</span>}
              <p className="mono-etq">{p.nombre}</p>
              <p className="precio">{p.anual === 0 ? 'Gratis' : usd(p.anual)}</p>
              {p.anual > 0 && (
                <p className="sec">
                  al año · ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes · ahorras{' '}
                  {usd(ahorroAnual(p))}
                </p>
              )}
              <p>{p.para}</p>
              <ul className="filas">
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Link
                href="/ingresar"
                className={p.id === ruta?.id ? 'btn btn-negro' : 'btn btn-borde'}
                data-evento={`clic_cta:timescale_plan_${p.id}`}
              >
                <span>{p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}</span>
              </Link>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section id="garantia" className="seccion papel">
      <div className="ancho">
        <Revelar desde="zoom" className="destacado sombra">
          <p className="mono-etq">[ 05 · Garantía ]</p>
          <p className="cifra-xl">
            <Contador valor={VENTANA_DIAS} /> días
          </p>
          <div className="regla-dias" aria-hidden>
            {Array.from({ length: VENTANA_DIAS }, (_, i) => i + 1).map((d) => (
              <i key={d} style={{ ['--i' as string]: d }} />
            ))}
          </div>
          <h2 className="h3">Si trabajas de verdad y no ves resultados, te devolvemos tu dinero</h2>
          <ul className="filas">
            <li>Completas tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajas en el sistema al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactas a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <p className="sec">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
          <Link href="/garantia" className="btn btn-borde">
            <span>Leer las condiciones</span>
          </Link>
        </Revelar>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="seccion papel">
      <div className="ancho estrecho">
        <Revelar>
          <p className="mono-etq">[ 06 · Preguntas ]</p>
          <h2 className="h2">Preguntas frecuentes</h2>
        </Revelar>
        <div className="faq">
          {PREGUNTAS.map((x, k) => (
            <Revelar como="details" retraso={Math.min(k, 4) * 0.06} key={x.p}>
              <summary>{x.p}</summary>
              <p className="sec">{x.r}</p>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cierre({ copia }: { copia: string | null }) {
  return (
    <>
      <section className="seccion oscura cierre">
        <Paralaje velocidad={0.08} className="capa-m">
          <Montanas capa={1} />
        </Paralaje>
        <Paralaje velocidad={-0.05} className="capa-m">
          <Montanas capa={2} />
        </Paralaje>
        <div className="ancho cierre-txt">
          <HojaArce className="hoja-gira" />
          <Revelar>
            <h2 className="h2 gigante">
              Tu viaje empieza <span className="naranja">aquí</span>
            </h2>
            <div className="botones">
              <Link
                href="/ingresar"
                className="btn btn-negro inv"
                data-evento="clic_cta:timescale_final"
              >
                <span>Crear mi cuenta</span>
              </Link>
              <Link href="/puntaje" className="btn btn-borde inv">
                <span>Calcula tu puntaje gratis</span>
              </Link>
            </div>
          </Revelar>
        </div>
      </section>
      <footer className="pie">
        <div className="ancho">
          <p>
            Herramienta de información y organización basada en fuentes oficiales del Gobierno de
            Canadá. No es asesoría migratoria ni representación legal.
          </p>
          <p>
            <Link href="/aviso-legal">Aviso legal</Link> ·{' '}
            <Link href="/privacidad">Privacidad</Link>
          </p>
          <p className="mono-etq">
            No estamos afiliados al Gobierno de Canadá ni a IRCC.
            {copia ? ` Copia del ${fechaLarga(copia)}.` : ''}
          </p>
        </div>
      </footer>
    </>
  )
}
