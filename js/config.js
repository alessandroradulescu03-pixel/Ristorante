// =========================================================
// VORA · collegamento alla linea telefonica vera
//
// Lascia vuoti supabaseUrl e supabaseAnonKey per la modalità DEMO
// (dati finti salvati solo nel browser, chiamate simulate).
//
// Compilali per la modalità LIVE: il pannello legge le prenotazioni
// e le chiamate vere fatte all'AI (Vapi) e chiede il login dello staff.
// La anon key è pubblica per natura: i dati sono protetti dal login (RLS).
// =========================================================
const VORA_CONFIG = {
  supabaseUrl: '',        // es. 'https://abcdefgh.supabase.co'
  supabaseAnonKey: '',    // Supabase → Project Settings → API → anon public
  numeroTelefono: '',     // es. '+39 035 123 4567' (mostrato nella sidebar)
};
