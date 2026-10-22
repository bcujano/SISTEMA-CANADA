import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PGlite } from '@electric-sql/pglite'
import { beforeAll, describe, expect, it } from 'vitest'

// Aplica todas las migraciones en un Postgres embebido y prueba la seguridad por fila.
// Simula lo mínimo de Supabase: auth.users y auth.uid() (leído de una variable de sesión).
const U1 = '00000000-0000-0000-0000-000000000001'
const U2 = '00000000-0000-0000-0000-000000000002'
const U3 = '00000000-0000-0000-0000-000000000003'
const db = new PGlite()

beforeAll(async () => {
  await db.exec(`create schema auth; create table auth.users (id uuid primary key, email text);
    create function auth.uid() returns uuid language sql
      as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;`)
  const carpeta = join(process.cwd(), 'supabase/migrations')
  for (const archivo of readdirSync(carpeta).sort()) {
    await db.exec(readFileSync(join(carpeta, archivo), 'utf8'))
  }
  await db.exec(`insert into auth.users (id, email) values ('${U1}', 'uno@ejemplo.com'), ('${U2}', 'dos@ejemplo.com'), ('${U3}', 'tres@ejemplo.com');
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
    expect(r.rows[0]?.n).toBe(3)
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

  it('cada persona guarda sus datos en su caso y no puede tocar el de otra', async () => {
    await comoUsuario(U1, `update public.casos set datos = '{"ocupaciones":["70010"]}'`)
    const propio = await comoUsuario(U1, 'select datos::text as d from public.casos')
    expect(propio.rows).toHaveLength(1)
    expect(JSON.stringify(propio.rows[0])).toContain('70010')
    // El caso del otro usuario no se ve ni se cambia: la consulta no afecta ninguna fila.
    const ajeno = await comoUsuario(U2, 'select datos::text as d from public.casos')
    expect(JSON.stringify(ajeno.rows)).not.toContain('70010')
  })

  it('cada persona registra su consentimiento en su perfil, no en el de otra', async () => {
    await comoUsuario(
      U1,
      `update public.perfiles set consentimientos = '{"privacidad":{"version":"x"}}'`,
    )
    const otro = await comoUsuario(U2, 'select consentimientos::text as d from public.perfiles')
    expect(otro.rows).toHaveLength(1)
    expect(JSON.stringify(otro.rows[0])).not.toContain('privacidad')
  })
})

// Escritura como usuario dentro de una transacción: si falla se deshace y el rol vuelve a la normalidad.
const ejecutarComo = async (uid: string, sql: string) => {
  try {
    await db.exec(`begin; set local role usuario; set local app.uid = '${uid}'; ${sql}; commit`)
  } catch (e) {
    await db.exec('rollback').catch(() => undefined)
    throw e
  }
}

describe('roles', () => {
  const rolDe = async (uid: string) =>
    (await db.query<{ rol: string }>(`select rol from public.perfiles where id = '${uid}'`)).rows[0]
      ?.rol

  it('todos entran como usuario y el correo se copia al perfil', async () => {
    expect(await rolDe(U1)).toBe('usuario')
    const r = await db.query<{ correo: string }>(
      `select correo from public.perfiles where id = '${U1}'`,
    )
    expect(r.rows[0]?.correo).toBe('uno@ejemplo.com')
  })

  it('nadie puede subirse el rol a sí mismo', async () => {
    await expect(
      ejecutarComo(U1, `update public.perfiles set rol = 'super_admin' where id = '${U1}'`),
    ).rejects.toThrow()
    expect(await rolDe(U1)).toBe('usuario')
  })

  it('el servidor (sin sesión) puede nombrar al super admin y a un admin', async () => {
    await db.exec(`update public.perfiles set rol = 'super_admin' where id = '${U1}'`)
    await db.exec(`update public.perfiles set rol = 'admin' where id = '${U2}'`)
    expect(await rolDe(U1)).toBe('super_admin')
    expect(await rolDe(U2)).toBe('admin')
  })

  it('el equipo ve a todas las personas; un usuario solo se ve a sí mismo', async () => {
    const equipo = await comoUsuario(U2, 'select id as dueno_id from public.perfiles')
    expect(equipo.rows).toHaveLength(3)
    const usuario = await comoUsuario(U3, 'select id as dueno_id from public.perfiles')
    expect(usuario.rows.map((f) => f.dueno_id)).toEqual([U3])
  })

  it('un admin no cambia roles (no afecta ninguna fila); el super admin sí', async () => {
    await ejecutarComo(U2, `update public.perfiles set rol = 'admin' where id = '${U3}'`)
    expect(await rolDe(U3)).toBe('usuario')
    await ejecutarComo(U1, `update public.perfiles set rol = 'profesional' where id = '${U3}'`)
    expect(await rolDe(U3)).toBe('profesional')
  })

  it('el equipo no lee los casos de las personas', async () => {
    const r = await comoUsuario(U2, 'select dueno_id from public.casos')
    expect(r.rows.map((f) => f.dueno_id)).toEqual([U2])
  })

  it('un rol inválido se rechaza', async () => {
    await expect(
      db.exec(`update public.perfiles set rol = 'dueño' where id = '${U2}'`),
    ).rejects.toThrow()
  })
})

describe('planes y uso del asistente (0003)', () => {
  const P1 = '00000000-0000-0000-0000-000000000011'
  const P2 = '00000000-0000-0000-0000-000000000012'
  const EQUIPO = '00000000-0000-0000-0000-000000000013'

  beforeAll(async () => {
    await db.exec(`insert into auth.users (id, email) values ('${P1}', 'p1@ejemplo.com'), ('${P2}', 'p2@ejemplo.com'), ('${EQUIPO}', 'eq@ejemplo.com');
      update public.perfiles set rol = 'admin' where id = '${EQUIPO}'`)
  })

  it('una persona no puede concederse un plan', async () => {
    await expect(
      ejecutarComo(
        P1,
        `insert into public.suscripciones (usuario_id, plan) values ('${P1}', 'ruta')`,
      ),
    ).rejects.toThrow()
  })

  it('el equipo concede un plan y la persona lo ve; otra no', async () => {
    await ejecutarComo(
      EQUIPO,
      `insert into public.suscripciones (usuario_id, plan) values ('${P1}', 'ruta')`,
    )
    const propia = await comoUsuario(P1, 'select usuario_id from public.suscripciones')
    expect(propia.rows).toHaveLength(1)
    const ajena = await comoUsuario(P2, 'select usuario_id from public.suscripciones')
    expect(ajena.rows).toHaveLength(0)
  })

  it('el uso del asistente solo se registra a nombre propio', async () => {
    await ejecutarComo(P1, `insert into public.uso_asistente (usuario_id) values ('${P1}')`)
    await expect(
      ejecutarComo(P1, `insert into public.uso_asistente (usuario_id) values ('${P2}')`),
    ).rejects.toThrow()
  })
})

describe('estrategias (0004)', () => {
  const E1 = '00000000-0000-0000-0000-000000000021'
  const E2 = '00000000-0000-0000-0000-000000000022'

  beforeAll(async () => {
    await db.exec(
      `insert into auth.users (id, email) values ('${E1}', 'e1@ejemplo.com'), ('${E2}', 'e2@ejemplo.com')`,
    )
  })

  it('cada persona guarda y ve solo sus estrategias', async () => {
    await ejecutarComo(
      E1,
      `insert into public.estrategias (usuario_id, modelo, resultado) values ('${E1}', 'm', '{}')`,
    )
    await expect(
      ejecutarComo(
        E1,
        `insert into public.estrategias (usuario_id, modelo, resultado) values ('${E2}', 'm', '{}')`,
      ),
    ).rejects.toThrow()
    expect((await comoUsuario(E1, 'select id from public.estrategias')).rows).toHaveLength(1)
    expect((await comoUsuario(E2, 'select id from public.estrategias')).rows).toHaveLength(0)
  })

  it('una estrategia no se edita: es una versión', async () => {
    const r = await comoUsuario(
      E1,
      `update public.estrategias set modelo = 'otro' where usuario_id = '${E1}' returning id`,
    )
    expect(r.rows).toHaveLength(0)
  })

  it('el uso del asistente distingue consultas de estrategias', async () => {
    await ejecutarComo(
      E1,
      `insert into public.uso_asistente (usuario_id, tipo) values ('${E1}', 'estrategia')`,
    )
    await expect(
      ejecutarComo(
        E1,
        `insert into public.uso_asistente (usuario_id, tipo) values ('${E1}', 'otro')`,
      ),
    ).rejects.toThrow()
  })
})

describe('eventos de medición (0005)', () => {
  const V1 = '00000000-0000-0000-0000-000000000031'
  const V2 = '00000000-0000-0000-0000-000000000032'
  const EQ = '00000000-0000-0000-0000-000000000033'

  beforeAll(async () => {
    await db.exec(`insert into auth.users (id, email) values ('${V1}', 'v1@ejemplo.com'), ('${V2}', 'v2@ejemplo.com'), ('${EQ}', 'eq3@ejemplo.com');
      update public.perfiles set rol = 'admin' where id = '${EQ}'`)
  })

  it('cualquiera registra un evento propio o anónimo, pero no a nombre de otra persona', async () => {
    await ejecutarComo(
      V1,
      `insert into public.medicion (visitante, usuario_id, nombre) values ('abcdefgh1234', '${V1}', 'registro')`,
    )
    await ejecutarComo(
      V1,
      `insert into public.medicion (visitante, nombre) values ('abcdefgh1234', 'vista_inicio')`,
    )
    await expect(
      ejecutarComo(
        V1,
        `insert into public.medicion (visitante, usuario_id, nombre) values ('abcdefgh1234', '${V2}', 'registro')`,
      ),
    ).rejects.toThrow()
  })

  it('rechaza nombres de evento desconocidos', async () => {
    await expect(
      ejecutarComo(
        V1,
        `insert into public.medicion (visitante, nombre) values ('abcdefgh1234', 'cualquier_cosa')`,
      ),
    ).rejects.toThrow()
  })

  it('solo el equipo lee los eventos', async () => {
    expect((await comoUsuario(V1, 'select id from public.medicion')).rows).toHaveLength(0)
    expect((await comoUsuario(EQ, 'select id from public.medicion')).rows.length).toBeGreaterThan(0)
  })
})

describe('ajustes del sitio (0006)', () => {
  const A1 = '00000000-0000-0000-0000-000000000041'
  const A2 = '00000000-0000-0000-0000-000000000042'
  const SA = '00000000-0000-0000-0000-000000000043'

  beforeAll(async () => {
    await db.exec(`insert into auth.users (id, email) values ('${A1}', 'a1@ejemplo.com'), ('${A2}', 'a2@ejemplo.com'), ('${SA}', 'sa4@ejemplo.com');
      update public.perfiles set rol = 'admin' where id = '${A2}';
      update public.perfiles set rol = 'super_admin' where id = '${SA}'`)
  })

  it('solo el super admin escribe un ajuste; todos lo leen', async () => {
    await expect(
      ejecutarComo(
        A1,
        `insert into public.ajustes_sitio (clave, valor) values ('tema_landing', 'karl')`,
      ),
    ).rejects.toThrow()
    await expect(
      ejecutarComo(
        A2,
        `insert into public.ajustes_sitio (clave, valor) values ('tema_landing', 'karl')`,
      ),
    ).rejects.toThrow()
    await ejecutarComo(
      SA,
      `insert into public.ajustes_sitio (clave, valor) values ('tema_landing', 'karl')`,
    )
    expect((await comoUsuario(A1, 'select valor from public.ajustes_sitio')).rows).toHaveLength(1)
  })

  it('acepta ajustes largos (los cambios de un tema) pero no desmedidos', async () => {
    const largo = 'x'.repeat(3000)
    await ejecutarComo(
      SA,
      `insert into public.ajustes_sitio (clave, valor) values ('tema_sistema_ajuste', '${largo}')`,
    )
    await expect(
      ejecutarComo(
        SA,
        `insert into public.ajustes_sitio (clave, valor) values ('otro', '${'y'.repeat(9000)}')`,
      ),
    ).rejects.toThrow()
  })

  it('un admin no puede cambiar un ajuste existente', async () => {
    const r = await comoUsuario(
      A2,
      `update public.ajustes_sitio set valor = 'otro' where clave = 'tema_landing' returning clave`,
    )
    expect(r.rows).toHaveLength(0)
  })
})

describe('borrar mi cuenta', () => {
  it('borra solo a quien la llama y se lleva lo suyo en cascada', async () => {
    await db.exec('grant execute on function public.borrar_mi_cuenta() to usuario')
    await db.exec(`reset role; set role usuario; set app.uid = '${U3}'`)
    await db.query('select public.borrar_mi_cuenta()')
    await db.exec('reset role')
    const u = await db.query<{ n: number }>(
      `select count(*)::int as n from auth.users where id = '${U3}'`,
    )
    expect(u.rows[0]?.n).toBe(0)
    const p = await db.query<{ n: number }>(
      `select count(*)::int as n from public.perfiles where id = '${U3}'`,
    )
    expect(p.rows[0]?.n).toBe(0)
  })
})
