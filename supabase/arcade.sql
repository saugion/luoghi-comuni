-- The arcade leaderboard, on top of classifica.sql. Applied as migration "arcade". It only adds: nothing there changes.
-- A journey is one row per player and level: the best total, how many cities it reached and the time spent winning them.

create table public.arcade (
  giocatore uuid not null references public.giocatori(id) on delete cascade,
  livello text not null check (livello in ('Facile','Medio','Difficile')),
  punti int not null,
  tappe int not null check (tappe between 1 and 11),
  secondi int not null,
  quando timestamptz not null default now(),
  primary key (giocatore, livello)
);
create index arcade_classifica on public.arcade (livello, punti desc, quando);

alter table public.arcade enable row level security;
revoke all on public.arcade from anon, authenticated;

create function public.classifica_arcade(p_livello text, p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, a.punti, a.tappe, a.secondi, a.giocatore, row_number() over (order by a.punti desc, a.quando) as posto
    from public.arcade a join public.giocatori g on g.id = a.giocatore
    where a.livello = p_livello
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'tappe', tappe, 'secondi', secondi) order by posto) from ordine where posto <= 10), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'tappe', o.tappe, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

-- p_tappe is [{"secondi":..,"nemici":..,"salute":..}, ...], one entry for each city won.
-- Each city is worth the same as in salva_punteggio and 21-cartolina.js: change the three together.
create function public.salva_arcade(p_codice text, p_livello text, p_tappe jsonb) returns json
language plpgsql security definer set search_path = '' as $$
declare chi uuid; molt numeric; quante int; valide int; tot int; tempo int;
begin
  select id into chi from public.giocatori where code_hash = public.impronta(p_codice);
  if chi is null then raise exception 'CODICE_ERRATO'; end if;
  molt := case p_livello when 'Facile' then 1 when 'Medio' then 1.5 when 'Difficile' then 2 end;
  if molt is null or jsonb_typeof(p_tappe) is distinct from 'array' or jsonb_array_length(p_tappe) not between 1 and 11
  then raise exception 'PARTITA_NON_VALIDA'; end if;
  select count(*),
         count(*) filter (where t.secondi between 30 and 36000 and t.nemici between 0 and 200 and t.salute between 1 and 100),
         sum(floor((5000 + t.nemici*100 + greatest(0, 900 - t.secondi)*5 + t.salute*20) * molt / 10 + 0.5) * 10),
         sum(t.secondi)
    into quante, valide, tot, tempo
    from jsonb_to_recordset(p_tappe) as t(secondi int, nemici int, salute int);
  if valide <> quante then raise exception 'PARTITA_NON_VALIDA'; end if;
  insert into public.arcade as a (giocatore, livello, punti, tappe, secondi)
  values (chi, p_livello, tot, quante, tempo)
  on conflict (giocatore, livello) do update
    set punti = excluded.punti, tappe = excluded.tappe, secondi = excluded.secondi, quando = now()
    where excluded.punti > a.punti;
  return json_build_object('punti', tot, 'classifica', public.classifica_arcade(p_livello, p_codice));
end $$;

revoke execute on function public.classifica_arcade(text,text), public.salva_arcade(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.classifica_arcade(text,text), public.salva_arcade(text,text,jsonb) to anon;
