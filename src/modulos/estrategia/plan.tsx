import Link from 'next/link'
import { Aviso, Boton, Etiqueta, Tarjeta } from '@/components/ui/primitivos'
import type { Estrategia, RutaConEvidencia } from '@/lib/estrategia/esquema'
import { miles } from '@/lib/formato'

const VIABILIDAD = {
  alta: { texto: 'Viabilidad alta', clase: 'bg-ok-suave text-ok' },
  media: { texto: 'Viabilidad media', clase: 'bg-acento-suave text-acento' },
  baja: { texto: 'Viabilidad baja', clase: 'bg-aviso-suave text-aviso' },
  ninguna: { texto: 'Sin viabilidad hoy', clase: 'bg-superficie-2 text-tenue' },
} as const

const Lista = ({ titulo, items }: { titulo: string; items: string[] }) =>
  items.length === 0 ? null : (
    <div>
      <p className="etiqueta">{titulo}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  )

function Ruta({ r, alUsar }: { r: RutaConEvidencia; alUsar: (nocs: string[]) => void }) {
  const v = VIABILIDAD[r.viabilidad]
  return (
    <Tarjeta className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-semibold">{r.nombre}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${v.clase}`}>{v.texto}</span>
      </div>
      <p className="text-sm leading-relaxed">{r.por_que}</p>

      {r.evidencia.length > 0 && (
        <div className="space-y-2 rounded-xl bg-superficie-2 p-4">
          <p className="etiqueta">Datos oficiales del Gobierno de Canadá</p>
          {r.evidencia.map((ev) => (
            <p key={ev.noc} className="text-sm">
              <strong>
                {ev.noc} · {ev.nombre}
              </strong>
              {ev.teer !== null && ` (TEER ${ev.teer})`}:{' '}
              <span className="cifra">{miles(ev.empleadores)}</span> empleadores con LMIA positivo
              {ev.provincias.length > 0 &&
                ` (${ev.provincias.map((p) => `${p.provincia} ${p.empleadores}`).join(', ')})`}
              {ev.avisos !== null && (
                <>
                  , <span className="cifra">{miles(ev.avisos)}</span> avisos en el último mes
                </>
              )}
              {ev.salario_hora_mediana !== null && (
                <>
                  , salario mediano <span className="cifra">${ev.salario_hora_mediana}</span> por
                  hora
                </>
              )}
              .
            </p>
          ))}
        </div>
      )}
      {r.nocs_no_verificados.length > 0 && (
        <p className="text-xs text-tenue">
          Códigos sin verificar en los datos oficiales (no los uses sin revisarlos en canada.ca):{' '}
          {r.nocs_no_verificados.join(', ')}.
        </p>
      )}

      <div>
        <p className="etiqueta">Primer paso</p>
        <p className="mt-1 text-sm font-semibold">{r.primer_paso}</p>
      </div>
      <Lista titulo="Pasos" items={r.pasos} />
      <Lista titulo="Riesgos" items={r.riesgos} />
      <Lista titulo="Por verificar en la fuente oficial" items={r.por_verificar} />
      <p className="text-xs text-tenue">Lo valida: {r.valida}</p>
      {r.evidencia.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-borde pt-4 print:hidden">
          <Boton onClick={() => alUsar(r.evidencia.map((x) => x.noc))}>
            Buscar empleadores para esta ruta
          </Boton>
          <Link
            href="/mercado"
            onClick={() => alUsar(r.evidencia.map((x) => x.noc))}
            className="inline-flex min-h-11 items-center rounded-xl border border-borde px-5 text-sm font-semibold hover:bg-superficie-2"
          >
            Ver el mercado
          </Link>
        </div>
      )}
    </Tarjeta>
  )
}

/** La estrategia completa, lista para leer, imprimir o exportar. `hechas` marca las tareas del tablero. */
export function Plan({
  e,
  hechas,
  alMarcar,
  alUsarRuta,
}: {
  e: Estrategia
  hechas: Record<string, boolean>
  alMarcar: (clave: string, valor: boolean) => void
  alUsarRuta: (nocs: string[]) => void
}) {
  const nombreDe = new Map(e.rutas.map((r) => [r.id, r.nombre]))
  return (
    <div className="space-y-6">
      <Tarjeta>
        <Etiqueta>Resumen</Etiqueta>
        <p className="mt-2 leading-relaxed">{e.resumen}</p>
      </Tarjeta>

      <Tarjeta className="grid gap-6 sm:grid-cols-2">
        <Lista titulo="Tus fortalezas" items={e.lectura.fortalezas} />
        <Lista titulo="Lo que te falta" items={e.lectura.vacios} />
        <Lista titulo="Por comprobar antes de usarlo" items={e.lectura.por_comprobar} />
        <Lista titulo="Cuidado con" items={e.lectura.cuidado_con} />
      </Tarjeta>

      {e.sin_camino && (
        <Aviso>
          <strong>Hoy no vemos una ruta realista.</strong> {e.sin_camino.razon}
          {e.sin_camino.que_cambiaria.length > 0 &&
            ` Lo que cambiaría el panorama: ${e.sin_camino.que_cambiaria.join('; ')}.`}
        </Aviso>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Tus rutas</h2>
        {e.rutas.map((r) => (
          <Ruta key={r.id} r={r} alUsar={alUsarRuta} />
        ))}
      </section>

      {e.puertas_raras.length > 0 && (
        <Tarjeta className="space-y-3">
          <Etiqueta>Puertas poco comunes que revisamos</Etiqueta>
          {e.puertas_raras.map((p) => (
            <p key={p.idea} className="text-sm">
              <strong>{p.idea}</strong> ({VIABILIDAD[p.viabilidad].texto.toLowerCase()}):{' '}
              {p.por_que}
            </p>
          ))}
        </Tarjeta>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Tu tablero</h2>
        {e.tablero.map((f, i) => (
          <Tarjeta key={f.fase} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{f.fase}</h3>
              <span className="text-xs text-tenue">{f.cuando}</span>
            </div>
            <ul className="space-y-3">
              {f.tareas.map((t, j) => {
                const clave = `${i}.${j}.${t.titulo.slice(0, 24)}`
                return (
                  <li key={clave}>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        className="mt-1 size-4 accent-[var(--acento)]"
                        checked={hechas[clave] === true}
                        onChange={(ev) => alMarcar(clave, ev.target.checked)}
                      />
                      <span className={hechas[clave] ? 'text-tenue line-through' : ''}>
                        <span className="text-sm font-semibold">{t.titulo}</span>
                        <span className="block text-sm text-tenue">{t.detalle}</span>
                        {t.ruta_id && nombreDe.has(t.ruta_id) && (
                          <span className="mt-1 inline-block rounded-full bg-superficie-2 px-2 py-0.5 text-xs text-tenue">
                            Ruta: {nombreDe.get(t.ruta_id)}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </Tarjeta>
        ))}
      </section>

      <Tarjeta className="grid gap-6 sm:grid-cols-2">
        <Lista titulo="Documentos por preparar" items={e.documentos} />
        <Lista titulo="Preguntas que faltan responder" items={e.preguntas} />
      </Tarjeta>
    </div>
  )
}
