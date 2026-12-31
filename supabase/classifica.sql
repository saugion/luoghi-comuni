-- The leaderboard database (Supabase project "luoghi-comuni", ref rkgsdarizichzuvubnyl, eu-central-1).
-- Applied as migration "classifica". The tables are closed to the public key: the game only calls the functions.

create table public.giocatori (
  id uuid primary key default gen_random_uuid(),
  nickname text not null,
  code_hash bytea not null unique,
  creato timestamptz not null default now()
);
create unique index giocatori_nickname on public.giocatori (lower(nickname));

create table public.punteggi (
  giocatore uuid not null references public.giocatori(id) on delete cascade,
  citta text not null check (citta in ('bo','na','mi','rm','pa','ve','ca','fi','to','ba','ge','cb','bz','tr','pg','ur','tp','mt','ao','aq')),
  livello text not null check (livello in ('Facile','Medio','Difficile')),
  punti int not null,
  secondi int not null,
  nemici int not null,
  salute int not null,
  quando timestamptz not null default now(),
  primary key (giocatore, citta, livello)
);
create index punteggi_classifica on public.punteggi (citta, livello, punti desc, quando);

alter table public.giocatori enable row level security;
alter table public.punteggi enable row level security;
revoke all on public.giocatori, public.punteggi from anon, authenticated;

create function public.impronta(p_codice text) returns bytea
language sql immutable set search_path = '' as
$$ select sha256(convert_to(regexp_replace(upper(coalesce(p_codice,'')), '[^A-Z0-9]', '', 'g'), 'UTF8')) $$;

create function public.registra(p_nickname text) returns json
language plpgsql security definer set search_path = '' as $$
declare
  nick text := btrim(regexp_replace(coalesce(p_nickname,''), '\s+', ' ', 'g'));
  abc constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  caso bytea; codice text := '';
begin
  if nick !~ '^[A-Za-z0-9À-ÖØ-öø-ÿ _.-]{3,16}$' then raise exception 'NICK_NON_VALIDO'; end if;
  -- a brake against scripts that create players in bulk
  if (select count(*) from public.giocatori where creato > now() - interval '1 hour') >= 500 then raise exception 'TROPPE_ISCRIZIONI'; end if;
  caso := extensions.gen_random_bytes(12);
  for i in 0..11 loop
    codice := codice || substr(abc, 1 + get_byte(caso, i) % 31, 1);
    if i in (3,7) then codice := codice || '-'; end if;
  end loop;
  begin
    insert into public.giocatori (nickname, code_hash) values (nick, public.impronta(codice));
  exception when unique_violation then raise exception 'NICK_PRESO';
  end;
  return json_build_object('nickname', nick, 'codice', codice);
end $$;

create function public.accedi(p_codice text) returns json
language plpgsql security definer set search_path = '' as $$
declare nick text;
begin
  select nickname into nick from public.giocatori where code_hash = public.impronta(p_codice);
  if nick is null then raise exception 'CODICE_ERRATO'; end if;
  return json_build_object('nickname', nick);
end $$;

create function public.classifica(p_citta text, p_livello text, p_codice text default null) returns json
language sql stable security definer set search_path = '' as $$
  with ordine as (
    select g.nickname, p.punti, p.secondi, p.giocatore, row_number() over (order by p.punti desc, p.quando) as posto
    from public.punteggi p join public.giocatori g on g.id = p.giocatore
    where p.citta = p_citta and p.livello = p_livello
  )
  select json_build_object(
    'totale', (select count(*) from ordine),
    'primi', coalesce((select json_agg(json_build_object('posto', posto, 'nickname', nickname, 'punti', punti, 'secondi', secondi) order by posto) from ordine where posto <= 10), '[]'::json),
    'io', (select json_build_object('posto', o.posto, 'nickname', o.nickname, 'punti', o.punti, 'secondi', o.secondi)
           from ordine o join public.giocatori g on g.id = o.giocatore where g.code_hash = public.impronta(p_codice))
  )
$$;

-- the points are worked out here, with the same rule as the postcard (21-cartolina.js): change them together
create function public.salva_punteggio(p_codice text, p_citta text, p_livello text, p_secondi int, p_nemici int, p_salute int) returns json
language plpgsql security definer set search_path = '' as $$
declare chi uuid; molt numeric; tot int; prima int;
begin
  select id into chi from public.giocatori where code_hash = public.impronta(p_codice);
  if chi is null then raise exception 'CODICE_ERRATO'; end if;
  molt := case p_livello when 'Facile' then 1 when 'Medio' then 1.5 when 'Difficile' then 2 end;
  if molt is null or p_secondi is null or p_nemici is null or p_salute is null
     or p_secondi not between 30 and 36000 or p_nemici not between 0 and 200 or p_salute not between 1 and 100
  then raise exception 'PARTITA_NON_VALIDA'; end if;
  tot := floor((5000 + p_nemici*100 + greatest(0, 900 - p_secondi)*5 + p_salute*20) * molt / 10 + 0.5) * 10;
  select punti into prima from public.punteggi where giocatore = chi and citta = p_citta and livello = p_livello;
  insert into public.punteggi as p (giocatore, citta, livello, punti, secondi, nemici, salute)
  values (chi, p_citta, p_livello, tot, p_secondi, p_nemici, p_salute)
  on conflict (giocatore, citta, livello) do update
    set punti = excluded.punti, secondi = excluded.secondi, nemici = excluded.nemici, salute = excluded.salute, quando = now()
    where excluded.punti > p.punti;
  return json_build_object('punti', tot, 'record', prima is null or tot > prima, 'classifica', public.classifica(p_citta, p_livello, p_codice));
end $$;

revoke execute on function public.impronta(text), public.registra(text), public.accedi(text), public.classifica(text,text,text), public.salva_punteggio(text,text,text,int,int,int) from public, anon, authenticated;
grant execute on function public.registra(text), public.accedi(text), public.classifica(text,text,text), public.salva_punteggio(text,text,text,int,int,int) to anon;
