/**
 * Glosario único: todo término que aparece en pantalla se explica aquí con cuatro líneas
 * (qué es · de dónde sale · cómo te afecta · ejemplo) y se muestra con <Ayuda termino="..." />.
 */

export type Termino = {
  titulo: string
  que_es: string
  de_donde: string
  efecto: string
  ejemplo: string
}

export const GLOSARIO = {
  crs: {
    titulo: 'CRS (puntaje de Express Entry)',
    que_es:
      'El puntaje de 0 a 1.200 con el que Canadá ordena a quienes quieren la residencia por Express Entry.',
    de_donde:
      'Se calcula con tu edad, estudios, idiomas, experiencia y otros factores, según las tablas oficiales de IRCC.',
    efecto:
      'En cada ronda Canadá invita a quienes están por encima del corte. Más puntaje, más chances.',
    ejemplo: 'Con 469 puntos entras en una ronda cuyo corte sea 469 o menos.',
  },
  clb: {
    titulo: 'CLB / NCLC (nivel de idioma)',
    que_es:
      'La escala canadiense de nivel de idioma: CLB para inglés y NCLC para francés, del 1 al 12.',
    de_donde:
      'Sale de convertir las notas de una prueba aprobada (IELTS, CELPIP, PTE, TEF o TCF) con las tablas de IRCC.',
    efecto:
      'Es lo que más puntos mueve: cada nivel suma por idioma y en combinación con estudios y experiencia.',
    ejemplo: 'IELTS 7 en habla, lectura y escritura y 8 en escucha equivale a CLB 9.',
  },
  ronda: {
    titulo: 'Ronda de invitaciones',
    que_es:
      'Cada vez que Canadá invita a un grupo de candidatos de Express Entry a pedir la residencia.',
    de_donde: 'IRCC las publica en su sitio oficial, casi siempre varias por mes.',
    efecto:
      'Si tu puntaje está sobre el corte de una ronda para la que calificas, recibes la invitación (ITA).',
    ejemplo: 'Ronda de francés del 16-oct-2026: 5.000 invitaciones con corte de 435.',
  },
  corte: {
    titulo: 'Corte de la ronda',
    que_es: 'El puntaje del último candidato invitado en una ronda.',
    de_donde: 'Lo publica IRCC con cada ronda.',
    efecto: 'Es la referencia para saber qué tan lejos o cerca estás. Cambia en cada ronda.',
    ejemplo: 'Si el corte fue 519 y tienes 505, te faltan 14 puntos para esa categoría.',
  },
  ita: {
    titulo: 'ITA (invitación a aplicar)',
    que_es: 'La invitación oficial para enviar tu solicitud de residencia permanente.',
    de_donde: 'Llega a tu cuenta de IRCC cuando una ronda te alcanza.',
    efecto:
      'Desde que la recibes tienes un plazo para enviar la solicitud completa con todos los documentos.',
    ejemplo:
      'Recibes la ITA y empiezas a cargar certificados, pruebas de fondos y exámenes médicos.',
  },
  fsw: {
    titulo: 'FSW (Federal Skilled Worker)',
    que_es:
      'El programa federal para trabajadores calificados del extranjero dentro de Express Entry.',
    de_donde: 'Tiene una grilla propia de 100 puntos; hay que sacar 67 o más para entrar.',
    efecto: 'Si no llegas a 67 no puedes crear tu perfil por esta vía, aunque tu CRS sea alto.',
    ejemplo: 'Maestría, CLB 9, 3 años de experiencia y 29 años de edad suman 70.',
  },
  transferibilidad: {
    titulo: 'Puntos combinados (transferibilidad)',
    que_es:
      'Puntos extra por combinar estudios o experiencia con buen idioma o con experiencia en Canadá.',
    de_donde: 'Tabla oficial de «skill transferability factors» del CRS, con tope de 100.',
    efecto:
      'Por eso subir el idioma suma más de lo que parece: mejora varias combinaciones a la vez.',
    ejemplo: 'Maestría con CLB 9 en todo suma 50 por la combinación de estudios e idioma.',
  },
  pnp: {
    titulo: 'Nominación provincial (PNP)',
    que_es: 'Una provincia te elige para que vivas y trabajes allí.',
    de_donde: 'Cada provincia tiene sus propios programas y requisitos.',
    efecto: 'Suma 600 puntos al CRS: con ella la invitación es casi segura.',
    ejemplo: 'Un perfil de 380 con nominación pasa a 980.',
  },
  fondos: {
    titulo: 'Prueba de fondos',
    que_es: 'El dinero que debes demostrar que tienes para instalarte en Canadá.',
    de_donde: 'Tabla oficial de IRCC según el tamaño de tu familia; se actualiza cada año.',
    efecto:
      'Sin estos fondos no puedes aplicar por FSW ni FST (CEC y ciertos casos con oferta de empleo no lo exigen).',
    ejemplo: 'Una persona sola necesita 15.263 dólares canadienses.',
  },
  pareja: {
    titulo: 'Pareja acompañante',
    que_es:
      'Tu cónyuge o pareja de hecho que viene contigo y no es ciudadana ni residente de Canadá.',
    de_donde: 'Así lo define el CRS para elegir la columna de puntos.',
    efecto: 'Cambia tus puntos base y suma hasta 40 por los factores de tu pareja.',
    ejemplo: 'A veces conviene que la pareja con mejor perfil sea quien aplica como principal.',
  },
  teer: {
    titulo: 'TEER (nivel de tu ocupación)',
    que_es:
      'El nivel que Canadá le da a cada ocupación según la formación que pide, del 0 al 5, dentro de la NOC.',
    de_donde:
      'Sale de la Clasificación Nacional de Ocupaciones (NOC 2021): buscas tu cargo y te dice su TEER.',
    efecto:
      'Decide a qué programas entra tu experiencia: Express Entry pide TEER 0 a 3; el Atlántico acepta 4 y los pilotos rurales, también 5.',
    ejemplo:
      'Gerente: TEER 0. Ingeniera: 1. Electricista o técnico: 2. Cocinero: 3. Vendedor de tienda: 4. Cajero o ayudante de cocina: 5.',
  },
  eca: {
    titulo: 'ECA (evaluación de tu título)',
    que_es: 'Un informe que dice a qué equivale en Canadá el título que sacaste en tu país.',
    de_donde: 'La emiten organizaciones designadas por IRCC (por ejemplo, WES). Vale 5 años.',
    efecto:
      'Sin ECA, tus estudios del extranjero no cuentan para la residencia ni para los puntos.',
    ejemplo:
      'Tu título de ingeniería llega con un informe que dice a qué título canadiense equivale.',
  },
  designado: {
    titulo: 'Empleador designado',
    que_es:
      'Una empresa que la provincia o la comunidad aprobó para contratar personas del extranjero por un programa concreto.',
    de_donde: 'Cada provincia del Atlántico y cada comunidad de los pilotos publica su lista.',
    efecto:
      'En el Atlántico y en los pilotos solo vale una oferta de esas empresas; con ella, el resto de requisitos es más bajo.',
    ejemplo: 'Un hotel designado en Nueva Escocia te ofrece un puesto de cocina todo el año.',
  },
  pgwp: {
    titulo: 'PGWP (permiso de trabajo al graduarte)',
    que_es: 'Un permiso de trabajo abierto para quien terminó un programa de estudios en Canadá.',
    de_donde: 'Lo da IRCC si el programa duró 8 meses o más en una institución con derecho a PGWP.',
    efecto: 'Te deja trabajar en Canadá; ese año de trabajo abre la Experiencia Canadiense (CEC).',
    ejemplo:
      'Terminas un programa de 2 años en un college y pides el permiso dentro de los 180 días.',
  },
  lmia: {
    titulo: 'LMIA (evaluación del mercado laboral)',
    que_es:
      'Un documento que el empleador pide al Gobierno de Canadá para poder contratar a una persona del extranjero. Si lo aprueban, es un LMIA positivo.',
    de_donde:
      'Lo emite ESDC (Empleo y Desarrollo Social de Canadá). La lista de empleadores con LMIA positivo es pública, cada trimestre.',
    efecto:
      'Un empleador que ya recibió LMIA positivo sabe cómo contratar del extranjero. No significa que hoy busque gente ni que te conteste: es una señal, no una oferta.',
    ejemplo: 'Una constructora de Ontario recibió un LMIA positivo para 2 gerentes de obra.',
  },
  noc: {
    titulo: 'NOC (clasificación de ocupaciones)',
    que_es:
      'El código de 5 dígitos con el que Canadá clasifica cada trabajo. Su segundo dígito es el TEER.',
    de_donde: 'Lo publica Statistics Canada (NOC 2021). Los nombres oficiales están en inglés.',
    efecto:
      'Los programas piden ocupaciones por su código: con el código correcto sabes si tu experiencia cuenta.',
    ejemplo: '70010 es «Construction managers» (gerentes de construcción), TEER 0.',
  },
} satisfies Record<string, Termino>

export type ClaveTermino = keyof typeof GLOSARIO
