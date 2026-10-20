import type { Metadata } from 'next'
import Link from 'next/link'
import { Etiqueta, Tarjeta } from '@/components/ui/primitivos'

export const metadata: Metadata = {
  title: 'Cómo usar el sistema',
  description: 'Una guía de cinco pasos para sacarle provecho al sistema desde el primer día.',
}

const PASOS = [
  {
    titulo: 'Cuéntale al sistema quién eres',
    texto:
      'En «Mis caminos» escribes tu edad, estudios, idiomas, experiencia y ahorros. No necesitas tener todo: si algo falta, el sistema te dice exactamente qué dato falta y para qué sirve.',
    href: '/diagnostico',
    accion: 'Ir a Mis caminos',
  },
  {
    titulo: 'Lee tu mapa de caminos',
    texto:
      'Cada vía aparece con tres estados: «Cumples los mínimos», «Te faltan pasos» (con lo que debes hacer, en orden) o «Falta un dato». Nunca verás «no calificas» sin una escalera para subir. Cada requisito muestra su fuente oficial y la fecha en que la verificamos.',
    href: '/diagnostico',
    accion: 'Ver mi mapa',
  },
  {
    titulo: 'Conoce tu puntaje y cuánto puedes subirlo',
    texto:
      'En «Mi puntaje» ves tu CRS con la cuenta completa, cuántos puntos te darían el idioma, la experiencia o el francés, y cómo te comparas con las últimas rondas.',
    href: '/puntaje',
    accion: 'Calcular mi puntaje',
  },
  {
    titulo: 'Arma tu lista de empleadores',
    texto:
      'Elige tu ocupación y filtra por provincia y ciudad. Verás las empresas que ya recibieron permiso para contratar del extranjero. Agrégalas a tu lista, escríbeles con el borrador de mensaje y cambia su etapa cuando avances. Estar en la lista no significa que hoy busquen gente: es la señal de que ya han contratado así.',
    href: '/empleadores',
    accion: 'Buscar empleadores',
  },
  {
    titulo: 'Mira el mercado y las rondas cada semana',
    texto:
      'En «Mercado laboral» ves dónde hay más avisos para tu ocupación y qué salario publican. En «Rondas de invitación» ves cada invitación de Express Entry y su puntaje de corte.',
    href: '/mercado',
    accion: 'Ver el mercado',
  },
]

const PREGUNTAS = [
  {
    p: '¿Esto es asesoría migratoria?',
    r: 'No. Es información y organización basada en reglas oficiales públicas. Las decisiones sobre tu caso las toma un consultor regulado (RCIC) o un abogado.',
  },
  {
    p: '¿De dónde salen los números?',
    r: 'Los puntos los calcula el sistema con las tablas oficiales de IRCC; los empleadores y los avisos salen de los datos abiertos del Gobierno de Canadá. Ningún número lo escribe una inteligencia artificial.',
  },
  {
    p: '¿Mis datos están seguros?',
    r: 'Sin cuenta, lo que escribes se queda en tu dispositivo. Con cuenta, se guarda en un almacenamiento donde cada persona solo ve lo suyo. Lee el aviso de privacidad.',
  },
  {
    p: '¿Me garantizan una visa?',
    r: 'No: eso lo decide el Gobierno de Canadá. Nuestro trabajo es que sepas qué vías existen para ti, qué te falta y qué hacer primero.',
  },
]

export default function Ayuda() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Etiqueta>Ayuda</Etiqueta>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Cómo usar el sistema
      </h1>
      <p className="mt-4 max-w-2xl text-tenue">
        Cinco pasos, en orden. En 20 minutos tienes tu mapa, tu puntaje y tu primera lista de
        empleadores. Tu avance se marca en{' '}
        <Link href="/empieza" className="underline underline-offset-2">
          Empieza aquí
        </Link>
        .
      </p>

      <ol className="mt-10 space-y-4">
        {PASOS.map((p, i) => (
          <li key={p.titulo}>
            <Tarjeta className="flex gap-4">
              <span className="cifra flex size-8 shrink-0 items-center justify-center rounded-full bg-acento-suave text-sm font-semibold text-acento">
                {i + 1}
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold">{p.titulo}</h2>
                <p className="mt-2 text-sm leading-relaxed text-tenue">{p.texto}</p>
                <Link
                  href={p.href}
                  className="mt-3 inline-block text-sm font-semibold text-acento underline"
                >
                  {p.accion}
                </Link>
              </div>
            </Tarjeta>
          </li>
        ))}
      </ol>

      <h2 className="mt-14 font-display text-2xl font-semibold">Preguntas frecuentes</h2>
      <div className="mt-4 space-y-3">
        {PREGUNTAS.map((q) => (
          <details key={q.p} className="rounded-2xl border border-borde bg-superficie p-4">
            <summary className="cursor-pointer text-sm font-semibold">{q.p}</summary>
            <p className="mt-3 text-sm leading-relaxed text-tenue">{q.r}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
