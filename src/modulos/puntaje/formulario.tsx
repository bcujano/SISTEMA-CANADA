'use client'

import { Ayuda } from '@/components/ui/ayuda'
import { Aviso, claseCampo, Tarjeta } from '@/components/ui/primitivos'
import { type Formulario as Datos, experienciaNoCalifica } from '@/lib/perfil-formulario'
import { Campo, CampoConAyuda, CampoPrueba, Casilla, Grupo, SelectorEducacion } from './campos'
import { SelectorSalarioAlto } from './salario-alto'
import { SelectorTeer } from './teer'

type Props = { datos: Datos; cambiar: (parcial: Partial<Datos>) => void }

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <Tarjeta className="space-y-4">
      <h2 className="font-display text-lg font-semibold">{titulo}</h2>
      {children}
    </Tarjeta>
  )
}

export function Formulario({ datos, cambiar }: Props) {
  return (
    <div className="space-y-4">
      <Seccion titulo="Sobre ti">
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Edad">
            <input
              inputMode="numeric"
              className={`${claseCampo} cifra`}
              value={datos.edad}
              placeholder="Ej.: 32"
              onChange={(e) => cambiar({ edad: e.target.value.replace(/\D/g, '') })}
            />
          </Campo>
          <Campo etiqueta="Estudios más altos">
            <SelectorEducacion
              valor={datos.educacion}
              onChange={(v) => cambiar({ educacion: v })}
            />
          </Campo>
        </div>
        <Casilla checked={datos.con_pareja} onChange={(v) => cambiar({ con_pareja: v })}>
          <span>
            Mi pareja viene conmigo y no es ciudadana ni residente de Canadá
            <Ayuda termino="pareja" />
          </span>
        </Casilla>
      </Seccion>

      <Seccion titulo="Idiomas">
        <Campo
          etiqueta={
            <>
              Tu prueba principal <Ayuda termino="clb" />
            </>
          }
        >
          <CampoPrueba valor={datos.idioma_1} onChange={(v) => cambiar({ idioma_1: v })} />
        </Campo>
        <Campo etiqueta="Prueba del otro idioma oficial (opcional)">
          <CampoPrueba valor={datos.idioma_2} onChange={(v) => cambiar({ idioma_2: v })} />
        </Campo>
      </Seccion>

      <Seccion titulo="Experiencia de trabajo">
        <p className="text-sm text-tenue">
          Cuenta solo trabajo pagado, de al menos 30 horas por semana (o su equivalente), en los
          últimos 10 años.
        </p>
        <CampoConAyuda etiqueta="Nivel de la ocupación en que más trabajaste" ayuda="teer">
          <SelectorTeer valor={datos.teer} onChange={(v) => cambiar({ teer: v })} />
        </CampoConAyuda>
        {experienciaNoCalifica(datos) && (
          <Aviso>
            Los niveles TEER 4 y 5 no cuentan como experiencia calificada en tu puntaje ni en la
            grilla FSW. Sí pueden servirte en el Atlántico y en los pilotos rurales.
          </Aviso>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Años fuera de Canadá">
            <select
              className={claseCampo}
              value={datos.experiencia_extranjera}
              onChange={(e) => cambiar({ experiencia_extranjera: e.target.value })}
            >
              {['0', '1', '2', '3', '4', '5', '6'].map((v) => (
                <option key={v} value={v}>
                  {v === '6' ? '6 o más' : v}
                </option>
              ))}
            </select>
          </Campo>
          <Campo etiqueta="Años en Canadá">
            <select
              className={claseCampo}
              value={datos.experiencia_canada}
              onChange={(e) => cambiar({ experiencia_canada: e.target.value })}
            >
              {['0', '1', '2', '3', '4', '5'].map((v) => (
                <option key={v} value={v}>
                  {v === '5' ? '5 o más' : v}
                </option>
              ))}
            </select>
          </Campo>
        </div>
        {datos.experiencia_canada !== '0' && (
          <SelectorSalarioAlto
            titulo="Tu ocupación en Canadá (si trabajaste 12 meses o más en ella)"
            tipo="experiencia"
            noc={datos.noc_canada}
            onChange={(noc) => cambiar({ noc_canada: noc })}
          />
        )}
        <Casilla checked={datos.certificado} onChange={(v) => cambiar({ certificado: v })}>
          Tengo un certificado de oficio emitido por una provincia de Canadá
        </Casilla>
      </Seccion>

      <Seccion titulo="Oferta de empleo">
        <SelectorSalarioAlto
          titulo="Si tienes una oferta válida de un empleador canadiense, ¿de qué ocupación es?"
          tipo="oferta"
          noc={datos.noc_oferta}
          onChange={(noc) => cambiar({ noc_oferta: noc })}
        />
      </Seccion>

      <Seccion titulo="Otros factores">
        <Campo etiqueta="Estudios en Canadá">
          <select
            className={claseCampo}
            value={datos.estudios_canada}
            onChange={(e) =>
              cambiar({ estudios_canada: e.target.value as Datos['estudios_canada'] })
            }
          >
            <option value="ninguno">No estudié en Canadá</option>
            <option value="1_2">Programa de 1 o 2 años</option>
            <option value="3_o_mas">Programa de 3 años o más</option>
          </select>
        </Campo>
        <Casilla checked={datos.hermano} onChange={(v) => cambiar({ hermano: v })}>
          Tengo un hermano o hermana mayor de 18 años que vive en Canadá y es ciudadano o residente
        </Casilla>
        <Casilla checked={datos.familiar_canada} onChange={(v) => cambiar({ familiar_canada: v })}>
          Tengo (o mi pareja tiene) en Canadá otro familiar mayor de 18, ciudadano o residente:
          padre, madre, abuelo, hijo, nieto, tío o sobrino
        </Casilla>
        <Casilla checked={datos.nominacion} onChange={(v) => cambiar({ nominacion: v })}>
          <span>
            Tengo una nominación provincial
            <Ayuda termino="pnp" />
          </span>
        </Casilla>
      </Seccion>

      {datos.con_pareja && (
        <Seccion titulo="Tu pareja">
          <Campo etiqueta="Estudios más altos">
            <SelectorEducacion
              valor={datos.pareja_educacion}
              onChange={(v) => cambiar({ pareja_educacion: v })}
            />
          </Campo>
          <Grupo titulo="Prueba de idioma">
            <CampoPrueba
              valor={datos.pareja_idioma}
              onChange={(v) => cambiar({ pareja_idioma: v })}
            />
          </Grupo>
          <Campo etiqueta="Años de trabajo en Canadá">
            <select
              className={claseCampo}
              value={datos.pareja_experiencia_canada}
              onChange={(e) => cambiar({ pareja_experiencia_canada: e.target.value })}
            >
              {['0', '1', '2', '3', '4', '5'].map((v) => (
                <option key={v} value={v}>
                  {v === '5' ? '5 o más' : v}
                </option>
              ))}
            </select>
          </Campo>
        </Seccion>
      )}
    </div>
  )
}
