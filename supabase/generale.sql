-- The overall leaderboard, on top of classifica.sql. Applied as migration "generale". It only adds: nothing there changes.
-- A player's total is the best score in each city (whatever the level), summed. Arcade and daily challenge have their own boards.

create function public.classifica_generale(p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with migliori as (
    select giocatore, citta, max(punti) as punti, max(quando) as quando from public.punteggi group by giocatore, citta
  ), somme as (
    select giocatore, sum(punti)::int as punti, count(*)::int as citta, max(quando) as quando from migliori group by giocatore
  ), ordine as (
    select g.nickname, coalesce(s.punti, 0) as punti, coalesce(s.citta, 0) as citta, g.id as giocatore,
           row_number() over (order by s.punti desc nulls last, s.quando, g.creato) as posto
    from public.giocatori g left join somme s on s.giocatore = g.id
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'citta', citta) order by posto) from ordine where posto <= 100), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'citta', o.citta)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

revoke execute on function public.classifica_generale(text) from public, anon, authenticated;
grant execute on function public.classifica_generale(text) to anon;
