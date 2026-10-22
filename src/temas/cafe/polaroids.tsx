import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Arce } from './ilustraciones'

type Tarjeta = {
  giro: string
  ini: string
  nombre: string
  texto: string
  lado: 'i' | 'd'
  top: string
}

/** Tarjetas flotantes con ejemplos de vías y datos reales (sin personas ni testimonios). */
export function Polaroids({ datos }: { datos: DatosLanding }) {
  const r = datos.rondas[0]
  const tarjetas: Tarjeta[] = [
    {
      giro: '-3deg',
      ini: 'EE',
      nombre: 'Express Entry',
      texto: r
        ? `${categoriaEnEspanol(r.categoria)}: corte ${r.corte}, ${miles(r.invitaciones)} invitaciones el ${fechaLarga(r.fecha)}.`
        : `${miles(datos.rondasTotal)} rondas registradas con su corte.`,
      lado: 'i',
      top: '0',
    },
    {
      giro: '2deg',
      ini: 'PN',
      nombre: 'Provincias',
      texto: 'Programas provinciales con sus reglas oficiales y su fecha de verificación.',
      lado: 'i',
      top: '190px',
    },
    {
      giro: '3deg',
      ini: 'EM',
      nombre: 'Empleadores',
      texto: `${miles(datos.cifras.empleadores)} empleadores con permiso para contratar del extranjero.`,
      lado: 'd',
      top: '20px',
    },
    {
      giro: '-2deg',
      ini: 'AV',
      nombre: 'Avisos de empleo',
      texto: `${miles(datos.cifras.avisos)} avisos leídos en ${datos.cifras.meses} meses.`,
      lado: 'd',
      top: '210px',
    },
  ]
  return (
    <>
      {tarjetas.map((t) => (
        <figure
          key={t.nombre}
          className={`cf-polaroid cf-pol-${t.lado}`}
          style={{ top: t.top, transform: `rotate(${t.giro})` }}
        >
          <span className="cf-avatar">
            {t.ini === 'EE' ? <Arce className="cf-avatar-arce" /> : t.ini}
          </span>
          <figcaption>
            <strong>{t.nombre}</strong>
            <span>{t.texto}</span>
          </figcaption>
        </figure>
      ))}
    </>
  )
}
