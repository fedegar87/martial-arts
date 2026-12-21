# Skill Practice — Piano Attuale

**Status:** Active
**Versione brief:** v3
**Ultimo aggiornamento:** 2026-12-01

I piani operativi conclusi sono rimossi dopo aver consolidato le decisioni nei
documenti correnti; lo storico resta in Git. I test browser ripetibili vivono
in `skill-practice/tests/browser/`, le procedure in `skill-practice/docs/`.

---

## 0. CONTESTO IN UNA FRASE

PWA per la pratica guidata di arti marziali tradizionali. È **l'evoluzione digitale dei quaderni tecnici della federazione di kung fu**: video al posto delle foto, organizzazione per livello, proposta di pratica giornaliera.

**Fase attuale:** MVP personale single-user. Architettura predisposta per multi-utente futuro (federazione + scuole + allievi).

---

## 1. POSIZIONAMENTO STRATEGICO

### 1.1 Cos'è (e cosa NON è)

| È | NON è |
|---|------|
| Organizzatore di link YouTube unlisted strutturato | Piattaforma di video hosting |
| Versione digitale del quaderno tecnico federale | Sostituto del software amministrativo (Zen Planner, budoo) |
| Tool di pratica quotidiana guidata | Marketplace di contenuti / LMS pubblico |
| Personale ora, predisposto multi-utente | SaaS B2B pronto per il mercato |

### 1.2 Differenziazione netta

- **vs budoo.one:** loro sono admin-first (€99-200/mo, billing/scheduling/CRM + campus statico). Noi siamo solo pedagogia, complementari, leggeri
- **vs YouTube/WhatsApp:** noi diamo "oggi fai questo" + log + organizzazione per livello, loro no
- **vs Wing Chun Trainer "At Home" / Wuji (Sifu Leo Au Yeung):** entrambe B2C generiche o single-master, video pre-fatti senza logica esame né contenuti della propria scuola. Nessuna sovrapposizione (vedi §2.1)
- **vs Notion + YouTube:** test di difendibilità implicito (vedi §11)

### 1.3 Riferimenti alla ricerca

Per il razionale completo vedi `archive/`:
- Mercato e gap: `01-research-market.md`, `02-research-vertical.md`
- JTBD e VP ranking: `03-analysis-operational.md`
- Validazione paper: `04-validation-framework.md`
- Stress-test e nuovi competitor: `06-research-verification.md`

---

## 2. DECISIONI

### 2.1 Decisioni chiuse ✅

| # | Decisione | Risoluzione |
|---|-----------|-------------|
| **D1** | Auth | **Supabase Auth da subito.** Predispone multi-utente senza dover riscrivere. Il debt di localStorage costerebbe più dei 2-3 giorni risparmiati |
| **D2** | Wing Chun Trainer "At Home" come competitor | **Verificato, nessuna sovrapposizione.** È B2C generico con video pre-fatti, niente contenuti scuola, niente logica esame. Idem "Wuji" di Sifu Leo Au Yeung: B2C single-master, non B2B per federazioni. Il valore proprio resta: video della **tua** federazione, esami **tuoi**, curriculum **tuo** |
| **D3** | Kill metric personale | **Valutazione soggettiva.** Nessun numero rigido — il founder giudica dopo qualche settimana di uso se l'app è utile. L'utilità si sente (vedi §11.1) |
| **D4** | Bacheca/News | **Implementata localmente.** Route `/news`, banner unread in Today, migration `0006_news_reflections.sql` con seed demo e read-state |
| **D6** | Note post-pratica + reflection settimanale | **Implementata localmente.** Note opzionali dopo pratica, note nello skill detail, weekly reflection in Progress |
| **D8** | Provisioning utenti | **Solo admin.** Niente self-signup pubblico. Admin invita via Supabase dashboard "Send invitation". Coerente con modello federazione (§1.1). Self-signup riapribile in futuro se serve |
| **D9** | Min password length | **8 caratteri** (NIST 2024 baseline). Niente regex complex (es. una maiuscola + un numero) — NIST le ha rimosse |
| **D10** | Documenti legali (privacy/terms/cookies/disclaimer) | **Pagine custom in-app, non iubenda.** Deviazione esplicita rispetto al §15.3 v3 (che suggeriva iubenda generator a €29/anno). Razionale: (a) MVP single-user non ha budget legale ricorrente; (b) i contenuti devono essere specifici per pratica fisica/scuola e non generici da generator; (c) tutto il testo non derivabile è marcato `[PLACEHOLDER: ...]` per revisione legale prima di apertura a utenti terzi. iubenda resta opzione di fallback se la federazione richiederà policy generata da fonte certificata |
| **D11** | Calendario unificato | **`/calendar` è l'unica vista calendario dell'app.** Mostra sessioni programmate + pratica libera in una DayView, senza filtri. `/sessions/calendar` e `/journal` non esistono più (unificate il 2026-05-10). `practice_logs` ha chiave logica unica `(user_id, skill_id, date)` e indice `(user_id, date)`. |
| **D12** | Promemoria push allenamento | **Attivi in produzione dal 2026-11-04 (Web Push VAPID + Supabase `pg_cron`/`pg_net`).** Selettori attivi in `/today` e `/profile`, finestra di recupero di 90m con retry automatico, revoca subscription al logout, messaggio guida iOS Home Screen e fallback white-label da `src/lib/brand.ts`. Runbook per nuove istanze in `skill-practice/scripts/setup-push-cron.sql`. |
| **D13** | Aggiornamento di sicurezza framework | **Implementato localmente il 2026-09-27.** Next.js ed `eslint-config-next` aggiornati da `16.2.4` a `16.3.6`, React/React DOM da `19.2.4` a `19.2.8`, per includere le correzioni di sicurezza correnti. Lint, typecheck, 79 test e build superati; verifiche HTTP anonime di login, route protette e varianti RSC superate. Verifica interattiva con account e deploy non eseguiti. |
| **D14** | Strategia White-Label e Multi-Arte Marziale | **Aggiornata alla v2 il 2026-11-30 in `plan/white-label-strategy.md`.** Unico codebase (zero fork), evoluzione strettamente a trigger (zero over-engineering). **Deploy:** Silo isolato solo per 1–4 grandi federazioni (con Supabase CLI CI dal cliente #2); da 4–5 ASD convergenza su 1 deploy Vercel Host-based + 1 DB Supabase Pro (PWA nativa per dominio). **Offerta & GTM:** Co-Branded (*Powered by* + `/demo` per loop PLG) di default per ASD; White-Label puro solo tier Federazione con Setup Fee + Canone alto; ordine commerciale *Bowling Alley* (FESK → scuole Chang → altre arti). **Tech & Frontier:** config tenant in DB + Storage, terminologia integrata in `next-intl`, video provider pluggabile (YouTube base / Bunny o Cloudflare Stream signed URL per anti-leak B2B), dominio `curriculum_tracks` (`unlock_ahead_ranks`) + `grade_levels` (`rank_order`) + `skill_categories` (no `ENUM`), AI Curriculum Ingestion CLI e test RLS PGlite in CI. |

**D15 — Multilingua (2026-11-07, richiesta esplicita per Arlon):** italiano e francese
con `next-intl`, cataloghi per chiavi in `src/lib/i18n/`, locale da cookie tecnico
`practice_locale` o `Accept-Language` per gli anonimi. Dal 2026-11-08 il selettore
compare solo nel Profilo e la preferenza autenticata e' salvata nell'account
(`notification_preferences.locale`), con precedenza sul browser e sul cookie.
`user_invites.locale` assegna `it`/`fr` insieme ai gradi; il provisioning inizializza
la preferenza senza attivare notifiche. Migrazione `0051_invite_locale.sql` da
applicare prima di usare la lingua negli inviti; script di invito aggiornati.
La barra superiore autenticata conserva soltanto Home e Bacheca.
URL, identità e logica FESK restano comuni. I contenuti authored hanno traduzioni
JSONB per lingua su tecniche, esami e news, con fallback al testo originale;
nomi cinesi, note personali e dati tecnici non sono tradotti automaticamente.
Migration `0050_i18n_content_and_notifications.sql` applicata in Supabase il
2026-11-07 su conferma dell'utente (esito SQL riuscito, non verificato direttamente
con un account autenticato): aggiunge anche la lingua dei promemoria in background. Testi legali
estratti nel catalogo italiano e dichiarati come testo di riferimento anche in
modalità francese; traduzione/revisione per apertura in Belgio ancora da completare.
Procedura e terminologia: `skill-practice/docs/i18n.md`.

**D16 — Consolidamento accessi e procedure (2026-11-08):** correzioni locali
circoscritte dopo le revisioni EGM/Security Audit, senza nuove tabelle/dipendenze.
Migrazioni `0052` (campi amministrativi del profilo), `0053` (dominio date e guardia
streak), `0054` (promozione con esame atteso e lock, runner/bulk aggiornati).
Grant password firmato e legato alla sessione, origine reset configurata; cron con
fuso normalizzato e isolamento degli errori per proprietario/evento. Procedure
invito, rollout e rollback aggiornate; guida Auth in `skill-practice/docs/auth-checks.md`.
SQL `0001`–`0054` e regressioni superati su PostgreSQL isolato con dati sintetici;
Verifica locale successiva autorizzata dall'utente in deroga al sandbox della
skill: 112 test, lint completo, typecheck e build Turbopack superati in una copia
senza `.env`, con soli valori fittizi e accessi esterni limitati ai Google Fonts
necessari alla build. Superati 7 controlli HTTP anonimi su loopback; la chiave
server fittizia non compare nei 32 bundle JavaScript client controllati.
Il collaudo reale del provider/email resta pendente. L'utente ha confermato
la presenza di `0051`, l'esecuzione riuscita di `0052`–`0054` e tutti i 12 controlli
di `verify-hardening.sql` positivi. La `0055` completa la validazione dei CHECK
dopo il controllo positivo delle date storiche; esecuzione riuscita confermata
dall'utente. Le migrazioni fino a `0055` risultano eseguite su sua conferma.
Commit applicativo `413573f972e0ad39d8ab60670c82d62b346a064e` pubblicato su
`main` il 2026-11-08. Controllo GitHub `quality` superato; integrazione Vercel
con deployment `DudmbVwhAT5F219A791vNEbkNFBu` in ambiente `Production`
completato con successo per lo stesso commit. La pagina pubblica
`https://fesk-practice.vercel.app/login` risponde HTTP 200.
Configurazioni confermate dall'utente: signup pubblico e anonimo disattivati,
Site URL e redirect callback aggiornati, recovery bilingue salvato, password
corrente obbligatoria e riautenticazione aggiuntiva disattivata; variabili Vercel
Production per origine e chiave server presenti. Resta il collaudo del flusso.
Test SQL ripetibili in `skill-practice/tests/sql/`, test unitari accanto ai sorgenti.

