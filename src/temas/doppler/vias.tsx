import Link from 'next/link'
import { miles } from '@/lib/formato'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Foco } from './foco'
import { Arce, MapaPuntos } from './ilustraciones'

const FUENTES = [
  'Express Entry',
  'Programas provinciales',
  'Permisos de estudio',
  'Permisos de trabajo',
  'Francés',
  'Empleadores',
  'Mercado laboral',
  'Datos abiertos',
]

function Cinta({ inversa }: { inversa?: boolean }) {
  return (
    <div
      className="mq dp-cinta"
      style={{ '--mq-t': inversa ? '46s' : '38s' } as React.CSSProperties}
    >
      <div className="mq-pista" style={{ animationDirection: inversa ? 'reverse' : 'normal' }}>
        {['a', 'b'].map((copia) =>
          FUENTES.map((f) => (
            <span key={`${copia}-${f}`} className="dp-pildora">
              <Arce className="dp-pil-ico" />
              {f}
            </span>
          )),
        )}
      </div>
    </div>
  )
}

/** Cintas de fuentes y, debajo, tarjetas de distinto tamaño y contenido con brillo bajo el cursor. */
export function Vias({ datos }: { datos: DatosLanding }) {
  const barras = [78, 52, 90, 64, 40, 84]
  return (
    <section className="dp-vias" id="vias">
      <Cinta />
      <Cinta inversa />
      <div className="dp-sec">
        <Revelar>
          <p className="dp-etq">Vías y fuentes oficiales</p>
          <h2 className="dp-h2">Todas tus puertas, en un solo lugar</h2>
          <p className="dp-lead">
            Cada vía se conecta con su fuente oficial y su fecha de verificación. Lo que no está
            verificado no entra en tus cuentas.
          </p>
        </Revelar>
        <div className="dp-bento">
          <Revelar className="dp-b-ee" desde="izq">
            <Foco className="dp-tarj">
              <h3>Express Entry</h3>
              <p>Tu puntaje con la cuenta completa y el radar de rondas de IRCC.</p>
              <div className="dp-anillo">
                <svg viewBox="0 0 120 120" aria-hidden>
                  <circle cx="60" cy="60" r="50" className="dp-pista" />
                  <circle cx="60" cy="60" r="50" className="dp-arco" pathLength={100} />
                </svg>
                <p>
                  <b>
                    <Contador valor={datos.rondasTotal} />
                  </b>
                  <span>rondas leídas</span>
                </p>
              </div>
              <Link href="/puntaje" className="dp-mas">
                Calcular mi puntaje →
              </Link>
            </Foco>
          </Revelar>
          <Revelar className="dp-b-pn" desde="der" retraso={0.1}>
            <Foco className="dp-tarj">
              <h3>Programas provinciales</h3>
              <p>Las provincias que buscan tu perfil, con la regla oficial y su fecha.</p>
              <MapaPuntos className="dp-mapa" />
              <Link href="/ingresar" className="dp-mas">
                Ver mis provincias →
              </Link>
            </Foco>
          </Revelar>
          <Revelar className="dp-b-es" desde="zoom">
            <Foco className="dp-tarj">
              <h3>Estudio y trabajo</h3>
              <p>Permisos, francés y las vías poco comunes.</p>
              <Arce className="dp-arce-g" />
              <Link href="/ingresar" className="dp-mas">
                Explorar →
              </Link>
            </Foco>
          </Revelar>
          <Revelar className="dp-b-em" desde="abajo" retraso={0.1}>
            <Foco className="dp-tarj dp-tarj-em">
              <div>
                <h3>Empleadores</h3>
                <p>
                  Quienes ya contrataron del extranjero, en datos abiertos del Gobierno de Canadá.
                </p>
                <p className="dp-gigante">
                  <Contador valor={datos.cifras.empleadores} />
                </p>
                <p className="dp-cap">
                  empleadores · {miles(datos.cifras.avisos)} avisos en {datos.cifras.meses} meses
                </p>
              </div>
              <div className="dp-barras" aria-hidden>
                {barras.map((h, i) => (
                  <i key={h} style={{ '--h': `${h}%`, '--i': i } as React.CSSProperties} />
                ))}
              </div>
            </Foco>
          </Revelar>
        </div>
      </div>
    </section>
  )
}
