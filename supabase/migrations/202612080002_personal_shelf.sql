-- An optional label on each private book; existing books remain unassigned.
alter table public.libros
  add column if not exists estanteria_personal text;

alter table public.libros
  add constraint libros_estanteria_personal_length
  check (estanteria_personal is null or length(estanteria_personal) <= 80);
