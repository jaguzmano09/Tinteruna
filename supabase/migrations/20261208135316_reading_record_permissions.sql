-- Explicitly restrict the Data API role even when schema default privileges grant updates.
revoke all on public.momentos_lectura from public, anon, authenticated;
grant select, insert, delete on public.momentos_lectura to authenticated;
