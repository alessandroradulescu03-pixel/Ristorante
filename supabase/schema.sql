-- =========================================================
-- VORA · database Supabase
-- Incolla tutto nel SQL Editor di Supabase e premi "Run".
-- =========================================================

-- Prenotazioni (create dall'AI al telefono o dallo staff)
create table if not exists public.prenotazioni (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null,
  tel            text not null,
  persone        int  not null check (persone between 1 and 50),
  data           date not null,
  ora            text not null,                -- "21:30"
  zona           text not null default 'any',  -- any | sala | dehors
  note           text not null default '',
  stato          text not null default 'in_attesa' check (stato in ('in_attesa', 'confermata', 'annullata')),
  tavoli         text[] not null default '{}',
  tavoli_prima   text[] not null default '{}',
  tipo           text not null default '',     -- singolo | unione | nessuno
  zona_cambiata  boolean not null default false,
  alternativa    text,
  sms            jsonb not null default '[]',
  chiamata_id    uuid,
  vapi_call_id   text,
  creata         timestamptz not null default now()
);
create index if not exists prenotazioni_data_idx on public.prenotazioni (data, ora);
create index if not exists prenotazioni_vapi_idx on public.prenotazioni (vapi_call_id);

-- Chiamate (registro telefonate con trascrizione)
create table if not exists public.chiamate (
  id             uuid primary key default gen_random_uuid(),
  vapi_call_id   text unique,
  quando         timestamptz not null default now(),
  numero         text not null default 'Sconosciuto',
  durata         int  not null default 0,      -- secondi
  in_corso       boolean not null default false,
  pren_id        uuid references public.prenotazioni(id) on delete set null,
  righe          jsonb not null default '[]',  -- [["ai","testo"],["cliente","testo"]]
  domande        jsonb not null default '[]',
  riassunto      text,
  registrazione  text                          -- URL audio, se disponibile
);
create index if not exists chiamate_quando_idx on public.chiamate (quando desc);

-- Impostazioni (una sola riga)
create table if not exists public.impostazioni (
  id             int primary key default 1 check (id = 1),
  auto_conferma  boolean not null default true
);
insert into public.impostazioni (id, auto_conferma) values (1, true) on conflict (id) do nothing;

-- Permessi sulle tabelle (i progetti Supabase nuovi non li danno più in automatico).
-- service_role = Edge Function dell'AI · authenticated = staff loggato (filtrato dalle RLS qui sotto)
grant usage on schema public to service_role, authenticated;
grant select, insert, update, delete on public.prenotazioni, public.chiamate, public.impostazioni to service_role, authenticated;

-- ---------------------------------------------------------
-- Sicurezza: solo lo staff loggato legge e modifica.
-- L'AI scrive tramite la Edge Function (service role, salta le RLS).
-- ---------------------------------------------------------
alter table public.prenotazioni enable row level security;
alter table public.chiamate     enable row level security;
alter table public.impostazioni enable row level security;

drop policy if exists "staff prenotazioni" on public.prenotazioni;
create policy "staff prenotazioni" on public.prenotazioni for all to authenticated using (true) with check (true);

drop policy if exists "staff chiamate" on public.chiamate;
create policy "staff chiamate" on public.chiamate for all to authenticated using (true) with check (true);

drop policy if exists "staff impostazioni" on public.impostazioni;
create policy "staff impostazioni" on public.impostazioni for all to authenticated using (true) with check (true);

-- Aggiornamenti in tempo reale verso il pannello
do $$
begin
  begin alter publication supabase_realtime add table public.prenotazioni; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.chiamate;     exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.impostazioni; exception when duplicate_object then null; end;
end $$;
