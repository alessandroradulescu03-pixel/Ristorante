// =========================================================
// VORA · Edge Function che collega l'AI telefonica (Vapi) al database.
//
// Riceve da Vapi:
//  - tool-calls          → verifica_disponibilita / crea_prenotazione
//  - status-update       → segna la chiamata "in corso" (il pannello la vede in diretta)
//  - end-of-call-report  → salva trascrizione, durata e riassunto
//
// Variabili d'ambiente (Supabase → Edge Functions → Secrets):
//  - VAPI_SECRET  stesso valore messo come "secret" del server nell'assistente Vapi
//  (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY ci sono già in automatico)
// =========================================================
import { createClient } from "npm:@supabase/supabase-js@2";

// ---- Configurazione locale: tienila uguale a js/data.js ----
const LOCALE = { nome: "Osteria Lume", giorniChiusi: [1] }; // 1 = lunedì
const DURATA_MIN = 120;
const ORARI = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"];
const TAVOLI = [
  { id: "T1", zona: "sala", posti: 2 }, { id: "T2", zona: "sala", posti: 2 },
  { id: "T3", zona: "sala", posti: 4 }, { id: "T4", zona: "sala", posti: 4 },
  { id: "T5", zona: "sala", posti: 4 }, { id: "T6", zona: "sala", posti: 4 },
  { id: "T7", zona: "sala", posti: 2 }, { id: "T8", zona: "sala", posti: 2 },
  { id: "E1", zona: "dehors", posti: 2 }, { id: "E2", zona: "dehors", posti: 2 },
  { id: "E3", zona: "dehors", posti: 4 }, { id: "E4", zona: "dehors", posti: 4 },
  { id: "E5", zona: "dehors", posti: 2 },
];
const UNIONI: [string, string][] = [["T3", "T4"], ["T5", "T6"], ["E3", "E4"]];

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const SEGRETO = Deno.env.get("VAPI_SECRET") ?? "";

type Riga = { tavoli: string[]; ora: string; data: string; stato: string };

// ---------- utilità ----------
const minuti = (h: string) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
const tav = (id: string) => TAVOLI.find((t) => t.id === id)!;
const postiDi = (ids: string[]) => ids.reduce((n, id) => n + tav(id).posti, 0);
const nomeZona = (z: string) => ({ sala: "sala interna", dehors: "fuori", any: "indifferente" } as Record<string, string>)[z] ?? z;
const dataBella = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Rome" });
const oggiRoma = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" }); // YYYY-MM-DD

// Testi pronti da dire al telefono (la voce legge male "19:30" e le date in cifre)
const NUMERI = ["mezzanotte", "l'una", "le due", "le tre", "le quattro", "le cinque", "le sei", "le sette", "le otto", "le nove", "le dieci", "le undici", "mezzogiorno"];
function oraParlata(h: string) {
  const [a, b] = h.split(":").map(Number);
  const base = NUMERI[a % 12 === 0 && a !== 12 ? 0 : a > 12 ? a - 12 : a];
  const min = b === 0 ? "" : b === 30 ? " e mezza" : b === 15 ? " e un quarto" : b === 45 ? " e tre quarti" : ` e ${b}`;
  const parte = a >= 18 ? " di sera" : a >= 12 && a < 15 ? "" : a < 12 ? " del mattino" : " del pomeriggio";
  return `al${base.startsWith("le ") ? "le " + base.slice(3) : base === "l'una" ? "l'una" : " " + base}${min}${parte}`.replace("al mezzogiorno", "a mezzogiorno").replace("al mezzanotte", "a mezzanotte");
}
function giornoParlato(iso: string) {
  const oggi = oggiRoma();
  const domani = new Date(Date.parse(oggi + "T12:00:00Z") + 86400000).toISOString().slice(0, 10);
  if (iso === oggi) return "stasera";
  if (iso === domani) return "domani sera";
  return dataBella(iso);
}
const quandoParlato = (iso: string, ora: string) => `${giornoParlato(iso)} ${oraParlata(ora)}`;

