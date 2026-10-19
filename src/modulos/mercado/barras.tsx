/** Barras horizontales simples: cada una con su cifra visible, sin depender del color. */
export function Barras({
  filas,
  formato = (n: number) => String(n),
}: {
  filas: { etiqueta: string; valor: number; extra?: string }[]
  formato?: (n: number) => string
}) {
  const maximo = Math.max(1, ...filas.map((f) => f.valor))
  return (
    <ul className="space-y-2.5">
      {filas.map((f) => (
        <li key={f.etiqueta} className="text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate">{f.etiqueta}</span>
            <span className="cifra shrink-0 font-medium">
              {formato(f.valor)}
              {f.extra && <span className="ml-2 text-xs font-normal text-tenue">{f.extra}</span>}
            </span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-superficie-2" aria-hidden>
            <div
              className="h-full rounded-full bg-acento"
              style={{ width: `${Math.max(2, (f.valor / maximo) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Serie de pocos meses como columnas, con el mes y la cifra escritos. */
export function Serie({ meses, valores }: { meses: string[]; valores: number[] }) {
  const maximo = Math.max(1, ...valores)
  return (
    <ul className="flex items-end gap-3" aria-label="Avisos por mes">
      {valores.map((v, i) => (
        <li key={meses[i]} className="flex flex-1 flex-col items-center gap-1">
          <span className="cifra text-sm font-medium">{v}</span>
          <div className="flex h-16 w-full items-end" aria-hidden>
            <div
              className="w-full rounded-t-md bg-acento/80"
              style={{ height: `${Math.max(4, (v / maximo) * 100)}%` }}
            />
          </div>
          <span className="text-xs text-tenue">{meses[i]}</span>
        </li>
      ))}
    </ul>
  )
}
