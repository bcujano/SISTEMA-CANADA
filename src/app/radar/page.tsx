import type { Metadata } from 'next'
import { Ayuda } from '@/components/ui/ayuda'
import { Aviso, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import { fechaLarga, miles } from '@/lib/formato'
import { FUENTE_RONDAS } from '@/lib/reglas/datos/fuentes'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Distribucion } from '@/modulos/radar/distribucion'
import { leerRondas } from '@/server/rondas'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Rondas de Express Entry',
  description: 'Cada ronda de invitaciones de Express Entry, leída del sitio oficial de IRCC.',
}

export default async function Radar() {
  const lectura = await leerRondas()
  if (!lectura.ok) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-4xl font-semibold">Rondas de Express Entry</h1>
        <div className="mt-6">
          <Aviso>
            No pudimos leer los datos oficiales de IRCC en este momento. No mostramos datos viejos
            como si fueran nuevos: vuelve a intentarlo en unos minutos.
          </Aviso>
        </div>
      </div>
    )
  }

  const rondas = lectura.rondas.slice(0, 30)
  const conDistribucion = lectura.rondas.find((r) => r.distribucion.tramos.length > 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Etiqueta>
        {lectura.origen === 'en_vivo'
          ? 'Datos oficiales · se actualizan cada hora'
          : 'Datos oficiales · copia guardada'}
      </Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Rondas de Express Entry <Ayuda termino="ronda" />
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Cada invitación que Canadá emitió, con su categoría y su puntaje de corte. Fuente:{' '}
        <a href={FUENTE_RONDAS.url} className="underline" target="_blank" rel="noreferrer">
          datos oficiales de IRCC
        </a>
        .
      </p>

      {lectura.origen === 'copia' && (
        <div className="mt-6">
          <Aviso>
            IRCC no respondió en este momento. Mostramos la última copia que guardamos, del{' '}
            {fechaLarga(lectura.leido_en.slice(0, 10))}: puede faltar alguna ronda reciente.
          </Aviso>
        </div>
      )}

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start">
        <Tarjeta className="p-0 sm:p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-borde text-left">
                <th className="etiqueta px-4 py-3 sm:px-5">Ronda</th>
                <th className="etiqueta px-4 py-3 sm:px-5">Categoría</th>
                <th className="etiqueta hidden px-5 py-3 text-right sm:table-cell">Invitaciones</th>
                <th className="etiqueta px-4 py-3 sm:px-5 text-right">
                  Corte <Ayuda termino="corte" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borde">
              {rondas.map((r) => (
                <tr key={r.etiqueta}>
                  <td className="px-4 py-3 sm:px-5">
                    <span className="cifra font-medium">#{r.etiqueta}</span>
                    <span className="block text-xs text-tenue">{fechaLarga(r.fecha)}</span>
                  </td>
                  <td className="px-4 py-3 sm:px-5">
                    {categoriaEnEspanol(r.categoria)}
                    <span className="cifra block text-xs text-tenue sm:hidden">
                      {miles(r.invitaciones)} invitaciones
                    </span>
                  </td>
                  <td className="cifra hidden px-5 py-3 text-right sm:table-cell">
                    {miles(r.invitaciones)}
                  </td>
                  <td className="cifra px-4 py-3 text-right font-display sm:px-5 text-lg font-semibold">
                    {r.corte}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tarjeta>

        {conDistribucion && <Distribucion ronda={conDistribucion} />}
      </div>
    </div>
  )
}
