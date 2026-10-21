-- 0007 · Los ajustes del sitio ahora guardan también los cambios de un tema (un JSON más largo que 200 caracteres).

alter table public.ajustes_sitio drop constraint if exists ajustes_sitio_valor_check;
alter table public.ajustes_sitio add constraint ajustes_sitio_valor_largo check (char_length(valor) <= 8000);
