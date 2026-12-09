# Attivare la linea telefonica AI di VORA

Schema:

```
Cliente chiama ──► numero Vapi ──► AI (voce italiana)
                                    │  verifica_disponibilita / crea_prenotazione
                                    ▼
                       Supabase Edge Function "vora-ai"
                                    │  scrive prenotazioni e chiamate
                                    ▼
                           Database Supabase ──(tempo reale)──► pannello VORA
```

Finché `js/config.js` è vuoto, VORA resta in **modalità demo**. Quando lo compili passa in **modalità live**: login dello staff, dati veri, chiamate che compaiono mentre l'AI risponde.

---

## 1. Supabase: database

1. Apri (o crea) il progetto Supabase che vuoi usare per VORA.
   Il piano gratuito permette 2 progetti attivi per account: se sono già occupati, crea un account dedicato oppure scegli quale progetto mettere in pausa.
2. **SQL Editor** → incolla tutto `supabase/schema.sql` → **Run**.
3. **Authentication → Users → Add user**: crea l'utente dello staff (email + password). È quello che userai per entrare nel pannello.

## 2. Supabase: Edge Function

1. **Edge Functions → Deploy a new function → Via Editor**.
2. Nome: `vora-ai`. Incolla tutto `supabase/functions/vora-ai/index.ts` → **Deploy**.
3. Nelle impostazioni della funzione **disattiva "Verify JWT"** (Vapi non manda il token di Supabase: la protezione la fa il segreto del punto 4).
4. **Edge Functions → Secrets → Add new secret**:
   - Nome `VAPI_SECRET`
   - Valore: una password lunga inventata da te (es. generata dal portachiavi del Mac). Tienila da parte.
5. L'indirizzo della funzione è
   `https://<ID-PROGETTO>.supabase.co/functions/v1/vora-ai`

## 3. Vapi: l'assistente vocale

1. Crea un account su vapi.ai.
2. Apri `vapi/assistente.json` e sostituisci:
   - `https://IL-TUO-PROGETTO.supabase.co/functions/v1/vora-ai` con l'indirizzo del punto 2.5
   - `METTI-QUI-UNA-PASSWORD-LUNGA` con il valore di `VAPI_SECRET`
3. Prendi la **Private API Key** di Vapi (Dashboard → API Keys) e dal Terminale, dentro la cartella del progetto:

   ```bash
   curl -X POST https://api.vapi.ai/assistant \
     -H "Authorization: Bearer LA-TUA-PRIVATE-KEY" \
     -H "Content-Type: application/json" \
     -d @vapi/assistente.json
   ```

   L'assistente "VORA - Osteria Lume" compare nella dashboard di Vapi.
4. **Prima prova senza numero**: nella dashboard apri l'assistente e usa il pulsante per parlarci dal browser. Prenota un tavolo e guarda il pannello VORA: la chiamata e la prenotazione arrivano da sole.

## 4. Il numero di telefono

- **Per i test**: Vapi → Phone Numbers → crea un numero gratuito (di solito statunitense) e assegnagli l'assistente. Chiamarlo dall'Italia ha il costo di una chiamata internazionale.
- **Per un ristorante vero**: serve un numero italiano, che si compra su Twilio (servono i documenti dell'attività per le regole italiane sui numeri) e poi si importa in Vapi → Phone Numbers → Import. In alternativa il ristorante attiva sul suo numero fisso un **inoltro di chiamata** verso il numero Vapi (per esempio solo quando non risponde nessuno).

## 5. Collegare il pannello

Compila `js/config.js`:

```js
const VORA_CONFIG = {
  supabaseUrl: 'https://<ID-PROGETTO>.supabase.co',
  supabaseAnonKey: '...',            // Project Settings → API → anon public
  numeroTelefono: '+39 ...',         // solo da mostrare nella sidebar
};
```

Apri `index.html`, fai login con l'utente dello staff e il gioco è fatto.

---

## Costi indicativi
Vapi si paga al minuto (piattaforma + trascrizione + voce + modello AI): conta qualche decina di centesimi per una chiamata di prenotazione da 1–2 minuti. Controlla i prezzi aggiornati sul sito di Vapi. Supabase per questo uso resta nel piano gratuito.

## Privacy
- La registrazione audio è **disattivata** (`artifactPlan.recordingEnabled: false`). Vengono salvati solo trascrizione e riassunto.
- Il ristorante deve avere un'informativa privacy che citi l'assistente telefonico e il trattamento di nome e numero dei clienti.

## Da sapere
- Gli **SMS** sono ancora simulati (salvati nella scheda "Comunicazioni" ma non inviati). Il prossimo passo è collegare Twilio SMS alla stessa Edge Function.
- Tavoli, orari e giorni di chiusura sono scritti sia in `js/data.js` (pannello) sia in cima a `supabase/functions/vora-ai/index.ts` (AI): se li cambi, cambiali in tutti e due e rifai il Deploy della funzione.
- Le informazioni che l'AI dice al telefono (orari, piatti senza glutine…) sono nel prompt di `vapi/assistente.json`.
