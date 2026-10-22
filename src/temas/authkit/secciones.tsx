import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { CONTACTOS_MIN, DIAS_ACTIVOS_MIN, VENTANA_DIAS } from '@/lib/garantia'
import { ahorroAnual, PLANES, porDia } from '@/lib/planes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import type { DatosLanding } from '../tipos'
import { PASOS, VENTAJAS } from './datos'
import { Eyebrow } from './heroe'

const usd = (n: number) => `US$${n.toLocaleString('es', { maximumFractionDigits: 2 })}`

export function Datos({ datos }: { datos: DatosLanding }) {
  const c = datos.cifras
  const cifras = [
    [miles(datos.rondasTotal), 'rondas de Express Entry registradas'],
    [miles(c.empleadores), 'empleadores con permiso para contratar del extranjero'],
    [miles(c.avisos), `avisos de empleo leídos en ${c.meses} meses`],
  ]
  return (
    <section className="seccion">
      <Eyebrow>Datos reales, no promesas</Eyebrow>
      <div className="rejilla tres">
        {cifras.map(([n, t]) => (
          <div key={t} className="cristal tarj-p">
            <p className="cifra">{n}</p>
            <p className="medio">{t}</p>
          </div>
        ))}
      </div>
      {datos.rondas.length > 0 && (
        <div className="cristal tarj-p">
          <p className="mono-s">Últimas rondas de Express Entry</p>
          <ul className="rondas">
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <div>
                  <b>{categoriaEnEspanol(x.categoria)}</b>
                  <small>
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </small>
                </div>
                <span className="insignia">Corte {x.corte}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="ayuda centro">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </section>
  )
}

export function Pasos() {
  return (
    <section className="seccion">
      <Eyebrow>Cómo funciona</Eyebrow>
      <h2 className="h-sec">Tres pasos, un solo viaje</h2>
      <div className="rejilla tres">
        {PASOS.map((p) => (
          <div key={p.n} className="cristal tarj-p">
            <span className="mono-s">{p.n}</span>
            <h3 className="g-t">{p.t}</h3>
            <p className="medio">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Ventaja() {
  return (
    <section className="seccion">
      <Eyebrow>Tu ventaja</Eyebrow>
      <h2 className="h-sec">Un asistente que conoce tu caso y revisa todas las puertas</h2>
      <div className="rejilla dos">
        {VENTAJAS.map((v) => (
          <div key={v} className="cristal tarj-p">
            <p>{v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Planes() {
  return (
    <section className="seccion" id="planes">
      <Eyebrow>Planes</Eyebrow>
      <h2 className="h-sec">Menos de lo que cuesta equivocarte una sola vez</h2>
      <p className="medio centro">
        Hoy el acceso es por invitación y sin cobro. Estos son los precios de lanzamiento y se avisa
        con tiempo antes de cobrar.
      </p>
      <div className="rejilla dos">
        {PLANES.map((p) => (
          <div key={p.id} className="cristal tarj-p">
            <h3 className="g-t">{p.nombre}</h3>
            <p className="medio">{p.para}</p>
            {p.anual === 0 ? (
              <p className="cifra">Gratis</p>
            ) : (
              <>
                <p className="cifra">
                  {usd(p.anual)} <small>al año</small>
                </p>
                <p className="ayuda">
                  ≈ {usd(porDia(p))} al día · o {usd(p.mensual)} al mes. Pagando al año ahorras{' '}
                  {usd(ahorroAnual(p))}.
                </p>
              </>
            )}
            <ul className="lista">
              {p.incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Link
              href="/ingresar"
              data-evento={`clic_cta:plan_${p.id}`}
              className={`btn ${p.destacado ? 'btn-blanco' : 'btn-fantasma'}`}
            >
              {p.anual === 0 ? 'Empezar gratis' : 'Crear mi cuenta'}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Garantia() {
  return (
    <section className="seccion">
      <div className="cristal tarj-p rejilla dos">
        <div>
          <Eyebrow>{`Garantía de ${VENTANA_DIAS} días`}</Eyebrow>
          <h2 className="h-med">
            Si trabajas de verdad y no ves resultados, te devolvemos tu dinero.
          </h2>
          <p className="ayuda">
            No es una garantía de visa: nadie puede prometerla. Es una garantía de que la
            herramienta funciona cuando la usas a fondo.
          </p>
        </div>
        <div>
          <p>Para pedirla, el sistema debe mostrar que:</p>
          <ul className="lista">
            <li>Completaste tu perfil y tu mapa, sin datos pendientes.</li>
            <li>
              Trabajaste en él al menos {DIAS_ACTIVOS_MIN} de los {VENTANA_DIAS} días.
            </li>
            <li>Contactaste a {CONTACTOS_MIN} empleadores o más, en varias provincias.</li>
          </ul>
          <Link href="/garantia" className="btn btn-fantasma">
            Leer las condiciones
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Preguntas() {
  return (
    <section className="seccion">
      <Eyebrow>Preguntas frecuentes</Eyebrow>
      <div className="cristal faq">
        {PREGUNTAS.map((x) => (
          <details key={x.p}>
            <summary>{x.p}</summary>
            <p className="medio">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
