import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PGlite } from '@electric-sql/pglite'
import { beforeAll, describe, expect, it } from 'vitest'

// Aplica todas las migraciones en un Postgres embebido y prueba la seguridad por fila.
// Simula lo mínimo de Supabase: auth.users y auth.uid() (leído de una variable de sesión).
const U1 = '00000000-0000-0000-0000-000000000001'
const U2 = '00000000-0000-0000-0000-000000000002'
const db = new PGlite()

beforeAll(async () => {
  await db.exec(`create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql
      as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;`)
  const carpeta = join(process.cwd(), 'supabase/migrations')
  for (const archivo of readdirSync(carpeta).sort()) {
    await db.exec(readFileSync(join(carpeta, archivo), 'utf8'))
  }
  await db.exec(`insert into auth.users values ('${U1}'), ('${U2}');
    insert into public.casos (dueno_id) values ('${U1}'), ('${U2}');
    create role usuario; grant usage on schema public, auth to usuario;
    grant select, insert, update on all tables in schema public to usuario;
    grant execute on function auth.uid() to usuario;`)
}, 60_000)

const comoUsuario = async (uid: string, sql: string) => {
  await db.exec(`reset role; set role usuario; set app.uid = '${uid}'`)
  try {
    return await db.query<{ dueno_id: string }>(sql)
  } finally {
    await db.exec('reset role')
  }
}

describe('migraciones y seguridad por fila', () => {
  it('el perfil se crea solo al registrarse', async () => {
    const r = await db.query<{ n: number }>('select count(*)::int as n from public.perfiles')
    expect(r.rows[0]?.n).toBe(2)
  })

  it('cada persona ve solo sus casos', async () => {
    const r = await comoUsuario(U1, 'select dueno_id from public.casos')
    expect(r.rows.map((f) => f.dueno_id)).toEqual([U1])
  })

  it('nadie puede crear un caso a nombre de otro', async () => {
    await expect(
      comoUsuario(U1, `insert into public.casos (dueno_id) values ('${U2}')`),
    ).rejects.toThrow()
  })

  it('los datos oficiales solo los escribe el servidor', async () => {
    await expect(
      comoUsuario(
        U1,
        `insert into public.rondas (numero, fecha, categoria, invitaciones, corte)
         values (1, '2026-01-01', 'x', 1, 1)`,
      ),
    ).rejects.toThrow()
  })
})
