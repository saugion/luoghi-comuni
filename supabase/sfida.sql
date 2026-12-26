-- The daily challenge, on top of classifica.sql and combo.sql. Applied as migration "sfida". It only adds: nothing there changes.
-- One row per player and day, the best score of that day. A day is the Italian one.

create table public.sfide (
  giorno date not null,
  giocatore uuid not null references public.giocatori(id) on delete cascade,
  punti int not null,
  secondi int not null,
  nemici int not null,
  salute int not null,
  quando timestamptz not null default now(),
  primary key (giorno, giocatore)
);
create index sfide_classifica on public.sfide (giorno, punti desc, quando);

alter table public.sfide enable row level security;
revoke all on public.sfide from anon, authenticated;

create function public.classifica_sfida(p_codice text default null, p_giorno date default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, s.punti, s.secondi, s.giocatore, row_number() over (order by s.punti desc, s.quando) as posto
    from public.sfide s join public.giocatori g on g.id = s.giocatore
    where s.giorno = coalesce(p_giorno, (now() at time zone 'Europe/Rome')::date)
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'secondi', secondi) order by posto) from ordine where posto <= 10), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

-- The challenge is always at Medio: the same formula as salva_punteggio and 21-cartolina.js, less the fines of the day
-- (the bumped crowd). Change them together. A game started before midnight is still accepted for an hour.
create function public.salva_sfida(p_codice text, p_giorno date, p_secondi int, p_nemici int, p_salute int, p_combo int, p_penalita int) returns json
language plpgsql security definer set search_path = '' as $$
declare chi uuid; tot int; prima int; adesso timestamp := now() at time zone 'Europe/Rome';
begin
  select id into chi from public.giocatori where code_hash = public.impronta(p_codice);
  if chi is null then raise exception 'CODICE_ERRATO'; end if;
  if p_giorno is distinct from adesso::date and p_giorno is distinct from (adesso - interval '1 hour')::date
  then raise exception 'SFIDA_SCADUTA'; end if;
  if p_secondi is null or p_nemici is null or p_salute is null or p_combo is null or p_penalita is null
     or p_secondi not between 30 and 36000 or p_nemici not between 0 and 200 or p_salute not between 1 and 100
     or p_combo not between 0 and p_nemici*250 or p_penalita not between 0 and 1000000
  then raise exception 'PARTITA_NON_VALIDA'; end if;
  tot := floor(greatest(0, 5000 + p_nemici*100 + greatest(0, 900 - p_secondi)*5 + p_salute*20 + p_combo - p_penalita) * 1.5 / 10 + 0.5) * 10;
  select punti into prima from public.sfide where giorno = p_giorno and giocatore = chi;
  insert into public.sfide as s (giorno, giocatore, punti, secondi, nemici, salute)
  values (p_giorno, chi, tot, p_secondi, p_nemici, p_salute)
  on conflict (giorno, giocatore) do update
    set punti = excluded.punti, secondi = excluded.secondi, nemici = excluded.nemici, salute = excluded.salute, quando = now()
    where excluded.punti > s.punti;
  return json_build_object('punti', tot, 'record', prima is null or tot > prima, 'classifica', public.classifica_sfida(p_codice, p_giorno));
end $$;

revoke execute on function public.classifica_sfida(text,date), public.salva_sfida(text,date,int,int,int,int,int) from public, anon, authenticated;
grant execute on function public.classifica_sfida(text,date), public.salva_sfida(text,date,int,int,int,int,int) to anon;
