import { Ayuda } from '@/components/ui/ayuda'
import { Enlace, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { leerRondas } from '@/server/rondas'

export const revalidate = 3600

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

export default async function Inicio() {
  const lectura = await leerRondas()
  const ultimas = lectura.ok ? lectura.rondas.slice(0, 3) : []

  return (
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
            <Enlace href="/puntaje">Calcula tu puntaje gratis</Enlace>
            <Enlace href="/diagnostico" variante="secundario">
              Descubre tus caminos
            </Enlace>
            <Enlace href="/radar" variante="secundario">
              Ver las últimas rondas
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
              {lectura.ok && lectura.origen === 'copia'
                ? ` · copia del ${fechaLarga(lectura.leido_en.slice(0, 10))}`
                : ''}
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
    </div>
  )
}
