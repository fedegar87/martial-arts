# Skill Practice · Revisione della landing del pilota

**Stato al 2 dicembre 2026** · Passi 1–6 implementati; resta aperta la validazione con i contatti reali. Questo file è l'unica fonte per testi e passi; le [tavole GUI/UX](../docs/piano-gui-ux-skill-practice.pdf) sono solo un riferimento visivo.

**Risultato atteso.** Un maestro di Kung Fu Chang che riceve il link da un collega capisce in un minuto quale problema risolve l'app, cosa vede un suo allievo, cosa deve fare lui per provarla, e scrive per una demo di dieci minuti.

**Perimetro.** Solo `landing/`, nessuna dipendenza nuova, regole di D18 invariate (contatti, `noindex`, sitemap). [Piano di prodotto, D18](current-plan.md) · [Guida tecnica](../landing/README.md)

## Da dove nasce

- **Confronto con [Hint](https://gethint.com/).** Hint parte dal problema, prende posizione e si confronta con l'alternativa che il visitatore usa già. La landing attuale definisce la categoria («quaderno tecnico digitale») e passa subito alle schermate.
- **Unica evidenza da un istruttore** ([registro interviste](reference/business/validation-lab/interviste-tracker.md), I0, parziale): video difficili da ritrovare, interesse per l'ordine per grado, timore che i filmati circolino.
- **Difetti nel codice attuale.** Con WhatsApp ed email attivi, entrambe le azioni del primo schermo portano al contatto. Su mobile «Come funziona» sparisce. La galleria orizzontale rimpicciolisce le schermate a 390 px. Il bordo dei campi del modulo è quasi invisibile.
- **Disallineamento con le condizioni dell'app.** L'app è riservata ai maggiorenni invitati in Italia ([condizioni](../skill-practice/src/lib/i18n/legal-it.json)); la landing non lo dice.

## Ordine delle sezioni

Primo schermo → Esempio (galleria) → Oggi / Con Skill Practice → Il maestro e il pilota → Domande → Contatti.

## 1. Primo schermo e navigazione

- **Titolo:** «Il video giusto per il grado di ogni allievo.»
- **Sottotitolo (porta il problema):** «Tra una lezione e l'altra i video si perdono nelle chat e il programma resta in un PDF. Con Skill Practice gli allievi di Kung Fu Chang ritrovano sul telefono le tue forme, i tuoi video e le tue note, fino al grado che stanno preparando.»
- **Azioni.** Il pulsante oro resta il canale principale (precedenza D18 invariata). Accanto, su desktop, o sotto, su telefono, aggiungere il link «Guarda un esempio» verso `#app`, con area attiva di almeno 44 px. L'email secondaria del primo schermo esce: resta nei contatti. Senza canali, in anteprima, rimane solo «Guarda un esempio».
- **Nota sotto le azioni:** «Ti mostro l'app in dieci minuti. Pilota gratuito di 30 giorni per 5–15 allievi maggiorenni: programma e video li carico io.»
- **Navbar.** «Come funziona» visibile anche su mobile (testo breve, per esempio «Esempio»), se ci sta a 360 px; altrimenti basta il link del primo schermo.
- **Messaggi precompilati.** WhatsApp ed email chiedono la demo: «Ciao, ho visto Skill Practice e vorrei vederlo in una demo di dieci minuti per la mia scuola.»

[Hero](../landing/src/components/Hero.tsx) · [Navbar](../landing/src/components/Navbar.tsx) · [Testi](../landing/src/lib/site-config.ts)

## 2. Esempio: cosa trova l'allievo

- **Titolo:** «Cosa trova un tuo allievo sul telefono.»
- **Layout.** Sotto i 1024 px tre blocchi in verticale; da 1024 px tre colonne. Niente scorrimento orizzontale né snap. Titolo e didascalia stanno **sopra** l'immagine.
- **Immagini.** Schermate intere nella cornice del telefono esistente, più larghe di adesso su mobile (circa 80% della larghezza). Niente ritagli: il telefono intero dice "è un'app" e non serve un nuovo flusso di generazione. Si passa ai ritagli solo se a 390 px il dettaglio chiave (lucchetto, nota del maestro) resta illeggibile.
- **Ordine:** programma per grado (`library.png`), scheda della forma con video e nota (`skill.png`), giorni di pratica (`progress.png`).
- **Riservatezza dei video.** Sotto la didascalia del programma aggiungere una riga: «I video restano su YouTube non in elenco: chi riceve il link può vederli anche fuori dall'app. Scegli tu quali condividere.» La FAQ corrispondente resta.

[Galleria](../landing/src/components/AppGallery.tsx) · [Cornice](../landing/src/components/DeviceFrame.tsx)

## 3. Oggi / Con Skill Practice

Una sezione breve, nuova, con tre righe a due colonne (su telefono: coppie impilate). Il testo deve restare vicino a I0 e non promettere più di quello che l'app fa.

| Oggi | Con Skill Practice |
|---|---|
| I video della scuola si perdono tra i messaggi del gruppo. | Ogni video sta nella scheda della sua forma. |
| Il programma è un PDF uguale per tutti. | Ogni allievo apre i materiali fino al grado che prepara. |
| A casa si ripassa a memoria. | L'allievo rivede il video con la tua nota. |

Chiusura sotto la tabella: «Si parte dai PDF e dai link che usi già.»

Componente nuovo `landing/src/components/CompareSection.tsx`, dati nel componente come le altre sezioni.

## 4. Il maestro e il pilota

- **Titolo:** «Sei tu a guidare la pratica.» Sotto: «L'app non sostituisce la lezione: serve agli allievi per ripassare quello che hai insegnato.»
- **I tre principi** attuali restano (solo su invito, solo didattica, materiali per grado).
- **Chi risponde.** La frase «Ho sviluppato Skill Practice per allenarmi nella Scuola Chang» si sposta qui, con il nome pubblico se configurato, e diventa: «Ho sviluppato Skill Practice per allenarmi nella Scuola Chang. È un progetto personale: ti rispondo io.» Così l'origine personale non si legge come un avallo della scuola. Nei contatti resta solo l'invito a scrivere.
- **Tre passi del pilota**, con i ruoli espliciti:
  1. **Tu** mi mandi il programma di uno o due gradi, anche in PDF, con i link ai video che usate già.
  2. **Io** carico gradi e video e preparo gli inviti.
  3. **La scuola** prova l'app per 30 giorni con 5–15 allievi maggiorenni.
- **FAQ «Cosa succede dopo i 30 giorni?»:** «Il pilota è gratuito e non si rinnova a pagamento. Alla fine ci sentiamo per capire com'è andata. Se ti proporrò un servizio a pagamento, conoscerai prezzo e condizioni prima di decidere.»

[Principi](../landing/src/components/TrustSection.tsx) · [Pilota](../landing/src/components/PilotSteps.tsx) · [Contatti](../landing/src/components/ContactSection.tsx) · [FAQ](../landing/src/lib/site-config.ts)

## 5. Ritocchi

- **Bordo dei campi del modulo** con contrasto di almeno 3:1 sul pannello (candidato `#756c5e`, da verificare). Il resto del modulo non cambia.
- **Anteprima social.** Allineare `title` e `description` in `site-config.ts` al nuovo titolo, aggiornare il testo nel generatore e `opengraph-image.alt.txt`, rigenerare con `npm run screens -- og`. Il nome e la promessa devono leggersi a 300 px di larghezza.
- **README della landing.** Aggiornare la tabella dei contatti (link secondario «Guarda un esempio») e le istruzioni di verifica.

## 6. Verifica

- [ ] `npm run lint`, `npm run typecheck`, `npm run build` da `landing/`.
- [ ] Controllo visivo a 390 px e a 1440 px: primo schermo con le due azioni, galleria leggibile in verticale, tabella di confronto senza tagli.
- [ ] In anteprima Vercel: il link WhatsApp e la bozza email contengono la richiesta di demo, e l'anteprima del link in chat mostra il nuovo titolo.

## Validazione: con i contatti reali, non con un test a parte

I maestri disponibili sono pochi e ognuno vede la pagina una volta sola. Il collaudo è l'invio vero del link ai contatti del [registro](reference/business/validation-lab/interviste-tracker.md).

- Per ogni invio annotare: link mandato, conversazione ricevuta, demo fissata, demo svolta, pilota avviato.
- In ogni demo chiedere: «Cosa non era chiaro dalla pagina? Cosa ti ha fatto scrivere?»

| Rimandato | Si aggiunge quando |
|---|---|
| Foto di chi risponde | Un maestro chiede chi c'è dietro, o la demo rivela poca fiducia iniziale. |
| Testimonianza | Un docente che ha provato l'app racconta un episodio concreto e ne autorizza la pubblicazione. |
| Ritagli al posto delle schermate intere | A 390 px il lucchetto o la nota del maestro restano illeggibili. |
| Revisione completa del modulo (stati, percorso senza JavaScript) | Il modulo diventa un canale usato davvero. |

A lavoro concluso: aggiornare D18 in `current-plan.md` se cambia il percorso dei contatti ed eliminare questo file.
