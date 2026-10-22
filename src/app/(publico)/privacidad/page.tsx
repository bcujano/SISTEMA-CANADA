import type { Metadata } from 'next'
import { contactoValido } from '@/lib/ajustes-sitio'
import { MARCA } from '@/lib/marca'
import { VERSION_PRIVACIDAD } from '@/lib/privacidad'
import { CLAVES_AJUSTE, leerAjustes } from '@/server/ajustes'

export const metadata: Metadata = { title: 'Aviso de privacidad' }

// Borrador: lo revisa un abogado antes de cobrar (PLAN §6). El correo de contacto lo define Byron.
export const revalidate = 60

export default async function Privacidad() {
  const CONTACTO =
    contactoValido((await leerAjustes())[CLAVES_AJUSTE.contacto]) ||
    contactoValido(process.env.NEXT_PUBLIC_CONTACTO)
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-4 py-12 text-sm leading-relaxed sm:px-6">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Aviso de privacidad</h1>
      <p className="text-tenue">Versión {VERSION_PRIVACIDAD}.</p>
      <h2 className="font-display text-xl font-semibold">Qué guardamos</h2>
      <p>
        Si usas {MARCA} sin cuenta, lo que escribes se queda en tu dispositivo y no lo recibimos. Si
        creas una cuenta, guardamos tu correo y lo que escribes para armar tu plan: tu perfil (edad,
        estudios, idiomas, experiencia, ahorros y datos de tu familia que decidas escribir), tus
        ocupaciones y tu lista de empleadores con tus notas. También guardamos la fecha en que
        aceptaste este aviso.
      </p>
      <p>No te pedimos pasaporte, documentos ni datos de pago en esta etapa.</p>
      <h2 className="font-display text-xl font-semibold">Para qué lo usamos</h2>
      <p>
        Solo para mostrarte tu plan y que lo retomes desde cualquier dispositivo. No vendemos tus
        datos ni los usamos para publicidad.
      </p>
      <h2 className="font-display text-xl font-semibold">Medición de visitas y anuncios</h2>
      <p>
        Para saber qué funciona, guardamos en tu navegador un identificador aleatorio y de qué
        anuncio o enlace llegaste, y registramos pasos como visitar la página, crear la cuenta o
        armar tu estrategia. No guardamos tu correo ni tu dirección IP en esos registros y solo los
        ve el equipo. Si aceptas la medición de anuncios, también cargamos el píxel de Meta, que
        recibe esas visitas para medir los anuncios. Con tu permiso, esos mismos eventos también se
        envían a Meta desde nuestro servidor, con el tipo de navegador y la dirección IP técnica,
        nunca con tu correo ni tu nombre; si eliges «Solo lo necesario», no se carga.
      </p>
      <h2 className="font-display text-xl font-semibold">El asistente virtual</h2>
      <p>
        El asistente es una inteligencia artificial. Solo se activa cuando lo aceptas dentro de la
        pantalla del asistente. Al usarlo enviamos a un proveedor de inteligencia artificial el
        perfil que guardaste, un resumen de tu lista de empleadores y tus preguntas, para que pueda
        responderte. No enviamos tu correo ni documentos; el proveedor no los usa para publicidad.
        La conversación no se guarda en tu cuenta: queda solo en tu pantalla. Guardamos únicamente
        cuántas consultas haces al día, para poner un tope. Puedes retirar tu aceptación cuando
        quieras.
      </p>
      <h2 className="font-display text-xl font-semibold">Dónde y por cuánto tiempo</h2>
      <p>
        Los datos se guardan con un proveedor de almacenamiento en la nube, con acceso restringido:
        cada persona solo puede ver lo suyo. Los conservamos mientras tengas cuenta y los borramos
        cuando lo pidas.
      </p>
      <h2 className="font-display text-xl font-semibold">Tus derechos</h2>
      <p>
        Puedes pedir ver, corregir, llevarte o borrar tus datos, y retirar tu aceptación en
        cualquier momento (Ley Orgánica de Protección de Datos Personales del Ecuador).
        {CONTACTO ? ` Escríbenos a ${CONTACTO}.` : ''}
      </p>
    </article>
  )
}
