import type { ReactNode } from 'react'
import { LandingSobria } from './arce-sobrio/landing'
import { LandingGenerica } from './generico/landing'
import { LandingKarl } from './karl/landing'
import type { TemaSistema } from './sistema/tipos'
import type { DatosLanding } from './tipos'

/** La página de inicio de un diseño: la hecha a medida (Karl, Arce sobrio) o la genérica con sus rasgos. */
export function landingDeTema(tema: TemaSistema, datos: DatosLanding): ReactNode {
  const cfg = tema.landing
  if (cfg.tipo === 'karl') return <LandingKarl datos={datos} />
  if (cfg.tipo === 'sobrio') return <LandingSobria datos={datos} />
  return <LandingGenerica datos={datos} tema={tema} cfg={cfg} />
}