function normalizzaOra(o: string) {
  const m = String(o ?? "").match(/(\d{1,2})[:.,h ]?(\d{2})?/);
  if (!m) return null;
  const v = `${m[1].padStart(2, "0")}:${m[2] ?? "00"}`;
  return ORARI.includes(v) ? v : null;
}
const zonaValida = (z: string) => {
  const v = String(z ?? "").toLowerCase();
  if (v === "sala" || v.includes("dentro") || v.includes("intern")) return "sala";
  if (["fuori", "dehors", "esterno", "aperto", "all'aperto"].some((k) => v.includes(k))) return "dehors"; // nome tecnico interno
  return "any";
};

// ---------- disponibilità (stessa logica del pannello) ----------
async function righeDelGiorno(data: string): Promise<Riga[]> {
  const { data: rows, error } = await db.from("prenotazioni").select("tavoli,ora,data,stato").eq("data", data).neq("stato", "annullata");
  if (error) throw error;
  return rows as Riga[];
}

function occupati(righe: Riga[], ora: string) {
  const set = new Set<string>();
  righe.forEach((r) => { if (Math.abs(minuti(r.ora) - minuti(ora)) < DURATA_MIN) r.tavoli.forEach((t) => set.add(t)); });
  return set;
}

function cercaInZone(occ: Set<string>, persone: number, zone: string[]) {
  const liberi = TAVOLI.filter((t) => zone.includes(t.zona) && !occ.has(t.id));
  const libero = (id: string) => liberi.some((t) => t.id === id);
  const singolo = liberi.filter((t) => t.posti >= persone).sort((a, b) => a.posti - b.posti)[0];
  if (singolo) return { tipo: "singolo", tavoli: [singolo.id] };
  const coppia = UNIONI.filter(([a, b]) => libero(a) && libero(b) && postiDi([a, b]) >= persone).sort((x, y) => postiDi(x) - postiDi(y))[0];
  if (coppia) return { tipo: "unione", tavoli: [...coppia] };
  return { tipo: "nessuno", tavoli: [] as string[] };
}

function trova(righe: Riga[], persone: number, ora: string, zona: string) {
  const occ = occupati(righe, ora);
  const r = cercaInZone(occ, persone, zona === "any" ? ["sala", "dehors"] : [zona]);
  if (r.tipo === "nessuno" && zona !== "any") {
    const alt = cercaInZone(occ, persone, ["sala", "dehors"]);
    if (alt.tipo !== "nessuno") return { ...alt, zonaCambiata: true };
  }
  return { ...r, zonaCambiata: false };
}

async function valuta(a: Record<string, unknown>) {
  const persone = Math.max(1, parseInt(String(a.persone), 10) || 0);
  const data = String(a.data ?? "");
  const ora = normalizzaOra(String(a.ora ?? ""));
  const zona = zonaValida(String(a.zona ?? "any"));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return { errore: "DATA NON VALIDA: chiedi di nuovo il giorno e passalo come AAAA-MM-GG." };
  if (data < oggiRoma()) return { errore: "DATA PASSATA: il giorno indicato è già passato, chiedi un'altra data." };
  if (!ora) return { errore: `ORARIO NON PRENOTABILE: a cena si prenota dalle sette alle dieci e mezza di sera, ogni mezz'ora. Proponi l'orario più vicino a quello chiesto.` };
  const giorno = new Date(data + "T12:00:00Z").getUTCDay();
  if (LOCALE.giorniChiusi.includes(giorno)) return { errore: `CHIUSO: ${dataBella(data)} il locale è chiuso. Proponi un altro giorno.` };

  const righe = await righeDelGiorno(data);
  const r = trova(righe, persone, ora, zona);
  let alternativa: string | null = null;
  if (r.tipo === "nessuno") {
    alternativa = ORARI.filter((o) => o !== ora)
      .sort((x, y) => Math.abs(minuti(x) - minuti(ora)) - Math.abs(minuti(y) - minuti(ora)))
      .find((o) => trova(righe, persone, o, zona).tipo !== "nessuno") ?? null;
  }
  const { data: imp } = await db.from("impostazioni").select("auto_conferma").eq("id", 1).maybeSingle();
  return { persone, data, ora, zona, ...r, alternativa, autoConferma: imp?.auto_conferma ?? true };
}

