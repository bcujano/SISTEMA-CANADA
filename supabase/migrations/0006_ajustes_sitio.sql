-- 0006 · Ajustes del sitio: valores que el super administrador cambia desde la app (por ejemplo, el diseño de la
-- página de inicio). Todos pueden leerlos (la página pública los necesita); solo el super admin los escribe.

create table public.ajustes_sitio (
  clave text primary key check (char_length(clave) <= 60),
  valor text not null check (char_length(valor) <= 200),
  actualizado_en timestamptz not null default now()
);
alter table public.ajustes_sitio enable row level security;

create policy "ajustes: todos leen" on public.ajustes_sitio for select using (true);
create policy "ajustes: el super admin crea" on public.ajustes_sitio for insert
  with check (public.rol_actual() = 'super_admin');
create policy "ajustes: el super admin cambia" on public.ajustes_sitio for update
  using (public.rol_actual() = 'super_admin') with check (public.rol_actual() = 'super_admin');
