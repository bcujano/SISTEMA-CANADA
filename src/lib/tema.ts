/** Preferencia de tema de la persona: seguir al sistema, o forzar claro u oscuro. */
export type Tema = 'sistema' | 'claro' | 'oscuro'

export const CLAVE_TEMA = 'sc.tema'

/** Valor del atributo `data-theme`; «sistema» no pone atributo y manda la preferencia del dispositivo. */
export const atributoDeTema = (t: Tema) =>
  t === 'claro' ? 'light' : t === 'oscuro' ? 'dark' : null

export const esTema = (v: unknown): v is Tema => v === 'sistema' || v === 'claro' || v === 'oscuro'

/** Se ejecuta antes de pintar la página para que no parpadee entre claro y oscuro. */
export const SCRIPT_TEMA = `try{var t=localStorage.getItem('${CLAVE_TEMA}');if(t==='claro')document.documentElement.setAttribute('data-theme','light');if(t==='oscuro')document.documentElement.setAttribute('data-theme','dark')}catch(e){}`
