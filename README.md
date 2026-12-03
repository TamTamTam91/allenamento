# Allenamento, app

App personale di Giacomo per registrare le sedute: https://tamtamtam91.github.io/allenamento/

Qui c'è solo il codice. I dati stanno nel Google di Giacomo (foglio «Diario allenamento – Giacomo») e l'app li apre solo dopo l'accesso con il suo account.

## Per gli assistenti

- È la V3 dell'app di claude.ai (artifact KLj1TX2BMTCB5UEKqxEAzW) con un solo cambio: al posto del connettore di claude.ai usa l'accesso con Google e le API di Fogli (`google_layer.js`, dentro `index.html`). Stessa ricetta di Cortex.
- Accesso con Google: progetto Google Cloud «Cortex App», client web «Cortex», in modalità di prova con un solo utente. Origine autorizzata https://tamtamtam91.github.io, indirizzo di ritorno https://tamtamtam91.github.io/allenamento/. Permesso chiesto: solo Fogli.
- L'app parte sempre dai dati salvati sul telefono, anche senza rete; va da Google solo se la rete c'è davvero. Le serie restano in coda sul telefono finché non sono nel foglio.
- La sorgente e le prove non sono qui: l'app si ricostruisce dalla sorgente dell'artifact con `build_app.py ID_CLIENT`. Stato e decisioni in TASKS (PT-008) e REGISTRO del progetto Personal Trainer.
- Per pubblicare: caricare i file nella radice di questo spazio (ramo main). GitHub Pages pubblica da solo.
- Non mettere qui dati, chiavi segrete o file di Giacomo: questo spazio è pubblico.
