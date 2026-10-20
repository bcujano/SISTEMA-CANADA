'use client'

import { useState } from 'react'
import { Aviso, Boton } from '@/components/ui/primitivos'

/**
 * Borrador de primer contacto con un empleador, en inglés. Es una plantilla con huecos para
 * completar: la persona escribe solo lo que puede demostrar.
 */
export function Mensaje({ ocupacion }: { ocupacion: string }) {
  const puesto = ocupacion || '[tu ocupación]'
  const texto = `Subject: ${puesto} interested in opportunities at [Company]

Hello [Name],

My name is [Your name]. I am a ${puesto} with [X] years of experience in [what you did: projects, contracts, teams, results you can prove].

I am based in [country] and I am looking for a position in Canada. I saw that [Company] has hired internationally, and I would like to know if you expect to have openings for this kind of role.

I understand that hiring from abroad requires a work permit process on your side. I am happy to share my résumé, references and proof of my experience, and to answer any questions about timing.

Thank you for your time,
[Your name] · [email] · [phone]`
  const [copiado, setCopiado] = useState(false)

  return (
    <details className="rounded-2xl border border-borde bg-superficie-2/60 p-4">
      <summary className="cursor-pointer text-sm font-semibold">
        Borrador de primer mensaje a un empleador
      </summary>
      <div className="mt-4 space-y-3">
        <pre className="max-h-72 overflow-auto rounded-xl bg-superficie p-4 text-xs leading-relaxed whitespace-pre-wrap">
          {texto}
        </pre>
        <Boton
          variante="secundario"
          onClick={() => {
            navigator.clipboard?.writeText(texto).then(() => setCopiado(true))
          }}
        >
          {copiado ? 'Copiado' : 'Copiar mensaje'}
        </Boton>
        <Aviso>
          Escribe solo lo que puedas demostrar. Presentar información falsa a un empleador o a IRCC
          puede costar 5 años de prohibición. Y no esperes respuesta en días: el empleador tiene que
          tramitar el permiso, y eso toma meses.
        </Aviso>
      </div>
    </details>
  )
}
