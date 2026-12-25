-- Combo points, on top of classifica.sql and arcade.sql. To apply as migration "combo" when the game with the combo goes public.
-- The game already online keeps working: it calls salva_punteggio without p_combo and sends stages without combo.
-- A city is worth (5000 + nemici*100 + time + salute*20 + combo) * level, as in 21-cartolina.js; one foe adds at most 250
-- of combo (25-combo.js). Change them together.

create function public.salva_punteggio(p_codice text, p_citta text, p_livello text, p_secondi int, p_nemici int, p_salute int, p_combo int) returns json
language plpgsql security definer set search_path = '' as $$
declare chi uuid; molt numeric; tot int; prima int;
begin
  select id into chi from public.giocatori where code_hash = public.impronta(p_codice);
  if chi is null then raise exception 'CODICE_ERRATO'; end if;
  molt := case p_livello when 'Facile' then 1 when 'Medio' then 1.5 when 'Difficile' then 2 end;
  if molt is null or p_secondi is null or p_nemici is null or p_salute is null or p_combo is null
     or p_secondi not between 30 and 36000 or p_nemici not between 0 and 200 or p_salute not between 1 and 100
     or p_combo not between 0 and p_nemici*250
  then raise exception 'PARTITA_NON_VALIDA'; end if;
  tot := floor((5000 + p_nemici*100 + greatest(0, 900 - p_secondi)*5 + p_salute*20 + p_combo) * molt / 10 + 0.5) * 10;
  select punti into prima from public.punteggi where giocatore = chi and citta = p_citta and livello = p_livello;
  insert into public.punteggi as p (giocatore, citta, livello, punti, secondi, nemici, salute)
  values (chi, p_citta, p_livello, tot, p_secondi, p_nemici, p_salute)
  on conflict (giocatore, citta, livello) do update
    set punti = excluded.punti, secondi = excluded.secondi, nemici = excluded.nemici, salute = excluded.salute, quando = now()
    where excluded.punti > p.punti;
  return json_build_object('punti', tot, 'record', prima is null or tot > prima, 'classifica', public.classifica(p_citta, p_livello, p_codice));
end $$;

-- the old call is the new one with no combo
create or replace function public.salva_punteggio(p_codice text, p_citta text, p_livello text, p_secondi int, p_nemici int, p_salute int) returns json
language sql security definer set search_path = '' as
$$ select public.salva_punteggio(p_codice, p_citta, p_livello, p_secondi, p_nemici, p_salute, 0) $$;

create or replace function public.salva_arcade(p_codice text, p_livello text, p_tappe jsonb) returns json
language plpgsql security definer set search_path = '' as $$
declare chi uuid; molt numeric; quante int; valide int; tot int; tempo int;
begin
  select id into chi from public.giocatori where code_hash = public.impronta(p_codice);
  if chi is null then raise exception 'CODICE_ERRATO'; end if;
  molt := case p_livello when 'Facile' then 1 when 'Medio' then 1.5 when 'Difficile' then 2 end;
  if molt is null or jsonb_typeof(p_tappe) is distinct from 'array' or jsonb_array_length(p_tappe) not between 1 and 11
  then raise exception 'PARTITA_NON_VALIDA'; end if;
  select count(*),
         count(*) filter (where t.secondi between 30 and 36000 and t.nemici between 0 and 200 and t.salute between 1 and 100
                            and coalesce(t.combo, 0) between 0 and t.nemici*250),
         sum(floor((5000 + t.nemici*100 + greatest(0, 900 - t.secondi)*5 + t.salute*20 + coalesce(t.combo, 0)) * molt / 10 + 0.5) * 10),
         sum(t.secondi)
    into quante, valide, tot, tempo
    from jsonb_to_recordset(p_tappe) as t(secondi int, nemici int, salute int, combo int);
  if valide <> quante then raise exception 'PARTITA_NON_VALIDA'; end if;
  insert into public.arcade as a (giocatore, livello, punti, tappe, secondi)
  values (chi, p_livello, tot, quante, tempo)
  on conflict (giocatore, livello) do update
    set punti = excluded.punti, tappe = excluded.tappe, secondi = excluded.secondi, quando = now()
    where excluded.punti > a.punti;
  return json_build_object('punti', tot, 'classifica', public.classifica_arcade(p_livello, p_codice));
end $$;

revoke execute on function public.salva_punteggio(text,text,text,int,int,int,int) from public, anon, authenticated;
grant execute on function public.salva_punteggio(text,text,text,int,int,int,int) to anon;
