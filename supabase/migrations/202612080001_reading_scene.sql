-- Existing memories stay intact. The new field is optional and private under libros RLS.
alter table public.libros
  add column if not exists escena_memorable text;

alter table public.libros
  add constraint libros_escena_memorable_length
  check (escena_memorable is null or length(escena_memorable) <= 4000);
