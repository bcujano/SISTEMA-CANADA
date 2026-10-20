// Capturas de las pantallas en celular (375 px) y escritorio (1440 px), claro y oscuro.
// Uso: con `pnpm dev` corriendo en el puerto 3100 → `node scripts/capturas.mjs <carpeta-salida>`.
// Avisa si alguna pantalla se desborda a lo ancho. Usa el Chromium preinstalado del contenedor.
import { chromium } from 'playwright-core'

const salida = process.argv[2] ?? '.'
const base = process.env.BASE ?? 'http://localhost:3100'
const navegador = await chromium.launch({
  executablePath: process.env.CHROMIUM ?? '/opt/pw-browsers/chromium-1194/chrome-linux/chrome',
})
const casos = [
  { ruta: '/', nombre: 'inicio' },
  { ruta: '/radar', nombre: 'radar' },
  { ruta: '/puntaje', nombre: 'puntaje', llenar: true },
  { ruta: '/diagnostico', nombre: 'diagnostico', llenar: true, diagnostico: 'tecnico' },
  { ruta: '/diagnostico', nombre: 'diagnostico-sin-titulo', diagnostico: 'sin-titulo' },
  { ruta: '/empleadores', nombre: 'empleadores', ocupacion: 'construcción' },
  { ruta: '/mercado', nombre: 'mercado', ocupacion: 'construcción' },
  { ruta: '/ingresar', nombre: 'ingresar' },
  { ruta: '/empieza', nombre: 'empieza' },
  { ruta: '/ayuda', nombre: 'ayuda' },
  { ruta: '/admin', nombre: 'admin' },
  { ruta: '/privacidad', nombre: 'privacidad' },
  { ruta: '/como-usar', nombre: 'como-usar' },
  { ruta: '/garantia', nombre: 'garantia' },
  { ruta: '/asistente', nombre: 'asistente' },
  { ruta: '/estrategia', nombre: 'estrategia' },
]

// Elige la primera ocupación que sugiere el buscador (como lo haría una persona).
async function elegirOcupacion(pagina, texto) {
  await pagina.getByLabel('Mis ocupaciones').first().fill(texto)
  await pagina.locator('ul button').first().click()
  await pagina.waitForTimeout(400)
}

// Perfiles del diagnóstico: un técnico con inglés intermedio y alguien sin título ni prueba.
async function llenarDiagnostico(pagina, perfil) {
  const elegir = (etiqueta, valor) => pagina.getByLabel(etiqueta).selectOption(valor)
  if (perfil === 'sin-titulo') {
    await pagina.getByPlaceholder('Ej.: 32').fill('27')
    await elegir('Estudios más altos', 'ninguna')
    await pagina.getByLabel('Prueba de idioma').first().selectOption('ninguna')
    await pagina.locator('select').nth(3).selectOption('3')
    await elegir('Nivel de la ocupación en que más trabajaste', '5')
    await elegir('País de tu ciudadanía', 'EC')
  } else {
    await elegir('Nivel de la ocupación en que más trabajaste', '2')
    await elegir('País de tu ciudadanía', 'MX')
    await pagina.getByPlaceholder('Ej.: 18000').fill('20000')
  }
  await elegir('Años trabajados en los últimos 5 años', '3')
  await elegir('Años trabajados en los últimos 3 años', '3')
}
for (const tema of ['light', 'dark']) {
  for (const ancho of [375, 1440]) {
    const pagina = await navegador.newPage({
      viewport: { width: ancho, height: 900 },
      colorScheme: tema,
    })
    for (const c of casos) {
      await pagina.goto(`${base}${c.ruta}`, { waitUntil: 'networkidle' })
      if (c.llenar) {
        await pagina.getByPlaceholder('Ej.: 32').fill('34')
        const notas = pagina.getByPlaceholder('Nota')
        for (const [i, v] of ['7', '8', '7', '6.5'].entries()) await notas.nth(i).fill(v)
        // Selectores: 0 estudios, 1 prueba principal, 2 segunda prueba, 3 años fuera de Canadá.
        await pagina.locator('select').nth(3).selectOption('3')
      }
      if (c.diagnostico) await llenarDiagnostico(pagina, c.diagnostico)
      if (c.ocupacion) {
        await pagina.getByText('Mis ocupaciones').first().waitFor()
        await elegirOcupacion(pagina, c.ocupacion)
      }
      const anchoDoc = await pagina.evaluate(() => document.documentElement.scrollWidth)
      if (anchoDoc > ancho) console.log(`DESBORDE ${c.nombre} ${ancho}px: ${anchoDoc}px`)
      await pagina.screenshot({
        path: `${salida}/${c.nombre}-${ancho}-${tema}.png`,
        fullPage: true,
      })
    }
    await pagina.close()
  }
}
await navegador.close()
console.log('listo')
