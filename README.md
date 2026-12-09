# Osteria Lume · Centralino AI (demo)

Pannello staff per un ristorante dove le telefonate vengono gestite da un'AI vocale.
Per ora le chiamate sono **simulate** (bottone "📞 Simula chiamata"); i dati restano nel browser (localStorage).

## Sezioni
- **Piantina**: sala interna + dehors. Scegli giorno e orario e vedi i tavoli liberi, prenotati o da confermare.
- **Prenotazioni**: schede con Conferma / Annulla. Conferma → tavolo assegnato + SMS di conferma. Annulla → SMS "siamo al completo".
- **Chiamate**: elenco delle telefonate, i dati capiti dall'AI e la trascrizione completa.

## Come l'AI sceglie il tavolo
1. Cerca il **tavolo singolo** più piccolo che basta → se c'è, prenota subito (si può disattivare dall'interruttore in Prenotazioni).
2. Se non c'è, cerca una **coppia di tavoli unibili** libera (lista `UNIONI` in `js/data.js`) → la prenotazione resta **Da confermare** e il cliente riceve l'SMS quando lo staff conferma.
3. Se non c'è niente → propone un orario alternativo e lascia la richiesta allo staff.

## Configurazione
Tutto in `js/data.js`: nome, orari, tavoli (posizione e posti), coppie unibili, durata di un turno.

## Prossimi passi
- Collegare un'AI vocale vera (es. Vapi / Twilio) che chiama una funzione per creare la prenotazione
- Salvare i dati su Supabase invece che nel browser
- Invio SMS reale
