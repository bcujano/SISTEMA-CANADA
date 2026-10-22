-- 0008 · Derecho al borrado: cada persona puede borrar su propia cuenta y todo lo suyo.
-- La función corre con permisos del dueño de la base (solo así se puede borrar en auth.users), pero únicamente
-- toca la fila de quien la llama (auth.uid()). El borrado en cascada se lleva perfil, casos, evaluaciones,
-- suscripción, uso del asistente y estrategias; la medición queda anónima (usuario_id pasa a nulo).

create or replace function public.borrar_mi_cuenta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Sin sesión' using errcode = '28000';
  end if;
  update public.eventos set actor = null where actor = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.borrar_mi_cuenta() from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    grant execute on function public.borrar_mi_cuenta() to authenticated;
  end if;
end $$;
