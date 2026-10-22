import Link from 'next/link'
import { MARCA } from '@/lib/marca'

type Tarjeta = { clase: string; titulo: string; campos: [string, string][]; ayuda: string }

const TARJETAS: Tarjeta[] = [
  {
    clase: 'izq',
    titulo: 'Tu historia',
    ayuda: 'Cuéntanos quién eres.',
    campos: [
      ['País', 'Dónde vives hoy'],
      ['Ocupación', 'A qué te dedicas'],
    ],
  },
  {
    clase: 'cen',
    titulo: 'Tu puntaje',
    ayuda: 'Con la cuenta oficial completa.',
    campos: [
      ['Idioma', 'Inglés o francés'],
      ['Estudios', 'Tu mayor título'],
      ['Experiencia', 'Años trabajados'],
    ],
  },
  {
    clase: 'der',
    titulo: 'Tu estrategia',
    ayuda: 'Qué hacer primero.',
    campos: [
      ['Meta', 'Residir o estudiar'],
      ['Provincia', 'Donde te gustaría'],
    ],
  },
]

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <span aria-hidden />
      {children}
      <span aria-hidden />
    </p>
  )
}

export function Heroe() {
  return (
    <header className="heroe">
      <Eyebrow>De cero hasta aterrizar en Canadá</Eyebrow>
      <p className="wordmark">{MARCA}</p>
      <h1 className="h-sub">Tu camino a Canadá, con las reglas oficiales y sin inventos.</h1>
      <div className="botones">
        <Link href="/ingresar" className="btn btn-blanco" data-evento="clic_cta:authkit_hero">
          Crear mi cuenta
        </Link>
        <Link href="/puntaje" className="btn btn-fantasma">
          Calcula tu puntaje gratis
        </Link>
      </div>
      <div className="abanico">
        {TARJETAS.map((t) => (
          <form key={t.titulo} className={`cristal tarj ${t.clase}`} action="/ingresar">
            <h2 className="g-t">{t.titulo}</h2>
            <p className="ayuda">{t.ayuda}</p>
            {t.campos.map(([e, p]) => (
              <label key={e} className="campo">
                <span>{e}</span>
                <input type="text" name={e} placeholder={p} tabIndex={t.clase === 'cen' ? 0 : -1} />
              </label>
            ))}
            <Link href="/ingresar" className="btn btn-violeta">
              Continuar
            </Link>
          </form>
        ))}
      </div>
    </header>
  )
}
