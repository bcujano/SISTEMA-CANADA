-- 0003 · Planes de las personas y uso del asistente.
-- Las suscripciones las concede el equipo a mano mientras el acceso es por invitación; el cobro automático
-- llega después y escribirá en la misma tabla. El uso del asistente sirve para el tope diario y el costo.

create table public.suscripciones (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'explorar' check (plan in ('explorar', 'ruta')),
  origen text not null default 'invitado' check (origen in ('invitado', 'pago')),
  vence_en timestamptz,
  nota text,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
alter table public.suscripciones enable row level security;

create policy "suscripcion propia: leer" on public.suscripciones for select using (auth.uid() = usuario_id);
create policy "suscripciones: el equipo lee todas" on public.suscripciones for select using (public.es_admin());
create policy "suscripciones: el equipo concede" on public.suscripciones for insert with check (public.es_admin());
create policy "suscripciones: el equipo cambia" on public.suscripciones for update
  using (public.es_admin()) with check (public.es_admin());

create table public.uso_asistente (
  id bigint generated always as identity primary key,
  usuario_id uuid not null references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now(),
  tokens_entrada integer not null default 0,
  tokens_salida integer not null default 0
);
create index uso_asistente_usuario_idx on public.uso_asistente (usuario_id, creado_en desc);
alter table public.uso_asistente enable row level security;

create policy "uso propio: leer" on public.uso_asistente for select using (auth.uid() = usuario_id);
create policy "uso propio: registrar" on public.uso_asistente for insert with check (auth.uid() = usuario_id);
create policy "uso: el equipo lee todo" on public.uso_asistente for select using (public.es_admin());
