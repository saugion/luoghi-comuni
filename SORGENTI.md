# Sorgenti di Luoghi Comuni

Il ramo `main` è il sito pubblico. Questo ramo contiene i sorgenti della versione di lavoro.

`index.html` è generato da `src/`: non modificarlo a mano.

    sh strumenti/costruisci.sh

## Com'è fatto

- `src/motore/`: il motore del gioco, numerato nell'ordine di avvio.
- `src/speciali/`: l'arma speciale di ogni città e gli oggetti che lancia. La combo è in `src/motore/25-combo.js`.
- `src/menu/`: il menu della partita libera. `cartina.js` è la cartina dell'Italia con tutte le città, `schede.js`
  i testi e le icone della scheda di ogni città.
- `src/figurine/`: l'album. Elenco delle figurine, raccolta salvata nel browser, schermata e invio agli amici.
- `src/arcade/`: la modalità Arcade (mappa, percorso, viaggio salvato nel browser).
- `src/menu/`: la schermata iniziale (`inizio.js`), la cartina, le schede delle città, la condivisione del gioco e la privacy.
- `src/sfida/`: la Sfida del giorno. Le regole e il giro dei giorni sono in `regole.js`; `?prova=<sigla città>` prova
  una regola fuori dal suo giorno (non sul sito pubblico, e il punteggio non si salva).
- `supabase/`: le tabelle e le funzioni delle classifiche.
- `src/citta/<nome>/`: dati, grafica 3D e pianta di ogni città.
- `src/main.js`: l'elenco dei moduli. L'ordine conta: ogni parte si appoggia a quelle sopra.
- `src/stato.js`: le cose che più moduli cambiano durante il gioco (`stato.qualcosa`).
- Ogni modulo fa il suo lavoro iniziale in `avvia()`. `prepara()` pubblica le funzioni che altri moduli sostituiscono.

`src/motore/26-blocchi.js` disegna in un colpo solo muri e strade di ogni quadrato di città.
Una città in salita dà solo le sue altezze, `rilievo` nei suoi dati: le regole delle salite sono uguali per tutte e
stanno in testa a `src/motore/28-rilievo.js` (strada, case, portici, monumenti, personaggi, visuale).

Per provare sul telefono aggiungi all'indirizzo `?fps` (contatore di fotogrammi) o `?blocchi=0` (senza blocchi).

Una città nuova: una cartella in `src/citta/`, poi i suoi moduli in `src/main.js`
(prima di `motore/16-difficolta.js`, come le ultime aggiunte). Per il menu: la sua scheda in `src/menu/schede.js`,
il posto del nome sulla cartina in `src/menu/cartina.js` e le coordinate in `src/arcade/percorso.js`.
Per metterla nel viaggio Arcade aggiungila a `src/arcade/percorso.js` e aggiorna il massimo di tappe in `supabase/arcade.sql`.

## App installabile

`manifest.webmanifest`, `sw.js` e le icone di `icone/` (i PNG sono `icona.svg` esportata a 192 e 512 pixel)
permettono di installare il gioco sul telefono. `sw.js` chiede sempre prima alla rete, quindi l'app
installata si aggiorna come il sito; la copia salvata serve solo senza connessione.

I moduli stanno in `src/app/`: la registrazione di `sw.js`, la domanda e il tasto per installare, il tasto «Scarica
le città». L'elenco dei file da scaricare è `offline.json`, riscritto a ogni build da `strumenti/offline.mjs`.
I punteggi fatti senza rete restano nel browser (`src/motore/24-classifica.js`) e partono appena torna.

## Modelli e voci

Il gioco scarica i modelli compressi di `models/` e le voci della sola città (`models/voci-<città>.json`).
Gli originali stanno in `modelli-originali/`, che non va sul sito.
Dopo aver aggiunto o rigenerato un modello, mettilo in chiaro in `models/` (le voci: aggiungile a
`modelli-originali/voci.json`) e lancia `sh strumenti/comprimi.sh`. La decodifica è in `src/motore/03c-modelli.js`.

Il numero di città non si scrive a mano: i meta tag di `src/pagina/inizio.html` usano `{{CITTA}}`, riempito
dalla build con l'elenco di `src/arcade/percorso.js`. L'immagine di anteprima del link (`anteprima-<numero>.jpg`,
sfondo in `sculta/anteprima/`) si rifà con `sh strumenti/anteprima.sh`; la build si ferma se manca.

Le immagini delle figurine (`figurine/`) sono foto dei modelli: dopo averne aggiunta una a
`src/figurine/elenco.js`, lancia `sh strumenti/figurine.sh` (con `--tutte` le rifà tutte).

`sculta/` contiene i modelli 3D e le voci, con i loro generatori.
`src/motore/32-contorno.js` stende suolo (o fiume) oltre il bordo della mappa per le città che hanno `contorno`.
La vecchia catena di modifiche è nella storia di questo ramo (commit 76fd568).
