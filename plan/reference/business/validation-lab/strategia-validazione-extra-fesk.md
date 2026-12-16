# Strategia di Validazione Extra-FESK — Scuole Kung Fu Chang Indipendenti

**Status:** Pronta — in pausa fino al via libera di Federico (nessun invio attivo)  
**Creato:** 2026-12-16  
**Perimetro:** 100% **fuori da FESK** (scuole Kung Fu Chang indipendenti, rete FEIK, FKTL Libertas, allievi diretti Chang Dsu Yao). Nessuna attività su allievi o scuole FESK finché non c'è assenso esplicito.  
**Collegamenti:** [candidati-outreach.md](candidati-outreach.md) · [outreach-playbook.md](outreach-playbook.md) · [interviste-tracker.md](interviste-tracker.md) · [validation-lab-workbook.md](../validation-lab-workbook.md)

---

## 1. Perché questa strategia (e perché fuori da FESK)

1. **Zero attrito politico interno:** si evita qualsiasi pressione su FESK o l'impressione di muoversi senza consenso del direttivo.
2. **Validazione pura (zero bias di amicizia):** se maestri Chang indipendenti che non ti conoscono confermano il problema e chiedono di vedere lo strumento, il segnale di mercato è reale.
3. **Sequenza fedele al Validation Lab (Beople / Strategyzer / Mom Test):** prima si misurano *problemi reali, workaround e blocco anti-leak*, poi si mostra l'app solo a chi manifesta il bisogno (evitando di sprecare i ~18–20 contatti Chang con una mail di vendita a freddo).

---

## 2. Architettura a 2 Binari sul Pool Extra-FESK

Il pool verificato in [candidati-outreach.md](candidati-outreach.md) conta **18 scuole Chang indipendenti con email diretta** (7 Tier A + 11 Tier B) + **1 contatto federale FEIK** + **4 scuole Tier C** (form/social). Trattare tutte allo stesso modo sarebbe inefficiente:

| Binario | Target | Obiettivo primario | Strumento | Perché questa scelta |
|---|---|---|---|---|
| **Binario 1 — Qualitativo 1-to-1 (*Mom Test*)** | **7 scuole Tier A** (Tong Yuan, Milano, Prato, Bologna, Nei Ching, ShierLi, Wu Kuan) | Ottenere **3–4 chiacchierate da 15 min** (o risposte scritte ricche) usando lo [script Sessione 3](2026-06-27-session-3-script-intervista.md) | **Mail umana breve senza link** (con eventuale opzione screenshot o breve questionario solo se la preferiscono) | Sono i 7 lead migliori d'Italia: un link anonimo brucerebbe il primo contatto. Una conversazione reale vale 10× un form. |
| **Binario 2 — Micro-Indagine *Give-to-Get*** | **11 scuole Tier B** + eventuale rete FEIK/FKTL + chi dei Tier A preferisce non fare call | Raccogliere **dati strutturati e comparabili** su canali, frequenza del problema e paura del leak + qualificare automaticamente chi vuole vedere l'app | **Micro-questionario da 7 domande + 1 opt-in (≤ 2 minuti)** su Tally.so (zero login, zero priming) + **escape hatch** in email (*"se preferisci non cliccare link, rispondi pure con 2 righe qui"*) | Offre valore in cambio (*sintesi anonima di come si organizzano le scuole Chang in Italia*) invece di chiedere un favore o vendere. |
| **Binario 3 — Allievi (Fase 2, a cascata)** | Allievi delle **1–2 scuole extra-FESK** che si mostrano curiose dopo Binario 1/2 | Validare `H1` / `H2` / `H4` (pratica a casa e preparazione esami) senza coinvolgere FESK | Micro-questionario allievi (6 domande, 90 sec) condiviso dal maestro stesso | Sblocca il campione allievi (target ≥ 20–30 risposte) in modo 100% trasparente e autorizzato dal maestro ospite. |

---

## 3. Test Card (Metodo Beople / Strategyzer)

Prima di lanciare il micro-questionario, fissiamo criteri oggettivi per non auto-convincerci:

- **Ipotesi messe alla prova:** `H3` (frizione maestri / domande ripetitive), `H5` (video della propria scuola vs YouTube generico), `H6` (accettazione strumento digitale), `H10` (vincolo tempo setup), `VP1/P0-1` (materiali dispersi), `VP6/P0-6` (paura del leak video come pre-condizione).
- **Test:** invio scaglionato (3–4 email/giorno) alle scuole Extra-FESK con micro-indagine anonima (7 domande) + colloqui Tier A.
- **Soglie di decisione (su ≥ 8–10 scuole rispondenti tra call + questionario):**

