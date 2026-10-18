'use client'

import { claseCampo, Tarjeta } from '@/components/ui/primitivos'
import {
  type FormularioDiagnostico as Datos,
  PAISES,
  type Respuesta,
} from '@/lib/perfil-diagnostico'
import type { Oferta } from '@/lib/reglas/programas/comun'
import { Campo, CampoConAyuda, Casilla } from '../puntaje/campos'

type Props = { datos: Datos; cambiar: (parcial: Partial<Datos>) => void }

const TEERS: { valor: Datos['teer']; texto: string }[] = [
  { valor: '', texto: 'No lo sé' },
  { valor: '0', texto: 'TEER 0 · gerencia' },
  { valor: '1', texto: 'TEER 1 · profesión universitaria' },
  { valor: '2', texto: 'TEER 2 · técnico, oficio con aprendizaje o supervisión' },
  { valor: '3', texto: 'TEER 3 · técnico corto u oficio intermedio' },
  { valor: '4', texto: 'TEER 4 · secundaria o formación en el trabajo' },
  { valor: '5', texto: 'TEER 5 · sin formación formal' },
]

const OFERTAS: { valor: Oferta; texto: string }[] = [
  { valor: 'ninguna', texto: 'No tengo oferta de empleo' },
  { valor: 'canada', texto: 'Tengo oferta de un empleador en Canadá' },
  { valor: 'atlantico', texto: 'De un empleador designado del Atlántico' },
  { valor: 'rural', texto: 'De un empleador designado de una comunidad rural' },
  { valor: 'francofona', texto: 'De un empleador designado de una comunidad francófona' },
]

function SelectorTeer({
  valor,
  onChange,
  ...aria
}: {
  valor: Datos['teer']
  onChange: (v: Datos['teer']) => void
  'aria-labelledby'?: string
}) {
  return (
    <select
      {...aria}
      className={claseCampo}
      value={valor}
      onChange={(e) => onChange(e.target.value as Datos['teer'])}
    >
      {TEERS.map((t) => (
        <option key={t.valor} value={t.valor}>
          {t.texto}
        </option>
      ))}
    </select>
  )
}

function SelectorAnios({
  valor,
  onChange,
  hasta,
}: {
  valor: string
  onChange: (v: string) => void
  hasta: number
}) {
  return (
    <select className={claseCampo} value={valor} onChange={(e) => onChange(e.target.value)}>
      <option value="">Elige</option>
      {Array.from({ length: hasta + 1 }, (_, i) => String(i)).map((v) => (
        <option key={v} value={v}>
          {v === String(hasta) ? `${v} o más` : v}
        </option>
      ))}
    </select>
  )
}

/** Lo que el diagnóstico necesita además de la calculadora para evaluar cada vía. */
export function Preguntas({ datos, cambiar }: Props) {
  return (
    <Tarjeta className="space-y-4">
      <h2 className="font-display text-lg font-semibold">Para encontrar todos tus caminos</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="País de tu ciudadanía">
          <select
            className={claseCampo}
            value={datos.pais}
            onChange={(e) => cambiar({ pais: e.target.value })}
          >
            <option value="">Elige</option>
            {PAISES.map((p) => (
              <option key={p.codigo} value={p.codigo}>
                {p.nombre}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Hijos que vendrían contigo">
          <SelectorAnios
            valor={datos.hijos}
            onChange={(v) => cambiar({ hijos: v || '0' })}
            hasta={5}
          />
        </Campo>
      </div>
      <CampoConAyuda etiqueta="Nivel de la ocupación en que más trabajaste" ayuda="teer">
        <SelectorTeer valor={datos.teer} onChange={(v) => cambiar({ teer: v })} />
      </CampoConAyuda>
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Años trabajados en los últimos 5 años">
          <SelectorAnios
            valor={datos.anios_5}
            onChange={(v) => cambiar({ anios_5: v })}
            hasta={5}
          />
        </Campo>
        <Campo etiqueta="Años trabajados en los últimos 3 años">
          <SelectorAnios
            valor={datos.anios_3}
            onChange={(v) => cambiar({ anios_3: v })}
            hasta={3}
          />
        </Campo>
      </div>
      {datos.experiencia_canada !== '0' && (
        <Campo etiqueta="De tu trabajo en Canadá, años en los últimos 3 años">
          <SelectorAnios
            valor={datos.canada_3}
            onChange={(v) => cambiar({ canada_3: v })}
            hasta={3}
          />
        </Campo>
      )}
      <Campo etiqueta="¿Tu trabajo es un oficio? (electricidad, soldadura, plomería, mecánica, construcción, cocina…)">
        <select
          className={claseCampo}
          value={datos.oficio_fst}
          onChange={(e) => cambiar({ oficio_fst: e.target.value as Respuesta })}
        >
          <option value="">No lo sé</option>
          <option value="si">Sí, es un oficio</option>
          <option value="no">No</option>
        </select>
      </Campo>
      <CampoConAyuda etiqueta="Oferta de empleo" ayuda="designado">
        <select
          className={claseCampo}
          value={datos.oferta}
          onChange={(e) => cambiar({ oferta: e.target.value as Oferta })}
        >
          {OFERTAS.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.texto}
            </option>
          ))}
        </select>
      </CampoConAyuda>
      {datos.oferta !== 'ninguna' && (
        <Campo etiqueta="Nivel (TEER) del puesto que te ofrecen">
          <SelectorTeer valor={datos.oferta_teer} onChange={(v) => cambiar({ oferta_teer: v })} />
        </Campo>
      )}
      <CampoConAyuda etiqueta="Ahorros disponibles, en dólares canadienses" ayuda="fondos">
        <input
          inputMode="numeric"
          className={`${claseCampo} cifra`}
          value={datos.fondos_cad}
          placeholder="Ej.: 18000"
          onChange={(e) => cambiar({ fondos_cad: e.target.value.replace(/\D/g, '') })}
        />
      </CampoConAyuda>
      <Casilla
        checked={datos.permiso_trabajo_canada}
        onChange={(v) => cambiar({ permiso_trabajo_canada: v })}
      >
        Hoy trabajo en Canadá con un permiso de trabajo vigente
      </Casilla>
    </Tarjeta>
  )
}
