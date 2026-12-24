'use client'

import { claseCampo } from '@/components/ui/primitivos'
import type { Formulario } from '@/lib/perfil-formulario'

const TEERS: { valor: Formulario['teer']; texto: string }[] = [
  { valor: '', texto: 'No lo sé' },
  { valor: '0', texto: 'TEER 0 · gerencia' },
  { valor: '1', texto: 'TEER 1 · profesión universitaria' },
  { valor: '2', texto: 'TEER 2 · técnico, oficio con aprendizaje o supervisión' },
  { valor: '3', texto: 'TEER 3 · técnico corto u oficio intermedio' },
  { valor: '4', texto: 'TEER 4 · secundaria o formación en el trabajo' },
  { valor: '5', texto: 'TEER 5 · sin formación formal' },
]

export function SelectorTeer({
  valor,
  onChange,
  ...aria
}: {
  valor: Formulario['teer']
  onChange: (v: Formulario['teer']) => void
  'aria-labelledby'?: string
}) {
  return (
    <select
      {...aria}
      className={claseCampo}
      value={valor}
      onChange={(e) => onChange(e.target.value as Formulario['teer'])}
    >
      {TEERS.map((t) => (
        <option key={t.valor} value={t.valor}>
          {t.texto}
        </option>
      ))}
    </select>
  )
}