| Segnale misurato | 🟢 Verde (Persevere) | 🟡 Giallo (Raffina) | 🔴 Rosso (Pivot / Stop) |
|---|---|---|---|
| **Tasso di risposta utile** (call o form o reply) | ≥ 30% (≥ 6 scuole su 18) | 15–29% (3–5 scuole) | < 15% (< 3 scuole) |
| **Frizione reale (`Q4` + `Q5`)** | ≥ 50% segnala domande ≥ 1×/sett. o sceglie dispersione/ripasso tra i top 2 problemi | 25–49% (problema solo pre-esame) | < 25% o maggioranza sceglie *"l'organizzazione attuale ci basta"* |
| **Blocco anti-leak (`Q5` + `Q6`)** | ≥ 40% indica la protezione/accesso chiuso come condizione n. 1 → **priorità a video protetti (Bunny/Cloudflare)** prima di scalare | 20–39% → tema sentito solo da alcune scuole | < 20% → YouTube unlisted basta ampiamente |
| **Opt-in spontaneo (`Q8`)** | ≥ 3 scuole chiedono di vedere le schermate o fare una chiacchierata | 1–2 scuole | 0 scuole interessate |

---

## 4. Il Micro-Questionario Maestri/Istruttori (7 Domande + Opt-in · ~2 min)

**Regole applicate:**
- **Zero priming bias:** nessuna menzione di "app", "Skill Practice" o software fino alla Q8.
- **Solo fatti passati e scelte forzate (*Mom Test* + ranking):** niente scale generiche 1–5 uguali per tutto.
- **Voci di confutazione esplicite:** permette sempre di rispondere *"non è un problema per noi"* o *"non vogliamo video online"*.
- **Strumento consigliato:** **Tally.so** (piano gratuito: zero login Google, URL neutro senza brand dell'app, mobile-first, export CSV pulito).

### Intestazione breve del form
> **Come si organizzano le scuole di Kung Fu Chang tra una lezione e l'altra**  
> Breve indagine anonima tra maestri e istruttori della Scuola Chang in Italia (7 domande, ~2 minuti). L'obiettivo è capire quali strumenti funzionano davvero oggi per programmi, ripasso e video. A chi lo desidera invierò la sintesi anonima dei risultati.

---

### Blocco 1 — Contesto (Segmentazione per incrocio dati)

**Q1 · Dimensione scuola** *(scelta singola · variabile: `school_size`)*  
Indicativamente, quanti allievi praticano con regolarità nei vostri corsi?
- `1` — Meno di 15
- `2` — Da 15 a 40
- `3` — Da 41 a 80
- `4` — Più di 80

**Q2 · Struttura del programma** *(scelta singola · variabile: `curriculum_maturity` · testa Gate V2 "Patrimonio pronto")*  
Nella vostra scuola utilizzate un programma definito per i passaggi di grado?
- `formal` — Sì, programma scritto per ogni grado con esami regolari
- `informal` — Sì, una traccia di massima gestita in modo informale
- `none` — No, lavoriamo senza programma scritto o senza esami

---

### Blocco 2 — Comportamento Reale e Workaround (*Mom Test*)

**Q3 · Strumenti usati davvero negli ultimi 6 mesi** *(scelta multipla · variabile: `current_channels` · testa `VP1` + `H5`)*  
Negli ultimi 6 mesi, come avete passato programmi, forme o video agli allievi per il ripasso a casa? *(Puoi scegliere più opzioni)*
- `paper_pdf` — Quaderno tecnico, fogli stampati o PDF
- `chat` — Gruppi o messaggi WhatsApp / Telegram
- `youtube` — Video su YouTube (pubblici o non in elenco)
- `cloud` — Cartelle condivise (Google Drive, Dropbox, ecc.)
- `site_area` — Area riservata sul sito della scuola
- `none` — Non condividiamo materiali o video fuori dalla palestra
- `other` — Altro *(campo breve)*

**Q4 · Frequenza reale dell'attrito** *(scelta singola a frequenza oggettiva · variabile: `request_freq` · testa `H3`)*  
Nell'ultimo mese, quante volte un allievo ti ha chiesto (a voce o via messaggio) un video, quale forma ripassare o chiarimenti sul programma d'esame?
- `0` — Mai
- `1` — 1–2 volte nel mese
- `2` — Circa 1 volta a settimana
- `3` — Più volte a settimana

---

### Blocco 3 — Scelta Forzata dei Problemi e Blocco P0 Video

**Q5 · Top 2 ostacoli reali** *(scelta multipla, **MAX 2** · variabile: `top_pains` · classifica netta senza effetto "tutto 4/5")*  
Pensando al ripasso degli allievi tra una lezione e l'altra, quali sono i **2 aspetti** che oggi vi creano più difficoltà? *(Seleziona al massimo 2 risposte)*
- `student_practice` — Gli allievi a casa dimenticano cosa ripassare o faticano a essere costanti *(testa `H1/H2`)*
- `scattered_materials` — Video e materiali finiscono sparsi tra chat, link e dispositivi diversi *(testa `VP1/P0-1`)*
- `video_leak` — Timore che i video della scuola circolino all'esterno o finiscano online *(testa `VP6/P0-6`)*
- `setup_time` — Mancanza di tempo per organizzare e mantenere aggiornati i materiali *(testa `H10`)*
- `wrong_youtube` — Gli allievi cercano su YouTube versioni diverse da quella insegnata a scuola *(testa `H5`)*
- `no_problem` — Nessuno di questi: il nostro metodo attuale ci basta già *(controllo anti-bias)*

**Q6 · Condizione chiave sui video** *(scelta singola · variabile: `video_privacy_stance` · testa `VP6/P0-6` + `H6`)*  
Se condividete (o voleste condividere) video tecnici della scuola con gli allievi, qual è per te la condizione più importante?
- `closed_revocable` — Accesso riservato solo agli iscritti attivi, revocabile se qualcuno lascia la scuola
- `grade_locked` — Che ogni allievo veda solo le forme del proprio grado e non i livelli successivi
- `zero_friction` — Semplicità assoluta sul telefono, senza complicazioni tecniche per me o per gli allievi
- `no_video_online` — Preferiamo comunque non mettere video della scuola online
- `open_ok` — Non è un problema: usiamo già video pubblici o liberi

---

### Blocco 4 — Episodio Concreto + Opt-in (Lead Qualification)

**Q7 · Episodio recente** *(testo breve, facoltativa · variabile: `recent_episode`)*  
Se ti viene in mente, raccontami in 2 righe l'ultima volta (es. prima di un esame o dopo un'assenza) in cui la gestione di programmi o video ti ha fatto perdere tempo o creato un intoppo.

