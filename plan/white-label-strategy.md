# Strategia White-Label, Multi-Scuola e Multi-Arte Marziale (v2)

**Status:** Attiva (Strategia architetturale e Go-To-Market canonica)  
**Ultimo aggiornamento:** 2026-12-09 (confermata architettura brand/UX `1B + B2`, `<SchoolMark />` e semplificazione Fase 1 Chang)  
**Stato codice di riferimento:** Migrazioni `0001`–`0057`, `src/lib/brand.ts`, `src/components/shared/SchoolMark.tsx`, `src/components/shared/PoweredByAttribution.tsx`, `src/app/manifest.ts`, `next-intl` (`it`/`fr`), `custom_programs`, `federation_events`, Web Push attive, suite SQL PGlite (`skill-practice/tests/sql/`).  
**Sostituisce:** versione v1 del 2026-11-04 (oltre ai precedenti `docs/architecture-multitenancy-readiness.md` e `plan/2026-06-13-white-label-multi-instance-strategy.md`, eliminati).

---

## 0. Regole Operative per Agenti AI (Zero Over-Engineering)

Leggi queste 6 regole prima di proporre o scrivere qualsiasi modifica legata a branding, scuole, video o dominio marziale:

1. **Niente astrazioni speculative in anticipo:** non implementare fasi future (né config multi-tenant in DB, né host routing, né tabelle multi-percorso, né provider video alternativi) finché l'utente non dichiara attivo il relativo trigger reale.
2. **Mai fare fork del repository:** tutte le scuole presenti e future condividono **un solo codebase** (`skill-practice/`). La personalizzazione avviene tramite configurazione e dati, mai clonando il codice.
3. **Niente SaaS prematuro, ma nemmeno illusione di scalare a 20 istanze manuali:** il modello a istanze isolate (*Silo*) vale solo per **1 → 3–4 organizzazioni anchor / federazioni** (con migrazioni automatizzate via Supabase CLI dal cliente #2). Da **4–5 singole scuole/ASD** si converge su **1 solo deploy Vercel (Host-based) + 1 DB Supabase Pro**.
4. **Mai dati riservati di clienti terzi nel repository pubblico:** programmi tecnici, email reali di allievi/maestri e configurazioni private di altre scuole non vanno mai committati in Git pubblico.
5. **Igiene immediata sul codice nuovo (oggi, costo zero):**
   - testi di identità/scuola vanno in `src/lib/brand.ts` (pronto a diventare lettura DB);
   - testi UI passano da `next-intl` (`src/lib/i18n/`), mai nuovi sistemi paralleli di stringhe;
   - colori e superfici passano dalle variabili CSS di `src/app/globals.css`;
   - **ogni nuova tabella condivisa di dominio deve includere `school_id` + policy RLS tenant-aware** (evitare nuove eccezioni come `federation_events` in `0049`);
   - **mai più `CREATE TYPE ... AS ENUM` Postgres** per concetti estensibili di dominio (preferire `text` + tabella lookup o `CHECK`);
   - logica dei gradi FESK resta confinata in `src/lib/grades.ts` e nelle funzioni SQL esistenti (`is_valid_grade_value`, `next_grade_value`, `is_skill_in_scope`).
6. **Preserva l'esperienza FESK in produzione:** qualsiasi evoluzione futura deve mantenere invariato il comportamento attuale per gli utenti FESK.

---

## 1. Strategia di Prodotto, Posizionamento e Go-To-Market

### 1.1 Perché NON vendere "White-Label puro" a tutte le scuole

Offrire white-label totale (brand invisibile, colori liberi, deploy dedicato, testi legali custom) a singole ASD con budget ridotti trasforma una startup SaaS in un'**agenzia software a margini negativi** e **spegne il canale organico più forte nelle arti marziali** (il passaparola visivo tra maestri e allievi a stage, esami e gare).

L'offerta si articola quindi in **due tier netti**:

| Tier | Target | Cosa include | Motore economico & marketing |
|---|---|---|---|
| **Co-Branded (*Default ASD — Modello `1B + B2`*)** | Singole scuole / ASD (30–150 allievi) | **Landing `/` e `/login` (`1B`):** stemma e nome scuola protagonisti + firma puramente tipografica a basso contrasto **"Powered by Skill Practice"** in fondo (senza doppio stemma grafico in competizione). **Interno (`B2`):** micro-badge piatto senza cornice pillola (`stemma 20px + nome breve`) in `AppHeader` e in cima a `/hub`. UI e palette dark/gold **100% standard** per tutte le scuole Chang. | **Unit economics sani** (setup in pochi minuti con 1 solo logo scuola) + **PLG Loop a CAC €0**: ogni scuola attiva porta maestri verso la landing B2B (`landing/`). |
| **White-Label Premium / Enterprise** | Federazioni e catene multi-sede (200+ allievi) | Stesso impianto UI `1B + B2`, ma con `showPoweredBy: false` (nessuna firma *Skill Practice*), dominio custom, eventuale istanza DB dedicata (Silo) se richiesta da contratto/DPA, onboarding assistito. | **Setup Fee (€500–1.500 una tantum) + Canone Annuale (€1.500–4.000+/anno)** che ripagano ampiamente il tempo founder e i costi isolati. |

### 1.2 Sequenza Commerciale (*Bowling Alley* — non saltare i birilli)

Anche se l'architettura sa esattamente come supportare il Taekwondo o il BJJ (Fase 3), **commercialmente l'espansione segue l'unfair advantage reale**:

1. **Birillo 1 — FESK (Oggi, Italia + Belgio/Arlon):** consolidare uso reale, retention a 6+ settimane e testimonianze di maestri.
2. **Birillo 2 — Scuole Kung Fu Chang indipendenti (~30 target già mappati in Italia/Europa):** massimo vantaggio competitivo — stesso lignaggio (fiducia immediata), **curriculum di 137 skill già pronto all'85–90%** (onboarding in 1 giorno invece di settimane), rete chiusa ad alto passaparola.
3. **Birillo 3 — Altre arti marziali tradizionali (solo dopo 3–5 scuole paganti nei Birilli 1–2):** prima discipline affini per cultura *"forme/kata + esami + tutela video"* (altri stili Kung Fu, Karate tradizionale, Kobudo), poi Taekwondo, Judo, BJJ.

### 1.3 Pitch di Vendita B2B, Rinnovo e Frizione PWA

- **Non vendere "un'app di allenamento", vendi ROI e controllo:**
  1. **Retention allievi (anti-abbandono):** un allievo che abbandona costa alla scuola €500–800/anno di retta; salvare anche solo 2 allievi/anno ripaga 2×–3× l'abbonamento.
  2. **Controllo anti-leak del patrimonio video:** ordine per grado e accesso revocabile (vedi §3.4).
  3. **Efficienza didattica:** meno tempo perso a rispiegare le basi o cercare video dispersi su WhatsApp/Drive.
- **Leva anti-churn per i rinnovi all'anno 2 — Report Mensile Aggregato:** prevedere (dalla Fase 2) un'email/vista mensile privacy-first al maestro/direttivo con KPI aggregati (*"questo mese 28 allievi hanno completato 142 sessioni a casa; 12 stanno preparando il prossimo esame"*). Senza prova numerica d'uso, i rinnovi B2B si basano sulle sensazioni.
- **Riduzione drop-off canale PWA (iOS/Android):** su iPhone (Safari → Condividi → Aggiungi a Home) e Android (Chrome → *Installa app* WebAPK, non semplice tab) l'attrito iniziale può far perdere metà delle installazioni e delle push. Prevedere una **micro-guida visiva in-app ("Installa sul telefono in 2 tocchi")** sensibile a iOS/Android quando `!standalone`.

---

## 2. Fotografia Reale dell'App Oggi (Stato `0057`)

### 2.1 Lo "Scheletro Universale" già pronto (~80% del prodotto)

Questi moduli sono già **indipendenti dal Kung Fu** e costituiscono il core invariante:

- **Motore ciclico deterministico (`src/lib/session-scheduler.ts`):** distribuzione pesata 2:1 (*focus* vs *mantenimento*) lungo `giorni × settimane`, verificato su 15.327 scenari. Solo `normalizeExamDisciplines` tocca i nomi delle discipline.
- **Doppio piano + Programmi personali multipli con nome (`0057_named_custom_programs.sql`):** `custom_programs` + `user_plan_items` (`exam_program` vs `manual`) rendono l'app **già compatibile con discipline modulari o senza esami rigidi** (routine gare, moduli tematici, ripassi mirati).
- **Sessione `/today`, Calendario unificato `/calendar` e Progressi `/progress`:** checklist giornaliera, log unico `(user_id, skill_id, date)`, pratica libera retroattiva, note insegnante/personali, streak e aggregati SQL (`0053`, `0055`).
- **Calendario eventi iCalendar (`0049_federation_calendar.sql`, `ical-events.ts`):** sync pubblico sicura con promemoria dedicati per evento.
- **Player video lazy a doppio riferimento (`src/lib/youtube.ts`, `VideoPlayer.tsx`):** utile tanto per forme Chang quanto per Poomsae/Kata + applicazioni.
- **Accesso chiuso, sicurezza e visibilità progressiva:** `user_invites`, `access_groups`, `profile_locked` (`0052`), `is_skill_in_scope` (`0046`), `list_locked_skill_outline` (`0047`), promozione con guardia esame atteso (`0054`), bacheca `/news`.
- **Notifiche Web Push in produzione (`0026`, `setup-push-cron.sql`):** VAPID + Supabase `pg_cron`/`pg_net` + Vault cifrato, finestra di recupero 90m con retry, revoca automatica al logout, whitelist SSRF, guida iOS, icona e `VAPID_SUBJECT` letti da `brand.ts`.
- **Infrastruttura multilingua (`next-intl`, `0050`–`0051`):** UI `it`/`fr` senza prefissi URL, traduzioni JSONB per contenuti authored (`skills`, `exam_programs`, `news_items`), lingua assegnata in invito (`user_invites.locale`) e sincronizzata con i promemoria.
- **Test SQL isolati su `@electric-sql/pglite` (`skill-practice/tests/sql/`):** base ideale per testare migrazioni e policy RLS in CI senza server esterni.
- **UI già adattiva e pronta per Co-Branding (`1B + B2`, implementata il 2026-12-09):**
  - `src/lib/brand.ts` + `src/app/manifest.ts` centralizzano nome, contatti, `logoUrl`, `iconMarkUrl`, `logoSurface` (`"transparent" | "light-badge" | "dark-badge"`), `logoShape` (`"emblem" | "wordmark"`), flag `platform.showPoweredBy` e `landing` (`ideogram`/`motto`/`subtitle` tutti opzionali);
  - `src/components/shared/SchoolMark.tsx` adatta automaticamente qualsiasi logo reale di ASD (toppe circolari, PNG asimmetrici, JPG a fondo bianco con piastra avorio `#f5f0e7`, banner orizzontali 4:1);
  - `src/components/shared/PoweredByAttribution.tsx` gestisce il credito tipografico discreto `Powered by Skill Practice` dietro flag (`true` di default — attivo anche su FESK verso `https://skill-practice-landing.vercel.app`; disattivabile su eventuali federazioni White-Label Enterprise);
  - `AppHeader.tsx` (centro barra tra `House` e `Bell`) e `/hub` (che nasconde `AppHeader`) mostrano il micro-badge piatto della scuola (senza cornice pillola, per evitare *false affordance* da dropdown/switcher per Apple HIG / NN/g);
  - `FeskLandingHero.tsx` (mantiene il bottone *"Entra"*) e `LoginForm.tsx` usano già `SchoolMark` e `PoweredByAttribution`;
  - `DisciplineToggle` si nasconde automaticamente se `< 2` discipline visibili; variabili CSS `@theme inline` in `globals.css`.

### 2.2 Debiti e Accoppiamenti Reali Oggi (5 aree esatte)

#### A. Identità visiva, asset statici e calendario (`brand.ts` + `public/`)
- Asset fissi in `public/`: `/icons/*`, `/icon.svg`, `/og-image.png`, `/logo-fesk.png` (il componente `SchoolMark` legge già `brand.logoUrl`/`iconMarkUrl`, ma per multi-scuola gli asset andranno spostati su Supabase Storage).
- `src/app/layout.tsx`: carica `Noto_Serif_TC` (già `preload: false`, quindi zero download se non ci sono ideogrammi) e font editoriali `Cormorant_Garamond` / `Spectral`.
- `src/app/globals.css`: palette dark/gold in `:root` — **confermata come standard unica per tutte le scuole Kung Fu Chang** (eventuali preset cromatici rimandati alla Fase 3 per altre arti marziali).
- `brand.calendar` (feed Google Calendar FESK) e `brand.translations` in `src/lib/brand.ts` sono ancora statici nel codice (`calendar` andrà reso opzionale per scuole senza feed iCal).
- `public/sw.js` (`CACHE_NAME = "fesk-practice-v7"`), `public/offline.html` e `supabase/email-templates/invite.html` (template email esterno).
- Il marchio *Cavallo di Fuoco* (`public/landing/cavallo-fuoco.svg`) è preservato per la landing B2B (`landing/`) e un'eventuale futura variante a dominio unico: non va affiancato allo stemma della scuola dentro `1B`.

#### B. Terminologia marziale dentro `next-intl`
- Con `0050`–`0051` i testi UI vivono in `src/lib/i18n/it.json` e `fr.json`. Alcune chiavi contengono ancora terminologia Chang/Kung Fu (*"forme"*, *"ripetizioni per forma"*). Non va creato un file `terminology.ts` parallelo: questi termini andranno gestiti come **override per scuola del namespace `domain.*` dentro `next-intl`**.

#### C. Categorie e semantica contatore ripetizioni
- Enum Postgres `skill_category` (`forme`, `tui_fa`, `po_chi`, `chin_na`, `armi_forma`, `armi_combattimento`, `tue_shou`, `ta_lu`, `chi_kung`, `preparatori`) e `isFormCategory` in `src/lib/session-progress.ts`.

#### D. Modello strutturale DB, drift `0049` e workflow migrazioni (`0001`–`0057`)
- **Binarismo `shaolin`/`taichi`** su `user_profiles`, `access_groups`, `user_invites`, `training_schedule`, RPC e script CLI (`invita-utenti.mjs`, `onboard-users.mjs`, `promote-after-exam.mjs`).
- **Scala numerica invertita FESK (`8..1, -1..-7, 0, 99`)** in `grades.ts` e in PostgreSQL (`is_valid_grade_value`, `next_grade_value`, `is_skill_in_scope`, `list_locked_skill_outline`).
- **Migrazioni `0001`–`0057` miste DDL + seed/video FESK** applicate manualmente via SQL Editor (nessuna CLI/CI automatica sui DB remoti).
- **Drift isolamento tenant in `0049_federation_calendar.sql`:** `federation_events` è stata creata **senza `school_id`** con RLS `USING (true)` e advisory lock globale in `sync_federation_events`. Va resa `school_id`-scoped prima di qualsiasi DB condiviso tra più scuole.

#### E. Contraddizione Video (YouTube Unlisted vs Paura del Leak P0)
- Il Lean Canvas (`VP6 / P0-6`) identifica la **paura che i video escano dal giro** come pre-condizione commerciale P0 per molti maestri. **YouTube unlisted non protegge dal leak:** l'URL embeddabile si estrae e si inoltra su WhatsApp in 5 secondi e rimane accessibile anche a chi lascia la scuola.

---

## 3. Architettura Target (Stato dell'Arte 2026 + Frontier)

### 3.1 Topologia di Deploy: Silo solo per 1–4 Anchor, Host-Based Multi-Tenant da 4–5 ASD

| Fase / Scala | Architettura | Perché è lo stato dell'arte |
|---|---|---|
| **1 → 3–4 grandi organizzazioni / federazioni** | **Silo Isolato:** 1 repo Git unico, 1 progetto Vercel + 1 progetto Supabase dedicato per federazione, **con migrazioni automatizzate via Supabase CLI + GitHub Actions dal cliente #2**. | Rispetta il limite reale di Supabase Free (max 2 progetti attivi) evitando di pagare \$10–25/mese × N progetti per piccole ASD. Ideale per federazioni che pagano canone alto o chiedono isolamento fisico/DPA. |
| **4–5+ singole scuole / ASD** | **Single Deploy + Host-Based Multi-Tenant (Vercel Platforms):** 1 solo deploy Next.js 16 (`proxy.ts` risolve il tenant dall'header `Host`: `scuola.tuodominio.it` o dominio custom) + **1 solo DB Supabase Pro (\$25/mese totali)** con RLS su `school_id`. | **Anche su deploy/DB condiviso ogni scuola mantiene la propria PWA nativa** (nome, icona Home, colori e manifest serviti dinamicamente da `manifest.ts` e `layout.tsx` in base all'`Host`). Un solo deploy, una sola migrazione SQL per tutte le scuole. |

*(Le grandi federazioni Enterprise possono continuare a girare in Silo isolato anche dopo l'attivazione del cluster multi-tenant condiviso, usando esattamente lo stesso codebase).*

### 3.2 Configurazione Tenant a Runtime (DB + Storage, NON file statici in Git)

Dal cliente #2, invece di creare cartelle statiche `src/tenants/<slug>/` che obbligano a committare dati di clienti nel repo e fare redeploy a ogni ritocco:

- **Tabella `schools` estesa** (con caching server-side per dominio/slug):
  - `slug text UNIQUE`, `custom_domain text UNIQUE`;
  - `brand_config jsonb` — `appName`, `shortName`, `federationName`, `supportEmail`, `lineageLabel`, `logoUrl`, `iconMarkUrl`, `logoSurface` (`"transparent" | "light-badge" | "dark-badge"`), `logoShape` (`"emblem" | "wordmark"`), `landing` (`motto`, `ideogram`, `subtitle` tutti opzionali), `calendar` (opzionale: `sourceUrl`, `feedUrl`, `timeZone`), e `themePreset` (rimandato alla Fase 3 per arti non-Chang; palette dark/gold unica e standard per tutte le scuole Chang);
  - `feature_flags jsonb` — `exam_mode` (default `true`), `federation_calendar`, `locked_outline`, `show_powered_by` (`true` per Co-Branded, `false` per White-Label Premium), `video_provider` (`'youtube' | 'bunny' | 'cloudflare'`);
  - `i18n_domain_overrides jsonb` — override opzionale del namespace `domain.*` di `next-intl` per lingua (es. `{ "it": { "unitSingular": "poomsae", "unitPlural": "poomsae" } }`).
- **Asset grafici (logo, icone PWA 192/512/maskable, OG image):** salvati in **Supabase Storage pubblico per tenant** (o CDN), referenziati da `manifest.ts`, `layout.tsx` e payload push.
- **Separazione netta Schema vs Seed:**
  - `supabase/migrations/` (baseline strutturale pulita, solo DDL/indici/RPC/RLS, zero dati di scuole);
  - seed e import di scuole terze conservati fuori dal repo pubblico ed eseguiti via script CLI privati.

### 3.3 Modello di Dominio Universale Multi-Arte (solo in Fase 3)

Per supportare discipline diverse dal Kung Fu Chang (Taekwondo, Karate, Judo, Kobudo, BJJ) mantenendo intatto FESK, si sostituiscono i vincoli FESK nel DB con **4 astrazioni guidate dai dati** (senza Postgres `ENUM` rigidi):

1. **`curriculum_tracks (id, school_id, slug, label, sort_order, unlock_ahead_ranks integer NULL)`:**
   - **Taekwondo / Judo / BJJ:** 1 riga → l'UI nasconde automaticamente ogni selettore di percorso.
   - **FESK:** 2 righe (`shaolin`, `taichi`) con `unlock_ahead_ranks = 1`.
   - **Politica di sblocco configurabile per percorso:** `unlock_ahead_ranks = 1` (FESK: vedi fino al grado successivo), `0` (solo grado attuale), `NULL` (catalogo aperto).
2. **`grade_levels (id, track_id, code, label, rank_order integer)`:**
   - `rank_order` sempre monotono crescente (`1` = grado base, `N` = grado massimo): in FESK `1 = "8° Chi" ... 9 = "1° Chieh" ... 15 = "2° Mezza Luna"`; in Taekwondo `1 = "10° Kup" ... 11 = "1° Dan"`.
   - RLS (`is_skill_in_scope`) diventa universale (`skill.min_rank_order <= user_rank_order + unlock_ahead_ranks`), e la promozione post-esame diventa semplicemente `rank_order + 1` senza logica `1 -> -1`.
3. **`user_track_progress (user_id, track_id, current_grade_id, preparing_exam_id)`:**
   - Sostituisce le coppie di colonne `*_shaolin` / `*_taichi` su `user_profiles`, `access_groups` e `user_invites`.
4. **`skill_categories (id, school_id, track_id NULL, slug, label, sort_order, tracking_mode text CHECK (tracking_mode IN ('reps','check','rounds','minutes')), est_minutes integer)`:**
   - Sostituisce l'enum `skill_category` e `isFormCategory()` in `session-progress.ts`, pilotando sia il contatore di sessione (*Forme/Poomsae/Kata* → `reps`; *Tecniche/Kibon/Chin Na* → `check`; *Sparring/Kyorugi* → `rounds`; *Chi Kung/mobilità* → `minutes`) sia la stima di durata.
   - Per arti modulari senza esami rigidi (es. BJJ, Muay Thai), `feature_flags.exam_mode = false` valorizza direttamente `custom_programs` (`0057`).

### 3.4 Video Provider Pluggabile (Risoluzione definitiva dell'Anti-Leak)

Per allineare l'architettura alla UVP del Lean Canvas (*"i video restano sotto il controllo della scuola"*), la strategia rimuove il veto ideologico sui signed URL e prevede un **Video Provider astratto** (da implementare solo quando la prima scuola paga per la protezione anti-leak):

- **Colonne su `skills`:** `video_provider text NOT NULL DEFAULT 'youtube'` (`'youtube' | 'bunny' | 'cloudflare'`), `video_url` / `video_external_id`.
- **Tier Base (`youtube`, €0 infrastruttura):** comportamento attuale YouTube unlisted (`youtube-nocookie.com`).
- **Tier Protetto B2B (`bunny` / `cloudflare`, costo stimato < €5/mese per scuola):**
  - **Signed URL a scadenza breve** (es. 10–15 min) generato server-side solo dopo verifica `is_skill_in_scope`;
  - **Domain locking** (il player rifiuta la riproduzione fuori dal dominio della scuola) + streaming HLS senza tasto *"Guarda su YouTube"*;
  - **Revoca immediata:** rimuovendo un allievo dall'app, non può più aprire alcun video.

### 3.5 Pratiche Frontier 2026 ad Alto ROI (Attivate al Bisogno)

In un mercato in cui il codice CRUD/PWA è replicabile rapidamente con agenti AI, il vero vantaggio competitivo sta in 4 leve operative ad alto impatto:

1. **AI Curriculum Ingestion CLI (Tool interno per Onboarding & Vendita):** script CLI offline (LLM + Structured Outputs JSON Schema + revisione umana del maestro) che trasforma il PDF/Word del programma d'esame + playlist video di una nuova scuola in una bozza strutturata di `tracks / grades / skills / exams` + traduzioni multi-lingua in ~15 minuti. **Impatto commerciale:** abilita la *"Demo personalizzata in 24h"* (*"Mandami il PDF del programma: domani provi la TUA app sul telefono"*), abbattendo il costo setup da 20 ore a ~1 ora.
2. **Suite PGlite in GitHub Actions CI:** eseguire l'intera catena di migrazioni + test di isolamento `school_id`, `is_skill_in_scope` e promozioni su `@electric-sql/pglite` a ogni PR (3 secondi, zero DB esterni), azzerando il rischio di leak tra gradi o tra scuole.
3. **Sandbox Demo Pubblica Zero-Login (`/demo`):** 1 grado fittizio con 4 tecniche dimostrative (read-only, zero auth) collegata al link *"Powered by [Piattaforma]"*, così ogni maestro curioso può provare `/today`, video e progressi in 30 secondi.
4. **Report Mensile Aggregato & AI Voice-to-Teacher-Notes (futuro):** report automatico mensile per i rinnovi B2B; in fase matura, acquisizione vocale rapida del maestro dopo lezione trascritta/strutturata in 3 punti dentro `teacher_notes` (vero moat di workflow legato all'abitudine del maestro).

---

## 4. Playbook Operativo di Implementazione e Rilascio Zero-Downtime

Questa sezione è il **manuale eseguibile** per partire senza ambiguità appena scatta un trigger reale, garantendo **zero interruzioni e zero regressioni su FESK in produzione**. Non anticipare mai le Fasi 1–3 prima del relativo trigger.

### 4.1 Contratto di Sicurezza e Rilascio (Obbligatorio per tutte le fasi)

1. **Staging dedicato a costo 0 €:** il 2° progetto gratuito di Supabase funge da **Staging** (schema identico + dati sintetici, zero utenti reali). Su Vercel le variabili `Preview` puntano a Staging, le `Production` a FESK. Nessuna PR viene mai provata sul DB di produzione.
2. **Migrazioni *Expand → Switch → Contract*:** nessuna migrazione SQL può fare `DROP` o `RENAME` di colonne/RPC usate dal codice live in produzione. Si rilascia sempre in passi separati: **(a) Expand** (solo aggiunte retrocompatibili + backfill), **(b) Switch** (deploy del nuovo codice applicativo), **(c) Contract** (rimozione dei campi legacy solo dopo ≥14 giorni di produzione stabile). Questo garantisce **rollback istantaneo in 1 clic su Vercel** in caso di bug applicativo.
3. **Pattern *Strangler Fig* con Fallback FESK:** ogni nuovo adattatore (`getTenantConfig()`, `video_provider`, `resolveTenantFromHeaders()`) deve fare fallback 1:1 al comportamento FESK attuale quando la configurazione DB è assente.
4. **Semaforo di Deploy (5 gate bloccanti prima di ogni merge su `main`):**
   - **Gate 1 — Static & Unit:** `npm run lint && npm run typecheck && npm test` (cwd `skill-practice/`).
   - **Gate 2 — Database & RLS su PGlite:** replay completo `0001..latest` + `node tests/database/invite-locale.mjs`, `npm run test:training-plan`, `node tests/database/named-programs.mjs`, `tests/sql/security-hardening.sql` (+ test cross-tenant dalla Fase 2 e equivalenza 1:1 in Fase 3).
   - **Gate 3 — Build Next.js:** `npm run build` verde in CI (con env fittizie).
   - **Gate 4 — Preview Smoke su Staging:** verifica su Preview URL Vercel (`/login`, `/today`, `/library`, `/profile`, `/manifest.webmanifest`).
   - **Gate 5 — Rollback Check:** conferma esplicita che la migrazione SQL è retrocompatibile col deploy Vercel precedente.

---

### 4.2 Step 0 — Hardening Pipeline di Rilascio (Prerequisito DevOps, ~2 ore)

- **Trigger:** eseguibile **anche subito** (unico intervento ammesso prima della Fase 1 perché non tocca 1 riga dell'app FESK, ma blinda i rilasci futuri).
- **Sequenza atomica:**
  1. **Vercel Git & Staging:** verificare in *Vercel → Settings → Git* che `Production Branch` sia `main` (senza caratteri spuri); creare il 2° progetto Supabase Free (**Staging**) e collegare le env `Preview` di Vercel a Staging.
  2. **CI completa (`.github/workflows/ci.yml`):** aggiungere:
     - job `db-tests` che installa `@electric-sql/pglite` (cartella temporanea fuori `package.json`, come già documentato in `skill-practice/docs/i18n.md`) ed esegue `tests/database/invite-locale.mjs`, `npm run test:training-plan`, `node tests/database/named-programs.mjs` e `tests/sql/security-hardening.sql`;
     - step `npm run build` con sole variabili placeholder (verifica bundling/SSR/manifest a ogni PR).
  3. **Passaggio da SQL Editor manuale a Supabase CLI (zero rischi su FESK):**
     - su entrambi i progetti (Staging e Production), collegare via `supabase link --project-ref <ref>` ed eseguire **`supabase migration repair --status applied 0001 ... 0057`** (registra le 57 migrazioni storiche in `supabase_migrations.schema_migrations` **senza rieseguirle** sui dati FESK);
     - aggiungere workflow GitHub Actions per `supabase db push` automatico su Staging ad ogni merge/PR e su Production con *GitHub Environment approval gate* manuale.
- **Definition of Done (DoD):** una PR di prova passa tutti i 5 gate del Semaforo di Deploy, applica una migrazione innocua su Staging e genera una Preview URL funzionante senza toccare FESK Produzione.

---

### 4.3 Fase 0 — Oggi: FESK (Italia + Belgio/Arlon)

- **Trigger:** stato attuale.
- **Refactoring multi-tenant richiesto:** **nessuno.**
- **Focus operativo:** chiudere i gate Arlon (`D15`/`D16` in `plan/current-plan.md`), raccogliere metriche d'uso reali e valutare una micro-guida in-app *"Installa sul telefono in 2 tocchi"* (iOS Safari vs Android WebAPK quando `!standalone`) se emerge attrito di installazione PWA.
- **Igiene di codice:** rispettare rigorosamente il §0 (in particolare: `school_id` + RLS su ogni nuova tabella di dominio e niente nuovi `ENUM` Postgres).

---

### 4.4 Fase 1 — Prima Scuola Kung Fu Chang Esterna (Silo Governato, ~3–5 giorni)

- **Prerequisito:** Step 0 completato + accordo confermato con una 2ª scuola/federazione Kung Fu Chang (Birillo 2) + scelta commerciale (*Co-Branded* default con *"Powered by"* oppure *White-Label Premium* con Setup Fee).
- **Sequenza PR atomiche (senza toccare il modello `shaolin`/`taichi`):**
  - **PR 1A — DB Expand (`0058_school_runtime_config.sql`):**
    - `ALTER TABLE public.schools ADD COLUMN` (tutte nullable o con default): `slug text UNIQUE`, `custom_domain text UNIQUE`, `brand_config jsonb`, `feature_flags jsonb NOT NULL DEFAULT '{}'::jsonb`, `i18n_domain_overrides jsonb NOT NULL DEFAULT '{}'::jsonb`.
    - Backfill della riga FESK coi valori correnti di `src/lib/brand.ts`. Zero impatto sul codice live.
  - **PR 1B — Strangler Fig su Brand & Asset Storage:**
    - Introdurre `src/lib/queries/tenant.ts` (`getTenantConfig()` cachato server-side con tag `tenant-config`) che legge da `schools` e fa **fallback 1:1 su `src/lib/brand.ts`** (la UI `1B + B2` — `SchoolMark`, `PoweredByAttribution`, `AppHeader`, `/hub`, `FeskLandingHero`, `LoginForm` — è già pronta!).
    - Collegare `getTenantConfig()` a `src/app/manifest.ts`, `src/app/layout.tsx`, `SchoolMark`, `AppHeader`, `/hub`, `FeskLandingHero` e `LoginForm`, rendendo opzionale `calendar` (nessun evento federale se `null`).
    - Asset grafici (logo, eventuale `iconMarkUrl` quadrato per scuole con banner orizzontali, icone PWA 192/512/maskable, OG) caricati su Supabase Storage pubblico per tenant; neutralizzare `CACHE_NAME` in `public/sw.js` e parametrizzare `invite.html`. La palette dark/gold resta **100% standard** per tutte le scuole Chang (niente preset cromatici in Fase 1).
  - **PR 1C — Baseline Schema Pulita & Provisioning Silo #2:**
    - Non riscrivere `0001`–`0057` su FESK: generare `supabase/baseline/schema-only.sql` (dump solo schema da PGlite a `latest`, zero dati FESK) per creare il DB pulito della Scuola #2, eseguire `supabase migration repair --status applied` fino a `latest` (così entrambi i Silo avanzano con le stesse migrazioni CI) e caricare il seed della Scuola #2 da uno script/storage **privato** (mai nel repo pubblico).
  - **PR 1D *(Opzionale, solo se anti-leak P0 richiesto dal cliente)* — Video Provider Pluggabile:**
    - Migrazione additiva `0059_skill_video_provider.sql`: `ALTER TABLE public.skills ADD COLUMN video_provider text NOT NULL DEFAULT 'youtube' CHECK (video_provider IN ('youtube','bunny','cloudflare'))` (tutte le 137 skill FESK restano `'youtube'` intoccate).
    - In `src/lib/queries/skills.ts` + `src/components/skill/VideoPlayer.tsx`, emettere Signed URL Bunny/Cloudflare server-side solo dopo verifica `is_skill_in_scope`.
- **DoD Fase 1:** tutti i test FESK (`npm test`, `test:i18n`, `test:profile`, PGlite) passano senza regressioni; la Scuola #2 gira dallo stesso branch `main` con proprio brand, preset colore e dati isolati.

---

### 4.5 Fase 2 — Da 4–5 Singole ASD (Host-Based Multi-Tenant, ~4–6 giorni)

- **Trigger:** ingresso della 4ª–5ª singola scuola/ASD (oltre cui N progetti Supabase isolati diventano antieconomici).
- **Sequenza PR atomiche:**
  - **PR 2A — Chiusura Drift `0049` (`federation_events`, Expand → Backfill → Tighten):**
    - Aggiungere `school_id uuid REFERENCES public.schools(id)` nullable a `federation_events`, backfill con UUID FESK, poi impostare `NOT NULL`, aggiornare RLS da `USING (true)` a `school_id = current_user_school_id()` e aggiornare l'advisory lock di `sync_federation_events` includendo `school_id` nella chiave hash.
  - **PR 2B — Test Isolamento Cross-Tenant su PGlite:**
    - Aggiungere `skill-practice/tests/database/tenant-isolation.mjs` in CI con 2 scuole sintetiche (A e B) verificando **0 righe visibili cross-school** su `skills`, `exam_programs`, `news_items`, `federation_events`, `access_groups`, `user_invites`, `user_plan_items`, `practice_logs`, `custom_programs`.
  - **PR 2C — Host Routing & Vercel Platforms:**
    - In `src/proxy.ts` e in un helper server `resolveTenantFromHeaders()`, mappare l'header `Host` al `school_id` (`fesk-practice.vercel.app` e `localhost` risolvono FESK di default).
    - `src/app/manifest.ts` e `src/app/layout.tsx` risolvono dinamicamente il tenant dall'`Host`, garantendo PWA installabile nativa per ogni scuola da **1 solo deploy Vercel + 1 Supabase Pro**.
  - **PR 2D — Leve PLG e Rinnovo B2B:**
    - Rotta pubblica read-only `/demo` (1 grado + 4 tecniche fittizie, zero auth) collegata al link `"Powered by..."`.
    - Query + invio mensile aggregato privacy-first al maestro/direttivo (*Report Mensile Scuola*).
- **DoD Fase 2:** due domini diversi sullo stesso deploy Vercel servono PWA, manifest, temi e dati completamente isolati; `tenant-isolation.mjs` verde in CI; FESK invariata.

---

### 4.6 Fase 3 — Prima Scuola di Altra Arte Marziale (Taekwondo/Karate/BJJ, ~1.5–2 settimane)

- **Trigger:** accordo concreto con una scuola che non usa `shaolin`/`taichi` o la scala `Chi/Chieh` (Birillo 3).
- **Sequenza PR atomiche (*Expand → Shadow Equivalence → Switch → Contract*):**
  - **PR 3A — DB Expand + Backfill + Dual-Write (zero impatto su FESK):**
    - Creare `curriculum_tracks` (con `unlock_ahead_ranks integer NULL`), `grade_levels` (`rank_order integer` crescente `1..N`), `user_track_progress`, `skill_categories` (`tracking_mode text CHECK (tracking_mode IN ('reps','check','rounds','minutes'))`, `est_minutes integer`, zero `ENUM`).
    - Backfill deterministico dei dati FESK (`Shaolin 8..1,-1..-7` → `rank_order 1..15`; `T'ai Chi 5..1,-1..-7` → `rank_order 1..12`; `unlock_ahead_ranks = 1`).
    - Trigger temporaneo di sincronizzazione tra vecchie colonne `user_profiles.assigned_level_*` / `preparing_exam_*` e `user_track_progress`, così il codice FESK live continua a funzionare invariato.
  - **PR 3B — Test di Equivalenza Matematica 1:1 su PGlite (Gate Bloccante):**
    - Creare `skill-practice/tests/database/domain-v2-equivalence.mjs` che verifica sull'intera matrice FESK (`15 gradi Shaolin × 12 gradi T'ai Chi × 137 skill × is_extra × all_school_content`) che `is_skill_in_scope_v2` (basata su `track_id` + `rank_order`) restituisca **il 100% degli stessi risultati booleani** della vecchia `is_skill_in_scope` (0 differenze ammesse).
  - **PR 3C — Switch App, RPC, `next-intl` & CLI:**
    - Spostare `is_skill_in_scope`, `list_locked_skill_outline`, `save_custom_selection`, `activate_exam_mode`, promozioni, `src/lib/grades.ts`, `src/lib/session-progress.ts`, form profilo/onboarding/setup e script CLI su `1..N` percorsi e `tracking_mode`.
    - Integrare `schools.i18n_domain_overrides` nel caricamento cataloghi di `src/lib/i18n/request.ts` (`next-intl`) per tradurre/personalizzare *forma / poomsae / kata* senza file paralleli.
    - Supportare `feature_flags.exam_mode = false` per discipline modulari (valorizzando `custom_programs` `0057`).
  - **PR 3D — AI Curriculum Ingestion CLI (Tool Interno):**
    - Script CLI offline (LLM + Structured Outputs JSON Schema + revisione umana del maestro) per convertire PDF del programma + playlist video della nuova scuola in file d'import validato in 24h.
  - **PR 3E — Contract (solo dopo ≥14 giorni di produzione senza errori):**
    - Migrazione di pulizia dedicata che rimuove i trigger dual-write, le colonne legacy `*_shaolin`/`*_taichi`, `is_valid_grade_value` e `next_grade_value`.
- **DoD Fase 3:** `domain-v2-equivalence.mjs` verde al 100% su FESK; una scuola non-Chang (es. Taekwondo 1 percorso Kup/Dan, nessun selettore disciplina visibile) gira sullo stesso codebase e passa tutti i 5 gate del Semaforo di Deploy.

---

## 5. Riferimento Rapido Decisioni FESK Attive (Stato `0057`)

Vincoli operativi FESK attualmente in vigore in produzione:

- **Prodotto e istanza:** `FESK Practice` (`info@feskfongttai.it`), deployato su `fesk-practice.vercel.app` (istanza Vercel/Supabase principale); la vecchia landing personale cavallo/Confucio resta preservata su `/landing-legacy`.
- **Accesso solo su invito pre-assegnato:** riga in `user_invites` (con gradi e `locale`) creata **prima** dell'invio invito Auth (`scripts/invita-utenti.mjs` / `onboard-users.mjs`); signup pubblico e anonimo disattivati, `handle_new_user` blocca signup senza invito `pending`.
- **Visibilità contenuti (`is_skill_in_scope`, `0046` + `0047` + `0052`):**
  - studenti (`content_access_mode = 'up_to_assigned_level'`, `profile_locked = true`): vedono le skill della disciplina praticata (`<> 0`) fino al **livello successivo** a quello posseduto, senza `Altro` (`is_extra = false`), più l'outline solo-titolo dei livelli futuri;
  - istruttori/maestri/admin abilitati (`content_access_mode = 'all_school_content'`, `can_view_extra_content = true`): vedono l'intero catalogo inclusa la sezione `Altro`.
- **Promozione post-esame (`0054`):** Shaolin e T'ai Chi avanzano in modo indipendente tramite `scripts/promote-after-exam.mjs` con verifica dell'esame atteso e lock concorrente, preservando storico e programmi personali.
- **Feature operative attive in produzione FESK:** Web Push allenamenti ed eventi (`pg_cron` + `pg_net` + Vault), calendario eventi federali iCal (`0049`), multilingua `it`/`fr` per Italia e Arlon (`0050`–`0051`, testi legali italiani di riferimento in attesa di validazione per il Belgio), programmi personali multipli con nome (`0057`).
