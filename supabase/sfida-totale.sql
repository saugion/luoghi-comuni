-- The daily challenge over all the days, on top of sfida.sql. Applied as migration "sfida_totale". It only adds.
-- A player's total is their best score of each day, summed; "oggi" is today's score, null if not played yet.

create function public.classifica_sfida_totale(p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with somme as (
    select giocatore, sum(punti)::int as punti, count(*)::int as giorni, max(quando) as quando,
           max(punti) filter (where giorno = (now() at time zone 'Europe/Rome')::date) as oggi
    from public.sfide group by giocatore
  ), ordine as (
    select g.nickname, coalesce(s.punti, 0) as punti, coalesce(s.giorni, 0) as giorni, s.oggi, g.id as giocatore,
           row_number() over (order by s.punti desc nulls last, s.quando, g.creato) as posto
    from public.giocatori g left join somme s on s.giocatore = g.id
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'giorni', giorni, 'oggi', oggi) order by posto) from ordine where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'giorni', o.giorni, 'oggi', o.oggi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

revoke execute on function public.classifica_sfida_totale(text) from public, anon, authenticated;
grant execute on function public.classifica_sfida_totale(text) to anon;
