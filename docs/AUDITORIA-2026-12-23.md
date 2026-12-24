# Auditoría de punta a punta · 2026-12-23

Recorrido en la app publicada con una cuenta ficticia (ingeniero en sistemas, ecuatoriano, 34 años; la cuenta se
borró al terminar), pruebas directas al motor de reglas y contraste con canada.ca leído el 2026-12-23.

**Veredicto:** todavía no sirve para decidir nada. La base funciona, pero el puntaje, las rondas y parte del
catálogo están desactualizados o mal calculados.

## Graves: te pueden llevar a una mala decisión
1. **CRS con la fórmula anterior.** Desde el 2026-11-03 hay puntos por oferta de empleo de salario alto (50/70/100) o
   por experiencia canadiense en ocupación de salario alto (20/40/70), sin LMIA. No están en `src/lib/reglas/`.
   Fuente: página de criterios CRS de IRCC (2026-11-03).
2. **El catálogo afirma lo contrario:** `src/lib/vias/residencia.ts` dice que una oferta no suma puntos, con etiqueta
   «oficial». Ese catálogo va a la estrategia y al asistente.
3. **Rondas atrasadas.** La app muestra hasta la 453 (28-oct), copia del 9-nov. La fuente oficial llega a la 461
   (17-dic). Corte CEC mostrado: 519; el del 9-dic: 550. La lectura en vivo falla en producción (causa sin determinar).
4. **Actualización semanal caída desde el 16-nov:** GitHub no permite a Actions abrir solicitudes de revisión. Hay
   ramas `datos/oficiales-*` sin unir.
5. **FSW descuenta experiencia.** El formulario tope es «3 o más», pero la grilla da 13 puntos con 4–5 años y 15 con
   6 o más. Ejemplo: 36 años, universitario, CLB 7, 10 años de trabajo, pareja con inglés: 68 reales (aprueba), el
   sistema da 64 (no aprueba).
6. **TEER 4 y 5 cuentan como experiencia calificada** en CRS y grilla FSW. Un perfil TEER 5 ve «cumples la grilla» y
   puntos de experiencia que no le corresponden (`perfil-formulario.ts`).
7. **Notas de idioma sin validar:** un 99 en IELTS se acepta y puntúa; «C1» se toma como 0 sin avisar.

## Promesas que hoy no se cumplen
8. **No hay forma de contactar a nadie:** sin correo en privacidad ni en la cuenta, aunque el asistente, la garantía y
   la privacidad mandan a «soporte». Sin canal no se pueden ejercer los derechos de datos (LOPDP).
9. **No se puede pagar:** `/pagar` no tiene enlace ni datos de transferencia.
10. **`/pagar` dice «La factura se emite como asesoría»**: contradice «no es asesoría» (IRPA art. 91).
11. **Garantía:** pide 500 empleadores; para 22221 hay 60 y para 22220 hay 153. La página dice que contactar a todos
    cuenta, pero `lib/garantia.ts` no lo implementa. Además «días activos» solo mira el último cambio de cada
    empleador, así que volver a editarlo borra el día anterior.
12. **Funciones del plan Ruta abiertas gratis** (empleadores, mercado, lista). Las de IA sí están bloqueadas.
13. **Plan gratis atascado en «Empieza aquí»:** el paso 2 exige la estrategia, que es de pago; el aviso aparece
    después de escribir las 7 secciones y aceptar.

## Fricciones
14. El buscador de ocupaciones no encuentra «soporte técnico», «redes», «niñera», «agricultor» ni «logística».
15. Con sesión iniciada, «Mi lista» dice «se guarda en este dispositivo… al crear tu cuenta».
16. La adaptabilidad FSW solo pregunta por hermanos; la regla incluye padres, abuelos, hijos, nietos, tíos y sobrinos.
17. «Te falta 1 paso» ordena igual «1 año trabajando en Canadá» o «nominación provincial» que un paso fácil.

## Lo que sí funcionó
- 153 pruebas, tipos, estilo y compilación en verde.
- Registro, guardado en la cuenta, lista de empleadores y borrado de cuenta (luego ya no deja ingresar).
- Sin sesión, las tablas consultadas no devuelven datos de personas.
- Tabla de fondos igual a la oficial (15.263 para una persona, actualizada el 2025-07-07).
- En 390 px, las pantallas probadas sin desplazamiento horizontal.

## Sin probar
Estrategia, asistente y currículos con IA (piden plan Ruta), recuperación de contraseña, cobro, panel del equipo,
medición de Meta. Sin verificar: si México u otros países de la región están en Experiencia Internacional.

## Estado al 2026-12-24
- **Arreglados:** 1, 2, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 17.
- **3:** datos al 2026-12-21 en la app; la lectura en vivo ahora se identifica y deja registro si falla. Verificar en
  producción.
- **4:** falta que Byron active «Allow GitHub Actions to create and approve pull requests».
- **8 y 9:** el sistema ya muestra el contacto donde dice «soporte» y no promete un canal que no existe; faltan el correo y
  la forma de pago en Equipo → Configuración.
- **Ojo (11):** con la meta ajustada a la ocupación, elegir una con muy pocos empleadores baja la exigencia de la garantía.
  La devolución la revisa una persona; decidir antes de cobrar si hace falta un mínimo.
