# Ghisa

App personale di Giacomo per le sedute, il cibo e i progressi (fino alla build 10 si chiamava «Allenamento»): https://tamtamtam91.github.io/allenamento/

Qui c'è solo il codice. I dati stanno nel Google di Giacomo (foglio «Diario allenamento – Giacomo») e l'app li apre solo dopo l'accesso con il suo account.

## Per gli assistenti

- È la stessa app della versione dentro Claude (artifact KLj1TX2BMTCB5UEKqxEAzW) con un solo cambio: al posto del connettore di claude.ai usa l'accesso con Google e le API di Fogli (`google_layer.js`, dentro `index.html`). Stessa ricetta di Cortex.
- Accesso con Google: progetto Google Cloud «Cortex App», client web «Cortex», in modalità di prova con un solo utente. Origine autorizzata https://tamtamtam91.github.io, indirizzo di ritorno https://tamtamtam91.github.io/allenamento/. Permesso chiesto: solo Fogli.
- L'app parte sempre dai dati salvati sul telefono, anche senza rete; va da Google solo se la rete c'è davvero. Le serie restano in coda sul telefono finché non sono nel foglio.
- Versione 4 dalla build 11: nome Ghisa, due stanze (seduta scura, resto chiaro), un solo colore di segnale (arancio #FF5A1F), carattere Roboto variabile incorporato in `index.html` (niente da scaricare). Colori, carattere e misure stanno in un solo punto: `:root` e le due stanze `.room-casa` e `.room-palestra` all'inizio dello stile.
- Prima di ogni pubblicazione si mette un'etichetta (tag `build-N`) sulla build che si sostituisce: per tornare indietro basta ricaricare i file di quel tag.
- Dalla build 10 la sorgente è `index.html` di questo spazio. La versione dentro Claude (artifact KLj1TX2BMTCB5UEKqxEAzW) si ottiene con `python3 build_artifact.py index.html artifact.html`, che toglie accesso Google, manifest e service worker. Le prove con dati veri non sono qui. Stato e decisioni in TASKS (PT-008) e REGISTRO del progetto Personal Trainer.
- Sezioni (V4): Oggi (una scheda che cambia con l'ora: peso, seduta o riposo; dalla build 18 la settimana delle sedute, da lunedì a domenica: le fatte restano visibili ma non si scelgono più, il lunedì si riparte da tutte), seduta scura con recupero a tutto schermo e ricevuta di fine seduta, Cibo (l'unico posto con macro e obiettivi del cibo: proteine che mancano, dispensa, soliti, settimana in proteine), Progressi (forza, corpo, costanza, con i dettagli). Il peso non compare mai durante la seduta. Dalla build 20: peso senza tastiera (parte da ieri, − e + di 0,1, «Uguale a ieri»), «come ieri» in Cibo, riscaldamento guidato prima del primo esercizio, scorciatoie dall'icona nel manifest (?azione=seduta, peso, pasto).
- Fogli: Serie, Sedute, Scheda (con la colonna «Muscoli»), Macro, Peso, Obiettivi, Misure e Alimenti (la dispensa, dalla build 14), tutte con «ID riga» in fondo quando l'app ci scrive. La stima dei pasti da foto o da testo usa Sonnet e c'è solo nella versione dentro Claude.
- Per pubblicare: caricare i file nella radice di questo spazio (ramo main). GitHub Pages pubblica da solo.
- Non mettere qui dati, chiavi segrete o file di Giacomo: questo spazio è pubblico.
