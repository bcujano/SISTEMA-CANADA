/** Nombres en español de las provincias y de las corrientes del programa de trabajadores temporales. */

const PROVINCIAS: Record<string, string> = {
  Alberta: 'Alberta',
  'British Columbia': 'Columbia Británica',
  Manitoba: 'Manitoba',
  'New Brunswick': 'Nuevo Brunswick',
  'Newfoundland and Labrador': 'Terranova y Labrador',
  'Northwest Territories': 'Territorios del Noroeste',
  'Nova Scotia': 'Nueva Escocia',
  Nunavut: 'Nunavut',
  Ontario: 'Ontario',
  'Prince Edward Island': 'Isla del Príncipe Eduardo',
  Quebec: 'Quebec',
  Saskatchewan: 'Saskatchewan',
  Yukon: 'Yukón',
  'Employers carrying on business in Canada with Head Office outside of Canada':
    'Empresas con sede fuera de Canadá',
}

const CORRIENTES: Record<string, string> = {
  'High Wage': 'Salario alto',
  'Low Wage': 'Salario bajo',
  'Primary Agriculture': 'Agricultura primaria',
  'Global Talent Stream': 'Talento global',
  'Permanent Resident Only': 'Solo residentes permanentes',
}

export const provinciaEs = (p: string) => PROVINCIAS[p] ?? p
export const corrienteEs = (c: string) => CORRIENTES[c] ?? c
