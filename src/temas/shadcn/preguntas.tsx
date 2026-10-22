import { PREGUNTAS } from '@/modulos/inicio/preguntas'
import { Revelar } from '../comun/revelar'

/** Acordeón accesible con details. */
export function Preguntas() {
  return (
    <section className="faq-sec" id="preguntas">
      <div className="ancho faq-fila">
        <Revelar desde="izq">
          <p className="cap">Preguntas frecuentes</p>
          <h2>Lo que todos preguntan antes de empezar</h2>
        </Revelar>
        <Revelar className="faq">
          {PREGUNTAS.map((x) => (
            <details key={x.p}>
              <summary>{x.p}</summary>
              <p className="nota">{x.r}</p>
            </details>
          ))}
        </Revelar>
      </div>
    </section>
  )
}