**Verifica tabelle di allenamento (2026-11-11):** controlli su
giorni, cicli 1/2/4 settimane, ripetizioni 1–10, focus/mantenimento, discipline,
piano esame/personale, date e storico. Matrice di 15.327 scenari server con
I/O simulato, test browser del componente reale it/fr e RPC con migrazioni
su PostgreSQL isolato. Corrette distribuzione sbilanciata, anteprima
personale/categorie/unico slot/fine inclusiva, conservazione dei target
giornalieri e riepiloghi ai gradi Chieh. La migrazione
`0056_restore_selected_custom_items.sql` rende di nuovo visibili gli esercizi
manuali nascosti esplicitamente riselezionati, preservando lo status e i
controlli di accesso. Test e procedura in
`skill-practice/docs/training-schedule-checks.md`. Migrazione 0056 applicata
su Supabase su conferma dell'utente. Commit e deploy autorizzati, inclusi
tutti i cambiamenti non committati. Test e procedure ripetibili conservati;
nessun piano operativo temporaneo da mantenere.

**D17 — Programmi personali multipli (2026-11-11):**
la scheda Programma usa un selettore unico visibile con Esame e i nomi personali,
seguito dal filtro Tutte/Shaolin/T'ai Chi. Ogni programma personale ha nome,
esercizi e stati focus/mantenimento indipendenti; consultazione e modifica
non lo attivano automaticamente. L'azione esplicita Usa per allenarti sceglie
l'unico programma attivo. Creazione, rinomina ed eliminazione nella stessa
area; la selezione personale attuale viene conservata come primo programma.
Giorni, ciclo, ripetizioni e date restano globali; nessun riavvio del ciclo
al cambio programma. Pratiche e note restano comuni e non sono eliminate
con i programmi. Autorizzati tabella `custom_programs`, riferimento al programma
negli item manuali e nel profilo, RPC con controllo proprietario, componenti
in `components/programma/`, aggiornamenti delle route esistenti e test.
Migrazione `0057_named_custom_programs.sql` applicata dall'utente con esito
positivo e presenza di tabelle/colonne verificata tramite API in sola lettura.
Test PostgreSQL isolato, azioni server con I/O simulato e browser sulle pagine
reali in italiano/francese: 66 verifiche SQL, 47 scenari azioni, 24 scenari
runtime e smoke a 320/390 px. Passano anche 138 test unitari, regressioni
editor/allenamento, lint, typecheck e build. Commit e deploy richiesti dall'utente.
Nessuna nuova dipendenza o nuova route.

Rifinitura dopo verifica utente: rimosso il menu a tendina. Le scelte restano
visibili e vanno a capo, insieme a Nuovo programma. L'intestazione indica una
sola volta In allenamento: Esame oppure Personalizzato e nome. Nessun titolo,
etichetta descrittiva o badge Attivo ripetuto sotto; restano dettagli degli
esami e conteggio esercizi. La selezione evidenziata identifica il contenuto
consultato, mentre Usa per allenarti conserva l'attivazione esplicita.

**D18 — Landing pubblica per il pilota (2026-12-01):** sostituisce l'ipotesi
Carrd/Framer di §15.6. Progetto Next.js separato in `landing/`, stessa versione
di Next/React dell'app e nessuna dipendenza nuova, da pubblicare su Vercel Hobby
come progetto a sé (Root Directory `landing`); nessun codice, manifest o service
worker condiviso con `skill-practice`. Motivo: stessa identità visiva dell'app
(token e font copiati da `globals.css`) e schermate reali a costo zero, generate
con `npm run screens` renderizzando le pagine di `skill-practice` in sola lettura
con dati dimostrativi, senza dati di produzione né marchio FESK. Contatti:
WhatsApp ed email compaiono solo se configurati, il modulo solo con Resend; il
primo pulsante apre direttamente il canale principale (WhatsApp, poi email, poi
modulo). La build di produzione si ferma se manca ogni canale o se un valore
impostato non è valido; senza JavaScript il modulo invia un POST a `/richiesta`.
Diffusione iniziale su invito, peer to peer: finché l'informativa non ha
titolare, base giuridica e conservazione (variabili `PRIVACY_*`) le pagine
restano `noindex` con sitemap vuota. Prima di renderla indicizzabile valgono i
trigger di §15.2. La landing offre IT, FR, DE, EN ed ES con URL per lingua,
scelta iniziale dal browser e selettore persistente. Variabili e procedura in `landing/README.md`.

### 2.2 Decisioni aperte ⚠️

| # | Decisione | Opzioni | Impatto | Priorità |
|---|-----------|---------|---------|----------|
| **D5** | **SRS "vero" per review/maintenance** | A) Rotazione semplice (ultima pratica). B) Intervalli crescenti tipo Anki/Chessable | Letteratura supporta SR per skill motorie. B = differenziatore reale ma più complesso. Sprint 3 corretto. **Sprint 1.12:** i 3 livelli (focus/review/maintenance) sono stati semplificati a 2 (focus/maintenance). SRS reale resta come decisione futura | 🟢 Sprint 3 o oltre |
| **D7** | **Player video** | YouTube embed accettato in v3. Verificare se loop/slow-mo diventano frustranti dopo 30 giorni di uso personale. Eventuale switch a MP4 self-hosted con player custom | Se uso personale rivela frustrazione → riapertura decisione | 🟢 Dopo 30 giorni di uso |

---

## 3. STACK TECNOLOGICO

| Componente | Scelta | Note |
|------------|--------|------|
| Frontend | Next.js 14+ App Router + TypeScript | — |
| UI | Tailwind CSS + shadcn/ui | Componenti accessibili pronti |
| Lingue | next-intl, italiano/francese | Cookie + browser, cataloghi UI, date e contenuti authored con fallback |
| PWA | Service worker statico + manifest | `public/sw.js` registrato in produzione; `next-pwa` rimosso il 2026-06-02 |
| Database | Supabase (PostgreSQL + Auth) | Auth predisposta multi-utente |
| Push reminder | Web Push + VAPID + Supabase `pg_cron`/`pg_net` | Cron esistente ogni 15 minuti; invio server-only via `web-push` |
| Video | YouTube unlisted embed | Zero infrastruttura video |
| Calendario federale | Feed iCalendar pubblico, parser `ical.js` solo server | Snapshot Supabase, promemoria solo su eventi scelti |
| Hosting | Vercel | Free tier |
| Landing pubblica | Next.js separato in `landing/`, Vercel Hobby | Vedi D18; nessun codice condiviso con l'app |
| Monorepo | No | Singolo progetto |

**Esplicitamente escluso:** Supabase Storage video, signed URL, API route video, compressione/upload, CDN proprio.

**Note Next 16 (versione installata: 16.3.6 con Turbopack):**
- Aggiornamento di sicurezza del 2026-09-27: Next.js ed `eslint-config-next` fissati a `16.3.6`, React e React DOM a `19.2.8`. La scelta include le correzioni successive a `16.2.4`, compresa GHSA-vcvr-r3jv-pc5j; nessuna nuova funzionalità sperimentale attivata.
- `middleware` rinominato in `proxy` (file `src/proxy.ts`, era `src/middleware.ts`)
- `cookies()`, `headers()`, dynamic route `params` sono ora `Promise` (da `await`are)
- Tailwind v4 (config via `globals.css` `@theme`, niente `tailwind.config.ts` per shadcn)
- shadcn preset usato: **Nova** (Lucide + Geist), base color: **neutral**
- `npm run dev` forza `next dev --webpack`: Turbopack dev ha dato panic locale su `/login`; `npm run build` resta verde con Turbopack
- Cache persistente Turbopack delle build disattivata (`turbopackFileSystemCacheForBuild: false`): il 2026-11-07 ha riutilizzato CSS obsoleto sia in locale sia su Vercel. La verifica pubblica del rilascio include i CSS effettivamente collegati dall'HTML.
- Dal 2026-12-21 l'app e la landing usano `next/font/local` con file WOFF2 e licenze in `src/app/fonts/` in ciascuna radice di deploy. La CI esegue le due build di produzione. Dettagli su ideogrammi e sottoinsiemi in `docs/architecture.md`.
- `next-pwa` **rimosso il 2026-06-02** (era fermo al Pages Router, incompatibile con App Router/Next 16, mai importato). Offline locale implementato con `public/sw.js` + `ServiceWorkerRegister`
- Per breaking changes complete vedi `skill-practice/node_modules/next/dist/docs/01-app/`

---

## 4. MODELLO DATI

### 4.1 Strutture statiche (seed authored)

Aggiornato a Sprint 1.5 (curriculum FESK, due discipline). I tipi reali — in snake_case mirror del DB — sono in [src/lib/types.ts](../skill-practice/src/lib/types.ts).

```typescript
type Discipline = "shaolin" | "taichi"

type PracticeMode = "solo" | "paired" | "both"

type SkillCategory =
  | "forme" | "tui_fa" | "po_chi" | "chin_na"
  | "armi_forma" | "armi_combattimento"
  | "tue_shou" | "ta_lu" | "chi_kung" | "preparatori"

type School = {
  id: string
  name: string                        // "FESK"
  description: string | null
}

type Skill = {
  id: string
  school_id: string
  name: string                        // nome cinese traslitterato
  name_italian: string | null
  category: SkillCategory
  discipline: Discipline
  practice_mode: PracticeMode
  description: string | null
  video_url: string                   // YouTube unlisted (video primario)
  video_label: string | null          // label del video primario (solo se 2 video)
  secondary_video_url: string | null  // 2o video: ruolo paired o esecuzione alt.
  secondary_video_label: string | null
  thumbnail_url: string | null
  teacher_notes: string | null
  estimated_duration_seconds: number | null
  minimum_grade_value: number         // gradi anche negativi (Chieh, Mezza Luna)
  display_order: number
  created_at: string
}

type ExamProgram = {
  id: string
  school_id: string
  discipline: Discipline
  grade_value: number
  level_name: string
  description: string | null
  grade_from: string | null
  grade_to: string | null
}

type ExamSkillRequirement = {
  exam_id: string
  skill_id: string
  default_status: "focus" | "maintenance"
}
```

> ⚠️ **Nota implementazione SQL:** in TypeScript `skills` è array embedded per comodità. In Supabase/PostgreSQL deve essere una **tabella separata** `exam_skill_requirements (exam_id, skill_id, default_status)` come junction table. **Non** usare campo JSONB: rende impossibile queryare/aggiornare i livelli in modo pulito quando il numero di esami e skill cresce.

### 4.2 Strutture dinamiche (per utente)

