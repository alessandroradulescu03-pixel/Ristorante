# VORA · AI Host per ristoranti

*Your restaurant, always answered.*

Demo di un centralino AI per ristoranti: l'AI risponde al telefono, prende le prenotazioni e risponde alle domande. Lo staff controlla tutto da un pannello web.
Per ora le chiamate sono **simulate** (bottone "Simula chiamata") e i dati restano nel browser (localStorage).

Designed by ZEFIRO Digital Studio.

## Sezioni
- **Piantina**: sala interna e zona all'aperto viste dall'alto, con tavoli, sedie e arredi. Scegli giorno e orario: ogni tavolo è libero, prenotato o da confermare. Toccando un tavolo si apre il pannello dettagli; i tavoli uniti appaiono collegati.
- **Prenotazioni**: panoramica con i numeri, filtri, schede con Conferma / Annulla, comunicazioni SMS e interruttore "Conferma automatica AI".
- **Chiamate**: registro delle telefonate, dati capiti dall'AI e trascrizione completa.

Tema scuro predefinito, tema chiaro dal pulsante nella sidebar. Il layout funziona su desktop, tablet e smartphone.

## Come l'AI sceglie il tavolo
1. Cerca il **tavolo singolo** più piccolo che basta → se c'è, prenota subito (si può disattivare).
2. Se non c'è, cerca una **coppia di tavoli unibili** libera (lista `UNIONI` in `js/data.js`) → la richiesta resta **Da confermare** finché lo staff non la conferma.
3. Se non c'è niente → propone un orario alternativo e lascia la richiesta allo staff.

## Configurazione
Tutto in `js/data.js`: nome del locale, orari, tavoli (posizione, posti, forma), coppie unibili, durata di un turno.

## Struttura
```
index.html
css/style.css
js/data.js
js/app.js
```
HTML, CSS e JavaScript puro, senza framework né build.

## Linea telefonica vera (modalità live)
VORA può rispondere a un numero di telefono vero con un'AI vocale (Vapi) che salva prenotazioni e chiamate su Supabase, in tempo reale nel pannello.
Tutti i passaggi sono in **[ATTIVAZIONE-LINEA.md](ATTIVAZIONE-LINEA.md)**.

```
js/config.js                        → vuoto = demo, compilato = live
supabase/schema.sql                 → tabelle, sicurezza, tempo reale
supabase/functions/vora-ai/index.ts → collega l'AI telefonica al database
vapi/assistente.json                → l'assistente vocale (prompt, voce, strumenti)
```

## Prossimi passi
- Invio SMS reale (Twilio)
- Numero italiano dedicato per il ristorante
