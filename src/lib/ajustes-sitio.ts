/** Validación de los ajustes que el super administrador escribe a mano: lo que no cumple se descarta. */

/** Identificador del píxel de Meta: solo dígitos (15 o 16 en la práctica). */
export function pixelValido(v: string | null | undefined): string {
  const t = (v ?? '').trim()
  return /^\d{10,20}$/.test(t) ? t : ''
}

/** Enlace de pago: solo https, para que nunca pueda ser un `javascript:` ni un sitio sin cifrar. */
export function enlacePagoValido(v: string | null | undefined): string {
  const t = (v ?? '').trim()
  try {
    const u = new URL(t)
    return u.protocol === 'https:' ? u.toString() : ''
  } catch {
    return ''
  }
}

/** Correo o teléfono de soporte, en texto simple y corto. */
export function contactoValido(v: string | null | undefined): string {
  const t = (v ?? '').trim()
  return t.length > 0 && t.length <= 120 && !/[<>]/.test(t) ? t : ''
}