```typescript
type PlanMode = "exam" | "custom"

type UserProfile = {
  id: string
  school_id: string
  display_name: string
  assigned_level_shaolin: number      // grado Shaolin corrente
  assigned_level_taichi: number       // 0 = non praticato
  preparing_exam_id: string | null    // esame Shaolin in prep
  preparing_exam_taichi_id: string | null
  plan_mode: PlanMode                 // dual persistence (mig 0011)
  role: "student" | "instructor" | "admin"
  last_news_seen_at: string | null
  created_at: string
}

type UserPlanItem = {
  id: string
  user_id: string
  skill_id: string
  status: "focus" | "maintenance"
  source: "exam_program" | "manual"
  is_hidden: boolean
  last_practiced_at: string | null
  added_at: string
}

type PracticeLog = {
  id: string
  user_id: string
  skill_id: string
  date: string                        // "2026-04-25"
  completed: boolean
  personal_note: string | null        // Sprint 2 (D6)
  reps_target: number | null          // null = log libero senza schedule
  reps_done: number                   // default 0
  created_at: string
}

// Sprint 1.13: chiave logica unica (user_id, skill_id, date).
// Query range supportate da indice (user_id, date).
// Pratica libera retroattiva: completed=true, reps_target=null, reps_done=0.

type TrainingSchedule = {
  user_id: string
  weekdays: number[]                  // ISO 1=Lun ... 7=Dom
  cadence_weeks: 1 | 2 | 4             // Lunghezza ciclo (Sprint 1.12)
  reps_per_form: number                // 1-10, snapshot del valore attuale
  exam_disciplines: Discipline[]       // discipline incluse nella schedule (mig 0015)
  start_date: string                   // YYYY-MM-DD
  end_date: string                     // YYYY-MM-DD
  created_at: string
  updated_at: string
}

type NotificationPreference = {
  user_id: string
  training_reminders_enabled: boolean
  reminder_time: string                 // HH:mm, default 09:00
  time_zone: string                     // default Europe/Rome
  include_exercise_names: boolean
  created_at: string
  updated_at: string
}

type PushSubscriptionRecord = {
  id: string
  user_id: string
  endpoint: string
  p256dh: string
  auth: string
  user_agent: string | null
  created_at: string
  last_seen_at: string
  revoked_at: string | null
}
```

### 4.3 Predisposto Sprint 2/3

```typescript
type NewsItem = {
  id: string
  schoolId: string
  title: string
  body: string
  type: "event" | "announcement"
  publishedAt: Date
  eventDate?: Date
  eventLocation?: string
  pinned: boolean
}
```

### 4.4 Account / privacy (Sprint 1.11)

```typescript
type AccountDeletionRequest = {
  id: string
  userId: string
  status: "pending" | "resolved" | "cancelled"
  requestedAt: Date
  resolvedAt?: Date
  note?: string
}
```

Tabella `account_deletion_requests` (migration `0016_profile_account_privacy.sql`):

- RLS: l'utente può `INSERT`/`SELECT` solo le proprie richieste; gli admin (`user_profiles.role = 'admin'`) possono `SELECT`/`UPDATE` tutte le richieste.
- Indice unique parziale su `(user_id) WHERE status = 'pending'`: massimo una richiesta pendente per utente.
- Cancellazione effettiva non automatica: la richiesta è un evento auditabile, l'admin esegue la pulizia manualmente.

La stessa migration aggiunge un trigger `prevent_user_profile_privilege_changes` su `user_profiles` che blocca l'aggiornamento di `role` e `school_id` quando il chiamante è il proprietario autenticato. **Limite noto:** il trigger blocca anche un admin loggato che tenti di modificare il proprio `role`/`school_id` dalla UI. Per cambi privilegi serve operatività via service role (Supabase dashboard / SQL Editor). Accettabile finché l'admin è il founder; da rivedere quando arriveranno admin di scuola.

### 4.5 Calendario federale e promemoria scelti (2026-11-07)

Migration `0049_federation_calendar.sql`, applicata dall'utente e verificata con
primo import di 52 eventi. `federation_events` conserva UID/occorrenza unici,
titolo, descrizione, luogo, timestamp UTC, giornate inclusive nel fuso della
fonte, flag giornata intera/annullato e `synced_at`. Sono eventi pubblici della
federazione dell'istanza: lettura agli autenticati, scritture solo service role.
`federation_event_reminders` collega utente/evento con chiave primaria composta
e RLS proprietario; inserimento solo per eventi futuri non annullati.

`notification_deliveries` aggiunge `event_id` e `kind=event_reminder`: deduplica
per evento/dispositivo, mantenendo quella giornaliera degli allenamenti.
RPC `sync_federation_events` atomica e riservata al service role: ID stabili,
snapshot obsoleti ignorati, eventi rimossi marcati annullati senza cancellare
preferenze o storico. Altre federazioni hanno istanze isolate, come da D14.

---

## 5. STRUTTURA CARTELLE PROGETTO

Snapshot al 2026-05-16. La pianta è descrittiva, non esaustiva: alcuni file utility minori sono omessi. Per la lista canonica delle convenzioni di posizionamento vedi `skill-practice/CLAUDE.md`.

```
skill-practice/
├── CLAUDE.md                           # Regole di progetto (vincoli stack, struttura, scope)
├── docs/
│   ├── ui-system.md
│   └── access-control-checks.md
├── public/
│   ├── manifest.json
│   ├── icons/                          # 192, 512, maskable
│   ├── sw.js                           # Service worker statico (offline base)
│   └── favicon.ico
├── src/
│   ├── proxy.ts                        # Auth gate + refresh sessione Supabase (Next 16: ex middleware.ts)
│   ├── app/
│   │   ├── layout.tsx                  # Shell HTML + provider
│   │   ├── page.tsx                    # Landing → /hub o /onboarding
│   │   ├── globals.css                 # Tailwind v4 @theme + tokens FESK
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── forgot-password/page.tsx
│   │   ├── (legal)/                    # Pagine pubbliche legali (Sprint 1.11)
│   │   │   ├── privacy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   ├── cookies/page.tsx
│   │   │   └── disclaimer/page.tsx
│   │   ├── (app)/                      # Route group protetto da proxy
│   │   │   ├── layout.tsx              # Layout app + BottomNav + AppHeader condizionale
│   │   │   ├── onboarding/page.tsx
│   │   │   ├── hub/page.tsx              # Home permanente con tile
│   │   │   ├── today/page.tsx            # Allenamento
│   │   │   ├── calendar/page.tsx         # Calendario unificato (Sprint 1.14)
│   │   │   ├── library/page.tsx          # Scuola Chang: catalogo con DisciplineToggle + filtri
│   │   │   ├── programma/page.tsx        # Programma personale (entry CTA setup)
│   │   │   ├── plan/
│   │   │   │   ├── exam/page.tsx       # Editor piano da esame (Sprint 1.7)
│   │   │   │   └── custom/page.tsx     # Editor piano custom (Sprint 1.7)
│   │   │   ├── progress/page.tsx         # Tab Progressi (Sprint 1.8)
│   │   │   ├── skill/[skillId]/page.tsx
│   │   │   ├── profile/
│   │   │   │   ├── page.tsx            # Account, gradi, lingua, sicurezza, privacy
│   │   │   │   └── export/route.ts     # Export JSON dati utente (Sprint 1.11)
│   │   │   ├── sessions/setup/page.tsx   # Setup schedule allenamento
│   │   │   └── news/page.tsx             # Bacheca (D4)
│   │   ├── auth/
│   │   │   ├── callback/route.ts       # Magic link / OAuth callback con allowlist `next`
│   │   │   ├── confirm/route.ts        # Invite/recovery token_hash
│   │   │   └── update-password/page.tsx
│   │   └── api/cron/training-reminders/route.ts
│   ├── components/
│   │   ├── ui/                         # shadcn-managed (non modificare a mano)
│   │   ├── primitives/                 # Primitive UI custom (Chip, OptionCard, SegmentedNav, FormSelect, Disclosure)
│   │   ├── nav/BottomNav.tsx
│   │   ├── landing/                    # Hero / CTA / lock screen
│   │   ├── hub/                        # Tile, grid, background
│   │   ├── today/                      # TodaySkillCard, TodayVideoDisclosure (video di ripasso chiuso di default), PracticeCheckButton, RepsCounter, ecc.
│   │   ├── sessions/                   # WeekdayChips, CadencePicker, RepsStepper, SetupForm, ResetScheduleSection, PlanFormsSection
│   │   ├── calendar/                   # Calendar, CalendarDayPanel, CalendarEventCard, PracticeCompletionToggle, AddFreePracticeSheet
│   │   ├── library/                    # DisciplineToggle, LibraryFilters, GradeSection, LockedGradeSection, ProgramSkillRow, CatalogMarkerLegend
│   │   ├── programma/                  # ProgramSelector, ProgramManagement, CustomProgramItemStatus
│   │   ├── plan/                       # Editor piano (exam/custom)
│   │   ├── progress/                   # Visualizzazioni progresso
│   │   ├── skill/                      # VideoPlayer (unica variante attiva), badge livello/stato
│   │   ├── profile/                    # GradeEditor, LocaleSwitcher, ChangePasswordSection, PrivacyDataSection, TrainingReminderSettings, SignOutButton
│   │   ├── news/                       # BulletinHeader, comunicazioni + badge unread
│   │   ├── legal/                      # LegalLinks, LegalPage
│   │   ├── pwa/                        # ServiceWorkerRegister, TrainingReminderPrompt
│   │   └── shared/                     # AppHeader (House Lucide), AppHeaderConditional, AppRouteSkeleton, EmptyState, MetricStrip
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── admin.ts                # service-role client per cron/server-only
│   │   │   ├── server.ts               # createServerClient (RSC + Server Actions)
│   │   │   └── middleware.ts           # helper per src/proxy.ts
│   │   ├── queries/                    # Lettura da Server Components
│   │   │   ├── skills.ts
│   │   │   ├── exam-programs.ts
│   │   │   ├── plan.ts
│   │   │   ├── practice-log.ts
│   │   │   ├── calendar.ts             # DayView calendario (Sprint 1.14, ex journal.ts)
│   │   │   ├── federation-events.ts    # Eventi pubblici e promemoria dell'utente
│   │   │   ├── training-schedule.ts
│   │   │   ├── user-profile.ts
│   │   │   ├── progress.ts             # Aggregati progresso
│   │   │   ├── news.ts
│   │   │   ├── push-notifications.ts
│   │   │   └── account.ts              # Deletion request (Sprint 1.11)
│   │   ├── actions/                    # Mutation: Next.js Server Actions
│   │   │   ├── auth.ts                 # Login, password reset/update (Sprint 1.10)
│   │   │   ├── plan.ts                 # add / hide / change-status
│   │   │   ├── practice.ts             # mark done + reps
│   │   │   ├── calendar.ts             # retroattiva / pratica libera (Sprint 1.13-1.14)
│   │   │   ├── federation-events.ts    # Opt-in/rimozione promemoria evento
│   │   │   ├── training-schedule.ts
│   │   │   ├── profile.ts
│   │   │   ├── onboarding.ts
│   │   │   ├── news.ts
│   │   │   ├── push-notifications.ts
│   │   │   └── account.ts              # Richiesta cancellazione (Sprint 1.11)
│   │   ├── skill-video.ts              # Varianti video, selezione ?v=2 e miniature locali (puro, P2)
│   │   ├── practice-logic.ts           # Logica pura di rotazione legacy (testata, non invocata da /today con schedule obbligatoria)
│   │   ├── session-scheduler.ts        # getScheduledSession(date, schedule, items) puro
│   │   ├── calendar-logic.ts           # DayView calendario (puro, testato)
│   │   ├── progress-logic.ts           # Maturità piano, streak, readiness
│   │   ├── session-progress.ts
│   │   ├── grades.ts                   # Mapping grado ↔ nome (Chieh, Mezza Luna, …)
│   │   ├── auth-validation.ts          # Validazione email/password (NIST baseline)
│   │   ├── onboarding-state.ts         # isProfileOnboarded (puro)
│   │   ├── landing.ts                  # resolveLandingDestination (puro)
│   │   ├── youtube.ts                  # watch?v= → embed/
│   │   ├── marker-visuals.ts           # Marker sistema per library
│   │   ├── push-client.ts              # Browser permission + subscription helper
│   │   ├── push-notifications.ts       # Tipi/helper payload promemoria
│   │   ├── training-reminder-sender.ts # Cron sender server-only
│   │   ├── ical-events.ts             # Parser puro ICS, timezone/ricorrenze/eccezioni
│   │   ├── federation-event-sync.ts   # Import server-only da feed pubblico configurato in brand
│   │   ├── federation-event-logic.ts  # Date, disponibilita' e payload promemoria eventi
│   │   ├── event-reminder-sender.ts   # Invio eventi scelti, indipendente dagli allenamenti
│   │   ├── date.ts | labels.ts | ui-classes.ts | perf.ts
│   │   ├── types.ts                    # Tipi condivisi (DB + UI)
│   │   └── utils.ts
├── supabase/
│   └── migrations/                     # 57 migrations (0001–0057)
├── scripts/
│   ├── generate-fesk-seed.mjs          # Genera 0004_seed_fesk.sql da curriculum-mapping-fesk.md
│   ├── sync-federation-events.mjs     # Primo import/manuale, nessun invio push
│   └── ui-audit.mjs
├── tests/browser/                    # Regressioni UI con azioni e push simulate
├── .env.local.example
├── next.config.ts
├── postcss.config.mjs                  # Tailwind v4
├── components.json                     # shadcn (preset Nova, base color neutral)
├── tsconfig.json
└── package.json
```

