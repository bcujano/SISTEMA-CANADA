-- 0009 · El uso del asistente distingue los currículos (costo y tope diario propios).

alter table public.uso_asistente drop constraint if exists uso_asistente_tipo_check;
alter table public.uso_asistente
  add constraint uso_asistente_tipo_check check (tipo in ('chat', 'estrategia', 'curriculo'));
