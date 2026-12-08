alter table public.libros add column paginas_leidas integer;
alter table public.libros add constraint libros_paginas_leidas_valid
  check (paginas_leidas is null or (paginas_leidas >= 0 and paginas_leidas <= 1000000
    and (paginas is null or paginas_leidas <= paginas)));

create table public.momentos_lectura (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  libro_id uuid not null references public.libros(id) on delete cascade,
  etapa text not null check (etapa in ('durante', 'despues')),
  ocurrido_el date not null,
  texto text not null check (length(btrim(texto)) between 1 and 4000),
  created_at timestamptz not null default now(),
  constraint momentos_fecha_valid check (ocurrido_el >= date '1000-01-01')
);

create index momentos_owner_book_date on public.momentos_lectura
  (user_id, libro_id, ocurrido_el desc, created_at desc);

alter table public.momentos_lectura enable row level security;
revoke all on public.momentos_lectura from anon;
grant select, insert, delete on public.momentos_lectura to authenticated;

create policy momentos_select_own on public.momentos_lectura for select to authenticated
  using ((select auth.uid()) = user_id and exists (
    select 1 from public.libros where id = libro_id and user_id = (select auth.uid())));
create policy momentos_insert_own on public.momentos_lectura for insert to authenticated
  with check ((select auth.uid()) = user_id and exists (
    select 1 from public.libros where id = libro_id and user_id = (select auth.uid())));
create policy momentos_delete_own on public.momentos_lectura for delete to authenticated
  using ((select auth.uid()) = user_id and exists (
    select 1 from public.libros where id = libro_id and user_id = (select auth.uid())));
