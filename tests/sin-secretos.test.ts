import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Falla si aparece una llave literal en el repo. Los nombres de variables sí pueden estar.
const PATRONES = [
  /sk-ant-[A-Za-z0-9_-]{20,}/,
  /sk-(proj-)?[A-Za-z0-9]{32,}/,
  /sb_secret_[A-Za-z0-9_-]{20,}/,
  /eyJhbGciOi[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/,
  /-----BEGIN (RSA |EC )?PRIVATE KEY-----/,
]
const IGNORAR = new Set(['node_modules', '.next', '.git', 'pnpm-lock.yaml'])

function archivos(dir: string): string[] {
  return readdirSync(dir).flatMap((nombre) => {
    if (IGNORAR.has(nombre)) return []
    const ruta = join(dir, nombre)
    return statSync(ruta).isDirectory() ? archivos(ruta) : [ruta]
  })
}

describe('sin secretos en el repo', () => {
  it('ningún archivo contiene una llave', () => {
    const conLlave = archivos(process.cwd()).filter((ruta) => {
      const texto = readFileSync(ruta, 'utf8')
      return PATRONES.some((p) => p.test(texto))
    })
    expect(conLlave).toEqual([])
  })
})
