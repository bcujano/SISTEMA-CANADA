import { Ayuda } from '@/components/ui/ayuda'
import { Enlace, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Garantia } from '@/modulos/inicio/garantia'
import { Planes } from '@/modulos/inicio/planes'
import { Preguntas } from '@/modulos/inicio/preguntas'
import { MarcoPublico } from '@/modulos/shell/marco-publico'
import type { DatosLanding } from '../tipos'

const PASOS = [
  {
    titulo: 'Tu diagnóstico',
    texto:
      'Respondes sobre tu edad, estudios, idiomas y experiencia. Calculamos tu puntaje con las tablas oficiales y te mostramos la cuenta.',
  },
  {
    titulo: 'Todos tus caminos',
    texto:
      'Express Entry, provincias, estudio, trabajo, francés y pilotos. También los que no ves, aunque no tengas título ni inglés.',
  },
  {
    titulo: 'Tu plan hasta llegar',
    texto:
      'Qué mejorar primero, qué documentos juntar, cuánto cuesta y qué hacer en tus primeros 90 días en Canadá.',
  },
]

const PROMESAS = [
  'Cada regla sale de la fuente oficial, con su fecha.',
  'Ningún número lo inventa una inteligencia artificial.',
  'Si te falta un dato, te decimos cuál y cómo conseguirlo.',
  'Si hoy no calificas, te mostramos la escalera para llegar.',
]

export function LandingSobria({ datos }: { datos: DatosLanding }) {
  const ultimas = datos.rondas
  const cifrasOficiales = datos.cifras

  return (
    <MarcoPublico>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Etiqueta>De cero hasta aterrizar en Canadá</Etiqueta>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
              Tu camino a Canadá, con las reglas oficiales y sin inventos.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-tenue text-pretty">
              Descubre cuántos puntos tienes hoy, qué caminos se abren para tu perfil y qué hacer
              primero para llegar más rápido.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Enlace href="/ingresar" data-evento="clic_cta:hero">
                Crear mi cuenta
              </Enlace>
              <Enlace href="/puntaje" variante="secundario">
                Calcula tu puntaje gratis
              </Enlace>
              <Enlace href="/como-usar" variante="secundario">
                Cómo funciona
              </Enlace>
            </div>
          </div>

          <Tarjeta>
            <div className="flex items-center justify-between">
              <Etiqueta>
                Últimas rondas de Express Entry <Ayuda termino="ronda" />
              </Etiqueta>
              <span className="text-xs text-tenue">
                Fuente: IRCC
                {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
              </span>
            </div>
            {ultimas.length === 0 ? (
              <p className="mt-6 text-sm text-tenue">
                No pudimos leer las rondas oficiales en este momento. Vuelve a intentarlo en unos
                minutos.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-borde">
                {ultimas.map((r) => (
                  <li key={r.etiqueta} className="flex items-baseline justify-between gap-4 py-4">
                    <div>
                      <p className="font-medium">{categoriaEnEspanol(r.categoria)}</p>
                      <p className="text-sm text-tenue">
                        {fechaLarga(r.fecha)} · {miles(r.invitaciones)} invitaciones
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="cifra font-display text-3xl font-semibold">{r.corte}</p>
                      <p className="text-xs text-tenue">
                        puntos de corte <Ayuda termino="corte" />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Tarjeta>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {PASOS.map((p, i) => (
            <Tarjeta key={p.titulo}>
              <p className="cifra font-display text-2xl text-acento">0{i + 1}</p>
              <h2 className="mt-3 font-display text-xl font-semibold">{p.titulo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-tenue">{p.texto}</p>
            </Tarjeta>
          ))}
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              n: miles(datos.rondasTotal),
              t: 'rondas de Express Entry registradas',
            },
            {
              n: miles(cifrasOficiales.empleadores),
              t: 'empleadores con permiso para contratar del extranjero',
            },
            {
              n: miles(cifrasOficiales.avisos),
              t: `avisos de empleo leídos en ${cifrasOficiales.meses} meses`,
            },
          ].map((c) => (
            <Tarjeta key={c.t} className="text-center">
              <p className="cifra font-display text-4xl font-semibold">{c.n}</p>
              <p className="mt-1 text-sm text-tenue">{c.t}</p>
              <p className="mt-2 text-xs text-tenue">Datos abiertos del Gobierno de Canadá</p>
            </Tarjeta>
          ))}
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <Etiqueta>Tu ventaja</Etiqueta>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Un asistente que conoce tu caso y revisa todas las puertas.
            </h2>
            <p className="mt-4 text-tenue">
              Además de las vías conocidas, revisa las poco comunes: tratados comerciales, asilo y
              refugio, programas regionales y estrategias de empresa. Evalúa cada variable a tu
              favor y, solo si de verdad no hay ninguna posibilidad, te lo dice con franqueza.
            </p>
          </div>
          <ul className="space-y-3 text-sm">
            {[
              'Se presenta siempre como asistente virtual automático y puedes pasar con una persona.',
              'Usa tus datos del sistema y los cálculos oficiales; no inventa números.',
              'Cita la fuente oficial y te dice qué debe revisar un profesional regulado.',
              'Nunca te ayuda a falsear información: eso te cierra todas las puertas.',
            ].map((x) => (
              <li key={x} className="flex gap-3 rounded-xl bg-superficie-2 p-4">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-acento" aria-hidden />
                {x}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 grid gap-8 rounded-3xl bg-tinta p-8 text-fondo sm:p-12 lg:grid-cols-2">
          <h2 className="font-display text-3xl leading-tight font-semibold text-balance">
            Información en la que puedes apostar tu futuro.
          </h2>
          <ul className="space-y-3">
            {PROMESAS.map((p) => (
              <li key={p} className="flex gap-3 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-acento" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </section>

        <Planes />
        <Garantia />
        <Preguntas />

        <section className="mb-4 rounded-3xl bg-acento p-8 text-center text-acento-tinta sm:p-12">
          <h2 className="font-display text-3xl font-semibold text-balance">
            Empieza hoy: tu mapa de caminos está a cinco minutos.
          </h2>
          <Enlace
            href="/ingresar"
            variante="secundario"
            className="mt-6"
            data-evento="clic_cta:final"
          >
            Crear mi cuenta
          </Enlace>
        </section>
      </div>
    </MarcoPublico>
  )
}