### 5.1 Migrations (cronologia)

Sequenza aggiornata al 2026-06-03. **0001–0028 applicate** via SQL Editor Supabase (CLI non in PATH, vedi `feedback_db_changes_workflow`).

| # | Nome | Scopo |
|---|------|-------|
| 0001 | `schema` | Tabelle base + RLS attiva su tutte |
| 0002 | `seed_school_skills` | Seed iniziale Wing Chun (storico, superato da 0004) |
| 0003 | `schema_evolve_fesk` | Pivot a FESK: enum `discipline`, `practice_mode`, rinomina `minimum_level → minimum_grade_value`, nuove categorie |
| 0004 | `seed_fesk` | Seed FESK generato da `scripts/generate-fesk-seed.mjs` |
| 0005 | `plan_mode` | `user_profiles.plan_mode` (exam/custom) — Sprint 1.7 |
| 0006 | `news_reflections` | Tabelle `news_items`, `weekly_reflections` + read-state (D4, D6) |
| 0007–0011 | `*_exam_programs` / `*_plan_persistence` | Evoluzioni Sprint 1.7: esami incrementali, dual plan persistence |
| 0012 | `training_schedule` | Tabella schedule + reps su `practice_logs` — Sprint 1.9 |
| 0013–0014, 0020 | `*_skill_video_urls` | Popolamento URL video FESK |
| 0015 | `training_schedule_exam_disciplines` | `exam_disciplines: Discipline[]` su schedule |
| 0016 | `profile_account_privacy` | Trigger anti-privilege-change + `account_deletion_requests` — Sprint 1.11 |
| 0017 | `harden_incremental_exam_plans` | Vincoli aggiuntivi su piano da esame |
| 0018 | `allow_review_exam_selection` | (pre-1.12) |
| 0019 | `simplify_plan_status` | Drop `review`, solo `focus`/`maintenance` — Sprint 1.12 |
| 0021 | `practice_logs_unique` | Unique `(user_id, skill_id, date)` + indice `(user_id, date)` + RPC atomica — Sprint 1.13 |
| 0022 | `progress_aggregates` | RPC `count_practice_days`, `current_practice_streak` server-side |
| 0023 | `rls_subselect_uid` | Wrap `auth.uid()` in `(SELECT auth.uid())` — pattern Supabase performance |
| 0024 | `skills_composite_index` | Indice composito `(school_id, discipline, minimum_grade_value DESC, display_order)` |
| 0025 | `top_practiced_skills` | RPC classifica skill praticate — Sprint 1.15 |
| 0026 | `training_reminder_push_notifications` | Preferenze reminder, subscription push e storico delivery — Sprint 1.16 |
| 0027 | `more_skill_video_urls` | Popolamento URL video FESK aggiuntivi |
| 0028 | `multitenant_isolation` | ✅ **Applicata il 2026-06-03.** Track B isolamento multi-tenant: RLS letture statiche per-scuola, `WITH CHECK` tenant su `user_plan_items`/`practice_logs`, `handle_new_user` da metadata invito, `save_custom_selection` per scuola, `account_deletion_requests.school_id` + policy admin per scuola. NO-OP in single-tenant; barriera reale alla 2ª federazione |
| 0029 | `more_skill_video_urls` | Popolamento URL video FESK (Po Chi 10-11, Shaolin 8-10 Lu, Ti Kung, Mei Hua fond., Sho Hung) |
| 0030 | `skill_secondary_video` | Colonne `video_label`, `secondary_video_url`, `secondary_video_label`: una skill puo' avere 2 video etichettati (ruoli paired o esecuzioni alternative) |
| 0031 | `more_skill_video_urls` | Video FESK aggiuntivi + primi 2 skill a doppio video (Tan Tao Tui Pang Fa, Shuang Tao 1 Lu) |
| 0032 | `extra_weapon_fundamentals` | 4 skill "fondamentali" armi fuori programma cinture: categoria `preparatori` ("Altro"), grado-sentinella `99` (`EXTRA_GRADE_VALUE`), sezione "Altro" in libreria |
| 0049 | `federation_calendar` | Eventi pubblici federali, promemoria selettivi con RLS, sync atomica service role e deduplica delivery per evento |
| 0050 | `i18n_content_and_notifications` | Traduzioni authored e lingua promemoria; applicata su conferma utente |
| 0051 | `invite_locale` | Lingua assegnata con i gradi nell'invito e inizializzazione preferenza account; controlli positivi confermati dall'utente |
| 0052 | `protect_profile_access` | Campi amministrativi del profilo protetti; esecuzione e controlli confermati dall'utente |
| 0053 | `finite_training_dates` | Dominio delle date e guardia streak; esecuzione e controlli confermati dall'utente |
| 0054 | `guard_exam_promotion` | Esame atteso e lock nelle promozioni; esecuzione e controlli confermati dall'utente |
| 0055 | `validate_training_dates` | Validazione dei CHECK sulle date storiche; esecuzione riuscita confermata dall'utente |

> **0028 applicata il 2026-06-03** (single-tenant: no-op, verificato con smoke test). Quando arriverà la 2ª federazione, l'invito utenti deve passare `school_id` (e `display_name`) nei `user_metadata`, altrimenti con più scuole `handle_new_user` fallisce di proposito.

> **0033–0047** non sono ancora elencate riga per riga in questa tabella. Da notare: **0047 `list_locked_skill_outline`** aggiunge una RPC `SECURITY DEFINER` che ritorna la sola struttura (nome, grado, categoria — niente video/note) delle skill **oltre** il livello in preparazione, così la libreria può mostrarle come anteprima **bloccata** (sezione "Livelli successivi", righe sbiadite non cliccabili) senza esporre i contenuti, che restano protetti da `skills_read` (0040/0046) e dal gate `isSkillWithinLevelScope` sullo skill detail. La query `listLockedSkillOutlineForDiscipline` ingoia l'errore se la RPC non è applicata (ritorna vuoto), quindi il deploy non rompe la libreria. **Va applicata a mano nel SQL Editor Supabase.**

### 5.2 Note vincolanti sulla struttura

Aggiornamento UI 2026-05-11:

- `src/components/ui/` resta riservato ai componenti shadcn-managed.
- Le primitive UI custom del progetto vanno in `src/components/primitives/<Name>.tsx` con PascalCase.
- `src/components/shared/` resta per shell/app/layout e asset identitari, non per primitive UI pure.
- Regole UI sono in `skill-practice/docs/ui-system.md`.

- **Route groups `(auth)` e `(app)`**: separano pagine pubbliche da protette. `src/proxy.ts` (ex `src/middleware.ts`, rinominato in Next 16) redirige verso `/login` qualunque rotta sotto `(app)` se la sessione manca.
- **`lib/supabase/`**: client distinti per RSC/Server Actions (`server.ts`), proxy (`middleware.ts`) e operazioni service role (`admin.ts`). Nessun browser client inutilizzato.
- **`lib/queries/` + `lib/actions/`**: lettura via Server Components senza hook, mutation via Server Action. Per questo `hooks/` è ridotto a 2 file: hook tipo `useSkills`/`useUserPlan` sarebbero anti-pattern in App Router (riscaricano dati già nel server tree).
- **Componenti raggruppati per feature** (`today/`, `library/`, `skill/`, ecc.): quando arrivano news/admin in Sprint 2-3, una directory flat esplode. Ogni nuovo componente va nella sotto-cartella della feature, non nella root di `components/`.
- **Seed in SQL**: il curriculum FESK deriva dalla mappatura di dominio e dalle migrazioni, non da esempi TypeScript nel piano.
- **Niente `src/data/`**: i dati statici stanno in DB (Supabase), non nel bundle.
- **Niente `helpers/`, `services/`, `api/` custom**: la convenzione del progetto è `queries/` (read) + `actions/` (write). Punto.

---

### P2 — Scheda video (implementato il 2026-11-07)

Un solo player nella scheda skill, varianti valide selezionate con `?v=2`,
`SegmentedNav` con sostituzione della history e scroll conservato. Il cambio
variante riavvia solo il player, senza modificare pratica o note della tecnica.
Gestione di principale/secondario mancanti e parametri ripetuti, validazione
rigorosa degli URL YouTube, collegamento diretto al secondo video da `/today`
e conservazione della query nel redirect al login per sessioni scadute.
Miniature facoltative solo da file raster locali in `public/video-thumbnails/`
(Opzione 2A), associate al solo video principale; nessuna richiesta Google prima
di Play. Player alto almeno 200 px, etichette delle varianti leggibili su mobile.
La scheda passa la nota di oggi alla finestra note già esistente. I controlli di
velocità personalizzati sono descritti nel successivo P2.2; nessuna dipendenza
o migrazione aggiunta.