// ---------- strumenti chiamati dall'AI ----------
async function verificaDisponibilita(a: Record<string, unknown>) {
  const v = await valuta(a);
  if ("errore" in v) return v.errore as string;
  const quando = quandoParlato(v.data, v.ora);
  const zonaTxt = v.zonaCambiata ? ` Nella zona richiesta è tutto occupato: il posto c'è in ${nomeZona(tav(v.tavoli[0]).zona)}, chiedi se va bene.` : "";
  const dopo = " Ora chiedi nome e cognome, allergie o richieste particolari, poi fai il riepilogo.";
  if (v.tipo === "singolo") {
    return `DISPONIBILE per ${v.persone} persone ${quando}.${zonaTxt} ` +
      (v.autoConferma ? "Se il cliente conferma, la prenotazione viene confermata subito con SMS." : "La prenotazione verrà confermata dallo staff con un SMS entro pochi minuti.") + dopo;
  }
  if (v.tipo === "unione") {
    return `DISPONIBILE UNENDO DUE TAVOLI per ${v.persone} persone ${quando}.${zonaTxt} Spiega che serve unire due tavoli: la richiesta viene registrata e lo staff la conferma con un SMS entro pochi minuti.`;
  }
  return `NON DISPONIBILE per ${v.persone} persone ${quando}. ` +
    (v.alternativa ? `Proponi ${oraParlata(v.alternativa)} dello stesso giorno.` : "Nessun altro orario libero quel giorno: proponi un altro giorno oppure di lasciare la richiesta allo staff.");
}

async function creaPrenotazione(a: Record<string, unknown>, call: Record<string, any>) {
  const v = await valuta(a);
  if ("errore" in v) return v.errore as string;
  const nome = String(a.nome ?? "").trim() || "Cliente";
  const tel = String(a.telefono ?? "").trim() || call?.customer?.number || "Sconosciuto";
  const note = String(a.note ?? "").trim();
  const confermata = v.tipo === "singolo" && v.autoConferma;
  const quando = new Date().toISOString();
  const sms = confermata
    ? [{ quando, tipo: "conferma", simulato: true, testo: `Ciao ${nome}, confermiamo la tua prenotazione da ${LOCALE.nome} per ${v.persone} persone, ${dataBella(v.data)} alle ${v.ora} (tavolo ${v.tavoli.join(" + ")}). A presto!` }]
    : [];

  const { error } = await db.from("prenotazioni").insert({
    nome, tel, persone: v.persone, data: v.data, ora: v.ora, zona: v.zona, note,
    stato: confermata ? "confermata" : "in_attesa",
    tavoli: v.tavoli, tipo: v.tipo, zona_cambiata: v.zonaCambiata, alternativa: v.alternativa,
    sms, vapi_call_id: call?.id ?? null,
  });
  if (error) { console.error(error); return "ERRORE TECNICO: scusati e di' che lo staff richiamerà il cliente per confermare."; }

  if (confermata) return `PRENOTAZIONE CONFERMATA a nome ${nome} per ${v.persone} persone, ${quandoParlato(v.data, v.ora)}${v.zona === "dehors" ? " fuori" : ""}. Il cliente riceverà un SMS di conferma. Saluta cordialmente.`;
  if (v.tipo === "nessuno") return "RICHIESTA REGISTRATA IN LISTA D'ATTESA: lo staff ricontatterà il cliente via SMS se si libera un posto. Saluta cordialmente.";
  return "RICHIESTA REGISTRATA: lo staff la conferma con un SMS entro pochi minuti. Saluta cordialmente.";
}

