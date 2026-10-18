-- 0001 · Base: personas, casos, evaluaciones inmutables, fuentes y reglas versionadas, rondas, bitácora.
-- Append-only: esta migración nunca se edita una vez aplicada; los cambios van en archivos nuevos.

-- Perfil de cada persona (1:1 con auth.users). Los consentimientos guardan fecha y versión del texto.
create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text,
  pais text,
  idioma text not null default 'es',
  consentimientos jsonb not null default '{}'::jsonb,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

-- Un caso migratorio (titular y familia). Una persona puede tener varios (ej.: plan A en pareja).
create table public.casos (
  id uuid primary key default gen_random_uuid(),
  dueno_id uuid not null references auth.users (id) on delete cascade,
  titulo text not null default 'Mi caso',
  -- Lo que la persona declaró en la entrevista (perfil migratorio); se valida con zod en el servidor.
  datos jsonb not null default '{}'::jsonb,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  eliminado_en timestamptz
);
create index casos_dueno_idx on public.casos (dueno_id) where eliminado_en is null;

-- Evaluación inmutable: perfil congelado + versión de reglas + resultado calculado por el motor.
create table public.evaluaciones (
  id uuid primary key default gen_random_uuid(),
  caso_id uuid not null references public.casos (id) on delete cascade,
  dueno_id uuid not null references auth.users (id) on delete cascade,
  perfil jsonb not null,
  version_reglas text not null,
  resultado jsonb not null,
  -- Explicación generada por IA (nunca contiene números propios: solo interpreta el resultado).
  explicacion jsonb,
  creado_en timestamptz not null default now()
);
create index evaluaciones_caso_idx on public.evaluaciones (caso_id, creado_en desc);

-- Fuentes oficiales y cada lectura que se hizo de ellas (para auditar y detectar cambios).
create table public.fuentes (
  id text primary key,
  organismo text not null,
  titulo text not null,
  url text not null unique,
  frecuencia text not null default 'diaria',
  ultima_lectura timestamptz,
  ultimo_hash text
);

create table public.snapshots (
  id bigint generated always as identity primary key,
  fuente_id text not null references public.fuentes (id),
  leido_en timestamptz not null default now(),
  hash text not null,
  contenido jsonb,
  unique (fuente_id, hash)
);

-- Parámetros de reglas con vigencia. Un cambio publica una versión nueva; nunca se edita la anterior.
create table public.reglas (
  id bigint generated always as identity primary key,
  clave text not null,
  version text not null,
  valor jsonb not null,
  vigente_desde date not null,
  vigente_hasta date,
  fuente_id text not null references public.fuentes (id),
  verificado_en date not null,
  verificado_por text not null,
  publicado_en timestamptz not null default now(),
  unique (clave, version),
  check (vigente_hasta is null or vigente_hasta >= vigente_desde)
);

-- Cambio detectado en una fuente: espera revisión humana antes de afectar cálculos.
create table public.cambios_detectados (
  id bigint generated always as identity primary key,
  fuente_id text not null references public.fuentes (id),
  snapshot_id bigint references public.snapshots (id),
  resumen text not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'publicado', 'descartado')),
  revisado_por text,
  revisado_en timestamptz,
  creado_en timestamptz not null default now()
);

-- Rondas de Express Entry tal como las publica IRCC (hechos: se guardan sin revisión).
create table public.rondas (
  numero integer primary key,
  fecha date not null,
  categoria text not null,
  invitaciones integer not null,
  corte integer not null,
  desempate text,
  distribucion jsonb,
  leido_en timestamptz not null default now()
);

-- Bitácora de todo lo que cambia (solo la escribe el servidor).
create table public.eventos (
  id bigint generated always as identity primary key,
  actor uuid,
  tipo text not null,
  entidad text not null,
  entidad_id text,
  datos jsonb not null default '{}'::jsonb,
  creado_en timestamptz not null default now()
);

-- Seguridad por fila: cada persona ve y cambia solo lo suyo. Lo que no tiene política solo lo toca
-- el servidor con la llave de servicio.
alter table public.perfiles enable row level security;
alter table public.casos enable row level security;
alter table public.evaluaciones enable row level security;
alter table public.fuentes enable row level security;
alter table public.snapshots enable row level security;
alter table public.reglas enable row level security;
alter table public.cambios_detectados enable row level security;
alter table public.rondas enable row level security;
alter table public.eventos enable row level security;

create policy "perfil propio: leer" on public.perfiles for select using (auth.uid() = id);
create policy "perfil propio: crear" on public.perfiles for insert with check (auth.uid() = id);
create policy "perfil propio: cambiar" on public.perfiles for update using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "casos propios: leer" on public.casos for select
  using (auth.uid() = dueno_id and eliminado_en is null);
create policy "casos propios: crear" on public.casos for insert with check (auth.uid() = dueno_id);
create policy "casos propios: cambiar" on public.casos for update using (auth.uid() = dueno_id)
  with check (auth.uid() = dueno_id);

-- Las evaluaciones son inmutables: la persona las lee; las crea el servidor tras calcular.
create policy "evaluaciones propias: leer" on public.evaluaciones for select
  using (auth.uid() = dueno_id);

-- Datos públicos oficiales: cualquiera los lee; solo el servidor los escribe.
create policy "fuentes: lectura pública" on public.fuentes for select using (true);
create policy "reglas: lectura pública" on public.reglas for select using (true);
create policy "rondas: lectura pública" on public.rondas for select using (true);

-- El perfil se crea solo al registrarse.
create function public.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id) values (new.id);
  return new;
end;
$$;

create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.crear_perfil();
