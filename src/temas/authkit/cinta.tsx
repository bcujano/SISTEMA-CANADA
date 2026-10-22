import { VIAS } from './iconos'

/** Fila de iconos de funciones en cinta infinita (el contenido va repetido dentro de la pista). */
export function Cinta() {
  return (
    <div className="mq cinta" aria-hidden>
      <div className="mq-pista">
        {[0, 1, 2, 3].flatMap((k) =>
          VIAS.map((v) => (
            <span key={`${k}-${v.t}`} className="cinta-it">
              {v.i}
              {v.t}
              <i aria-hidden>+</i>
            </span>
          )),
        )}
      </div>
    </div>
  )
}
