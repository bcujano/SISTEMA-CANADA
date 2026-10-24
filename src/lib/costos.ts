/** Costo del asistente por persona: tokens guardados × el precio por millón que el equipo escribió. Nada se inventa. */

export type UsoFila = {
  usuario_id: string
  tipo: 'chat' | 'estrategia' | 'curriculo'
  tokens_entrada: number
  tokens_salida: number
}
export type Precios = { entrada: number; salida: number }

export type CostoPersona = {
  usuario_id: string
  usos: number
  chat: number
  estrategias: number
  tokensEntrada: number
  tokensSalida: number
  /** Dólares estimados; null si el equipo aún no escribió los precios. */
  costo: number | null
}

export const costoDeTokens = (entrada: number, salida: number, p: Precios | null) =>
  p ? (entrada * p.entrada + salida * p.salida) / 1_000_000 : null

export function costosPorPersona(filas: UsoFila[], precios: Precios | null): CostoPersona[] {
  const por = new Map<string, CostoPersona>()
  for (const f of filas) {
    const c = por.get(f.usuario_id) ?? {
      usuario_id: f.usuario_id,
      usos: 0,
      chat: 0,
      estrategias: 0,
      tokensEntrada: 0,
      tokensSalida: 0,
      costo: null,
    }
    c.usos += 1
    if (f.tipo === 'estrategia' || f.tipo === 'curriculo') c.estrategias += 1
    else c.chat += 1
    c.tokensEntrada += f.tokens_entrada
    c.tokensSalida += f.tokens_salida
    por.set(f.usuario_id, c)
  }
  const lista = [...por.values()]
  for (const c of lista) c.costo = costoDeTokens(c.tokensEntrada, c.tokensSalida, precios)
  return lista.sort((a, b) => (b.costo ?? b.tokensEntrada) - (a.costo ?? a.tokensEntrada))
}
