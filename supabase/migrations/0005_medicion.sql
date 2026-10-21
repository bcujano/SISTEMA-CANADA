-- 0005 · Medición del embudo (tabla `medicion`, aparte de la bitácora `eventos`): eventos anónimos de visita y de uso, con la fuente (anuncio) de origen.
-- Cualquiera puede registrar un evento (también quien aún no tiene cuenta); solo el equipo puede leerlos.
-- Sin correo ni IP: solo un identificador aleatorio del navegador. Los límites evitan que se use para guardar basura.

create table public.medicion (
  id bigint generated always as identity primary key,
  creado_en timestamptz not null default now(),
  visitante text not null check (char_length(visitante) between 8 and 64),
  usuario_id uuid references auth.users (id) on delete set null,
  nombre text not null check (nombre in (
    'vista_inicio', 'vista_precios', 'vista_pagina', 'clic_cta', 'uso_puntaje', 'registro', 'ingreso',
    'paso_historia', 'paso_estrategia', 'paso_perfil', 'paso_diagnostico', 'paso_empleadores',
    'paso_contactos', 'estrategia_armada', 'asistente_usado', 'pago'
  )),
  ruta text check (char_length(ruta) <= 200),
  -- Fuente de la primera visita: utm_source, utm_medium, utm_campaign, utm_content, utm_term, fbclid, referente.
  fuente jsonb not null default '{}'::jsonb check (pg_column_size(fuente) < 1500),
  datos jsonb not null default '{}'::jsonb check (pg_column_size(datos) < 1500)
);
create index medicion_nombre_idx on public.medicion (nombre, creado_en desc);
create index medicion_fecha_idx on public.medicion (creado_en desc);
alter table public.medicion enable row level security;

create policy "medicion: cualquiera registra" on public.medicion for insert
  with check (usuario_id is null or usuario_id = auth.uid());
create policy "medicion: el equipo lee" on public.medicion for select using (public.es_admin());
