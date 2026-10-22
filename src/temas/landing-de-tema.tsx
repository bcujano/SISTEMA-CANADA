import type { ReactNode } from 'react'
import { LandingSobria } from './arce-sobrio/landing'
import { LandingAthletics } from './athletics/landing'
import { LandingAtlantic } from './atlantic/landing'
import { LandingAuros } from './auros/landing'
import { LandingAuthkit } from './authkit/landing'
import { LandingBigpicture } from './bigpicture/landing'
import { LandingCafe } from './cafe/landing'
import { LandingCaldera } from './caldera/landing'
import { LandingDala } from './dala/landing'
import { LandingDoppler } from './doppler/landing'
import { LandingKarl } from './karl/landing'
import { LandingMaciej } from './maciej/landing'
import { LandingMiranda } from './miranda/landing'
import { LandingOryzo } from './oryzo/landing'
import { LandingPapeles } from './papeles/landing'
import { LandingShadcn } from './shadcn/landing'
import type { TemaSistema } from './sistema/tipos'
import { LandingSuperhuman } from './superhuman/landing'
import { LandingTimescale } from './timescale/landing'
import type { DatosLanding } from './tipos'

type Pagina = (props: { datos: DatosLanding }) => ReactNode

const PROPIAS: Record<string, Pagina> = {
  atlantic: LandingAtlantic,
  athletics: LandingAthletics,
  oryzo: LandingOryzo,
  dala: LandingDala,
  auros: LandingAuros,
  superhuman: LandingSuperhuman,
  shadcn: LandingShadcn,
  authkit: LandingAuthkit,
  caldera: LandingCaldera,
  miranda: LandingMiranda,
  papeles: LandingPapeles,
  doppler: LandingDoppler,
  timescale: LandingTimescale,
  bigpicture: LandingBigpicture,
  maciej: LandingMaciej,
  cafe: LandingCafe,
}

/** La página de inicio de un diseño: cada uno tiene la suya, hecha a medida. */
export function landingDeTema(tema: TemaSistema, datos: DatosLanding): ReactNode {
  const cfg = tema.landing
  if (cfg.tipo === 'karl') return <LandingKarl datos={datos} />
  if (cfg.tipo === 'sobrio') return <LandingSobria datos={datos} />
  const Pagina = PROPIAS[tema.id] ?? LandingSobria
  return <Pagina datos={datos} />
}
