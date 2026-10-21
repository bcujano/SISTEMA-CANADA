import { Etiqueta } from '@/components/ui/primitivos'

export const PREGUNTAS = [
  {
    p: '¿Esto me garantiza la residencia?',
    r: 'No, y desconfía de quien lo prometa. La decide el Gobierno de Canadá. Lo que hacemos es mostrarte todos los caminos posibles para tu perfil, con las reglas oficiales, y ayudarte a moverte más rápido.',
  },
  {
    p: '¿Es asesoría migratoria?',
    r: 'No. Es información y organización con fuentes oficiales. Para presentar una solicitud o representarte ante IRCC necesitas un consultor regulado (RCIC) o un abogado.',
  },
  {
    p: '¿De dónde salen los números?',
    r: 'Los puntos se calculan con las tablas oficiales y los empleadores y avisos son datos abiertos del Gobierno de Canadá, con su fecha. Ningún número lo inventa una inteligencia artificial.',
  },
  {
    p: '¿Y si mi perfil es difícil?',
    r: 'Para eso está pensado. Nunca verás «no calificas» sin una escalera de pasos. El asistente revisa también vías poco comunes y te dice con franqueza cuando una no aplica.',
  },
  {
    p: '¿Mis datos están seguros?',
    r: 'Cada persona ve solo lo suyo. No vendemos datos ni los usamos para publicidad. Está explicado en el aviso de privacidad.',
  },
  {
    p: '¿Cuándo se cobra?',
    r: 'Hoy el acceso es por invitación y sin cobro. Antes de cobrar te avisamos con tiempo y la garantía de devolución aplica desde el primer pago.',
  },
]

export function Preguntas() {
  return (
    <section className="py-16">
      <Etiqueta>Preguntas frecuentes</Etiqueta>
      <div className="mt-6 divide-y divide-borde rounded-2xl border border-borde bg-superficie">
        {PREGUNTAS.map((x) => (
          <details key={x.p} className="group p-5">
            <summary className="cursor-pointer list-none font-semibold">{x.p}</summary>
            <p className="mt-3 text-sm leading-relaxed text-tenue">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