// ---------- annullamento ----------
// Se il numero da cui chiama è quello della prenotazione → annulla subito.
// Se corrisponde solo il nome → NON annulla (potrebbe essere uno scherzo): segna la richiesta e la lascia allo staff.
const normalizza = (t: string) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z\s]/g, " ").split(/\s+/).filter((x) => x.length > 1);
const soloCifre = (t: string) => String(t ?? "").replace(/\D/g, "").slice(-9);
function distanza(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Nomi capiti male al telefono ("Raduressco" / "Radulesco"): basta che una parola del nome sia simile
function nomeSimile(detto: string, salvato: string) {
  const a = normalizza(detto), b = normalizza(salvato);
  return a.some((x) => b.some((y) => x === y || (x.length >= 4 && y.length >= 4 && distanza(x, y) <= Math.max(1, Math.floor(Math.min(x.length, y.length) / 4)))));
}

async function annullaPrenotazione(a: Record<string, unknown>, call: Record<string, any>) {
  const data = String(a.data ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return "DATA NON VALIDA: chiedi di nuovo il giorno della prenotazione.";
  const ora = normalizzaOra(String(a.ora ?? ""));
  const nome = String(a.nome ?? "").trim();
  const chiamante = soloCifre(call?.customer?.number ?? "");

  const { data: righe, error } = await db.from("prenotazioni").select("*").eq("data", data).neq("stato", "annullata");
  if (error) throw error;
  let candidati = (righe ?? []).filter((r: any) => (chiamante && soloCifre(r.tel) === chiamante) || (nome && nomeSimile(nome, r.nome)));
  if (ora && candidati.length > 1) candidati = candidati.filter((r: any) => r.ora === ora);

  if (!candidati.length) return `NESSUNA PRENOTAZIONE TROVATA ${giornoParlato(data)} a nome ${nome || "indicato"}. Chiedi gentilmente di ricontrollare giorno e nome; se il cliente insiste, di' che lo staff verifica e lo richiama.`;
  if (candidati.length > 1) return `PIÙ PRENOTAZIONI TROVATE ${giornoParlato(data)}: chiedi l'orario esatto e il numero di persone, poi richiama lo strumento con l'orario.`;

  const r: any = candidati[0];
  // Prova dal browser di Vapi (Talk): nessun numero né nella chiamata né nella prenotazione → si annulla come se fosse lo stesso cliente
  const provaWeb = !chiamante && !soloCifre(r.tel);
  const stessoNumero = provaWeb || (chiamante && soloCifre(r.tel) === chiamante);
  const quando = new Date().toISOString();
  if (stessoNumero) {
    const sms = [...(r.sms ?? []), { quando, tipo: "annullo", simulato: true, testo: `Ciao ${r.nome}, la tua prenotazione da ${LOCALE.nome} per ${r.persone} persone, ${dataBella(r.data)} alle ${r.ora}, è stata annullata. Grazie per averci avvisato!` }];
    const note = [r.note, "Annullata dal cliente al telefono"].filter(Boolean).join(" · ");
    const { error: e2 } = await db.from("prenotazioni").update({ stato: "annullata", tavoli_prima: r.tavoli, tavoli: [], sms, note }).eq("id", r.id);
    if (e2) throw e2;
    return `PRENOTAZIONE ANNULLATA: ${r.nome}, ${r.persone} persone, ${quandoParlato(r.data, r.ora)}. Il cliente riceverà un SMS. Ringrazia per aver avvisato e saluta.`;
  }
  // Numero diverso: non annulliamo da soli
  const note = [r.note, `DA VERIFICARE: richiesta di annullamento da un altro numero (${call?.customer?.number ?? "sconosciuto"})`].filter(Boolean).join(" · ");
  const { error: e3 } = await db.from("prenotazioni").update({ note }).eq("id", r.id);
  if (e3) throw e3;
  return `RICHIESTA DI ANNULLAMENTO REGISTRATA: il cliente chiama da un numero diverso da quello della prenotazione, quindi per sicurezza lo staff verifica e conferma l'annullamento con un SMS al numero della prenotazione. Spiegalo con gentilezza, senza dire il numero salvato, ringrazia e saluta.`;
}

// ---------- eventi della chiamata ----------
async function chiamataInCorso(call: Record<string, any>) {
  if (!call?.id) return;
  await db.from("chiamate").upsert({
    vapi_call_id: call.id, numero: call.customer?.number ?? "Sconosciuto",
    quando: call.startedAt ?? call.createdAt ?? new Date().toISOString(), in_corso: true,
  }, { onConflict: "vapi_call_id" });
}

async function fineChiamata(msg: Record<string, any>) {
  const call = msg.call ?? {};
  if (!call.id) return;
  const lista: any[] = msg.artifact?.messages ?? msg.messages ?? [];
  const righe = lista
    .filter((m) => ["assistant", "bot", "user"].includes(m.role) && (m.message ?? m.content))
    .map((m) => [m.role === "user" ? "cliente" : "ai", String(m.message ?? m.content)]);
  const inizio = msg.startedAt ?? call.startedAt;
  const fine = msg.endedAt ?? call.endedAt;
  const durata = Math.round(msg.durationSeconds ?? (inizio && fine ? (Date.parse(fine) - Date.parse(inizio)) / 1000 : 0));
  const riassunto = msg.analysis?.summary ?? msg.summary ?? null;

  const { data: pren } = await db.from("prenotazioni").select("id").eq("vapi_call_id", call.id).order("creata", { ascending: false }).limit(1).maybeSingle();
  const { data: ch, error } = await db.from("chiamate").upsert({
    vapi_call_id: call.id,
    numero: call.customer?.number ?? "Sconosciuto",
    quando: inizio ?? new Date().toISOString(),
    durata, in_corso: false, righe,
    pren_id: pren?.id ?? null,
    domande: pren ? [] : (riassunto ? [riassunto] : []),
    riassunto,
    registrazione: msg.recordingUrl ?? msg.artifact?.recordingUrl ?? null,
  }, { onConflict: "vapi_call_id" }).select("id").single();
  if (error) { console.error(error); return; }
  if (pren && ch) await db.from("prenotazioni").update({ chiamata_id: ch.id }).eq("id", pren.id);
}

// ---------- server ----------
Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("VORA AI attiva", { status: 200 });

  if (SEGRETO) {
    const h = req.headers.get("x-vapi-secret") ?? (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
    if (h !== SEGRETO) return new Response("Non autorizzato", { status: 401 });
  }

  let body: any;
  try { body = await req.json(); } catch { return new Response("JSON non valido", { status: 400 }); }
  const msg = body?.message ?? {};

  try {
    if (msg.type === "tool-calls") {
      const lista: any[] = msg.toolCallList ?? msg.toolWithToolCallList?.map((t: any) => t.toolCall) ?? [];
      const results = [];
      for (const tc of lista) {
        const nome = tc.function?.name ?? tc.name;
        let args = tc.function?.arguments ?? tc.arguments ?? {};
        if (typeof args === "string") { try { args = JSON.parse(args); } catch { args = {}; } }
        let result = "Strumento sconosciuto.";
        if (nome === "verifica_disponibilita") result = await verificaDisponibilita(args);
        if (nome === "crea_prenotazione") result = await creaPrenotazione(args, msg.call);
        if (nome === "annulla_prenotazione") result = await annullaPrenotazione(args, msg.call);
        results.push({ toolCallId: tc.id, result });
      }
      return Response.json({ results });
    }
    if (msg.type === "status-update" && msg.status === "in-progress") await chiamataInCorso(msg.call);
    if (msg.type === "end-of-call-report") await fineChiamata(msg);
  } catch (e) {
    console.error(e);
    if (msg.type === "tool-calls") {
      const lista: any[] = msg.toolCallList ?? [];
      return Response.json({ results: lista.map((tc) => ({ toolCallId: tc.id, result: "ERRORE TECNICO: scusati e di' che lo staff richiamerà il cliente." })) });
    }
  }
  return Response.json({ ok: true });
});
