import { Paralaje } from '../comun/paralaje'
import { Arce } from './diagrama'

/** Escena de Canadá en capas que se desplazan a distinta velocidad: sol de arce, montañas, lago y pinos. */
export function Paisaje() {
  return (
    <div className="a-paisaje" aria-hidden="true">
      <Paralaje velocidad={0.35} className="a-capa">
        <div className="a-sol">
          <Arce className="a-sol-arce" />
        </div>
      </Paralaje>
      <Paralaje velocidad={0.22} className="a-capa">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="a-mont a-mont-lejos"
        >
          <path d="M0 360V210l110-70 90 60 130-120 120 110 100-70 150 130 120-90 140 100 130-140 150 150 100-60 100 70v230Z" />
        </svg>
      </Paralaje>
      <Paralaje velocidad={0.1} className="a-capa">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          className="a-mont a-mont-cerca"
        >
          <path d="M0 360V250l140-120 110 80 170-150 160 150 120-60 190 130 150-110 130 90 120-100 150 140v50Z" />
          <path
            className="a-nieve"
            d="M140 130L105 160L125 154L140 168L158 152L181 160ZM420 60L379 96L400 90L420 106L440 90L458 96ZM700 150L650 175L680 168L700 184L722 166L737 175Z"
          />
        </svg>
      </Paralaje>
      <div className="a-lago">
        <span className="a-onda a-onda-1" />
        <span className="a-onda a-onda-2" />
        <span className="a-onda a-onda-3" />
      </div>
      <svg aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none" className="a-pinos">
        <path d="M0 140V80l14-50 14 50-8 0 12 30-10 0 10 30ZM60 140V70l16-60 16 60-8 0 14 34-10 0 12 36ZM1300 140V74l16-56 16 56-8 0 12 32-10 0 12 38ZM1370 140V84l12-44 12 44-6 0 10 26-8 0 8 30Z" />
      </svg>
    </div>
  )
}

/** Banda con forma de ola para pasar de una sección a otra con otro fondo. */
export function Ola({ alReves = false }: { alReves?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`a-ola${alReves ? ' a-ola-rev' : ''}`}
      aria-hidden="true"
    >
      <path d="M0 90V40C240 -10 480 -10 720 40S1200 90 1440 30V90Z" />
    </svg>
  )
}
