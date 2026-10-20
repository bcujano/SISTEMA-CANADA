-- 0004 · Estrategia personal: versiones guardadas del análisis estratégico de cada persona.
-- Cada generación es una versión nueva (no se edita). Solo la dueña las ve: ni el equipo lee los casos.

alter table public.uso_asistente
  add column tipo text not null default 'chat' check (tipo in ('chat', 'estrategia'));

create table public.estrategias (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now(),
  modelo text not null,
  resultado jsonb not null
);
create index estrategias_usuario_idx on public.estrategias (usuario_id, creado_en desc);
alter table public.estrategias enable row level security;

create policy "estrategia propia: leer" on public.estrategias for select using (auth.uid() = usuario_id);
create policy "estrategia propia: guardar" on public.estrategias for insert with check (auth.uid() = usuario_id);
create policy "estrategia propia: borrar" on public.estrategias for delete using (auth.uid() = usuario_id);