Verifiche: lint, typecheck, 90 test, build di produzione e confronto ui:audit
senza nuove segnalazioni; rendering server della pagina con fixture per tutte
le combinazioni video, e smoke HTTP del redirect al login con query conservata.
La verifica visiva autenticata su mobile resta da fare: il servizio di controllo
browser non ha esposto una finestra utilizzabile durante l'intervento.

## 6. LOGICA CENTRALE

### P2.2 e P3 — Implementati il 2026-11-07

- P2.2: controlli velocità `0,5× / 0,75× / 1×` solo dopo Play e solo se
  supportati. Loader condiviso `lib/youtube-api.ts`, player client locale
  `components/skill/YouTubePlayback.tsx`, fallback all'iframe normale se l'API
  non risponde. Stato confermato dall'API, reset a 1× al cambio video e pulizia
  coordinata con React. Nessuna richiesta Google pre-play o nuova dipendenza.
- P3 ridotto su richiesta dell'utente: titoli leggibili, sottotitolo italiano
  solo se presente e non ridondante, un unico link per riga e menu separato
  con target 44×44. Durate valide e disponibilità coerente anche quando esiste
  soltanto il video secondario. Logica di presentazione in `lib/skill-presentation.ts`.
- Esclusi P3.2 (etichette In coppia / Solo-coppia) e P3.4 (badge/evidenza grado
  in preparazione). Il grado successivo resta il riferimento implicito, senza
  ulteriori informazioni nelle liste. Nessuna modifica a scope, gradi o RLS.

Criterio UX concordato: privilegiare l'azione del momento e la leggibilità;
non aggiungere etichette o metriche solo perché il dato è disponibile.
Verifiche: lint, typecheck, 95 test, build, confronto ui:audit e collaudo
Chromium con componenti reali e API simulata (320/375/390 px, link, touch,
privacy pre-play, più player, errori e smontaggio). Verificato anche un video
dimostrativo YouTube reale con cambio confermato a 0,5×. Non è un collaudo
autenticato su telefono fisico. Nessuna nuova dipendenza o migrazione.

### Progressi e storico della pratica (2026-12-19)

Implementato in `/progress` senza nuove rotte o tabelle. Mese, Anno e Dall’inizio
con filtro per disciplina, giorni e forme distinte, barre temporali, elenco
espandibile con date e ripetizioni registrate, cinque aree a barre o radar.
Le aree misurano giorni distinti e possono sovrapporsi. Ciclo e continuità
recente restano indipendenti dai filtri. Vedi la [ricerca](reference/design/progressi.md)
e il [prototipo su dati simulati](reference/design/progressi.html).

Componenti in `components/progress/`, logica pura in `lib/practice-history.ts`,
letture paginate e aggregate sul server nelle query di progresso, con RLS
dell'utente e senza note personali. Nessuna nuova libreria grafica. Mantenere
UI italiana e francese, calendario e accesso alle schede tecniche.

### Forme studiate (2026-12-20)

In Scuola l’allievo può spuntare le singole forme, incluse quelle imparate
agli stage dei gradi successivi. La spunta è personale, reversibile, indipendente
da allenamenti, livello e video. Il passaggio di grado non aggiunge spunte.
In Progressi una barra mostra la quota di forme segnate sull’intero programma
delle discipline attive, con dettaglio del grado successivo. Il periodo
selezionato riguarda soltanto la pratica.

Migrazione `0059_studied_forms.sql`, tabella privata per utente e forma,
lettura limitata a ID, disciplina, grado e spunta. In `components/library/`
aggiungere il comando separato dalla scheda. In `components/progress/`
aggiungere il riepilogo, anche per chi non ha ancora registrato allenamenti.
Includere le spunte nell’esportazione del profilo.

### P4 — Progressi essenziali (implementato il 2026-11-07)

Il riepilogo del ciclo usa un solo contatore delle sessioni completate rispetto
a quelle previste fino a oggi, accompagnato da una barra accessibile. Nessuna
percentuale visibile o metrica aggiuntiva; prima della prima sessione prevista
mostra un messaggio anziché 0/0. Il calendario senza pratica nei 90 giorni mostra
un messaggio e un link ad Allenamento al posto della griglia vuota.
Esclusi "Da rinfrescare", copertura del piano e nuove intensità/legende calendario.
Nessuna modifica alle query o alla logica di completamento.

Verificati lint, typecheck, 95 test, build locale e audit UI senza nuovi rilievi.
Collaudo Chromium dei componenti a 320/375/390 px: nessuna sessione prevista,
avanzamento zero/parziale/completo, valori accessibili, calendario con/senza
pratica e link ad Allenamento da 44 px. Skeleton del ciclo allineato al riepilogo.

Durante P4 il deploy e' stato rinviato esplicitamente dall'utente:
`skill-practice/vercel.json` ha usato temporaneamente `git.deploymentEnabled:
false` per consentire commit e push senza pubblicazione. Il blocco viene rimosso
nel rilascio finale del Profilo, autorizzato il 2026-11-07, che include anche P4,
P5, la correzione della selezione personale e i materiali glass.

### P5 — Navigazione (implementato il 2026-11-07)

La quinta voce della barra inferiore diventa Profilo. Bacheca resta accessibile
dalla campanella nell'intestazione, con nome accessibile e stato attivo su
`/news`; gli avvisi delle nuove comunicazioni restano in Allenamento.
Scelta essenziale A: nessun pallino globale, query nel layout o nuova funzione.
Home, hub e associazioni delle altre quattro voci restano come prima.
Commit e push fanno parte dell'intervento; il deploy resta rinviato.
Verificati lint, typecheck, 95 test, build e audit UI; collaudo Chromium delle
destinazioni attive, header nascosto sul hub, target 48 px e layout 320/375/390 px.

### Editor del programma personale — Correzione implementata il 2026-11-07

Il filtro grado mantiene il Set React, ma smonta i checkbox degli altri gradi.
`saveCustomSelectionFromForm` riceve soltanto gli input `skillIds` presenti nel
DOM; la RPC `save_custom_selection` elimina dalla disciplina modificata le voci
assenti nel payload. Riprodotto in browser con dati fittizi: 2 selezionati tra
due gradi, salvataggio da un grado invia 1 ID; tornando a Tutti ne invia 2.

Scelta dell'utente: mantenere soltanto la selezione manuale, senza pulsanti
Seleziona/Deseleziona visibili o altre azioni collettive. I checkbox visibili
restano input reali; gli ID selezionati nascosti dal filtro vengono inviati come
input hidden senza duplicati. Il contatore riguarda l'intera disciplina
visualizzata, indipendentemente dal grado filtrato. Le selezioni delle altre
discipline restano preservate; la RPC continua a salvare solo quella corrente.
Il filtro ricade su Tutti se il grado attivo non esiste nella nuova disciplina.
Durante il salvataggio filtri e spunte sono bloccati; un errore conserva le scelte
anche dopo il reset automatico dei form React. Si può salvare la
rimozione manuale di tutte le scelte precedentemente salvate nella disciplina.
Regressione browser in `skill-practice/tests/browser/custom-selection.smoke.mjs`,
con dipendenze di test locali già disponibili in `tools/video/`.
Il pulsante di cancellazione va a capo sui telefoni stretti, senza uscire dallo
schermo. Verificati lint, typecheck, 95 test, build, audit UI invariato e test
Chromium del modulo reale con azioni simulate (nessuna scrittura al database):
payload tra gradi senza duplicati, cambio disciplina, deselezione manuale,
riapertura dai dati inviati, errore e blocco durante salvataggio, layout a
320/375/390 px. Nessuna migrazione; commit e push, deploy ancora rinviato.

Le forme da stage già accessibili non richiedono un nuovo tipo di programma.
Per account limitati, contenuti oltre il livello successivo restano soggetti a
scope e RLS; un eventuale accesso a singole tecniche assegnato dall'istruttore
richiede un intervento separato. Non rimuovere i controlli di accesso del catalogo.

### Materiali glass discreti — Implementati il 2026-11-07

Materiali condivisi in `globals.css`, derivati dai token del tema: barre opache
all'86% (navigazione 88%), blur 16 px; pannelli al 95%, blur 18 px; saturazione,
riflessi e ombre contenuti. Etichette secondarie delle barre appena più chiare,
con contrasto della navigazione superiore a 5:1 anche sul bianco sottostante.
Corretto l'ordine delle dichiarazioni WebKit/standard nel CSS compilato e la
precedenza del materiale sullo sfondo generato dei pannelli. Ricette condivise
fuori dai layer Tailwind, con variante navigazione tramite soli token.

Base opaca senza supporto al filtro; trasparenza ridotta, contrasto aumentato e
colori forzati gestiti anche per gli overlay modali. Pannelli senza transizioni
dei filtri. Tema scuro/oro, pulsanti, card, layout e logica dati conservati;
nessuna nuova dipendenza, modifica ai componenti generati o migrazione.

Verificati lint, typecheck, 95 test, build, audit UI invariato, regressione del
modulo personale e Chromium isolato con componenti reali/dati demo: stili
calcolati, contrasto, tastiera/focus, preferenze di accessibilità, ramo opaco
simulato e layout a 320/375/390 px e landscape 844×390. Screenshot esaminati.
WebKit non installato: resta da confrontare la resa su Safari/iPhone fisico.
Piano operativo temporaneo eliminato dopo le verifiche, come richiesto;
regole risultanti in `skill-practice/docs/ui-system.md`. Commit e push inclusi,
deploy ancora rinviato.

### 6.1 "Oggi fai questo" (`practice-logic.ts`)

Input: tutte le `UserPlanItem` non nascoste dell'utente.

Algoritmo:
1. Tutte le skill con `status = "focus"` → mostrate **ogni giorno**
2. Skill con `status = "maintenance"` → **rotazione**, le 4 meno praticate (`sortByOldestPractice` + `slice(0, 4)`)

**Nota:** modulo puro mantenuto e coperto da test; attualmente `/today` richiede una schedule attiva (`TodayEmptyState` se assente). La distribuzione attiva (con cicli, pesi e algoritmo deterministico) è in §6.4 (`session-scheduler.ts`).

### 6.2 Generazione piano da esame (RPC Postgres)

Quando l'utente seleziona un esame:
1. Per ogni `ExamSkillRequirement` del programma → crea una `UserPlanItem` con `source: "exam_program"` e `status` dal `defaultStatus`
2. L'utente può aggiungere skill manualmente → `source: "manual"`
3. L'utente può nascondere singole skill → `isHidden: true` (non eliminate, ripristinabili)
4. Cambio esame → vecchie `UserPlanItem` con `source: "exam_program"` archiviate, nuove generate

### 6.3 Filtro livello (UI only, non security)

Tutti i query lato client filtrano: `skill.minimumLevel <= user.assignedLevel`. Non è protezione: è UX per non sovraccaricare l'allievo con contenuti non rilevanti.

