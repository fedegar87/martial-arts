# Validation Lab - Attivita Specifiche

**Status:** indice operativo  
**Creato:** 2026-06-11  
**Scope:** documentare le singole attivita del validation lab senza appesantire il workbook principale.

---

## Struttura Cartelle

```
business/
├── validation-lab-workbook.md          # tracker analitico (ipotesi, evidence log, esperimenti)
├── business-model-canvas-*.md          # canvas, bozza e assumption map
├── lean-canvas-draft.md                # lean canvas compilato dalle evidenze del lab
└── validation-lab/                     # attivita del lab
    ├── README.md                       # questo indice
    ├── 2026-06-10-session-2-where-to-play.md     # Sessione 2: segmentazione + matrice
    ├── 2026-06-27-session-3-script-intervista.md # Sessione 3: metodo, script, matrice definitiva
    ├── strategia-validazione-extra-fesk.md       # strategia validazione 100% fuori FESK + questionario 7 domande + analisi dati
    ├── dashboard-outreach.html         # dashboard interattiva permanente: CRM contatti scuole + mappe Italia/Europa
    ├── outreach-playbook.md            # procedura screening 5-gate, email semplice + screenshot, regole Gmail
    ├── candidati-outreach.md           # pool prospect verificato e filtrato (Tier A/B/C + esclusioni FESK)
    ├── interviste-tracker.md           # CRM: contatti, stato, indice interviste, saturazione
    └── interviste/                     # una scheda per intervista
        └── TEMPLATE-intervista.md      # da copiare per ogni intervista
```

---

## Ruolo Dei Documenti

| Documento | Ruolo | Quando aggiornarlo |
|---|---|---|
| `../validation-lab-workbook.md` | Tracker vivo: ipotesi, evidence log, script, esperimenti e decisioni | Ogni volta che una evidenza cambia ipotesi, early adopter, esperimenti o scorecard |
| `2026-06-10-session-2-where-to-play.md` | Consolidamento dell'attivita Miro della Sessione 2 | Quando si raffinano matrici, cluster, early adopter o prossime azioni |
| `2026-06-27-session-3-script-intervista.md` | Script intervista Sessione 3 (indagine): metodo, domande, intervista ricostruita, matrice definitiva | Quando si evolvono le domande, il metodo o la matrice |
| `dashboard-outreach.html` | Dashboard HTML interattiva permanente (apribile direttamente nel browser): CRM contatti scuole (stati, note, date, export JSON) + mappe/grafici Italia ed Europa | A ogni invio email, risposta, cambio stato o nuova scuola aggiunta (in sincronia con `interviste-tracker.md` e `candidati-outreach.md`) |
| `strategia-validazione-extra-fesk.md` | Strategia di validazione 100% extra-FESK (2 binari), Test Card, micro-questionario maestri (7 domande + opt-in), piano di analisi dati e mail *Give-to-Get* | Quando si raffinano domande del questionario, soglie decisionali o esiti della raccolta |
| `outreach-playbook.md` | Procedura strutturata di screening (5 gate anti-FESK), template email semplice con screenshot e workflow Gmail | Quando cambiano criteri di filtro, testo email, allegati o cadenza di invio |
| `candidati-outreach.md` | Pool prospect verificato: scuole Chang extra-FESK divise in Tier A/B/C, da confermare ed esclusioni FESK | Quando si esegue una nuova ondata di screening o si promuove un lead nel tracker |
| `interviste-tracker.md` | Tracker vivo: outreach contatti, stato, indice interviste, saturazione | A ogni contatto, risposta, intervista o cambio stato |
| `interviste/` | Schede dettaglio, una per intervista (copia da `interviste/TEMPLATE-intervista.md`) | A ogni intervista svolta |
| `../business-model-canvas-draft.md` | Bozza canvas operativa | Solo quando un risultato del lab cambia segmenti, proposta valore, canali o ricavi |
| `../business-model-canvas.md` | Metodo e modello BMC piu stabile | Solo dopo evidenze abbastanza forti da cambiare il modello |
| `../lean-canvas-draft.md` | Lean Canvas: mappa dei rischi con livelli di evidenza per blocco | Quando una intervista o un test cambia problema, UVP, metriche o early adopter |

Regola pratica: i post-it, brainstorming e matrici vivono nei documenti di attivita; il workbook contiene solo cio che serve per guidare la prossima decisione.

---

## Attivita Documentate

| Data | File | Output |
|---|---|---|
| 2026-06-10 / 2026-06-11 | `2026-06-10-session-2-where-to-play.md` | Segmentazione, scelta matrice definitiva, early adopter profile e piano Sessione 3 |
| 2026-06-27 | `2026-06-27-session-3-script-intervista.md` | Script intervista a blocchi, intervista ricostruita, matrice definitiva |
| 2026-06-27 (living) | `interviste-tracker.md` + `interviste/` | Tracker contatti/outreach e schede interviste |
| 2026-12-15 (living) | `outreach-playbook.md` + `candidati-outreach.md` | Procedura di screening 5-gate (extra-FESK), pool verificato (6 Tier A, 11 Tier B, 3 da confermare, esclusioni FESK), template email semplice con screenshot inline e workflow Gmail |
| 2026-12-16 (living) | `strategia-validazione-extra-fesk.md` | Strategia di validazione 100% extra-FESK a 2 binari, Test Card con soglie, micro-questionario maestri (7 domande + opt-in), guida Tally.so e piano analisi dati |

