-- 0002 · Roles: super_admin, admin, profesional y usuario. El rol es un permiso de administración y no
-- depende del plan. Nadie puede cambiarse el rol a sí mismo: solo el super admin, o quien entra con la
-- llave de servicio o desde el editor SQL.

alter table public.perfiles
  add column rol text not null default 'usuario'
    check (rol in ('super_admin', 'admin', 'profesional', 'usuario')),
  add column correo text;

update public.perfiles p set correo = u.email from auth.users u where u.id = p.id;

-- El correo se copia al perfil al registrarse, para que el panel pueda listar personas sin tocar auth.
create or replace function public.crear_perfil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfiles (id, correo) values (new.id, new.email);
  return new;
end;
$$;

create function public.rol_actual() returns text
language sql stable security definer set search_path = '' as $$
  select rol from public.perfiles where id = auth.uid()
$$;

create function public.es_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.rol_actual() in ('super_admin', 'admin'), false)
$$;

-- Equipo (admin y super admin) ve a todas las personas; cada una sigue viendo solo lo suyo.
create policy "perfiles: el equipo lee todos" on public.perfiles for select using (public.es_admin());

create function public.correo_actual() returns text
language sql stable security definer set search_path = '' as $$
  select correo from public.perfiles where id = auth.uid()
$$;

-- Cada persona cambia su perfil, pero no su rol ni su correo: el valor nuevo debe ser igual al que ya tiene.
-- (Quien entra con la llave de servicio o desde el editor SQL no pasa por estas reglas.)
drop policy "perfil propio: cambiar" on public.perfiles;
create policy "perfil propio: cambiar" on public.perfiles for update using (auth.uid() = id)
  with check (
    auth.uid() = id
    and rol = public.rol_actual()
    and correo is not distinct from public.correo_actual()
  );

-- El super admin puede cambiar el rol de cualquier persona.
create policy "perfiles: el super admin cambia roles" on public.perfiles for update
  using (public.rol_actual() = 'super_admin') with check (public.rol_actual() = 'super_admin');
