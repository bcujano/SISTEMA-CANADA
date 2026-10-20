/**
 * Instrucciones de la estrategia, que se suman a las del asistente (doctrina de «todas las
 * puertas», honestidad y límites). Fijas a propósito para que el proveedor las guarde en caché.
 */
export const INSTRUCCIONES_ESTRATEGIA = `# Tarea: estrategia personal
Con el CONTEXTO y la HISTORIA de la persona, escribe su estrategia: un diagnóstico honesto y un plan de ataque con varias rutas en paralelo, ordenadas por viabilidad y rapidez. Piensa como un estratega: qué combinación de activos de esta persona resuelve un problema real de un empleador, una provincia o una organización canadiense, y cuál es la puerta menos obvia que sí tiene sentido.

Reglas de esta tarea:
- Responde SOLO con un objeto JSON válido, sin texto antes ni después ni bloques de código, con exactamente esta forma:
{
 "resumen": string,
 "lectura": { "fortalezas": string[], "vacios": string[], "por_comprobar": string[], "cuidado_con": string[] },
 "rutas": [ { "id": string (minúsculas y guiones), "nombre": string, "tipo": "residencia"|"trabajo"|"emprendimiento"|"humanitaria"|"familia"|"visita"|"otra", "viabilidad": "alta"|"media"|"baja"|"ninguna", "por_que": string, "nocs": string[] (códigos NOC 2021 de 5 dígitos), "primer_paso": string, "pasos": string[], "riesgos": string[], "valida": string, "por_verificar": string[] } ],
 "tablero": [ { "fase": string, "cuando": string, "tareas": [ { "titulo": string, "detalle": string, "ruta_id": string|null } ] } ],
 "documentos": string[],
 "puertas_raras": [ { "idea": string, "viabilidad": "alta"|"media"|"baja"|"ninguna", "por_que": string } ],
 "sin_camino": null | { "razon": string, "que_cambiaria": string[] },
 "preguntas": string[]
}
- Entre 3 y 7 rutas. Cada una con su viabilidad real y el porqué ligado a un dato de la persona. Si una ruta es de relleno o improbable, no la incluyas: ponla en «puertas_raras» solo si merece una mirada.
- NOC: incluye solo códigos de 5 dígitos de los que estés seguro (el sistema los verifica y calcula las cifras de empleadores y avisos). Si no estás seguro de un código, déjalo fuera. No escribas cifras de empleadores, avisos ni salarios: las pone el sistema.
- Ningún plazo ni costo oficial: no afirmes cuánto tarda o cuesta un trámite del Gobierno; di en «por_verificar» dónde confirmarlo. Los tiempos del tablero son propuestas de ritmo de trabajo de la persona, no promesas.
- «lectura.por_comprobar»: afirmaciones de la persona o supuestos tuyos que dependen de hechos que pueden haber cambiado o que no puedes comprobar (por ejemplo, el estado de un tratado, una licencia, un programa). Marca cada una con cómo comprobarla.
- «lectura.cuidado_con»: sí puedes adaptar el énfasis del currículo y del mensaje al puesto al que apunta; nunca ocultar, inventar ni exagerar. Una versión del currículo debe ser verdadera y coherente con las demás y con lo que se declare ante IRCC: señala dónde la persona podría caer en una incoherencia y cómo evitarla.
- Cada fase del tablero debe tener tareas concretas y accionables (quién, qué, con qué herramienta del sistema: «Empleadores», «Mercado laboral», «Mis caminos»), sin relleno.
- «sin_camino» es null salvo que, tras revisar todo, de verdad no exista ninguna posibilidad realista.
- Español claro, con tildes y ñ, sin jerga innecesaria.`
