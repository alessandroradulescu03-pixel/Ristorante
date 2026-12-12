(() => {
  const KEY = 'osteria-lume-demo-v1';
  const KEY_TEMA = 'vora-tema';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pocoMoto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const attendi = ms => new Promise(r => setTimeout(r, pocoMoto() ? 0 : ms));

  // ---------- Icone (Lucide, SVG inline) ----------
  const P = {
    'map': '<path d="M14.1 5.55a2 2 0 0 0 1.8 0l3.65-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.56 2.27a2 2 0 0 1-1.78 0l-4.22-2.1a2 2 0 0 0-1.78 0l-3.66 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9l4.56-2.27a2 2 0 0 1 1.78 0z"/><path d="M15 5.76v15M9 3.24v15"/>',
    'calendar-check': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'phone-incoming': '<path d="M16 2v6h6M22 2l-6 6"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    'baby': '<path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    'cake': '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/>',
    'note': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    'pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    'table': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'plus': '<path d="M5 12h14M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>',
    'maximize': '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'sparkles': '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'inbox': '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    'phone-off': '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.4 19.4 0 0 1-3.33-2.67m-2.67-3.34a19.8 19.8 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91"/><path d="M22 2 2 22"/>',
  };
  const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  const iconizza = (root = document) => root.querySelectorAll('i[data-icon]').forEach(i => {
    const span = document.createElement('span');
    span.className = 'ico-wrap ' + (i.className || '');
    span.innerHTML = ico(i.dataset.icon);
    i.replaceWith(span);
  });

  // ---------- Date & orari ----------
  const isoLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const oggi = () => isoLocal(new Date());
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00'); d.setDate(d.getDate() + n); return isoLocal(d); };
  const minuti = h => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
  const dataBella = iso => new Date(iso + 'T12:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  const dataCorta = iso => new Date(iso + 'T12:00').toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
  const oraDa = ts => new Date(ts).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  const durata = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, ch => { const r = crypto.getRandomValues(new Uint8Array(1))[0] & 15; return (ch === 'x' ? r : (r & 3) | 8).toString(16); });

  const tav = id => TAVOLI.find(t => t.id === id);
  const postiDi = ids => ids.reduce((n, id) => n + tav(id).posti, 0);
  const nomeZona = z => ({ sala: 'Sala interna', dehors: 'All\'aperto', any: 'Indifferente' }[z]);
  const cognome = n => n.trim().split(/\s+/).slice(-1)[0];
  const iniziali = n => n.trim().split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();

  // ---------- Stato ----------
  let S = null;
  let filtro = 'tutte';
  let chiamataAperta = null;
  let tavoloSel = null;
  let zoom = 1;
  let chiamataNuova = null;
  let vistaDettaglioMobile = false;

  function carica() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {}
    return null;
  }
  function salva() { if (LIVE) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- Modalità live: Supabase + AI telefonica ----------
  const CFG = typeof VORA_CONFIG !== 'undefined' ? VORA_CONFIG : {};
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  let sb = null;

  const daRigaP = r => ({
    id: r.id, nome: r.nome, tel: r.tel, persone: r.persone, data: r.data, ora: r.ora, zona: r.zona || 'any',
    note: r.note || '', stato: r.stato, tavoli: r.tavoli || [], tavoliPrima: r.tavoli_prima || [], tipo: r.tipo || '',
    zonaCambiata: !!r.zona_cambiata, alternativa: r.alternativa, sms: r.sms || [], chiamataId: r.chiamata_id,
    creata: Date.parse(r.creata) || Date.now(),
  });
  const aRigaP = p => ({
    id: p.id, nome: p.nome, tel: p.tel, persone: p.persone, data: p.data, ora: p.ora, zona: p.zona, note: p.note || '',
    stato: p.stato, tavoli: p.tavoli, tavoli_prima: p.tavoliPrima || [], tipo: p.tipo || '', zona_cambiata: !!p.zonaCambiata,
    alternativa: p.alternativa || null, sms: p.sms, chiamata_id: p.chiamataId || null, creata: new Date(p.creata).toISOString(),
  });
  const daRigaC = r => ({
    id: r.id, quando: Date.parse(r.quando) || Date.now(), numero: r.numero, durata: r.durata || 0, prenId: r.pren_id,
    righe: r.righe || [], domande: r.domande || [], inCorso: !!r.in_corso, riassunto: r.riassunto, registrazione: r.registrazione,
  });
  const aRigaC = c => ({
    id: c.id, quando: new Date(c.quando).toISOString(), numero: c.numero, durata: c.durata, pren_id: c.prenId || null,
    righe: c.righe, domande: c.domande || [], in_corso: false,
  });

  function erroreLive(e) {
    console.error(e);
    toast({ tipo: 'errore', titolo: 'Errore di collegamento', testo: (e && e.message) || 'Controlla la connessione e riprova.' });
  }
  function salvaPren(p) {
    if (!LIVE) return salva();
    sb.from('prenotazioni').upsert(aRigaP(p)).then(({ error }) => error && erroreLive(error));
  }
  async function salvaNuova(p, c) {
    if (!LIVE) return salva();
    const r1 = await sb.from('prenotazioni').insert(aRigaP(p));
    if (r1.error) return erroreLive(r1.error);
    const r2 = await sb.from('chiamate').insert(aRigaC(c));
    if (r2.error) erroreLive(r2.error);
  }

  const caricaScript = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });

  async function caricaLive() {
    const [p, c, i] = await Promise.all([
      sb.from('prenotazioni').select('*').order('creata'),
      sb.from('chiamate').select('*').order('quando', { ascending: false }).limit(300),
      sb.from('impostazioni').select('*').eq('id', 1).maybeSingle(),
    ]);
    if (p.error || c.error) throw (p.error || c.error);
    S = { prenotazioni: p.data.map(daRigaP), chiamate: c.data.map(daRigaC), autoConferma: i.data ? i.data.auto_conferma : true };
  }

  function applica(lista, ev, conv) {
    const id = (ev.new && ev.new.id) || (ev.old && ev.old.id);
    const i = lista.findIndex(x => x.id === id);
    if (ev.eventType === 'DELETE') { if (i >= 0) lista.splice(i, 1); return; }
    const v = conv(ev.new);
    if (i >= 0) lista[i] = v; else lista.push(v);
  }

  function aggiornaStatoAI() { if (LIVE && S) statoAI(S.chiamate.some(c => c.inCorso) ? 'chiamata' : 'online'); }

  function ascoltaLive() {
    sb.channel('vora-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'prenotazioni' }, ev => {
        const nuova = ev.eventType === 'INSERT' && !S.prenotazioni.some(x => x.id === ev.new.id);
        applica(S.prenotazioni, ev, daRigaP);
        if (nuova && ev.new.stato === 'in_attesa') toast({ tipo: 'attesa', titolo: 'Conferma richiesta', testo: `La prenotazione di ${ev.new.nome} richiede il tuo intervento.` });
        if (nuova && ev.new.stato === 'confermata') toast({ tipo: 'ok', titolo: 'Prenotazione confermata dall\'AI', testo: `${ev.new.nome} · ${ev.new.persone} persone alle ${ev.new.ora}.` });
        renderTutto();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chiamate' }, ev => {
        const prima = ev.new ? S.chiamate.find(x => x.id === ev.new.id) : null;
        const eraInCorso = prima ? prima.inCorso : null;
        applica(S.chiamate, ev, daRigaC);
        S.chiamate.sort((a, b) => b.quando - a.quando);
        if (ev.new) {
          const c = daRigaC(ev.new);
          if (c.inCorso && !prima) toast({ tipo: 'chiamata', titolo: 'Chiamata in arrivo', testo: `L'AI sta rispondendo a ${c.numero}.` });
          if (!c.inCorso && (!prima || eraInCorso)) {
            chiamataNuova = c.id;
            toast({ tipo: 'chiamata', titolo: 'Nuova chiamata', testo: 'L\'AI ha terminato una conversazione.' });
            setTimeout(() => { if (chiamataNuova === c.id) { chiamataNuova = null; renderChiamate(); } }, 6000);
          }
        }
        aggiornaStatoAI();
        renderTutto();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'impostazioni' }, ev => {
        if (ev.new) { S.autoConferma = !!ev.new.auto_conferma; renderTutto(); }
      })
      .subscribe();
  }

  async function entraLive() {
    $('#login').hidden = true;
    try { await caricaLive(); } catch (e) { erroreLive(e); return; }
    ascoltaLive();
    aggiornaStatoAI();
    renderTutto();
  }

  async function avviaLive() {
    document.documentElement.classList.add('live');
    if (CFG.numeroTelefono) { $('#numeroLinea').textContent = CFG.numeroTelefono; $('#numeroLinea').hidden = false; }
    $('#footMeta').textContent = 'Linea telefonica collegata · dati salvati su Supabase';
    $('#btnEsci').hidden = false;
    try { await caricaScript(SUPABASE_JS); } catch (e) { erroreLive({ message: 'Impossibile caricare Supabase: controlla la connessione.' }); return; }
    sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
    const { data } = await sb.auth.getSession();
    if (data && data.session) return entraLive();
    $('#login').hidden = false;
    setTimeout(() => $('#loginEmail').focus(), 50);
  }

  // ---------- Logica tavoli (invariata) ----------
  const sovrapposte = (a, b) => a.data === b.data && Math.abs(minuti(a.ora) - minuti(b.ora)) < DURATA_MIN;

  function occupati(data, ora, escludiId) {
    const set = new Set();
    S.prenotazioni.forEach(p => {
      if (p.id === escludiId || p.stato === 'annullata') return;
      if (sovrapposte(p, { data, ora })) p.tavoli.forEach(t => set.add(t));
    });
    return set;
  }

  function cercaInZone(p, zone) {
    const occ = occupati(p.data, p.ora, p.id);
    const liberi = TAVOLI.filter(t => zone.includes(t.zona) && !occ.has(t.id));
    const libero = id => liberi.some(t => t.id === id);

    // 1) un tavolo singolo che basta, il più piccolo possibile
    const singolo = liberi.filter(t => t.posti >= p.persone).sort((a, b) => a.posti - b.posti)[0];
    if (singolo) return { tipo: 'singolo', tavoli: [singolo.id] };

    // 2) una coppia di tavoli unibili, entrambi liberi
    const coppia = UNIONI
      .filter(([a, b]) => libero(a) && libero(b) && postiDi([a, b]) >= p.persone)
      .sort((x, y) => postiDi(x) - postiDi(y))[0];
    if (coppia) return { tipo: 'unione', tavoli: [...coppia] };

    return { tipo: 'nessuno', tavoli: [] };
  }

  function trovaTavoli(p) {
    const zone = p.zona === 'any' ? ['sala', 'dehors'] : [p.zona];
    const r = cercaInZone(p, zone);
    if (r.tipo === 'nessuno' && p.zona !== 'any') {
      const alt = cercaInZone(p, ['sala', 'dehors']);
      if (alt.tipo !== 'nessuno') return { ...alt, zonaCambiata: true };
    }
    return r;
  }

  function cercaAlternativa(p) {
    const base = minuti(p.ora);
    const candidati = ORARI.filter(o => o !== p.ora).sort((a, b) => Math.abs(minuti(a) - base) - Math.abs(minuti(b) - base));
    for (const ora of candidati) {
      const r = trovaTavoli({ ...p, ora, id: '__prova' });
      if (r.tipo !== 'nessuno') return ora;
    }
    return null;
  }

  // ---------- SMS ----------
  const smsConferma = p =>
    `Ciao ${p.nome}, confermiamo la tua prenotazione da ${LOCALE.nome} per ${p.persone} persone, ${dataBella(p.data)} alle ${p.ora} (tavolo ${p.tavoli.join(' + ')}). A presto!`;
  const smsAnnullo = p =>
    `Ciao ${p.nome}, ci dispiace ma ${dataBella(p.data)} alle ${p.ora} siamo al completo e non abbiamo posti per ${p.persone} persone. Speriamo di vederti presto! — ${LOCALE.nome}`;
  const tipoSms = s => s.tipo || (/ci dispiace/i.test(s.testo) ? 'annullo' : 'conferma');

  // ---------- Trascrizione (cosa direbbe l'AI) ----------
  function trascrizione(p, r) {
    const dove = p.zona === 'dehors' ? ', se possibile fuori' : p.zona === 'sala' ? ', dentro in sala' : '';
    const righe = [
      ['ai', `Buonasera, ${LOCALE.nome}, sono l'assistente virtuale. Come posso aiutarla?`],
      ['cliente', `Buonasera, vorrei prenotare un tavolo per ${p.persone} persone ${dataBella(p.data)} alle ${p.ora}${dove}.`],
      ['ai', 'Certo, controllo subito. A che nome lascio la prenotazione?'],
      ['cliente', `${p.nome}.`],
      ['ai', `Perfetto. Le mando la conferma via SMS al ${p.tel}, va bene?`],
      ['cliente', p.note ? `Sì. Ah, una cosa: ${p.note}.` : 'Sì, va bene.'],
    ];
    if (p.note) righe.push(['ai', 'Annotato, lo segnalo in cucina e in sala.']);

    const zonaTxt = r.zonaCambiata ? ` Nella zona che preferiva era tutto occupato, quindi le propongo ${nomeZona(tav(r.tavoli[0]).zona).toLowerCase()}.` : '';

    if (r.tipo === 'singolo' && S.autoConferma) {
      righe.push(['ai', `Fatto!${zonaTxt} Ho prenotato per ${p.persone} persone, ${dataBella(p.data)} alle ${p.ora}. Riceverà a breve l'SMS di conferma. Buona serata!`]);
      righe.push(['cliente', 'Grazie mille, arrivederci.']);
    } else if (r.tipo === 'singolo') {
      righe.push(['ai', `Il posto c'è.${zonaTxt} Registro la richiesta e il personale le invia la conferma via SMS entro pochi minuti.`]);
      righe.push(['cliente', 'Perfetto, grazie.']);
    } else if (r.tipo === 'unione') {
      righe.push(['ai', `Per ${p.persone} persone non abbiamo un tavolo unico, ma possiamo unire due tavoli vicini.${zonaTxt} Inserisco la richiesta: il personale verifica e le conferma con un SMS entro pochi minuti. Le va bene?`]);
      righe.push(['cliente', 'Sì, perfetto, aspetto il messaggio.']);
      righe.push(['ai', 'Benissimo, grazie e a presto!']);
    } else {
      const alt = p.alternativa;
      righe.push(['ai', `Mi dispiace, a quell'ora non risultano posti per ${p.persone} persone.` +
        (alt ? ` Avrei disponibilità alle ${alt}. Intanto lascio la sua richiesta allo staff, che la ricontatterà via SMS.` : ' Lascio comunque la richiesta allo staff: se si libera qualcosa la avvisiamo via SMS.')]);
      righe.push(['cliente', 'Va bene, grazie lo stesso.']);
    }
    return righe;
  }

  function esitoCall(c, p) {
    return c && c.inCorso ? { txt: 'In corso', cls: 'live', icon: 'phone' } : esitoChiamata(p);
  }

  function esitoChiamata(p) {
    if (!p) return { txt: 'Informazioni', cls: 'info', icon: 'info' };
    if (p.stato === 'annullata') return { txt: 'Rifiutata', cls: 'no', icon: 'phone-off' };
    if (p.stato === 'confermata') return { txt: 'Prenotato', cls: 'ok', icon: 'check' };
    return { txt: 'Da confermare', cls: 'wait', icon: 'clock' };
  }

  // ---------- Creazione prenotazione da chiamata ----------
  function creaDaChiamata(dati, quando = Date.now()) {
    const p = { id: uid('P'), ...dati, stato: 'in_attesa', tavoli: [], tipo: '', sms: [], creata: quando };
    const r = trovaTavoli(p);
    p.tipo = r.tipo;
    p.tavoli = r.tavoli;
    p.zonaCambiata = !!r.zonaCambiata;
    if (r.tipo === 'nessuno') p.alternativa = cercaAlternativa(p);
    if (r.tipo === 'singolo' && S.autoConferma) {
      p.stato = 'confermata';
      p.sms.push({ quando, testo: smsConferma(p), tipo: 'conferma' });
    }
    const righe = trascrizione(p, r);
    const c = {
      id: uid('C'), quando, numero: p.tel, durata: 35 + righe.length * 9,
      prenId: p.id, righe,
    };
    p.chiamataId = c.id;
    S.prenotazioni.push(p);
    S.chiamate.unshift(c);
    return { p, c };
  }

  // ---------- Azioni staff ----------
  function conferma(id) {
    const p = S.prenotazioni.find(x => x.id === id);
    if (!p) return;
    // ricontrollo: nel frattempo i tavoli potrebbero essere stati presi
    const occ = occupati(p.data, p.ora, p.id);
    if (!p.tavoli.length || p.tavoli.some(t => occ.has(t))) {
      const r = trovaTavoli(p);
      if (r.tipo === 'nessuno') {
        toast({ tipo: 'errore', titolo: 'Nessun tavolo libero', testo: `Alle ${p.ora} non c'è posto per ${p.persone} persone. Puoi solo annullare la richiesta.` });
        return;
      }
      p.tavoli = r.tavoli; p.tipo = r.tipo;
    }
    p.stato = 'confermata';
    p.sms.push({ quando: Date.now(), testo: smsConferma(p), tipo: 'conferma' });
    salvaPren(p); renderTutto();
    toast({ tipo: 'ok', titolo: 'Prenotazione confermata', testo: `SMS di conferma inviato a ${p.nome} · tavolo ${p.tavoli.join(' + ')}.` });
  }

  function annulla(id) {
    const p = S.prenotazioni.find(x => x.id === id);
    if (!p) return;
    p.stato = 'annullata';
    p.tavoliPrima = p.tavoli;
    p.tavoli = [];
    p.sms.push({ quando: Date.now(), testo: smsAnnullo(p), tipo: 'annullo' });
    salvaPren(p); renderTutto();
    toast({ tipo: 'annullo', titolo: 'Richiesta annullata', testo: `Messaggio inviato a ${p.nome}.` });
  }

  // ---------- Piantina ----------
  function prenSuTavolo(id, data, ora) {
    return S.prenotazioni.find(p => p.stato !== 'annullata' && p.tavoli.includes(id) && sovrapposte(p, { data, ora }));
  }
  const statoTavolo = p => p ? (p.stato === 'confermata' ? 'prenotato' : 'attesa') : 'libero';
  const larghezza = t => t.forma === 'rettangolo' ? 22 : 13;

  function renderMappa() {
    const data = $('#fData').value, ora = $('#fOra').value;
    $$('.plan').forEach(pl => {
      const z = pl.dataset.zona;
      pl.querySelectorAll('.tavolo, .ponte, .unione-tag').forEach(n => n.remove());

      UNIONI.filter(([a]) => tav(a).zona === z).forEach(([a, b]) => {
        const ta = tav(a), tb = tav(b);
        const pa = prenSuTavolo(a, data, ora);
        const unito = pa && pa.tavoli.includes(b);
        const w = larghezza(ta);
        const d = document.createElement('div');
        d.className = 'ponte' + (unito ? ' attivo ' + statoTavolo(pa) : '');
        d.style.left = (ta.x + w) + '%';
        d.style.width = (tb.x - ta.x - w) + '%';
        d.style.top = (ta.y + 8) + '%';
        d.title = unito ? `${a} + ${b} uniti` : `${a} e ${b} si possono unire`;
        d.innerHTML = unito ? '' : ico('link');
        pl.appendChild(d);
        if (unito) {
          const tag = document.createElement('div');
          tag.className = 'unione-tag ' + statoTavolo(pa);
          tag.style.left = ((ta.x + tb.x + larghezza(tb)) / 2) + '%';
          tag.style.top = ta.y + '%';
          tag.innerHTML = `${ico('link')}${a} + ${b} · ${postiDi([a, b])} posti`;
          pl.appendChild(tag);
        }
      });

      TAVOLI.filter(t => t.zona === z).forEach(t => {
        const p = prenSuTavolo(t.id, data, ora);
        const stato = statoTavolo(p);
        const unito = p && p.tavoli.length > 1;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `tavolo f-${t.forma || 'rettangolo'} ${stato}${unito ? ' unito' : ''}${tavoloSel === t.id ? ' sel' : ''}`;
        b.style.left = t.x + '%';
        b.style.top = t.y + '%';
        b.dataset.id = t.id;
        b.setAttribute('aria-pressed', tavoloSel === t.id ? 'true' : 'false');
        b.setAttribute('aria-label', `Tavolo ${t.id}, ${t.posti} posti, ${stato === 'libero' ? 'libero' : stato === 'prenotato' ? 'prenotato da ' + p.nome : 'da confermare per ' + p.nome}`);
        const meta = t.posti / 2;
        const segno = stato === 'prenotato' ? ico('user') : stato === 'attesa' ? ico('clock') : '';
        b.innerHTML = `
          <span class="sedie su">${'<i></i>'.repeat(meta)}</span>
          <span class="piano">
            <b>${t.id}</b>
            <small>${t.forma !== 'rettangolo' ? (p ? p.persone : t.posti) + 'p' : p ? esc(cognome(p.nome)) + ' · ' + p.persone : t.posti + ' posti'}</small>
          </span>
          <span class="sedie giu">${'<i></i>'.repeat(meta)}</span>
          ${segno ? `<span class="segno">${segno}</span>` : ''}`;
        b.onclick = () => dettaglioTavolo(t, p);
        pl.appendChild(b);
      });
    });

    // conteggi per zona
    ['sala', 'dehors'].forEach(z => {
      const tz = TAVOLI.filter(t => t.zona === z);
      const liberi = tz.filter(t => !prenSuTavolo(t.id, data, ora)).length;
      const el = $(`[data-count="${z}"]`);
      if (el) el.textContent = `${liberi}/${tz.length} liberi`;
    });

    if (tavoloSel) {
      const t = tav(tavoloSel);
      dettaglioTavolo(t, prenSuTavolo(t.id, data, ora), true);
    } else {
      riepilogoTurno();
    }
  }

  function riepilogoTurno() {
    const data = $('#fData').value, ora = $('#fOra').value;
    const stati = TAVOLI.map(t => statoTavolo(prenSuTavolo(t.id, data, ora)));
    const n = s => stati.filter(x => x === s).length;
    const ospiti = [...new Set(TAVOLI.map(t => prenSuTavolo(t.id, data, ora)).filter(Boolean))].reduce((a, p) => a + p.persone, 0);
    const attesa = S.prenotazioni.filter(p => p.stato === 'in_attesa' && sovrapposte(p, { data, ora }));
    $('#dettaglio').innerHTML = `
      <div class="pan-head">
        <div><span class="eyebrow">Turno</span><h3>${dataCorta(data)} · <span class="num">${ora}</span></h3></div>
      </div>
      <div class="mini-stats">
        <div class="ms libero"><span class="num">${n('libero')}</span><small>Liberi</small></div>
        <div class="ms prenotato"><span class="num">${n('prenotato')}</span><small>Prenotati</small></div>
        <div class="ms attesa"><span class="num">${n('attesa')}</span><small>In attesa</small></div>
      </div>
      <p class="pan-row">${ico('users')} <span><b class="num">${ospiti}</b> ospiti attesi in questa fascia</span></p>
      ${attesa.length ? `<div class="pan-alert">${ico('clock')}<span><b>${attesa.length} ${attesa.length === 1 ? 'richiesta' : 'richieste'} da confermare</b> in questa fascia oraria</span></div>` : ''}
      <div class="empty compact">
        <span class="empty-ico">${ico('table')}</span>
        <p>Seleziona un tavolo sulla piantina per vederne i dettagli.</p>
      </div>`;
    chiudiPannelloMobile(false);
  }

  function dettaglioTavolo(t, p, silenzioso = false) {
    tavoloSel = t.id;
    $$('.tavolo').forEach(el => {
      const on = el.dataset.id === t.id;
      el.classList.toggle('sel', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const box = $('#dettaglio');
    const stato = statoTavolo(p);
    const statoTxt = { libero: 'Libero', prenotato: 'Prenotato', attesa: 'Da confermare' }[stato];
    box.innerHTML = `
      <div class="pan-head">
        <div>
          <span class="eyebrow">${nomeZona(t.zona)}</span>
          <h3>Tavolo <span class="num">${t.id}</span></h3>
        </div>
        <button type="button" class="icon-btn" data-chiudi-pannello aria-label="Chiudi dettaglio">${ico('x')}</button>
      </div>
      <div class="pan-meta">
        <span class="badge-stato ${stato}">${statoTxt}</span>
        <span class="pan-chip">${ico('users')} ${t.posti} posti</span>
        <span class="pan-chip">${ico('table')} ${({ tondo: 'Tondo', quadrato: 'Quadrato', rettangolo: 'Rettangolare' })[t.forma] || 'Tavolo'}</span>
      </div>
      ${p ? cardPren(p, true) : `
        <div class="empty compact libero">
          <span class="empty-ico">${ico('check')}</span>
          <p><b>Disponibile</b> alle ${$('#fOra').value} di ${dataCorta($('#fData').value)}.</p>
          <small>L'AI può assegnarlo alla prossima chiamata${UNIONI.some(u => u.includes(t.id)) ? ' o unirlo al tavolo vicino per gruppi più grandi' : ''}.</small>
        </div>`}`;
    collegaBottoni(box);
    box.querySelector('[data-chiudi-pannello]').onclick = () => { tavoloSel = null; renderMappa(); };
    if (!silenzioso) {
      box.classList.remove('entra'); void box.offsetWidth; box.classList.add('entra');
      apriPannelloMobile();
    }
  }

  const pannelloMobile = () => window.matchMedia('(max-width: 1199px)').matches;
  function apriPannelloMobile() {
    if (!pannelloMobile()) return;
    $('#dettaglio').classList.add('aperto');
    $('#pannelloVelo').hidden = false;
  }
  function chiudiPannelloMobile() {
    $('#dettaglio').classList.remove('aperto');
    $('#pannelloVelo').hidden = true;
  }

  function impostaZoom(z) {
    zoom = Math.min(2, Math.max(0.6, Math.round(z * 100) / 100));
    $('#floor').style.setProperty('--zoom', zoom);
    $('#zoomFit').classList.toggle('active', zoom === 1);
  }

  // ---------- Prenotazioni ----------
  function iconaNota(n) {
    if (/allerg|celiac|glutine|lattosio|intoller/i.test(n)) return { i: 'alert', c: 'rischio' };
    if (/seggiolon|bambin|passeggino/i.test(n)) return { i: 'baby', c: '' };
    if (/compleann|torta|anniversar|festa/i.test(n)) return { i: 'cake', c: '' };
    return { i: 'note', c: '' };
  }

  function cardPren(p, compatta = false) {
    const statoTxt = { in_attesa: 'Da confermare', confermata: 'Confermata', annullata: 'Annullata' }[p.stato];
    const statoIco = { in_attesa: 'clock', confermata: 'check', annullata: 'x' }[p.stato];
    let avviso = '';
    if (p.stato === 'in_attesa') {
      if (p.tipo === 'unione') avviso = `<div class="avviso unione">${ico('link')}<span>L'AI propone di unire <b>${p.tavoli.join(' + ')}</b> (${postiDi(p.tavoli)} posti). Confermi l'unione?</span></div>`;
      else if (p.tipo === 'nessuno') avviso = `<div class="avviso pieno">${ico('alert')}<span>Nessun tavolo libero a quell'ora.${p.alternativa ? ` L'AI ha proposto le <b>${p.alternativa}</b>.` : ''}</span></div>`;
      else avviso = `<div class="avviso">${ico('sparkles')}<span>Tavolo proposto dall'AI: <b>${p.tavoli.join(', ')}</b></span></div>`;
    }
    const tavoli = p.stato === 'annullata' ? (p.tavoliPrima || []) : p.tavoli;
    const nota = p.note ? (() => { const n = iconaNota(p.note); return `<p class="nota ${n.c}">${ico(n.i)}<span>${esc(p.note)}</span></p>`; })() : '';
    const sms = p.sms.length ? `
      <details class="comunicazioni">
        <summary>${ico('message')} Comunicazioni <span class="count">${p.sms.length}</span>${ico('chevron-down', 'chev')}</summary>
        <ul>${p.sms.map(s => {
          const t = tipoSms(s);
          return `<li class="sms ${t}">
            <div class="sms-meta"><span class="sms-tipo">${t === 'conferma' ? 'SMS conferma' : 'SMS annullamento'}</span><span>${ico('send')} Inviato · ${oraDa(s.quando)}</span></div>
            <p>${esc(s.testo)}</p>
          </li>`;
        }).join('')}</ul>
      </details>` : '';
    const bottoni = p.stato === 'in_attesa'
      ? `<button class="btn primary" data-conferma="${p.id}">${ico('check')}<span>Conferma</span></button><button class="btn danger" data-annulla="${p.id}">${ico('x')}<span>Annulla</span></button>`
      : p.stato === 'confermata' ? `<button class="btn ghost sm" data-annulla="${p.id}">${ico('x')}<span>Annulla prenotazione</span></button>` : '';
    return `
      <article class="card ${p.stato}${compatta ? ' compatta' : ''}">
        <div class="card-top">
          <div class="card-time">
            <span class="num ora">${p.ora}</span>
            <span class="giorno">${dataCorta(p.data)}</span>
          </div>
          <span class="badge-stato ${p.stato}">${ico(statoIco)}${statoTxt}</span>
        </div>
        <div class="card-who">
          <h4>${esc(p.nome)}</h4>
          <a href="tel:${esc(p.tel.replace(/\s/g, ''))}" class="tel">${ico('phone')}${esc(p.tel)}</a>
        </div>
        <ul class="card-facts">
          <li><span class="num big">${p.persone}</span><small>${p.persone === 1 ? 'persona' : 'persone'}</small></li>
          <li><span class="fact">${ico('pin')}${nomeZona(p.zona)}${p.zonaCambiata ? ' <em>→ cambiata</em>' : ''}</span><small>Zona</small></li>
          <li><span class="fact">${ico('table')}${tavoli.length ? tavoli.join(' + ') : '—'}</span><small>Tavolo</small></li>
        </ul>
        ${nota}
        ${avviso}
        ${sms}
        <footer class="card-actions">
          ${bottoni}
          ${p.stato !== 'annullata' && p.tavoli.length ? `<button class="btn-link" data-tavolo="${p.id}">${ico('table')} Vedi sul tavolo</button>` : ''}
          <button class="btn-link" data-chiamata="${p.chiamataId}">${ico('phone')} ${compatta ? 'Chiamata' : 'Apri chiamata'}</button>
        </footer>
      </article>`;
  }

  function renderPrenotazioni() {
    const ordine = { in_attesa: 0, confermata: 1, annullata: 2 };
    const conta = s => S.prenotazioni.filter(p => p.stato === s).length;
    $('#statPren').innerHTML = [
      ['tutte', 'Totale', S.prenotazioni.length, 'calendar-check'],
      ['in_attesa', 'Da confermare', conta('in_attesa'), 'clock'],
      ['confermata', 'Confermate', conta('confermata'), 'check'],
      ['annullata', 'Annullate', conta('annullata'), 'x'],
    ].map(([f, l, n, i]) => `<button class="stat ${f}${filtro === f ? ' active' : ''}" data-stat="${f}"><span class="stat-ico">${ico(i)}</span><span class="num">${n}</span><small>${l}</small></button>`).join('');
    $$('#statPren [data-stat]').forEach(b => b.onclick = () => { filtro = b.dataset.stat; aggiornaFiltri(); renderPrenotazioni(); });

    const lista = S.prenotazioni
      .filter(p => filtro === 'tutte' || p.stato === filtro)
      .sort((a, b) => ordine[a.stato] - ordine[b.stato] || a.data.localeCompare(b.data) || a.ora.localeCompare(b.ora));
    const vuoti = {
      tutte: ['Ancora nessuna prenotazione', 'Le prenotazioni prese dall\'AI al telefono compariranno qui.'],
      in_attesa: ['Tutto sotto controllo', 'Nessuna richiesta aspetta la tua conferma.'],
      confermata: ['Nessuna prenotazione confermata', 'Conferma una richiesta o simula una chiamata.'],
      annullata: ['Nessuna richiesta annullata', 'Qui trovi le richieste rifiutate con il messaggio inviato.'],
    }[filtro];
    $('#listaPren').innerHTML = lista.length ? lista.map(p => cardPren(p)).join('') : `
      <div class="empty">
        <span class="empty-ico">${ico('inbox')}</span>
        <h4>${vuoti[0]}</h4><p>${vuoti[1]}</p>
        <button class="btn ghost" data-simula>${ico('phone-incoming')}<span>Simula una chiamata</span></button>
      </div>`;
    collegaBottoni($('#listaPren'));
    const sim = $('#listaPren [data-simula]');
    if (sim) sim.onclick = () => $('#btnSimula').click();

    const n = conta('in_attesa');
    $('#badge').hidden = !n;
    $('#badge').textContent = n;
    $('#badge').setAttribute('aria-label', `${n} da confermare`);
  }

  function collegaBottoni(root) {
    root.querySelectorAll('[data-conferma]').forEach(b => b.onclick = () => conferma(b.dataset.conferma));
    root.querySelectorAll('[data-annulla]').forEach(b => b.onclick = () => annulla(b.dataset.annulla));
    root.querySelectorAll('[data-tavolo]').forEach(b => b.onclick = () => vaiAlTavolo(b.dataset.tavolo));
    root.querySelectorAll('[data-chiamata]').forEach(b => b.onclick = () => {
      chiamataAperta = b.dataset.chiamata; vistaDettaglioMobile = true; chiudiPannelloMobile(); vaiTab('chiamate');
    });
  }

  // ---------- Chiamate ----------
  function renderChiamate() {
    if (!chiamataAperta && S.chiamate[0]) chiamataAperta = S.chiamate[0].id;
    $('#callCount').textContent = `${S.chiamate.length} ${S.chiamate.length === 1 ? 'chiamata' : 'chiamate'}`;
    $('#listaChiamate').innerHTML = S.chiamate.length ? S.chiamate.map(c => {
      const p = S.prenotazioni.find(x => x.id === c.prenId);
      const e = esitoCall(c, p);
      return `<button class="call ${c.id === chiamataAperta ? 'sel' : ''}${c.id === chiamataNuova ? ' nuova' : ''}" data-id="${c.id}" role="listitem" aria-current="${c.id === chiamataAperta}">
        <span class="avatar ${e.cls}">${p ? esc(iniziali(p.nome)) : ico('info')}</span>
        <span class="call-main">
          <span class="call-name">${esc(p ? p.nome : 'Numero ' + c.numero.slice(-4))}${c.id === chiamataNuova ? '<span class="nuova-tag">Nuova</span>' : ''}</span>
          <small>${esc(c.numero)}</small>
        </span>
        <span class="call-side">
          <span class="num">${oraDa(c.quando)}</span>
          <small>${durata(c.durata)}</small>
        </span>
        <span class="badge-stato ${e.cls}">${ico(e.icon)}${e.txt}</span>
      </button>`;
    }).join('') : `<div class="empty"><span class="empty-ico">${ico('phone')}</span><h4>Nessuna chiamata</h4><p>Quando l'AI risponde al telefono, la trovi qui.</p></div>`;
    $$('#listaChiamate .call').forEach(b => b.onclick = () => { chiamataAperta = b.dataset.id; vistaDettaglioMobile = true; renderChiamate(); });
    $('#callsWrap').classList.toggle('vista-dettaglio', vistaDettaglioMobile);

    const c = S.chiamate.find(x => x.id === chiamataAperta);
    if (!c) { $('#dettChiamata').innerHTML = `<div class="empty"><span class="empty-ico">${ico('phone')}</span><p>Seleziona una chiamata.</p></div>`; return; }
    const p = S.prenotazioni.find(x => x.id === c.prenId);
    const e = esitoCall(c, p);
    const campo = (icona, etichetta, valore, cls = '') => `<div class="dato ${cls}">${ico(icona)}<div><dt>${etichetta}</dt><dd>${valore ? valore : '<span class="manca">Non indicato</span>'}</dd></div></div>`;
    const estratto = p ? `
      <section class="estratto">
        <h4>${ico('sparkles')} Dati capiti dall'AI</h4>
        <dl>
          ${campo('user', 'Nome', esc(p.nome))}
          ${campo('phone', 'Telefono', esc(p.tel))}
          ${campo('users', 'Persone', `<span class="num">${p.persone}</span>`)}
          ${campo('calendar', 'Giorno', dataBella(p.data))}
          ${campo('clock', 'Orario', `<span class="num">${p.ora}</span>`)}
          ${campo('pin', 'Zona', nomeZona(p.zona))}
          ${campo('note', 'Note', p.note ? esc(p.note) : '', 'wide')}
        </dl>
        <button class="btn-link" data-vai-pren>${ico('calendar-check')} Vai alla prenotazione</button>
      </section>` : `
      <section class="estratto">
        <h4>${ico('sparkles')} Domande del cliente</h4>
        <ul class="domande">${(c.domande || []).map(d => `<li>${ico('info')}${esc(d)}</li>`).join('')}</ul>
        <p class="muted small">Nessuna prenotazione richiesta: l'AI ha risposto in autonomia.</p>
      </section>`;

    const passo = Math.floor(c.durata / Math.max(1, c.righe.length));
    $('#dettChiamata').innerHTML = `
      <header class="call-head">
        <button type="button" class="icon-btn indietro" data-indietro aria-label="Torna all'elenco">${ico('chevron-left')}</button>
        <span class="avatar avatar-lg ${e.cls}">${p ? esc(iniziali(p.nome)) : ico('info')}</span>
        <div class="call-head-txt">
          <h3>${esc(p ? p.nome : c.inCorso ? 'Chiamata in corso' : 'Chiamata informativa')}</h3>
          <p>${esc(c.numero)} · ${new Date(c.quando).toLocaleString('it-IT', { dateStyle: 'medium', timeStyle: 'short' })}${c.inCorso ? '' : ` · durata <span class="num">${durata(c.durata)}</span>`}</p>
        </div>
        <span class="badge-stato ${e.cls}">${ico(e.icon)}${e.txt}</span>
      </header>
      ${estratto}
      <section class="trascrizione">
        <h4>${ico('message')} Trascrizione</h4>
        ${c.riassunto ? `<p class="riassunto">${ico('sparkles')}<span>${esc(c.riassunto)}</span></p>` : ''}
        ${c.registrazione ? `<audio class="registrazione" controls preload="none" src="${esc(c.registrazione)}"></audio>` : ''}
        ${c.righe.length ? `<ol>
        ${c.righe.map(([chi, t], i) => `<li class="bolla ${chi}">
            <span class="who">${chi === 'ai' ? `${ico('sparkles')}AI VORA` : `${ico('user')}Cliente`}<time>${durata(i * passo)}</time></span>
            <p>${esc(t)}</p>
          </li>`).join('')}
        </ol>` : `<div class="empty compact"><span class="empty-ico">${ico(c.inCorso ? 'phone' : 'message')}</span><p>${c.inCorso ? 'Chiamata in corso: la trascrizione arriva appena finisce.' : 'Trascrizione non disponibile.'}</p></div>`}
      </section>`;
    const vai = $('#dettChiamata [data-vai-pren]');
    if (vai) vai.onclick = () => { filtro = 'tutte'; aggiornaFiltri(); vaiTab('prenotazioni'); };
    $('#dettChiamata [data-indietro]').onclick = () => { vistaDettaglioMobile = false; $('#callsWrap').classList.remove('vista-dettaglio'); };
  }

  // ---------- Tab, toast, ecc. ----------
  const TITOLI = {
    mappa: ['Piantina', 'Lo stato della sala per il turno selezionato.'],
    prenotazioni: ['Prenotazioni', 'Gestisci gli ospiti e tieni sotto controllo ogni richiesta.'],
    chiamate: ['Chiamate', 'Ogni telefonata gestita dall\'AI, con dati estratti e trascrizione.'],
  };

  // Porta la piantina su giorno e ora della prenotazione e fa lampeggiare il tavolo assegnato
  function vaiAlTavolo(id) {
    const p = S.prenotazioni.find(x => x.id === id);
    if (!p || !p.tavoli.length) return;
    $('#fData').value = p.data;
    if (ORARI.includes(p.ora)) $('#fOra').value = p.ora;
    tavoloSel = p.tavoli[0];
    chiudiPannelloMobile();
    vaiTab('mappa');
    const primo = document.querySelector(`.tavolo[data-id="${p.tavoli[0]}"]`);
    if (primo) primo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    p.tavoli.forEach(t => {
      const el = document.querySelector(`.tavolo[data-id="${t}"]`);
      if (!el) return;
      el.classList.remove('evidenzia'); void el.offsetWidth; el.classList.add('evidenzia');
      setTimeout(() => el.classList.remove('evidenzia'), 4000);
    });
  }

  // Fascia da mostrare all'apertura: la prima del servizio che non è ancora finita (prima del servizio = la prima della sera)
  function oraDiDefault() {
    const d = new Date(), adesso = d.getHours() * 60 + d.getMinutes();
    return ORARI.find(o => minuti(o) + 60 > adesso) || ORARI[ORARI.length - 1];
  }

  function vaiTab(nome) {
    $$('.tabs button').forEach(b => {
      const on = b.dataset.tab === nome;
      b.classList.toggle('active', on);
      on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
    });
    $$('.tab').forEach(s => s.classList.toggle('active', s.id === 'tab-' + nome));
    $('#pageTitle').textContent = TITOLI[nome][0];
    $('#pageSub').textContent = TITOLI[nome][1];
    if (nome !== 'mappa') chiudiPannelloMobile();
    renderTutto();
  }
  function aggiornaFiltri() {
    $$('#filtri button').forEach(b => {
      const on = b.dataset.f === filtro;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function toast({ tipo = 'info', titolo, testo }) {
    const icone = { ok: 'check', annullo: 'x', errore: 'alert', chiamata: 'phone-incoming', attesa: 'clock', info: 'info' };
    const t = document.createElement('div');
    t.className = 'toast ' + tipo;
    t.setAttribute('role', tipo === 'errore' ? 'alert' : 'status');
    t.innerHTML = `<span class="toast-ico">${ico(icone[tipo] || 'info')}</span>
      <div><strong>${esc(titolo)}</strong><p>${esc(testo)}</p></div>
      <button class="toast-x" aria-label="Chiudi notifica">${ico('x')}</button>`;
    const via = () => { t.classList.add('via'); setTimeout(() => t.remove(), 260); };
    t.querySelector('.toast-x').onclick = via;
    $('#toasts').appendChild(t);
    setTimeout(via, 5200);
  }

  function statoAI(stato) {
    const txt = { online: 'Online', chiamata: 'In chiamata', elabora: 'Elabora…' }[stato];
    $('#aiStatus').dataset.stato = stato;
    $('#aiStatoTxt').textContent = txt;
    $('#aiChip').dataset.stato = stato;
    $('#aiChipTxt').textContent = stato === 'online' ? (LIVE ? 'Linea attiva' : 'AI in ascolto') : stato === 'chiamata' ? 'Chiamata in corso' : 'AI elabora';
  }

  function renderTutto() {
    renderMappa(); renderPrenotazioni(); renderChiamate();
    $('#autoConf').checked = !!S.autoConferma;
    $('#autoConfStato').textContent = S.autoConferma ? 'Attiva' : 'Disattiva';
  }

  // ---------- Tema ----------
  function applicaTema(t) {
    document.documentElement.dataset.theme = t;
    $('#temaTxt').textContent = t === 'dark' ? 'Tema chiaro' : 'Tema scuro';
    document.querySelector('meta[name=theme-color]').content = t === 'dark' ? '#111D24' : '#F4F6F2';
  }

  // ---------- Dati demo ----------
  function seed() {
    S = { prenotazioni: [], chiamate: [], autoConferma: true };
    const d0 = oggi(), d1 = addDays(d0, 1);
    const ieri = Date.now() - 6 * 3600e3;
    const step = i => ieri + i * 37 * 60e3;
    const esempi = [
      { nome: 'Giulia Rossi', tel: '+39 333 481 2290', persone: 2, data: d0, ora: '20:00', zona: 'sala', note: '' },
      { nome: 'Marco Bianchi', tel: '+39 347 220 1187', persone: 4, data: d0, ora: '20:00', zona: 'sala', note: 'Un seggiolone' },
      { nome: 'Sara Ferrari', tel: '+39 340 915 6632', persone: 2, data: d0, ora: '20:30', zona: 'dehors', note: '' },
      { nome: 'Paolo Colombo', tel: '+39 328 774 0019', persone: 3, data: d0, ora: '21:00', zona: 'sala', note: 'Una persona celiaca' },
      { nome: 'Andrea Romano', tel: '+39 351 602 4471', persone: 2, data: d0, ora: '21:30', zona: 'dehors', note: '' },
      { nome: 'Luca Esposito', tel: '+39 339 118 5520', persone: 7, data: d0, ora: '21:30', zona: 'sala', note: 'Compleanno, portiamo noi la torta' },
      { nome: 'Chiara Ricci', tel: '+39 345 870 3364', persone: 10, data: d1, ora: '20:30', zona: 'any', note: 'Cena aziendale' },
    ];
    esempi.forEach((e, i) => creaDaChiamata(e, step(i)));
    S.chiamate.splice(2, 0, {
      id: uid('C'), quando: step(3) + 15 * 60e3, numero: '+39 366 245 9081', durata: 74, prenId: null,
      domande: ['Giorni e orari di apertura', 'Piatti senza glutine'],
      righe: [
        ['ai', `Buonasera, ${LOCALE.nome}, sono l'assistente virtuale. Come posso aiutarla?`],
        ['cliente', 'Salve, volevo sapere se siete aperti il lunedì.'],
        ['ai', `Siamo aperti ${LOCALE.orari}.`],
        ['cliente', 'Ok. E avete piatti senza glutine?'],
        ['ai', 'Sì, abbiamo diversi piatti senza glutine. Se prenota basta segnalarlo e lo comunichiamo alla cucina.'],
        ['cliente', 'Perfetto, allora richiamo per prenotare. Grazie!'],
        ['ai', 'Grazie a lei, a presto!'],
      ],
    });
    S.chiamate.sort((a, b) => b.quando - a.quando);
    salva();
    return S;
  }

  // ---------- Simulazione chiamata ----------
  let simInCorso = false;

  async function avviaSimulazione(form, dlg) {
    if (simInCorso) return;
    simInCorso = true;
    const f = Object.fromEntries(new FormData(form));
    const dati = {
      nome: f.nome.trim(), tel: f.tel.trim(), persone: Math.max(1, parseInt(f.persone, 10) || 1),
      data: f.data, ora: f.ora, zona: f.zona || 'any', note: (f.note || '').trim(),
    };
    const steps = $$('.sim-steps li');
    const attiva = i => steps.forEach((li, k) => { li.classList.toggle('fatto', k < i); li.classList.toggle('corrente', k === i); });
    form.classList.add('in-corso');
    $('#btnAvviaSim').disabled = true;
    $('#simNumero').textContent = dati.tel;
    $('#simDati').textContent = '';
    $('#simEsito').textContent = '';

    statoAI('chiamata'); attiva(0); await attendi(550);
    attiva(1); await attendi(750);
    statoAI('elabora');
    $('#simDati').textContent = `${dati.nome} · ${dati.persone} pers. · ${dataCorta(dati.data)} ${dati.ora}`;
    attiva(2); await attendi(550);

    const { p, c } = creaDaChiamata(dati);
    await salvaNuova(p, c);
    const esito = p.stato === 'confermata' ? `Prenotato al tavolo ${p.tavoli.join(' + ')}`
      : p.tipo === 'unione' ? `Da confermare: unione ${p.tavoli.join(' + ')}`
      : p.tipo === 'singolo' ? `Da confermare: tavolo ${p.tavoli.join(', ')}`
      : 'Nessun posto: richiesta allo staff';
    $('#simEsito').textContent = esito;
    attiva(3); steps[3].classList.add('esito-' + (p.stato === 'confermata' ? 'ok' : p.tipo === 'nessuno' ? 'no' : 'wait'));
    await attendi(800);
    attiva(4);

    statoAI('online');
    dlg.close();
    $('#fData').value = p.data; $('#fOra').value = p.ora;
    chiamataAperta = c.id;
    chiamataNuova = c.id;
    vistaDettaglioMobile = true;
    vaiTab('chiamate');
    setTimeout(() => { if (chiamataNuova === c.id) { chiamataNuova = null; if ($('#tab-chiamate').classList.contains('active')) renderChiamate(); } }, 6000);

    toast({ tipo: 'chiamata', titolo: 'Nuova chiamata', testo: `L'AI ha terminato una conversazione con ${p.nome}.` });
    if (p.stato === 'confermata') toast({ tipo: 'ok', titolo: 'Prenotazione confermata', testo: `SMS di conferma inviato a ${p.nome} · tavolo ${p.tavoli.join(' + ')}.` });
    else toast({ tipo: 'attesa', titolo: 'Conferma richiesta', testo: `La prenotazione di ${p.nome} richiede il tuo intervento.` });
    simInCorso = false;
  }

  function resetDialog(form) {
    form.classList.remove('in-corso');
    $('#btnAvviaSim').disabled = false;
    $$('.sim-steps li').forEach(li => li.className = '');
  }

  // ---------- Immagini realistiche ----------
  function caricaImmagini() {
    if (typeof IMMAGINI === 'undefined') return;
    const root = document.documentElement;
    Object.entries(IMMAGINI).forEach(([k, v]) => root.style.setProperty('--img-' + k, `url("${new URL(v, location.href).href}")`));
    const prova = new Image();
    prova.onload = () => root.classList.add('foto');
    prova.src = new URL(IMMAGINI.sala, location.href).href;
  }

  // ---------- Avvio ----------
  function init() {
    caricaImmagini();
    S = LIVE ? { prenotazioni: [], chiamate: [], autoConferma: true } : (carica() || seed());
    iconizza();

    try { applicaTema(localStorage.getItem(KEY_TEMA) || 'dark'); } catch (e) { applicaTema('dark'); }
    $('#btnTema').onclick = () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applicaTema(t);
      try { localStorage.setItem(KEY_TEMA, t); } catch (e) {}
    };

    $('#nomeLocale').textContent = LOCALE.nome;
    const opts = ORARI.map(o => `<option>${o}</option>`).join('');
    $('#fOra').innerHTML = opts;
    $('#formSimula [name=ora]').innerHTML = opts;
    $('#fData').value = oggi();
    $('#fOra').value = oraDiDefault();
    $('#servizioInfo').textContent = `${new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })} · Servizio serale`;

    $$('.tabs button').forEach(b => b.onclick = () => vaiTab(b.dataset.tab));
    $('#fData').onchange = () => { tavoloSel = null; renderMappa(); };
    $('#fOra').onchange = renderMappa;
    $$('#filtri button').forEach(b => b.onclick = () => { filtro = b.dataset.f; aggiornaFiltri(); renderPrenotazioni(); });
    $('#autoConf').onchange = e => {
      S.autoConferma = e.target.checked; salva();
      if (LIVE) sb.from('impostazioni').upsert({ id: 1, auto_conferma: S.autoConferma }).then(({ error }) => error && erroreLive(error));
      $('#autoConfStato').textContent = S.autoConferma ? 'Attiva' : 'Disattiva';
      toast({ tipo: 'info', titolo: S.autoConferma ? 'Conferma automatica attiva' : 'Conferma automatica disattivata', testo: S.autoConferma ? 'L\'AI prenota da sola quando c\'è un tavolo singolo libero.' : 'Ogni nuova richiesta passerà dallo staff.' });
    };

    $('#zoomIn').onclick = () => impostaZoom(zoom + 0.2);
    $('#zoomOut').onclick = () => impostaZoom(zoom - 0.2);
    $('#zoomFit').onclick = () => impostaZoom(1);
    impostaZoom(1);
    $('#pannelloVelo').onclick = () => { tavoloSel = null; renderMappa(); };
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && $('#dettaglio').classList.contains('aperto')) { tavoloSel = null; renderMappa(); }
    });

    const dlg = $('#dlgSimula'), form = $('#formSimula');
    $('#btnSimula').onclick = () => {
      form.reset();
      resetDialog(form);
      form.data.value = $('#fData').value || oggi();
      form.ora.value = $('#fOra').value || '20:30';
      dlg.showModal();
      setTimeout(() => { if (!form.contains(document.activeElement) || document.activeElement === form) form.nome.focus(); }, 30);
    };
    $('#btnChiudi').onclick = () => { if (!simInCorso) dlg.close(); };
    $('#btnAnnullaSim').onclick = () => { if (!simInCorso) dlg.close(); };
    dlg.addEventListener('cancel', e => { if (simInCorso) e.preventDefault(); });
    dlg.addEventListener('click', e => { if (e.target === dlg && !simInCorso) dlg.close(); });
    form.onsubmit = e => { e.preventDefault(); avviaSimulazione(form, dlg); };

    $('#btnReset').onclick = () => {
      try { localStorage.removeItem(KEY); } catch (e) {}
      S = seed(); chiamataAperta = null; filtro = 'tutte'; tavoloSel = null; vistaDettaglioMobile = false;
      aggiornaFiltri(); renderTutto();
      toast({ tipo: 'info', titolo: 'Dati demo ripristinati', testo: 'Prenotazioni e chiamate sono tornate allo stato iniziale.' });
    };

    $('#formLogin').onsubmit = async e => {
      e.preventDefault();
      const btn = $('#formLogin button[type=submit]');
      btn.disabled = true; $('#loginErr').hidden = true;
      const { error } = await sb.auth.signInWithPassword({ email: $('#loginEmail').value.trim(), password: $('#loginPass').value });
      btn.disabled = false;
      if (error) { $('#loginErr').textContent = 'Email o password non corretti.'; $('#loginErr').hidden = false; return; }
      $('#loginPass').value = '';
      entraLive();
    };
    $('#btnEsci').onclick = async () => { if (sb) await sb.auth.signOut(); location.reload(); };

    renderTutto();
    if (LIVE) avviaLive();
  }

  init();
})();