**Q8 · Chiusura e consenso** *(scelta multipla, facoltativa · variabile: `opt_in`)*  
Grazie per il contributo! Se ti fa piacere, scegli cosa preferisci:
- `summary` — Mandami la sintesi anonima dei risultati quando l'indagine sarà chiusa
- `see_screens` — Da praticante Chang ho realizzato un piccolo strumento per organizzare programmi per grado, video e ripasso: mi piacerebbe vedere 3 schermate via email (senza impegno)
- `quick_call` — Sono disponibile per una chiacchierata di 10–15 minuti su come gestiamo didattica e ripasso
- *Campo facoltativo:* `Email / nome scuola (solo se hai selezionato almeno una delle opzioni sopra)`

---

## 5. Piano di Analisi dei Dati (Cosa guardare appena arrivano le risposte)

Appena esporti il CSV da Tally, i dati si leggono con **4 incroci immediati** (riportandoli poi nell'Evidence Log §6.1 e §6.5 di [validation-lab-workbook.md](../validation-lab-workbook.md)):

1. **Classifica Pain (`Q5`):** percentuale di selezione di ciascuna opzione → dice senza ambiguità se il problema #1 è la *dispersione*, la *costanza a casa*, il *leak video* o *nessuno*.
2. **Incrocio Dimensione × Dolore (`Q1 × Q4/Q5`):** verifica se il bisogno esplode sopra i 40 allievi o è già forte tra 15–40 allievi → affina l'ICP reale.
3. **Incrocio Canali × Privacy (`Q3 × Q6`):** se chi già usa WhatsApp/YouTube indica `closed_revocable` o `grade_locked`, hai la prova numerica che il lock per grado + protezione video sono la vera leva differenziante.
4. **Score automatico Early Adopter V2:** ogni rispondente con `Q2 = formal` + `Q4 >= 2` + `Q6 != no_video_online` + `Q8 in (see_screens, quick_call)` è un **candidato pilota certificato** (da spostare subito in [interviste-tracker.md](interviste-tracker.md)).

---

## 6. Bozza Mail di Accompagnamento (Binario 2 — Semplice, *Give-to-Get*)

> Tono semplice, italiano naturale, ZERO marketing americano, con opzione di risposta diretta per chi non vuole cliccare link.

**Oggetto:** `Breve indagine tra scuole di Kung Fu Chang (2 minuti)`

```text
Buongiorno [Maestro Cognome / nome scuola],

mi chiamo Federico e pratico Kung Fu della Scuola Chang. Le scrivo in modo del tutto informale, senza nulla da vendere.

Sto raccogliendo in forma anonima come diverse scuole Chang in Italia gestiscono oggi programmi, video e ripasso degli allievi tra una lezione e l'altra (quaderni, WhatsApp, YouTube, aree riservate, ecc.), per capire quali soluzioni funzionano davvero e quali problemi restano aperti.

Ho preparato 7 domande velocissime (si compilano in 2 minuti, senza registrazione):
[LINK TALLY]

Se preferisce non aprire link da chi non conosce, capisco benissimo: mi basterebbero anche 3 righe in risposta a questa mail su come vi organizzate oggi per programmi e ripasso.

A fine raccolta, se le fa piacere, le mando volentieri la sintesi anonima di come si organizzano le altre scuole Chang.

Grazie mille per il tempo e buona pratica.
Se non è di interesse nessun problema, non la disturbo oltre.

Un saluto,
Federico Garzia
```

*(Nota: per il **Binario 1 — Tier A** resta invece disponibile la mail senza link da [outreach-playbook.md](outreach-playbook.md), oppure una mail analoga che chiede direttamente 10–15 minuti di chiacchierata conoscitiva prima ancora di mostrare le 3 schermate.)*

---

## 7. Guida Rapida per Montare il Form su Tally.so (5 minuti)

Per raccogliere risposte pulite senza chiedere il login Google agli utenti e senza esporre il nome dell'app nell'URL (zero *priming bias*):

1. Vai su **tally.so** → crea account gratuito → **New form**.
2. **Titolo pagina:** `Indagine scuole Kung Fu Chang (2 minuti)`
3. **Sottotitolo / Testo introduttivo:**
   > Breve indagine anonima tra maestri e istruttori della Scuola Chang in Italia (7 domande, ~2 minuti). L'obiettivo è capire quali strumenti funzionano davvero oggi per programmi, ripasso e video. A chi lo desidera invierò la sintesi anonima dei risultati.
4. **Inserisci gli 8 blocchi copiando i testi dalla §4 qui sopra:**
   - **Q1** → tipo `Multiple choice` (1 risposta, obbligatoria)
   - **Q2** → tipo `Multiple choice` (1 risposta, obbligatoria)
   - **Q3** → tipo `Checkboxes` (risposta multipla + opzione `Altro`, obbligatoria)
   - **Q4** → tipo `Multiple choice` (1 risposta, obbligatoria)
   - **Q5** → tipo `Checkboxes` → nelle impostazioni del blocco imposta **Max selections = 2** (obbligatoria)
   - **Q6** → tipo `Multiple choice` (1 risposta, obbligatoria)
   - **Q7** → tipo `Long answer` (**facoltativa**)
   - **Q8** → tipo `Checkboxes` (**facoltativa**) + subito sotto 1 campo `Short answer` (**facoltativo**: *"Email o nome scuola — solo se hai spuntato una delle opzioni sopra"*)
5. **Impostazioni consigliate (tab Settings):**
   - Attiva **Progress bar** (mostra subito che è cortissimo).
   - Disattiva qualsiasi richiesta di login.
   - **Thank you page:** *"Grazie mille per il tempo! Se hai lasciato la tua email riceverai la sintesi anonima non appena chiuderò la raccolta. Buona pratica — Federico."*
6. Clicca **Publish**, copia il link breve (`https://tally.so/r/...`) e incollalo nella bozza mail §6 quando deciderai di partire.
7. A fine raccolta: tab **Submissions → Export CSV** e passami il file per generare in automatico i 4 incroci (§5) e aggiornare l'Evidence Log del workbook.

