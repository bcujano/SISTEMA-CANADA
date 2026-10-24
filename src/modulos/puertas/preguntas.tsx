'use client'

import { claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { PAISES, type Pais, type Senales } from '@/lib/vias/senales'

type Opciones = Record<string, string>
const SI_NO: Opciones = { '': 'Elige…', si: 'Sí', no: 'No', no_se: 'No sé' }
const NIVEL: Opciones = {
  '': 'Elige…',
  ninguno: 'Ninguno',
  basico: 'Básico',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
}

const PREGUNTAS: {
  k: Exclude<keyof Senales, 'nacionalidades'>
  t: string
  o: Opciones
  ayuda?: string
}[] = [
  {
    k: 'en_canada',
    t: '¿Dónde estás hoy?',
    o: {
      '': 'Elige…',
      no: 'Fuera de Canadá',
      visitante: 'En Canadá como visitante',
      estudiante: 'En Canadá estudiando',
      trabajador: 'En Canadá con permiso de trabajo',
      asilo: 'En Canadá, con solicitud de asilo o protección',
      sin_estatus: 'En Canadá sin estatus vigente',
    },
  },
  { k: 'ingles', t: 'Tu inglés', o: NIVEL },
  {
    k: 'frances',
    t: 'Tu francés',
    o: NIVEL,
    ayuda: 'El francés abre las rondas con los cortes más bajos.',
  },
  {
    k: 'area',
    t: 'Tu área de trabajo',
    o: {
      '': 'Elige…',
      salud: 'Salud',
      stem: 'Tecnología, ingeniería o ciencias',
      oficios: 'Oficios y construcción',
      educacion: 'Educación',
      transporte: 'Transporte',
      agricultura: 'Agricultura',
      cuidado: 'Cuidado de personas',
      negocios: 'Negocios, ventas o administración',
      otra: 'Otra',
    },
  },
  { k: 'universitario', t: '¿Tienes título universitario?', o: SI_NO },
  { k: 'estudia_hoy', t: '¿Estudias hoy en una universidad de tu país?', o: SI_NO },
  { k: 'oferta_empleo', t: '¿Tienes una oferta de empleo de Canadá?', o: SI_NO },
  {
    k: 'multinacional',
    t: '¿Trabajas en una empresa con filial, sucursal o matriz en Canadá?',
    o: SI_NO,
  },
  {
    k: 'dinero',
    t: '¿Con cuánto dinero cuentas para el proceso?',
    o: {
      '': 'Elige…',
      poco: 'Poco',
      medio: 'Algo',
      suficiente: 'Suficiente para estudiar o establecerme',
    },
  },
  {
    k: 'pareja_canadiense',
    t: '¿Tu pareja es ciudadana o residente permanente de Canadá?',
    o: SI_NO,
  },
  {
    k: 'ascendencia_canadiense',
    t: '¿Tu padre, madre, abuelo o abuela es o fue canadiense?',
    o: SI_NO,
    ayuda: 'Desde 2025 puede hacerte ciudadano.',
  },
  {
    k: 'familia_canadiense',
    t: '¿Tienes hijos o nietos ciudadanos o residentes en Canadá?',
    o: SI_NO,
  },
  {
    k: 'antecedentes',
    t: '¿Algo en tu historial migratorio o penal?',
    o: {
      '': 'Elige…',
      ninguno: 'Nada',
      negativa: 'Me negaron una visa o permiso',
      penales: 'Antecedentes penales',
      tergiversacion: 'Me acusaron de dar información falsa',
    },
  },
  {
    k: 'temor_regresar',
    t: '¿Temes por tu vida o tu libertad si vuelves a tu país?',
    o: { '': 'Elige…', si: 'Sí', no: 'No', reservado: 'Prefiero no decir' },
    ayuda: 'Solo para mostrarte información de protección. Es confidencial.',
  },
  {
    k: 'abuso_en_canada',
    t: '¿Viviste abuso laboral, trata o violencia familiar en Canadá?',
    o: { '': 'Elige…', si: 'Sí', no: 'No', reservado: 'Prefiero no decir' },
  },
]

export function PreguntasPuertas({ s, cambiar }: { s: Senales; cambiar: (s: Senales) => void }) {
  const alternar = (p: Pais) =>
    cambiar({
      ...s,
      nacionalidades: s.nacionalidades.includes(p)
        ? s.nacionalidades.filter((x) => x !== p)
        : [...s.nacionalidades, p].slice(0, 4),
    })
  return (
    <Tarjeta className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold">Unas preguntas que abren puertas</h2>
        <p className="mt-1 text-sm text-tenue">
          Con cada respuesta se reordenan tus vías. Puedes dejar en blanco lo que no sepas.
        </p>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">Tus nacionalidades (hasta 4)</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PAISES) as Pais[]).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={s.nacionalidades.includes(p)}
              onClick={() => alternar(p)}
              className={`rounded-full border px-3 py-1 text-xs ${s.nacionalidades.includes(p) ? 'border-acento bg-acento text-acento-tinta' : 'border-borde'}`}
            >
              {PAISES[p]}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        {PREGUNTAS.map((q) => (
          <label key={q.k} className="block space-y-1" htmlFor={`pq-${q.k}`}>
            <span className="text-sm font-medium">{q.t}</span>
            {q.ayuda && <span className="block text-xs text-tenue">{q.ayuda}</span>}
            <select
              id={`pq-${q.k}`}
              className={claseCampo}
              value={s[q.k]}
              onChange={(e) => cambiar({ ...s, [q.k]: e.target.value } as Senales)}
            >
              {Object.entries(q.o).map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </Tarjeta>
  )
}