### 6.4 Schedulazione sessioni (`session-scheduler.ts`)

Quando l'utente completa il setup in `/sessions/setup`, una riga in `training_schedule` definisce giorni della settimana, durata, cadenza e ripetizioni. La funzione pura `getScheduledSession(date, schedule, items)` distribuisce le forme con **distribuzione pesata 2:1**:

- Ogni skill **focus** compare 2 volte nel ciclo, ogni **maintenance** 1 volta
- Algoritmo Bresenham-like per spaziare le occorrenze ed evitare cluster e duplicati nella stessa sessione
- Clamp del peso a `slotCount` per gestire il caso edge `cycle_weeks=1` con `weekdays=[1]`
- Forme per sessione = `ceil((N_focus * 2 + N_maint * 1) / (weekdays.length * cycle_weeks))`
- `cadence_weeks` rappresenta ora la "lunghezza ciclo" (label rinominata in UI come **"Lunghezza ciclo"**)

Sostituisce `getTodayPractice` (§6.1) per gli utenti con schedule attiva. Il modello corrente usa due stati: focus e maintenance.

---

## 7. NAVIGAZIONE E UI

### 7.0 Hub e header globale

Da Sprint 2.x esiste `/hub`, home permanente con 6 tile (Oggi, Programma, Scuola Chang, Progressi, Bacheca, Profilo). La landing CTA `Entra` reindirizza qui per utenti onboardati. Da `/hub` si raggiunge ogni area.

In tutte le pagine `(app)/*` tranne `/hub` è montato `AppHeader`: barra non-sticky con casetta Lucide cliccabile (sinistra → torna a `/hub`) e campanella Bacheca (destra → `/news`). È non-sticky di design: l'AppHeader scrolla via per non collidere con la sticky pre-esistente su `/today`.

Correzione implementata il 2026-11-07: anche il hub mostra la campanella Bacheca,
integrata a destra nell'intestazione esistente, senza barra aggiuntiva o Home.
La tile Bacheca resta. I due accessi superiori usano `Button` ghost con target
48×48 px e nome accessibile; nessun badge, contatore, query o notifica aggiunti.
Verificati lint, typecheck, build e collaudo Chromium con pagina reale/query
simulate: link e focus da tastiera, tile esistente, assenza della barra globale
sul hub, stato attivo su `/news` e `/calendar`, nomi lunghi e layout 320/375/390/844 px.

### 7.1 Bottom navigation

```
[ Allenamento ]  [ Programma ]  [ Scuola ]  [ Progressi ]  [ Profilo ]
```

La barra conserva 5 slot e include Profilo. Bacheca si raggiunge dalla campanella nell'header, dagli avvisi in Allenamento e dalla tile del hub. Non è presente un pallino globale dei non letti; il layout non aggiunge query.

`/calendar` non occupa uno slot BottomNav: è il calendario generale dell'app. Si raggiunge dalla Bacheca, da `/today` (sticky header) e da `/progress` (bottone "Apri calendario").

Revisione richiesta il 2026-11-08: Bacheca riunisce Avvisi (`/news`) e
Calendario (`/calendar`) con intestazione e navigazione condivise
`components/news/BulletinHeader.tsx`. Comunicazioni mostra anche fino a tre
prossimi eventi federali, con date e dettagli/promemoria del calendario esistente.
Nessuna duplicazione degli eventi in `news_items` o nuova rotta/tabella.
Il calendario mantiene allenamenti e pratica libera; aprirlo non segna le
comunicazioni come lette. La campanella e' attiva su entrambe le viste.

Dal 2026-11-07 comprende gli eventi del calendario ufficiale FESK nell'anno
corrente e successivo. Un'icona nella cella segnala gli eventi; titolo, orario
italiano e luogo compaiono nel giorno, i dettagli nel Sheet condiviso. Nessun
filtro o nuova dashboard. L'anteprima in Bacheca riusa lo stesso snapshot.
Eventi e pratica restano indipendenti.
Home usa `House` Lucide e lo stesso `Button` ghost della campanella; la landing
usa `Button` per Entra e conserva il logo integro, senza blur sul marchio.

Fonte e fuso sono in `brand.calendar`. `ical.js` gestisce VTIMEZONE, ricorrenze,
eccezioni e fine esclusiva all-day solo sul server. Il cron esistente sincronizza
al massimo una volta all'ora; host HTTPS fisso, redirect negati, limite 2 MB e
timeout 10 s. Un errore conserva lo snapshot e sospende i soli avvisi eventi.
Query e azioni dedicate sono `lib/queries/federation-events.ts` e
`lib/actions/federation-events.ts`. Primo import manuale: `npm run sync:events`.

Ricordamelo e' una scelta esplicita per ogni evento: avviso il giorno prima,
all'orario/fuso salvati nel Profilo. Nessun avviso per eventi annullati o iniziati;
il comando compare solo prima della scadenza del promemoria. Gli avvisi degli
allenamenti mantengono il loro interruttore: disattivarli non revoca le push
degli eventi. Cambiare l'orario comune non attiva gli allenamenti. Logout revoca
la sottoscrizione del dispositivo per entrambi. Nessuna push reale nei test.
Gli eventi scelti sono inclusi nell'export dei dati personali; l'informativa
descrive i due opt-in e i rispettivi comandi di disattivazione. La landing in
orizzontale compatta logo e spazi per mantenere Entra visibile senza scroll.

### 7.2 Tab "Oggi"

```
┌─────────────────────────────────┐
│  Ciao [nome]       Livello 2    │
│                                 │
│  OGGI — Martedì                 │
│                                 │
│  📌 FOCUS                       │
│  ┌───────────────────────────┐  │
│  │ Siu Nim Tao — Sez. 3      │  │
│  │ ┌─────────────────────┐   │  │
│  │ │  ▶ YouTube embed    │   │  │
│  │ └─────────────────────┘   │  │
│  │ 💡 "Polso fermo nel       │  │
│  │     Fak Sao"              │  │
│  │              [ ✅ Fatto ] │  │
│  └───────────────────────────┘  │
│                                 │
│  🔄 RIPASSO                     │
│  [card simili]                  │
│                                 │
│  ─────────────────────────────  │
│  📋 Questa settimana: 2/4 ✅    │
└─────────────────────────────────┘
```

### 7.3 Tab "Libreria"

Toggle in alto: `[ Il mio livello ]  [ Per esame ]  [ Tutto ]`

### 7.4 Tab "Profilo"

Riorganizzazione implementata il 2026-11-07: nome, email, scuola e gradi visibili;
Dettagli account, Lingua, Promemoria, Sicurezza e Privacy/dati apribili
indipendentemente. Dal 2026-11-08 Programma e Allenamento sono rimossi dal
profilo: hanno gia' le proprie aree; Calendario si raggiunge dalla Bacheca.
Esci resta visibile. `primitives/Disclosure.tsx` usa details/summary nativi,
stile Card condiviso e riapertura sugli esiti delle azioni, senza smontare i
campi. Lingua mostra solo il titolo e, all'apertura, `FormSelect` con la lingua
corrente selezionata, senza riepilogo o etichette visibili ripetute;
il selettore e' assente dall'header autenticato. Titoli dei pannelli e delle card
condividono tipografia e interlinea. Riepiloghi visibili per promemoria effettivamente
salvati; richiesta di cancellazione pendente riconoscibile anche da chiusa.
Nessuna nuova query, dipendenza, autorizzazione o migrazione. Verificati lint,
typecheck, 107 test, build e audit UI (solo la nuova primitiva aggiunge un
tap-feedback nella superficie consentita). Collaudo Chromium della pagina reale
con query/azioni simulate: cinque sezioni indipendenti, bozze, feedback asincrono,
riepiloghi salvati, tastiera, gradi bloccati, dati mancanti/lunghi, cancellazione
pendente, 320/375/390 px e landscape. Verificato anche il rendering server della
Disclosure senza JavaScript. Nessuna scrittura al database nel collaudo.
Piano operativo temporaneo e artefatti intermedi rimossi; regole nella guida UI.
Commit, push e rilascio finale Vercel autorizzati: rimosso il blocco temporaneo
degli auto-deploy. Esito del deployment tracciato dall'integrazione Vercel/GitHub.

### 7.5 Design rules

- Mobile-first, dark theme default
- Font grande, leggibile a colpo d'occhio
- Touch target minimo 48px
- Skeleton screens su caricamento
- Bordi arrotondati su card video
- Embed YouTube con `rel=0` (no video correlati a fine)
- Player video inline (no redirect a YouTube)

---

## 8. FLUSSO UTENTE

```
PRIMO UTILIZZO
├─ Login (Supabase Auth)
├─ Onboarding: "Vuoi preparare l'esame per il livello [X]?"
│    ├─ Sì → piano auto-generato → schermata "Oggi" piena
│    └─ No → schermata "Oggi" vuota + CTA libreria
└─ Default tab: Oggi

QUOTIDIANO
├─ Apre app → Tab "Oggi"
├─ Vede skill proposte con video embed
└─ Guarda → pratica → "Fatto"

RIPASSO LIVELLO PRECEDENTE
├─ Libreria → "Per esame" → tap livello inferiore
└─ Aggiunge skill desiderate al piano come "ripasso"

PIANO LIBERO
├─ Libreria → "Tutto" → naviga per categoria
└─ Seleziona skill → "Aggiungi al mio piano" → sceglie stato
```

---

## 9. SPRINT PLAN

### Sprint 1 — MUST HAVE

> Stato aprile 2026: Sprint 1 base completato; sono stati aggiunti sprint operativi 1.5-1.8 nei file dedicati in `plan/`.

#### Sprint 1.x operativo

