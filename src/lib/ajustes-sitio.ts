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

/** Precio en dólares por millón de tokens, escrito por el equipo desde la página de precios de su proveedor. */
export function precioValido(v: string | null | undefined): number | null {
  const t = (v ?? '').trim().replace(',', '.')
  if (!/^\d{1,4}(\.\d{1,4})?$/.test(t)) return null
  const n = Number(t)
  return n >= 0 && n <= 1000 ? n : null
}
