# Cobro de los primeros 5 usuarios (a mano, sin pasarela)

Objetivo: empezar a cobrar ya, sin esperar la integración de pagos, y medirlo igual.

1. **La persona crea su cuenta** en la app (queda en Explorar, gratis).
2. **Le mandas el cobro por fuera**: transferencia, PayPal, Payphone o un enlace de pago. Monto de lanzamiento: Ruta US$249 al año
   o US$29 al mes (`src/lib/planes.ts`). Pídele que ponga su correo de la cuenta en el comprobante.
3. **Confirmas el pago** en tu banco o plataforma.
4. **En `/admin` → Personas**, en la columna Plan eliges «Ruta (pagó 1 año)» o «Ruta (pagó 1 mes)». El sistema guarda el origen
   «pago», calcula el vencimiento y registra el evento `pago` en el embudo. La persona ve su plan y su fecha en `/cuenta`.
5. **Guardas el comprobante** en tu carpeta de contabilidad (la app todavía no guarda recibos).
6. **Garantía:** los 14 días cuentan desde la fecha de pago. La devolución se revisa a mano con el avance de «Empieza aquí».
   Las condiciones exactas están en `/garantia` (borrador en revisión legal).

**Antes de cobrar al primero (decisiones tuyas, no del sistema):**
- Con qué persona o empresa cobras (hoy: como persona, mientras la LLC está vencida) y qué comprobante o factura corresponde en
  Ecuador: lo define tu contador.
- Condiciones de uso y la garantía revisadas por un abogado.
- Un correo de soporte (`NEXT_PUBLIC_CONTACTO`).

**Después de los primeros 5:** pasarela dentro de la app (Stripe o la que elijas). Escribirá en la misma tabla
`suscripciones` y el panel de personas seguirá funcionando igual.
