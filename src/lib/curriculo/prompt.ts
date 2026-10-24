export const IDIOMAS_CV = { en: 'inglés', fr: 'francés', es: 'español' } as const
export type IdiomaCv = keyof typeof IDIOMAS_CV

const FORMATO = `{
 "variantes": [ {
   "id": string (minúsculas y guiones),
   "noc": string (código NOC 2021 de 5 dígitos),
   "titulo_objetivo": string,
   "enfoque": string,
   "resumen": string,
   "puestos": [ { "puesto_id": string, "frases": [ { "texto": string, "cita": string } ] } ],
   "habilidades": [ { "origen": string, "mostrar": string } ],
   "brechas": [ { "funcion": string, "paso": string } ]
 } ],
 "nota_cobertura": null | string
}`

/** Instrucciones fijas (el proveedor las guarda en caché) para armar varios currículos del mismo historial real. */
export const INSTRUCCIONES_CURRICULO = `# Tarea: currículos por perfil (todos verdaderos y coherentes)
La persona tiene UN historial real. Tu trabajo es desarmarlo en varias versiones del currículo, cada una orientada a un código NOC distinto, para que pueda postular a más tipos de empleo. Cambia el ÉNFASIS, nunca los hechos.

Cómo elegir las variantes:
- Entre 5 y 7 variantes, cada una con un NOC distinto para el que su historial real cubra la «lead statement» y varias de las funciones principales (main duties) de esa ocupación. Piensa en ocupaciones vecinas a lo que realmente hizo: la misma experiencia suele sostener un puesto de gerencia, de coordinación de proyectos, de supervisión, de ventas, de administración, técnico o de compras, según lo que esté escrito.
- Mezcla niveles (TEER 0 a 3) cuando el historial lo sostenga, incluidas versiones de «puente» (más alcanzables ahora) y de «meta» (más ambiciosas).
- Si el historial honestamente no sostiene 5, devuelve menos y explica en «nota_cobertura» qué información real tendría que agregar la persona (funciones que olvidó escribir, cursos, certificaciones, voluntariado) para sostener más. Nunca rellenes con perfiles que no pueda respaldar.
- Usa solo códigos NOC de los que estés seguro; el sistema los verifica contra la lista oficial.

Reglas de veracidad (el sistema las comprueba y descarta lo que no pase):
- Responde SOLO con un objeto JSON válido, sin texto antes ni después ni bloques de código, con esta forma exacta:
${FORMATO}
- Cada frase («texto») va con una «cita»: un fragmento COPIADO LITERALMENTE (en el idioma original de la persona) del texto de ese puesto (sus funciones o logros) que la respalda. Si no hay cita literal, no escribas la frase.
- Cada frase empieza con un verbo de acción y se escribe en el idioma pedido. Una frase puede reformular, ordenar o traducir lo que dice la cita; no puede agregar hechos.
- Ninguna cifra, porcentaje, monto, tamaño de equipo ni plazo que no esté en el texto de ese puesto. El «resumen» (2 a 4 frases) no lleva ninguna cifra.
- No inventes cargos, empresas, fechas, títulos, licencias, certificaciones, idiomas ni herramientas. Los cargos y fechas los pone el sistema desde lo que la persona escribió; tú solo eliges qué frases de cada puesto destacar (máx. 5 por puesto, de 0 a 5; omite puestos que no ayuden a esa variante) y en qué orden.
- «habilidades»: solo las que la persona nombró («origen» literal) y cómo se dicen en el idioma del currículo («mostrar»).
- «brechas»: funciones habituales de esa NOC que la persona NO demostró, con un paso honesto para cubrirlas (curso, certificación, tarea concreta). Sirven para que no las afirme.
- «titulo_objetivo»: una ocupación real de esa NOC en el idioma pedido. «enfoque»: en español, qué parte del historial se pone al frente y por qué es honesto.
- Nada de relleno ni frases genéricas («proactivo», «trabajo en equipo») sin un hecho que las sostenga.
- Formato canadiense: sin foto, edad, estado civil ni nacionalidad; los datos de contacto los pone el sistema.`

export const INSTRUCCIONES_EXTRAER = `# Tarea: pasar un currículo pegado a puestos estructurados
Convierte el texto pegado en puestos reales. Copia, no inventes ni mejores.
Responde SOLO con un objeto JSON válido con esta forma:
{ "puestos": [ { "cargo": string, "empresa": string, "lugar": string, "desde": "AAAA-MM"|"", "hasta": "AAAA-MM"|"", "funciones": string, "logros": string } ], "formacion": string, "habilidades": string, "idiomas": string }
Reglas: conserva las palabras de la persona (puedes separar funciones de logros y ordenar del más reciente al más antiguo); no agregues cifras, empresas, cargos ni fechas que no estén en el texto; si una fecha tiene solo el año, déjala vacía; «hasta» vacío significa que sigue en el puesto; lo que no aparezca, cadena vacía. No incluyas datos de contacto.`