- **1.5 — Curriculum FESK:** schema/tipi/UI/seed implementati; `0004_seed_fesk.sql` generato da `skill-practice/scripts/generate-fesk-seed.mjs` usando `plan/reference/domain/curriculum-mapping-fesk.md`.
- **1.6 — VideoPlayer custom:** implementato in `src/components/skill/VideoPlayer.tsx`; sostituisce `YouTubeEmbed` e carica YouTube solo dopo tap.
- **1.7 — UX Programma + Modalità di studio:** schema `0005_plan_mode.sql`, `/programma`, `/plan/exam`, `/plan/custom` e azioni RPC atomiche implementate; richiede migrations applicate per walkthrough reale.
- **1.8 — Tab Progresso:** `/progress` e BottomNav a 4 tab implementati con SVG/Tailwind, senza dipendenze chart.
- **1.9 — Schedulazione sessioni:** `0012_training_schedule.sql` (nuova tabella + reps su `practice_logs`), route `/sessions/setup`, algoritmo `lib/session-scheduler.ts` puro, reps tracking via `incrementRep`/`decrementRep`, link nel profilo. Nota 2026-05-10: la rotta `/sessions/calendar` originariamente prevista è stata unificata in `/calendar` (vedi 1.14).
- **1.10 — Auth password management:** flow completo per recovery, invite e change password. Pagine `/forgot-password`, `/auth/update-password`, sezione "Sicurezza" su `/profile`. Server actions `requestPasswordReset` / `updatePassword` / `changePassword`. Modifica `auth/callback/route.ts` con allowlist `next` (anti open redirect) e proxy con lista `AUTHENTICATED_ONLY`. Logica pura testabile in `lib/auth-validation.ts`. Provisioning solo admin (D8), invito via Supabase dashboard "Send invitation". Min password length 8 (D9).
- **1.11 — Profilo, account, privacy e documenti legali:** `/profile` esteso con card Account (email, scuola, ruolo, member date), Programma, Allenamento, Sicurezza, Privacy/dati. Migration `0016_profile_account_privacy.sql` con trigger immutabile su `role`/`school_id` (vedi §4.4 limite admin) e tabella `account_deletion_requests`. Export JSON dati utente via `/profile/export`. Pagine pubbliche `/privacy`, `/terms`, `/cookies`, `/disclaimer` con `[PLACEHOLDER: ...]` espliciti per dati titolare/DPO/retention/sub-processor (decisione D10). Logout client-side ora pulisce localStorage/sessionStorage/Cache best-effort; service worker non cachea navigazioni autenticate. Le condizioni ancora aperte sono in `skill-practice/docs/legal-review-2026-11-06.md`.
- **1.12 — Semplificazione PlanStatus (2 stati):** collassati `review` e `maintenance` in un singolo stato `maintenance`. Nuovo algoritmo distribuzione pesata 2:1 in `session-scheduler.ts`, formula deterministica per forme/sessione, nuova UI `PlanFormsSection` in `/sessions/setup` con toggle binario, label "Frequenza del ripasso" rinominata "Lunghezza ciclo". Migration `0019_simplify_plan_status.sql`.
- **1.13 — Diario generale e segna-pratica retroattiva:** route `/journal`, componenti `components/journal/*`, query `lib/queries/journal.ts`, action retroattive `lib/actions/journal.ts`, logica pura `journal-logic.ts`. `/sessions/calendar` diventa vista filtrata sulle sessioni con stessa DayView. Migration `0021_practice_logs_unique.sql` aggiunge unique `(user_id, skill_id, date)`, indice `(user_id, date)` e RPC atomica `update_plan_item_last_practiced_at`. **Superato il 2026-05-10 da 1.14**.

- **1.14 — Calendario unificato:** `/journal` e `/sessions/calendar` unificati in unica route `/calendar` (etichetta "Calendario"). Rinomina del dominio nel codice: `components/journal/* → components/calendar/*` (con `JournalCalendar → Calendar`, `JournalDayPanel → CalendarDayPanel`), `lib/queries/journal.ts → lib/queries/calendar.ts`, `lib/actions/journal.ts → lib/actions/calendar.ts`, `lib/journal-logic.ts → lib/calendar-logic.ts`, tipi `JournalDayView/JournalSkill → CalendarDayView/CalendarSkill`. Rimossi: prop `mode` di JournalCalendar, sottotitolo "X sessioni nel periodo", riepilogo periodo `SessionPeriodSummary`, bottone "Apri diario" da `/today` (resta accesso da sticky header). Aggiornati link in `/today`, `/progress`, `/profile` a `/calendar`.

  **Behavior change**: gli item che prima erano `review` (peso `0.75` in `progress-logic.ts statusMaturityScore`) ora sono `maintenance` (peso `1.0`). Risultato: `readinessPercent` cresce leggermente per utenti con piani migrati. Decisione consapevole: `maintenance` semanticamente significa "padroneggiata". Per ridurre il peso rivedere `progress-logic.ts:185`.
- **1.15 — Top practiced skills + ottimizzazioni DB:** RPC `top_practiced_skills(user_id, limit)` per classifica skill praticate (mig 0025), aggregati `count_practice_days` + `current_practice_streak` lato SQL (mig 0022), indice composito catalogo `(school_id, discipline, minimum_grade_value DESC, display_order)` (mig 0024), wrap `(SELECT auth.uid())` su tutte le policy RLS (mig 0023). plan: `docs/architecture.md`.
- **1.16 — Promemoria push allenamento:** Web Push opt-in per ricordare gli esercizi odierni non completati. Migration `0026_training_reminder_push_notifications.sql`, service worker `push`/`notificationclick`, prompt in `/today`, gestione in `/profile`, cron Vercel `/api/cron/training-reminders` con `CRON_SECRET`, invio via `web-push` e VAPID.
- **Refactor UI 2026-05-11:** unificazione grammatica button/segmented/chip/option card; tab disciplina come segmented control; CTA setup allenamento unificate; primitive UI in `components/primitives/`. Vedi `docs/ui-system.md`.
- **Visual identity FESK:** tema dark/gold applicato in `globals.css`, con overlay grain e componenti core meno arrotondati.

1. Setup: Next.js + Tailwind + shadcn/ui + PWA + Supabase
2. Schema database + seed data (skill, esami, scuola)
3. Login (Supabase Auth)
4. Onboarding (conferma livello + selezione esame)
5. Tab "Oggi": pratica guidata con focus/maintenance (review collassato in Sprint 1.12)
6. VideoPlayer responsive lazy YouTube
7. Bottone "Fatto" → log su database
8. Tab "Libreria" con tre modi: mio livello / per esame / tutto
9. Dettaglio skill: video + note + "Aggiungi al piano"
10. Filtro UI per livello
11. PWA manifest + installabilità

### Sprint 2

12. Piano libero: aggiungi/rimuovi/nascondi skill
13. **D6:** note personali post-pratica + reflection settimanale — implementate localmente in Sprint 2
14. Progresso settimanale + countdown esame — sostituito da Sprint 1.8 per le visualizzazioni progresso; countdown resta futuro perché manca una data esame nel modello dati
15. Bacheca news (eventi + comunicazioni federazione) — implementata localmente in Sprint 2

### Sprint 3

16. Pannello istruttore: assegna livelli, aggiungi note
17. Pannello admin: gestisci skill, esami dall'app
18. **⚠️ D5:** SRS reale per review/maintenance (intervalli crescenti)
19. Storico pratica con calendario
20. Offline mode base — implementato localmente con service worker statico; test mobile/deploy ancora da fare

---

## 10. ESCLUSIONI HARD

| Cosa | Perché NO |
|------|-----------|
| Video hosting/storage proprio | YouTube unlisted basta |
| Upload video dall'app | Idem |
| Signed URL / API route video | Non servono per contenuti unlisted |
| Pannello admin Sprint 1 | Gestione via Supabase dashboard finché serve |
| Push generiche/marketing | Ammessi solo promemoria allenamento opt-in D12 ed eventi scelti con Ricordamelo |
| Gamification (punti, badge, streak) | Non risolve il core, distrae |
| Chat / messaggistica | WhatsApp esiste |
| AI di qualsiasi tipo | Tecnologia non matura per MA, fuori scope |
| Marketplace | Mai |
| Community/social features | Fuori scope MVP, da rivalutare per scaling federazione |
| CI/CD complesso | Vercel auto-deploy da main basta |

---

## 11. KILL METRICS E VALIDAZIONE

### 11.1 MVP personale (immediato)

Nessuna metrica rigida. Valutazione soggettiva del founder dopo qualche settimana di uso reale: l'app risulta utile o no? Se la risposta è no, si scarta o si ripensa. Non serve numerare giorni di pratica — l'utilità si sente.

### 11.2 Scaling federazione (futuro, da `archive/04`)

- Test paper WhatsApp 14 giorni con 10-15 allievi: ≥ 30% pratica seguendo le indicazioni per ≥ 8 giorni su 14
- 3+ maestri su 5 intervistati riconoscono il problema con score ≥ 7/10
- Federazione disposta a pre-configurare curriculum e sponsorizzare 3+ scuole pilota

---

## 12. CURRICULUM E SEED

Il curriculum corrente e' FESK: [mappatura](reference/domain/curriculum-mapping-fesk.md),
generatore `skill-practice/scripts/generate-fesk-seed.mjs` e migrazioni SQL.
Il vecchio esempio Wing Chun e' stato rimosso; lo storico resta in Git.

---

## 13. ACCOUNT, COSTI E SETUP OPERATIVO

### 13.1 Costi totali per partire: 0€

Tutti i servizi sui rispettivi free tier:

| Servizio | Tier | Limite free | Cosa serve |
|----------|------|-------------|------------|
| Vercel Hobby | gratis | 100GB bandwidth/mese, build illimitate | Login GitHub |
| Supabase Free | gratis | 500MB DB, 50k MAU, 2GB egress/mese | Login GitHub, region Frankfurt EU |
| GitHub | gratis | repo privati illimitati | — |
| YouTube | gratis | upload illimitato, video unlisted | Account Google esistente |

Esauriti i limiti (improbabile per uso personale): Vercel Pro $20/mese, Supabase Pro $25/mese.

### 13.2 Niente di tutto questo

- **Apple Developer ($99/anno)**: PWA installabile da Safari (Aggiungi a Home), nessuno store
- **Google Play ($25 una tantum)**: PWA installabile da Chrome, nessuno store
- **Dominio custom**: opzionale (~€10/anno). Senza, vai su `<nome>.vercel.app`
- **Stripe**: no monetizzazione MVP
- **Hosting video**: YouTube unlisted basta

### 13.3 Setup checklist Sprint 1 — giorno 1

Eseguibile in ~30 minuti.

- [ ] Creare repo GitHub `skill-practice` (privato)
- [ ] `npx create-next-app@latest skill-practice --ts --tailwind --app --src-dir --eslint`
- [ ] Creare progetto Supabase su supabase.com (region: **Frankfurt EU**)
- [ ] Copiare URL + anon key + service role key in `.env.local`
- [ ] `npx shadcn-ui@latest init` (theme dark, base color slate)
- [ ] `npm install @supabase/supabase-js @supabase/ssr next-pwa`
- [ ] Importare repo in Vercel (auto-deploy da `main`)
- [ ] Aggiungere env vars in Vercel Project Settings → Environment Variables
- [ ] Verificare deploy: `<nome>.vercel.app` risponde

### 13.4 File `.env.local.example`

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...    # solo server-side, mai prefisso NEXT_PUBLIC_
```

`.env.local` in `.gitignore`. Solo `.env.local.example` committato.

---

## 14. SECURITY BASELINE

### 14.1 Modello di minaccia

MVP personale single-user: rischio basso. Asset da proteggere:

- Account utente → Supabase Auth gestisce hash, sessioni, recovery
- Dati pratica utente (`UserPlanItem`, `PracticeLog`) → privati per utente, RLS-protected
- Contenuti video → unlisted, non sensibili (kata pubblicabili)

### 14.2 Auth

Supabase Auth email/password Sprint 1. Magic link aggiungibile Sprint 2.

Niente custom auth, niente JWT manuali. Il proxy in `src/proxy.ts` gestisce refresh sessione e redirect.

### 14.3 RLS policies obbligatorie

Da scrivere nella prima migration. RLS attivata su **tutte** le tabelle. Pattern raccomandato Supabase: wrappare `auth.uid()` in `(SELECT auth.uid())` per farlo valutare come InitPlan (vedi migration 0023).

```sql
-- Statici: read pubblico per authenticated
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "skills_read" ON skills FOR SELECT TO authenticated USING (true);

