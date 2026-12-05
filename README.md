# Equipaggiamento GDR

Pagina web per tenere traccia dell'equipaggiamento di un personaggio
di un gioco di ruolo. Funziona nel browser, senza server né account.

![Anteprima della tabella dell'equipaggiamento](screenshots/anteprima.png)

## Funzioni

- Tabella con: tipo, quantità, nome, descrizione, note e peso (Kg)
- Il bottone `+` aggiunge una riga
- Il bottone `-` elimina la riga in cui si trova, chiedendo la conferma
- Salva automaticamente nel browser (`localStorage`)
- Mostra il totale del peso in una riga in fondo alla tabella
- Il testo lungo nelle celle va a capo
- I bottoni ▲ e ▼ spostano una riga in alto o in basso

## Come usarla

Scaricare il progetto e aprire `index.html` nel browser.

## File del progetto

- `index.html`: struttura della pagina
- `style.css`: aspetto della pagina
- `script.js`: creazione delle righe, salvataggio e ripristino

## Personalizzazione

Le categorie del menu "Tipo" sono nell'array `tipi` in `script.js`.

## Limiti

- Nella tabella resta sempre almeno una riga: eliminando l'ultima, 
viene svuotata e riportata ai valori iniziali.
- I dati restano nel browser in cui sono stati scritti: cambiando browser
o dispositivo la tabella risulta vuota.

## Da implementare

- Evidenziare per un attimo la riga appena spostata
- Sostituire la conferma di eliminazione con una finestra personalizzata
- Esportare e importare i dati in un file `.json`
- Filtrare o ordinare le righe per tipo o per nome
- Rendere il layout adatto anche a schermi più piccoli
- Gestire più schede (un personaggio per scheda)
- Trasformarla in PWA per usarla come app su desktop e Android