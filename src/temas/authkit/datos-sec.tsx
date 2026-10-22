import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import { Contador } from '../comun/contador'
import { Revelar } from '../comun/revelar'
import type { DatosLanding } from '../tipos'
import { Mapa } from './dibujos'
import { Foco } from './foco'
import { Eyebrow } from './heroe'

/** Datos reales sobre un plano: mapa vivo, contadores y rondas como registro. */
export function Datos({ datos }: { datos: DatosLanding }) {
  const c = datos.cifras
  const cifras: [number, string][] = [
    [datos.rondasTotal, 'rondas de Express Entry registradas'],
    [c.empleadores, 'empleadores con permiso para contratar del extranjero'],
    [c.avisos, `avisos de empleo leídos en ${c.meses} meses`],
  ]
  return (
    <section className="seccion datos" id="datos">
      <Revelar>
        <Eyebrow>Datos reales, no promesas</Eyebrow>
        <h2 className="h-sec">Cada número sale de una fuente oficial</h2>
      </Revelar>
      <div className="datos-malla">
        <Revelar desde="izq" className="datos-mapa cristal">
          <p className="mono-s etq">Plano · Canadá</p>
          <Mapa />
        </Revelar>
        <div className="datos-col">
          {cifras.map(([n, t], i) => (
            <Revelar key={t} desde="der" retraso={i * 0.12}>
              <Foco className="cristal cifra-c">
                <span className="esq e1" />
                <span className="esq e2" />
                <p className="cifra">
                  <Contador valor={n} />
                </p>
                <p className="medio">{t}</p>
              </Foco>
            </Revelar>
          ))}
        </div>
      </div>
      {datos.rondas.length > 0 && (
        <Revelar className="cristal registro">
          <p className="mono-s etq">Últimas rondas de Express Entry</p>
          <ul className="rondas">
            {datos.rondas.map((x) => (
              <li key={x.etiqueta}>
                <span className="mono-s r-n">#{x.etiqueta}</span>
                <div>
                  <b>{categoriaEnEspanol(x.categoria)}</b>
                  <small>
                    {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
                  </small>
                </div>
                <span className="insignia">Corte {x.corte}</span>
              </li>
            ))}
          </ul>
        </Revelar>
      )}
      <p className="ayuda centro">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </section>
  )
}
