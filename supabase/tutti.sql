-- Every registered player appears on every board, with 0 points until they have a score there.
-- On top of classifica.sql, arcade.sql and sfida.sql. Applied as migration "tutti". Those without a score come after
-- the others, oldest nickname first; secondi is null (and tappe 0) for them.

create or replace function public.classifica(p_citta text, p_livello text, p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, coalesce(p.punti, 0) as punti, p.secondi, g.id as giocatore,
           row_number() over (order by p.punti desc nulls last, p.quando, g.creato) as posto
    from public.giocatori g left join public.punteggi p on p.giocatore = g.id and p.citta = p_citta and p.livello = p_livello
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'secondi', secondi) order by posto) from ordine where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

create or replace function public.classifica_arcade(p_livello text, p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, coalesce(a.punti, 0) as punti, coalesce(a.tappe, 0) as tappe, a.secondi, g.id as giocatore,
           row_number() over (order by a.punti desc nulls last, a.quando, g.creato) as posto
    from public.giocatori g left join public.arcade a on a.giocatore = g.id and a.livello = p_livello
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'tappe', tappe, 'secondi', secondi) order by posto) from ordine where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'tappe', o.tappe, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

create or replace function public.classifica_sfida(p_codice text default null, p_giorno date default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, coalesce(s.punti, 0) as punti, s.secondi, g.id as giocatore,
           row_number() over (order by s.punti desc nulls last, s.quando, g.creato) as posto
    from public.giocatori g left join public.sfide s on s.giocatore = g.id and s.giorno = coalesce(p_giorno, (now() at time zone 'Europe/Rome')::date)
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'secondi', secondi) order by posto) from ordine where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;
