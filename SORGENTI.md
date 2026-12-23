# Sorgenti di Luoghi Comuni

Il ramo `main` è il sito pubblico. Questo ramo contiene i sorgenti della versione di lavoro.

Il gioco (`index.html`) è generato: non modificarlo a mano.

    python3 -I sculta/v33/patch.py

parte da `v21-base.html` e applica in catena le modifiche in `sculta/`.
Alcuni script vecchi in `sculta/` (non usati dalla build) hanno percorsi assoluti.