ALTER TABLE exam_programs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "exam_programs_read" ON exam_programs FOR SELECT TO authenticated USING (true);

ALTER TABLE exam_skill_requirements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "esr_read" ON exam_skill_requirements FOR SELECT TO authenticated USING (true);

-- Dinamici: solo proprietario (wrap (SELECT auth.uid()) per planner InitPlan)
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_profiles_owner" ON user_profiles FOR ALL TO authenticated
  USING (id = (SELECT auth.uid())) WITH CHECK (id = (SELECT auth.uid()));

ALTER TABLE user_plan_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_plan_items_owner" ON user_plan_items FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));

ALTER TABLE practice_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "practice_logs_owner" ON practice_logs FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
```

### 14.4 Env vars rules

| Pattern | Visibilità | Esempio |
|---------|-----------|---------|
| `NEXT_PUBLIC_*` | Bundle client (visibili a chiunque) | URL Supabase, anon key, VAPID public key |
| Senza prefisso | Server-only (Server Components, Actions, Route Handlers) | service_role_key, VAPID private key, CRON_SECRET |

`SUPABASE_SERVICE_ROLE_KEY`, `VAPID_PRIVATE_KEY` e `CRON_SECRET` mai esposti al client. Il cron promemoria deve passare da route handler server-only.

### 14.5 Security headers

In `next.config.js`:

```javascript
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

module.exports = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  }
}
```

Verifica grade A su securityheaders.com dopo deploy.

### 14.6 Trigger di upgrade security

| Evento | Azione |
|--------|--------|
| 2+ utenti reali | Audit RLS, magic link auth |
| Allievi <16 | Workflow consenso GDPR Art. 8 |
| Federazione paga | Audit security esterno, pen test, DPO |
| 10k+ MAU | Rate limiting (Upstash/Vercel), monitoring (Sentry), alerting |

---

## 15. COMPLIANCE E LEGALI (gating progressivo)

### 15.1 Stato attuale (Sprint 1.11)

MVP personale, founder unico utente, ma le **scaffolding legali sono già in app** in vista dell'apertura a utenti terzi. Pagine pubbliche disponibili senza login:

- `/privacy` — informativa GDPR Art. 13
- `/terms` — termini di servizio
- `/cookies` — cookie/storage policy
- `/disclaimer` — avvertenze pratica fisica

Tutto il testo non derivabile dal codice (titolare, DPO, retention, sub-processor, contatti, dati fiscali) è marcato con `[PLACEHOLDER: ...]`. **Le pagine non sono valide come documento legale finché i placeholder non vengono compilati e revisionati**; vedere `skill-practice/docs/legal-review-2026-11-06.md` per le condizioni aperte.

In `/profile` esiste la sezione **Privacy e dati** con:

- Export JSON dei dati personali (`/profile/export`).
- Richiesta cancellazione account → record auditable in `account_deletion_requests` (vedi §4.4), pulizia eseguita manualmente da admin.
- Link alle pagine legali.

### 15.2 Trigger per completare i placeholder

I `[PLACEHOLDER: ...]` vanno compilati **prima** del primo di questi eventi:

- Primo utente non-founder accede all'app (anche solo per test interno alla scuola)
- Si parla con federazione di pre-adozione
- Si raccolgono email per waiting list
- Si pubblica una landing page promozionale o si attiva indicizzazione SEO

### 15.3 Decisione documenti legali (vedi D10)

Pagine custom in-app, non iubenda. Costo zero ricorrente, contenuti specifici per pratica fisica e scuola. Trade-off: la conformità formale richiede una revisione da DPO/avvocato prima del lancio pubblico, mentre iubenda fornirebbe testo pre-validato. Rivedibile se la federazione richiede policy generata da fonte certificata.

Cookie banner serve **solo** se vengono introdotti cookie non strettamente necessari (analytics, tracking, marketing). Allo stato attuale `/cookies` documenta solo cookie tecnici Supabase + cache PWA + YouTube no-cookie on demand → nessun banner consenso.

### 15.4 Quando arrivano allievi minorenni (federazione)

Stop e consultare un avvocato data protection prima di shippare. Required:

- Consenso parentale GDPR Art. 8 (sotto 16 in IT, sotto 14 in DE — verificare per stato)
- Workflow onboarding con verifica età + email genitore
- DPA (Data Processing Agreement) con la federazione come titolare
- Designazione DPO se >250 record o trattamento sistematico

### 15.5 Hosting e data residency

- **Supabase region: una EU** (NON US). Configurare alla creazione progetto, non modificabile dopo. Validi: `Frankfurt EU`, `London eu-west-2`. Il progetto attuale (`nano`) è su `London eu-west-2` — UK ha adequacy decision con EU per GDPR ✓
- **Vercel**: edge globale per static, ma dati DB restano in EU
- **Backup Supabase**: automatici, stesso region
- Dichiarare nel privacy policy: "I dati sono ospitati in EU su Supabase (Frankfurt) e Vercel (edge globale, no storage)"

### 15.6 Landing page e hub

Per MVP personale: **landing minimale (hero+CTA) implementata** come "lock screen" identitaria su `/`.

Da Sprint 2.x la CTA "Entra" della landing reindirizza a `/hub` (era `/today`) per utenti onboardati. L'hub è una home permanente con 6 tile che mostrano le aree dell'app e fungono da crocevia panoramico.

Il flusso completo: landing `/` → Entra → `/hub` → scegli area → BottomNav per saltare fra aree → casetta Lucide in `AppHeader` per tornare al hub. Login/onboarding redirigono a `/hub`. Logout torna a `/` (landing).

L'AppHeader è non-sticky per evitare collisioni con sub-header sticky pre-esistenti.

Lo stato di onboarding è centralizzato in `src/lib/onboarding-state.ts` (helper `isProfileOnboarded`). Usato da landing, /hub, /onboarding per evitare check duplicati e inconsistenti.

Per il pilota con altre scuole: landing separata in `landing/` (Next.js su Vercel Hobby, vedi D18). Una pagina: value prop, schermate reali dell'app, pilota in tre passi, domande, contatto via WhatsApp/email e modulo opzionale. Non integrata nell'app.

---

## 16. DESIGN SYSTEM E TOOLING VISIVO

### 16.1 Approccio

Per MVP personale: zero branding, massima funzionalità. Identità visiva rifinita quando si va in pre-vendita federazione.

### 16.2 Componenti

Aggiornamento UI 2026-05-11: per coerenza con `CLAUDE.md`, `src/components/ui/` e' trattato come superficie shadcn-managed. Non aggiungere primitive custom in questa cartella e non modificarla a mano senza decisione esplicita. Le primitive custom vivono in `src/components/primitives/`.

shadcn/ui copiato nel repo (`src/components/ui/`). **Non è dipendenza npm** — è codice tuo, modificabile.

Setup minimo Sprint 1:

```bash
npx shadcn-ui@latest add button card sheet tabs avatar badge separator skeleton
```

Successivi (Sprint 2+): dialog, dropdown-menu, form, input, label, select, textarea.

### 16.3 Palette (dark default)

In `app/globals.css`:

```css
:root {
  --background: 0 0% 7%;          /* near-black */
  --foreground: 0 0% 95%;
  --card: 0 0% 10%;
  --primary: 0 65% 45%;            /* burgundy red — evoca arti marziali */
  --primary-foreground: 0 0% 98%;
  --accent: 35 85% 55%;            /* warm amber */
  --muted: 0 0% 15%;
  --muted-foreground: 0 0% 65%;
  --border: 0 0% 18%;
  --radius: 0.75rem;
}
```

Iterare su realtimecolors.com prima di committare. Verificare contrasto WCAG AA (text vs background ≥ 4.5:1).

### 16.4 Tipografia

```typescript
// app/layout.tsx
import { Geist, Geist_Mono } from 'next/font/google'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })
```

Scale:
- Body: 16px (1rem)
- Card title: 20px (1.25rem)
- Section heading: 24-28px (1.5-1.75rem)
- Tap target: minimo 48px

### 16.5 Iconografia

Lucide React (incluso con shadcn). Set Sprint 1:

| Concetto | Icona |
|----------|-------|
| Tab Today | `Home` |
| Tab Library | `Library` |
| Tab Profile | `User` |
| Practice done | `Check` / `CheckCircle2` |
| Time | `Clock` |
| Focus skill | `Flame` |
| Play video | `Play` |
| Add to plan | `Plus` |
| Hide skill | `EyeOff` |
| Show skill | `Eye` |
| Next/expand | `ChevronRight` |

### 16.6 Tooling per design

| Strumento | Quando usare | Note |
|-----------|--------------|------|
| **v0.dev** | Generare componenti complessi da prompt | Output shadcn-compatible, copia/incolla |
| **shadcn/ui themes** (ui.shadcn.com/themes) | Scegliere variante palette | Copia variabili CSS direttamente |
| **frontend-design** skill | UI di alta qualità su richiesta | Skill disponibile localmente — invocabile per task UI |
| **realtimecolors.com** | Iterare palette in tempo reale | Free, no signup |
| **stitch MCP** | Generare schermate da prompt | MCP installato — utile per mockup veloci |
| **Figma** | Solo se servono mockup high-fidelity | Skip-pabile per MVP |

### 16.7 Per scaling federazione

Quando si va in pre-vendita:
- Logo proper (wordmark + glyph) — Looka / Brandmark / illustrator manuale
- Mood board basato su identità federazione
- Palette curata con accessibilità WCAG AA verificata
- Iconografia custom per concetti specifici (forme, tecniche, esami)
- Mockup Figma di tutte le schermate prima di iterare V2

---

## 17. MANUTENZIONE

1. Leggere la richiesta corrente, questo piano, la strategia white-label e
   `docs/architecture.md`; verificare il codice prima di riaprire vecchie attivita'.
2. Svolgere un intervento autorizzato alla volta, proporzionato all'uso attuale.
3. Eseguire i controlli pertinenti: lint, typecheck, test e build per il codice.
4. Creare commit mirati e fare push su `main`, escludendo modifiche estranee.
   Vercel pubblica automaticamente; verificare CI e dominio pubblico.
5. Aggiornare i documenti correnti ed eliminare i piani conclusi e i file
   temporanei. Migrazioni, test di regressione e procedure ripetibili restano.

Lo storico delle implementazioni si consulta con `git log -- <percorso>` e
`git show <commit>:<percorso>`, senza duplicarlo in cartelle di piani completati.
