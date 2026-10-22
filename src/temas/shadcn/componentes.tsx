import { ChevronRight, Search } from 'lucide-react'
import Link from 'next/link'
import { fechaLarga, miles } from '@/lib/formato'
import { categoriaEnEspanol } from '@/lib/rondas'
import type { DatosLanding } from '../tipos'
import { Arce } from './arce'
import { PASOS } from './datos'

export function TarjetaEstadistica({
  etiqueta,
  valor,
  nota,
}: {
  etiqueta: string
  valor: string
  nota: string
}) {
  return (
    <div className="tarjeta">
      <p className="cap">{etiqueta}</p>
      <p className="valor">{valor}</p>
      <p className="nota">{nota}</p>
    </div>
  )
}

const VARIANTES = ['b-solido', 'b-suave', 'b-contorno']

export function ListaRondas({ datos }: { datos: DatosLanding }) {
  if (datos.rondas.length === 0) return null
  return (
    <div className="tarjeta">
      <p className="cap">Últimas rondas de Express Entry</p>
      <ul className="rondas">
        {datos.rondas.map((x, i) => (
          <li key={x.etiqueta}>
            <div>
              <p className="r-t">{categoriaEnEspanol(x.categoria)}</p>
              <p className="nota">
                {fechaLarga(x.fecha)} · {miles(x.invitaciones)} invitaciones
              </p>
            </div>
            <span className={`badge ${VARIANTES[i % 3]}`}>Corte {x.corte}</span>
          </li>
        ))}
      </ul>
      <p className="nota">
        Datos abiertos del Gobierno de Canadá
        {datos.copiaDel ? ` · copia del ${fechaLarga(datos.copiaDel)}` : ''}.
      </p>
    </div>
  )
}

export function Formulario() {
  return (
    <div className="tarjeta">
      <p className="cap">Empieza tu cuenta</p>
      <form className="form" action="/ingresar">
        <label className="campo">
          <span>Correo</span>
          <input type="email" name="correo" placeholder="tu@correo.com" autoComplete="email" />
        </label>
        <label className="campo">
          <span>Ocupación</span>
          <input type="text" name="ocupacion" placeholder="Por ejemplo, cocinero" />
        </label>
        <label className="campo">
          <span>Contraseña</span>
          <input type="password" name="clave" placeholder="••••••••" aria-invalid="true" />
          <em className="err">Usa al menos 8 caracteres.</em>
        </label>
        <div className="botones">
          <Link href="/ingresar" className="btn btn-pri" data-evento="clic_cta:shadcn_form">
            Crear cuenta
          </Link>
          <Link href="/puntaje" className="btn btn-sec">
            Puntaje
          </Link>
          <Link href="/ingresar" className="btn btn-con">
            Ingresar
          </Link>
        </div>
      </form>
    </div>
  )
}

export function Navegacion() {
  return (
    <div className="tarjeta">
      <nav aria-label="Ruta de migas" className="migas">
        <span>Inicio</span>
        <ChevronRight size={14} aria-hidden />
        <span>Tablero</span>
        <ChevronRight size={14} aria-hidden />
        <b>Mi ruta</b>
      </nav>
      <Link href="/ingresar" className="busca">
        <Search size={14} aria-hidden />
        <span>Buscar empleadores…</span>
        <kbd>⌘K</kbd>
      </Link>
      <p className="cap" style={{ marginTop: 16 }}>
        Fuente
      </p>
      <p className="nota">Todo sale de reglas y datos oficiales, con su fecha de verificación.</p>
    </div>
  )
}

const ITEMS = ['Resumen', 'Mi puntaje', 'Caminos', 'Empleadores', 'Tareas', 'Asistente']

export function Barra() {
  return (
    <aside className="tarjeta lateral">
      <p className="marca-lat">
        <Arce className="arce-sm" /> Tablero
      </p>
      <ul>
        {ITEMS.map((x, i) => (
          <li key={x} className={i === 0 ? 'activo' : undefined}>
            {x}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function Progreso() {
  return (
    <div className="tarjeta">
      <p className="cap">Tu ruta en {PASOS.length} pasos</p>
      <ol className="pasos">
        {PASOS.map((p, i) => (
          <li key={p.n}>
            <div className="pasos-fila">
              <b>{p.t}</b>
              <span className="nota">{p.n}</span>
            </div>
            <div className="barra" role="img" aria-label={`Paso ${i + 1} de ${PASOS.length}`}>
              <i style={{ width: i === 0 ? '100%' : i === 1 ? '50%' : '0%' }} />
            </div>
            <p className="nota">{p.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
