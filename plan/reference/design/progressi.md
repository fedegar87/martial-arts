# Progressi · Quanto ho praticato e quali forme ho ripreso?

Ricerca di prodotto e proposta per Skill Practice · 19 dicembre 2026

[Apri il prototipo interattivo](progressi.html) · [Vai alle scelte tecniche](#scelte-tecniche)

**Terrei lo storico in Progressi.** All’apertura mostrerei due numeri per l’anno in corso, **giorni di pratica** e **forme diverse**. Toccare un numero cambia il grafico. Toccare un mese porta alle forme di quel mese. Il radar a cinque assi è una seconda vista delle stesse cinque barre. Resta così un percorso breve dal totale ai singoli giorni.

Il prototipo è un documento autonomo in italiano, con nomi del programma e allenamenti simulati. Si apre in un browser anche offline. Rappresenta la parte storica della pagina. L’app e il database restano invariati. La verifica riguarda il codice al commit `803cb5b` e le migrazioni presenti nel repository. La prima data di pratica del singolo account e la completezza dei suoi dati richiedono i log di quell’account.

## Cosa c’è già

| Domanda | Dove guardare oggi | Cosa significa il dato |
| --- | --- | --- |
| Da quando conto i giorni? | **Progressi → Statistiche generali** | Tutte le date distinte con pratica registrata e ancora presente, anche fuori ciclo. Il totale non ha una finestra di 90 giorni. Manca la data iniziale esplicita. |
| Quanti giorni di fila? | **Streak attuale** | Serie fino a oggi, oppure fino a ieri se oggi manca. |
| Quando ho praticato di recente? | **Calendario pratica** | Mappa binaria degli ultimi 90 giorni. Da **Apri calendario** si sfogliano anche i mesi precedenti e si apre il singolo giorno. |
| Quali esercizi faccio più spesso? | **I contenuti più praticati** | Fino a cinque esercizi visibili di sempre, ordinati per giorni, poi per ultima data e nome. Include tecniche diverse dalle forme. |
| Come procede il ciclo? | **Ciclo attivo**, quando presente | Sessioni completate sulle previste fino a oggi, secondo il programma attivo. È un indicatore di aderenza al piano corrente. |
| Quali forme ho praticato in un mese, in un anno o dall’inizio? | Oggi occorre ricostruirlo dai giorni | Mancano conteggio distinto e lista completa filtrati per periodo. I log contengono data e identificativo sufficienti per ricavarli per i contenuti visibili. |
| Cosa c’è nel Profilo? | **Profilo** | Account, gradi, preferenze e dati personali. L’esportazione JSON include i log. Non costituisce un riepilogo storico. |

La barra inferiore e la home dicono **Progressi**, il titolo è **Progresso**. Uniformerei al plurale. Nel Profilo eviterei di replicare i contatori. Un eventuale collegamento può aprire direttamente la vista **Dall’inizio**.

Riscontri nel progetto · [navigazione](../../../skill-practice/src/components/nav/BottomNav.tsx), [pagina](../../../skill-practice/src/app/%28app%29/progress/page.tsx), [query](../../../skill-practice/src/lib/queries/progress.ts), [conteggio giornate](../../../skill-practice/supabase/migrations/0022_progress_aggregates.sql), [serie attuale](../../../skill-practice/supabase/migrations/0053_finite_training_dates.sql), [classifica](../../../skill-practice/supabase/migrations/0025_top_practiced_skills.sql), [calendario](../../../skill-practice/src/app/%28app%29/calendar/page.tsx), [esportazione](../../../skill-practice/src/app/%28app%29/profile/export/route.ts).

## Cosa prendere dalle altre app

Confronto qualitativo di funzioni documentate. Strava, Apple e Hevy offrono riferimenti per il fitness. Le due app di karate sono utili per la specificità del gesto e della forma. Ho esaminato anche le schermate pubbliche del radar di Hevy e della cronologia di Kata Spinner. Non è una classifica di mercato né una prova di usabilità con allievi.

| Riferimento | Osservazione | Scelta per Skill Practice |
| --- | --- | --- |
| [Strava · storico](https://support.strava.com/en-us/articles/15402014-viewing-your-activity-history-on-strava) e [riepilogo](https://support.strava.com/en-us/articles/15401618-progress-summary-chart) | La variabile sull’asse può cambiare. Una barra apre le attività che compongono il totale. | Un grafico condiviso fra giorni e forme. Da anno a mese con un tocco, mantenendo la disciplina. |
| [Hevy · statistiche](https://help.hevyapp.com/hc/en-us/articles/35702030346903-Hevy-Statistics-Explained-Track-Your-Training-Progress-and-Muscle-Growth) e [schermata del radar](https://www.hevyapp.com/wp-content/uploads/muscle-distribution-featured-image.png) | Il radar a sei assi sovrappone periodo attuale e precedente. Gli esercizi più frequenti hanno un proprio elenco. | Un solo poligono con etichette dirette. L’eventuale confronto tra periodi va nelle barre. Le serie muscolari di Hevy non corrispondono ai nostri log. |
| [Apple Fitness · riepilogo](https://support.apple.com/it-it/guide/iphone/iph4c34a8a95/ios) | Dal riepilogo si approfondiscono una metrica, un giorno o una sessione. I trend richiedono storia sufficiente. | Poche informazioni subito. Le ripetizioni e le date si leggono nel dettaglio della forma. Eviterei frecce di tendenza durante il primo periodo incompleto. |
| [Kata Spinner · scheda e schermate](https://play.google.com/store/apps/details?id=co.computerist.kataspinner) | La cronologia mensile indica quante forme sono state praticate. Il giorno selezionato rivela i nomi sotto il calendario. | Usare il calendario già esistente per il dettaglio quotidiano. Aggiungere sopra di esso la sintesi mensile e annuale in Progressi. |
| [Kata++ · scheda App Store](https://apps.apple.com/us/app/kata/id463372188) | Il praticante inserisce quante esecuzioni ha fatto per ciascun kata e può impostare un totale iniziale. | Utile se in futuro si desidera contare davvero ogni esecuzione. Oggi il nostro storico supporta meglio i giorni per forma. |

## Come si usa la proposta

1. **Anno** mostra i mesi da gennaio a dicembre. Il valore grande è sempre riferito all’intero periodo. La colonna tratteggiata indica il periodo in corso, con data di chiusura esplicita. Un tocco su **Forme diverse** porta dalle giornate alla varietà. Chi ha iniziato questo mese può aprire direttamente **Mese** come prima vista in produzione.
2. **Mese** usa il mese civile. Una striscia di giorni distingue pratica, riposo e giorni futuri. Con **Forme diverse** si vedono invece i conteggi giornalieri. **Giorno per giorno** mostra gli esercizi. Nell’app userei il collegamento alla data corrispondente in `/calendar`.
3. **Dall’inizio** espone la prima data di pratica registrata, eventualmente retrodatata, e una colonna per anno. Cambiando disciplina si ricalcolano inizio, giorni, forme, aree e lista. Un giorno con entrambe le discipline vale una sola giornata nella vista combinata.
4. **Forme praticate** anticipa tre righe con nome e giorni. L’elenco si espande e offre anche **Tutti gli esercizi**. Toccando una forma si leggono l’ultima data nel periodo, la frequenza per mese, le date e le quantità disponibili. Nell’app conserverei un collegamento alla scheda tecnica.
5. **Aree di pratica** mostra barre orizzontali oppure radar. I valori sono sempre giorni per area, anche quando il grafico temporale riguarda le forme. L’unità rimane scritta accanto al grafico.

**Prova sul campione.** Scegli Anno 2026, Shaolin + T’ai Chi. Le 9 forme diverse ricorrono su più mesi. Passa a T’ai Chi e apri dicembre, poi Tai Chi 1 Lu. Vedrai 5 giorni, 8 ripetizioni registrate e un giorno senza quantità. Apri agosto 2025 per vedere il periodo vuoto. Le cifre servono solo per provare il comportamento.

**Come mantenere la pagina leggera.** Farei sostituire al riepilogo storico le attuali statistiche generali e alla lista filtrabile la classifica fissa. Terrei **Apri calendario** nell’intestazione. Il ciclo attivo conserva la barra compatta delle sessioni dovute. Serie attuale e mappa dei 90 giorni si possono raccogliere in **Continuità recente**, richiudibile e separata dal periodo storico. Questi elementi esistenti sono fuori dal prototipo. Eviterei di far sembrare che un filtro su un anno passato modifichi l’allenamento di oggi.

## Un radar leggibile per il curriculum FESK

Per ogni asse si contano **le date distinte in cui compare almeno un esercizio dell’area**. La lunghezza è il rapporto fra quel numero e i giorni attivi nel periodo e nella disciplina selezionati. Il centro vale zero, il bordo equivale alla totalità dei giorni attivi. Le etichette mostrano i giorni effettivi. Le aree si sovrappongono, perciò la somma può superare il totale. Un grafico a torta sarebbe fuorviante.

**Esempio.** Lunedì fai dieci calci, Shaolin 1 Lu e Pang Fa 1 Lu. Martedì ripeti solo Shaolin 1 Lu. Il riepilogo mostra **2 giorni e 2 forme diverse**. Nelle aree trovi 2 giorni di forme a mano nuda, 1 di Tui Fa e 1 di armi. Uno stesso giorno può alimentare più assi. La quantità di singoli calci nel catalogo non gonfia il risultato.

| Vista | Asse 1 | Asse 2 | Asse 3 | Asse 4 | Asse 5 |
| --- | --- | --- | --- | --- | --- |
| Entrambe | Forme a mano nuda | Tui Fa | Armi | Applicazioni | Chi Kung |
| Shaolin | Forme a mano nuda | Tui Fa | Armi | Po Chi | Chin Na |
| T’ai Chi | Forme a mano nuda | Tue Shou e Ta Lu | Armi | Chin Na | Chi Kung |

È una proposta di raggruppamento da verificare con un insegnante. **Applicazioni** riunisce `po_chi`, `chin_na`, `tue_shou` e `ta_lu`. Lavoro in coppia sarebbe un nome impreciso perché il registro non dice se una tecnica mista è stata eseguita da soli. La posizione degli assi resta fissa per ciascuna vista. Le sagome di discipline diverse hanno significati diversi.

- **Forme diverse** segue [isFormCategory](../../../skill-practice/src/lib/session-progress.ts) e comprende `forme` e `armi_forma`. Nelle aree, `forme` alimenta il primo asse. `armi_forma` e `armi_combattimento` alimentano Armi. Un combattimento armato resta escluso dal numero di forme.
- **Tui Fa** comprende anche i Tui Fa Lu classificati come `tui_fa`. Utilizzare la categoria a database evita deduzioni dai nomi. Verificherei con la scuola se le sequenze di calci debbano comparire anche tra le forme. Il [catalogo iniziale](../../../skill-practice/supabase/migrations/0004_seed_fesk.sql) include inoltre eccezioni come le cadute in `forme`.
- **Extra** richiede attenzione. I [quattro fondamentali di armi](../../../skill-practice/supabase/migrations/0032_extra_weapon_fundamentals.sql) hanno categoria `preparatori`. Per una prima versione conservativa li terrei in **Altro** fuori dal radar, con una riga di dettaglio quando presente. Per inserirli in Armi serve una classificazione esplicita dei contenuti interessati. Il campione non include extra.

**Perché partire dalle barre.** Il confronto più frequente è fra quante volte si sono toccate due aree. Le barre partono da zero, hanno origine comune e valori leggibili. La sagoma del radar cambia anche solo spostando gli assi, come mostra [Observable](https://old.observablehq.com/blog/avoid-radar-charts). Nello [studio di Albo e colleghi](https://cris.biu.ac.il/en/publications/off-the-radar-comparative-evaluation-of-radial-visualization-solu/) il radar ha ottenuto i risultati peggiori fra tre grafici radiali per indicatori compositi. Lo studio non confronta le barre e non riguarda arti marziali. Qui il radar serve come vista d’insieme. Eviterei punteggi, giudizi sulla preparazione e sovrapposizioni di più anni. Con meno di tre aree praticate terrei le barre. Per chi ancora non ha accesso a una categoria eviterei di presentare l’assenza di log come una lacuna.

## Scelte tecniche

**Prima versione con lo stack esistente.** PostgreSQL aggrega, Next.js rende i dati e i controlli, HTML e CSS disegnano le barre. Un SVG a cinque assi è sufficiente per il radar. Il prototipo calcola in memoria su dati fittizi per funzionare offline. Nell’app le righe personali restano sul server.

| Strumento | Quando sceglierlo | Implicazioni |
| --- | --- | --- |
| HTML, Tailwind e SVG | Barre, calendario sintetico e un poligono | Nessuna dipendenza aggiuntiva. Riutilizzare i colori e le primitive dell’app. Geometria, testi alternativi e prove di ridimensionamento restano a carico del progetto. |
| [shadcn Charts con Recharts](https://ui.shadcn.com/docs/components/radix/chart) | Se in seguito servono assi dinamici, confronti, cursori sincronizzati e più grafici complessi | Buona coerenza con React e shadcn. Richiede una nuova dipendenza. Verificare peso sul client e navigazione reale anche con `accessibilityLayer`. |
| [Chart.js](https://www.chartjs.org/docs/latest/general/accessibility.html) | Da valutare per esigenze future di disegno su canvas | Il contenuto del canvas richiede alternative per i lettori di schermo. Per cinque valori non vedo un vantaggio sufficiente a introdurlo. |

### Contratto dei dati

- **Fonte unica.** [practice_logs](../../../skill-practice/supabase/migrations/0021_practice_logs_unique.sql) è unico per utente, esercizio e data. Una riga conta se `completed OR reps_done > 0`, come in [progress-logic.ts](../../../skill-practice/src/lib/progress-logic.ts). Una nota da sola vale zero. La data di riferimento è `date`, anche per pratica aggiunta a posteriori. Una riga non distingue due sessioni nello stesso giorno. La prima data è `min(date)` sulle righe valide. La cancellazione fisica di una tecnica può eliminare anche i suoi log per [vincolo di chiave esterna](../../../skill-practice/supabase/migrations/0001_schema.sql).
- **Periodo.** Usare date civili in `[inizio, fine esclusa)`, con limite fino a oggi incluso nel [fuso dell’app](../../../skill-practice/src/lib/date.ts). I periodi passati senza pratica valgono zero. Distinguere il futuro e i mesi precedenti il primo log, soprattutto nel primo anno. Nessuna percentuale di crescita tra mese parziale e mese completo.
- **Contatori.** `count(distinct date)` per giorni. `count(distinct skill_id) filter (where category in ('forme','armi_forma'))` per varietà. Ricalcolare il distinto per il periodo completo. Sommare le varietà mensili conterebbe più volte le stesse forme. Per ogni esercizio servono giorni, ultima data e dettagli quantitativi solo su richiesta. Riferimento [aggregati PostgreSQL](https://www.postgresql.org/docs/current/sql-expressions.html).
- **Ripetizioni.** [Segna praticato](../../../skill-practice/src/lib/actions/practice.ts) può lasciare la quantità a zero e il contatore si ferma al target. [Spuntare in calendario](../../../skill-practice/src/lib/actions/calendar.ts) può assegnare l’intero target alle attività programmate. Mostrare al massimo **ripetizioni registrate**, assieme ai giorni privi di quantità. Evitare di trasformare automaticamente una spunta in una ripetizione. Per un conteggio reale futuro occorre distinguere quantità dichiarate, obiettivi assegnati e spunte. Lo storico attuale non separa sempre questi casi.
- **Accesso.** Una funzione SQL di sola lettura con `SECURITY INVOKER`, identità autenticata, filtro proprietario e permessi minimi mantiene le [regole di visibilità](../../../skill-practice/supabase/migrations/0040_fesk_content_scope.sql). Nella vista combinata calcolare i giorni sui log del proprietario, senza perderli se un esercizio diventa invisibile. Un `LEFT JOIN` sulle tecniche leggibili consente di separare i log non classificabili. In quel caso indicare che il dettaglio è parziale. Nelle viste per disciplina usare solo tecniche attribuibili. Mai restituire nomi o collegamenti bloccati. Vedi [funzioni Supabase](https://supabase.com/docs/guides/database/functions).
- **Costo e precisione.** Non caricare tutta la tabella e non riusare la classifica, che ha un tetto di 50. Una funzione può restituire totali, intervalli e aree già aggregati. Per i nomi usare un elenco ordinato paginabile e per le date caricare solo la tecnica aperta. Evitare una richiesta per mese. Verificare l’indice esistente su `(user_id,date)` prima di aggiungerne altri. Le letture attuali dei 90 giorni e dell’export non paginano. Oltre il [limite API configurato in Supabase](https://supabase.com/docs/reference/python/select) potrebbero essere parziali. È un rischio da testare, non una perdita di dati accertata.
- **Integrazione.** Mantenere `/progress`, periodo e disciplina nell’URL, aggiornare i dati in `src/lib/queries/progress.ts` e lasciare al client i soli controlli interattivi. Usare [Server Components e piccoli componenti client](https://nextjs.org/docs/app/getting-started/server-and-client-components), `Suspense` per blocchi indipendenti, `SegmentedNav`, `FormSelect` e `Disclosure` dal [sistema UI](../../../skill-practice/docs/ui-system.md). Testi e mesi in italiano e francese tramite `next-intl` e `Intl`. La soglia dei 90 giorni non va applicata allo storico.

### Verifica prima di integrare

1. **Conti.** Provare note sole, ripetizioni parziali, spunta senza quantità, rettifica retroattiva, due discipline nello stesso giorno, stesso nome con ID diversi, anno bisestile, dicembre/gennaio, cambio di programma e più di 1.000 log. Verificare che un cambio di piano conservi le date reali.
2. **Accessi.** Con due utenti e una tecnica diventata invisibile verificare l’isolamento dei totali e l’assenza di nomi riservati. Confrontare i giorni complessivi con la funzione già in uso.
3. **Leggibilità.** Controlli principali di 48 px, mese raggiungibile anche da una lista a righe larghe, valori disponibili senza passare il mouse. Fornire testo equivalente al radar, ordine di tabulazione, focus visibile, stato vuoto unico, errore distinto da zero e navigazione con lettore di schermo. Vedi [W3C per grafici complessi](https://www.w3.org/WAI/tutorials/images/complex/) e [guida ai grafici accessibili](https://analysisfunction.civilservice.gov.uk/policy-store/charts-a-checklist/).
4. **Prova con praticanti.** Chiedere di trovare le forme di settembre, il numero di giorni dedicati a Pang Fa e l’area più frequente. Alternare la vista iniziale fra barre e radar. Annotare risposte corrette, tocchi e confusioni fra giorni, qualità tecnica e ripetizioni. Scegliere la vista iniziale in base alla comprensione osservata.

**Ordine consigliato.** Prima intervalli, lista completa e dettaglio delle forme. Poi le cinque barre e il radar opzionale, una volta confermati i raggruppamenti. Separare l’eventuale modifica alla registrazione delle quantità, che cambia il significato dei dati futuri.

**Verifica eseguita sul prototipo.** 1.753 righe sintetiche, 19 tecniche, 111 combinazioni di intervallo e disciplina. Chromium a 320, 375, 390, 768, 790, 1.024 e 1.440 px. Controllati filtri, dettagli, mese senza dati, cambio vista, interazione da tastiera e larghezza del contenuto. Nessuna prova con account reale, iPhone fisico o lettore di schermo.
