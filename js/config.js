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
  supabaseUrl: 'https://dthqhledipnxqjpdorrs.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0aHFobGVkaXBueHFqcGRvcnJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNzcyMTUsImV4cCI6MjExMjY1MzIxNX0.K2yOrKHU24vmXdGFf-S2yvi1MnDik-SEFmdvCh9-RZc',
  numeroTelefono: '',     // es. '+39 035 123 4567' (mostrato nella sidebar)
};
