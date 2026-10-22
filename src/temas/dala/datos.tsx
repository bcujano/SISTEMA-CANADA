import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'

const COLORES: string[] = ['#8052ff', '#ffb829', '#15846e', '#e0409a', '#3d7bff']
const TEMAS = [
  'Express Entry',
  'Nominaciones provinciales',
  'Estudio',
  'Trabajo',
  'Francés',
  'Vías poco comunes',
]

/** Cinta infinita con las vías que cubre, separadas por triángulos de color. */
export function Cinta() {
  const fila = TEMAS.map((t, i) => (
    <span key={t} className="da-cinta-item">
      <svg width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true" focusable="false">
        <polygon
          points="0,-7 6,5 -6,5"
          fill="none"
          stroke={COLORES[i % COLORES.length]}
          strokeWidth="1.2"
        />
      </svg>
      {t}
    </span>
  ))
  return (
    <div className="mq da-cinta" aria-hidden="true">
      <div className="mq-pista" style={{ ['--mq-t' as string]: '36s' }}>
        {fila}
        {fila}
      </div>
    </div>
  )
}

export function Datos({ datos }: { datos: DatosLanding }) {
  const { cifras } = datos
  return (
    <section className="da-datos" id="datos">
      <Revelar className="da-datos-cab">
        <p className="da-etq">Datos reales, no promesas</p>
        <p className="da-gigante">
          <Contador valor={datos.rondasTotal} duracion={2000} />
        </p>
        <p className="da-cuerpo">rondas de Express Entry registradas</p>
      </Revelar>
      <div className="da-cifras">
        <Revelar desde="izq" className="da-cifra">
          <p className="da-h2">
            <Contador valor={cifras.empleadores} />
          </p>
          <p className="da-cuerpo da-sec">empleadores con permiso para contratar del extranjero</p>
        </Revelar>
        <Revelar desde="der" retraso={0.12} className="da-cifra">
          <p className="da-h2">
            <Contador valor={cifras.avisos} />
          </p>
          <p className="da-cuerpo da-sec">avisos de empleo en {cifras.meses} meses</p>
        </Revelar>
      </div>
      {datos.rondas.length > 0 && (
        <ul className="da-carrusel" aria-label="Últimas rondas">
          {datos.rondas.map((x, i) => (
            <li key={x.etiqueta} className="da-ronda" data-luz>
              <svg className="da-ronda-tri" viewBox="-12 -12 24 24" aria-hidden="true">
                <polygon
                  points="0,-10 9,7 -9,7"
                  fill="none"
                  stroke={COLORES[(i + 1) % COLORES.length]}
                  strokeWidth="0.6"
                />
                <polygon
                  points="0,-5 4.5,3.5 -4.5,3.5"
                  fill={COLORES[(i + 1) % COLORES.length]}
                  opacity="0.85"
                />
              </svg>
              <p className="da-etq">{categoriaEnEspanol(x.categoria)}</p>
              <p className="da-h3">{miles(x.invitaciones)}</p>
              <p className="da-cuerpo da-sec">invitaciones · {fechaLarga(x.fecha)}</p>
              <p className="da-cuerpo">corte {x.corte}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="da-cuerpo da-sec da-fuente">
        Fuente: Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}
      </p>
    </section>
  )
}
