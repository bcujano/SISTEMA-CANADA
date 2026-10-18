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
]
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
