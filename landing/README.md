# Skill Practice — Landing

Pagina per i maestri di Kung Fu Chang che vogliono provare il quaderno tecnico con la propria scuola. Il pilota gratuito dura 30 giorni e coinvolge 5–15 allievi. La landing è un progetto Next.js autonomo.

## Sviluppo e verifica

Da `landing/` eseguire `npm ci` e `npm run dev`. Per riprodurre le opzioni di contatto, copiare `.env.example` in `.env.local` e valorizzare i canali da provare. La home e l’informativa sono generate alla build. Dopo aver modificato le variabili in Vercel, eseguire un nuovo deploy.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Lingue

La home e l’informativa sono prerenderizzate in italiano, francese, tedesco, inglese e spagnolo. Gli indirizzi senza prefisso (`/`, `/privacy` e `/richiesta`) scelgono la prima lingua supportata tra quelle preferite dal browser, rispettando priorità e varianti regionali. In assenza di una corrispondenza si apre l’italiano. Un link esplicito, per esempio `/fr/privacy`, apre sempre la lingua indicata.

Il selettore in testata conserva la scelta per un anno nel cookie `landing_lang`, mantiene la pagina corrente e funziona anche senza JavaScript. I cataloghi in `src/i18n/messages/` comprendono testi, FAQ, accessibilità, metadati social, contatti e messaggi del modulo. I PNG in `public/screens/<lingua>/` includono le anteprime tradotte. L’app di allenamento è disponibile in italiano e francese.

## Contatti

| Configurazione | Azione nel primo schermo | Sezione contatti |
|---|---|---|
| WhatsApp | Apre una conversazione con messaggio modificabile | Pulsante WhatsApp |
| Email | Apre una bozza nel programma di posta | Pulsante email |
| WhatsApp ed email | WhatsApp | Entrambi i pulsanti |
| Solo modulo | Porta al modulo | Tre campi già visibili |
| Canale diretto e modulo | Usa il canale diretto | Modulo espandibile |
| Nessun canale valido o un valore impostato ma non valido | In sviluppo e anteprima porta all’esempio | La build Vercel di produzione si ferma e indica la variabile |

Con almeno un canale attivo, accanto all’azione del primo schermo compare il link «Guarda un esempio» verso la galleria. I messaggi precompilati chiedono una demo di dieci minuti.

- `NEXT_PUBLIC_WHATSAPP_NUMBER` contiene il numero con `+` e prefisso internazionale, ad esempio `+39 340 1234567`. Senza `+` un cellulare italiano verrebbe letto come numero estero. `NEXT_PUBLIC_CONTACT_EMAIL` espone l’indirizzo al pubblico. `NEXT_PUBLIC_FOUNDER_NAME` è la firma facoltativa di chi risponde.
- Il modulo richiede `RESEND_API_KEY` e un destinatario valido. `CONTACT_TO_EMAIL` è privato e ha precedenza sull’email pubblica. Il mittente di prova `onboarding@resend.dev` può scrivere soltanto alla casella dell’account Resend. Per un altro destinatario configurare `CONTACT_FROM_EMAIL` con un dominio verificato. [Mittente di prova Resend](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)
- Con JavaScript attivo il modulo invia un POST JSON a `/api/contact`. Senza JavaScript il browser invia un POST alla pagina `/<lingua>/richiesta`, dove è possibile correggere i campi. Un errore del provider lascia i dati disponibili per riprovare.

## Informativa e indicizzazione

Prima di raccogliere richieste pubbliche, completare e rileggere `/privacy`. Le sezioni sui canali seguono la configurazione effettiva. I seguenti valori sono destinati alla pubblicazione.

| Variabile | Valore da inserire |
|---|---|
| `PRIVACY_CONTROLLER` | Identità effettiva del titolare del trattamento |
| `PRIVACY_CONTACT_EMAIL` | Recapito per esercitare i diritti. Se omesso viene usato `NEXT_PUBLIC_CONTACT_EMAIL` |
| `PRIVACY_LEGAL_BASIS` | Una frase completa con la base giuridica applicabile alle richieste |
| `PRIVACY_RETENTION` | Una frase completa con il periodo o il criterio di conservazione effettivo |

Per i due paragrafi configurabili dell’informativa, aggiungere le traduzioni con i suffissi `_FR`, `_DE`, `_EN` e `_ES` (ad esempio `PRIVACY_RETENTION_FR`). In assenza di una traduzione viene mostrato il testo originale, contrassegnato come italiano.

Con dati incompleti o in Vercel Preview le pagine dichiarano `noindex` e la sitemap è vuota. I crawler possono leggere il tag. L’anteprima resta accessibile a chi ha il link. In produzione, con l’informativa configurata, la sitemap elenca le cinque versioni di home e privacy con i relativi collegamenti `hreflang`. La pagina di risposta al modulo resta esclusa. [Informazioni da fornire agli interessati](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/8981258)

## Schermate e anteprima social

Le quattro schermate provengono dalle pagine reali della PWA, renderizzate con le fixture neutre di `scripts/app-screens/fixtures/`. Il generatore usa i CSS e i font di una build della PWA già disponibile, esbuild e Playwright di `../tools/video`. La PWA è una sorgente di sola lettura. Il deploy della landing usa i PNG presenti nel progetto.

```bash
npm run screens
npm run screens -- library og
```

Il secondo comando aggiorna soltanto il programma e l’anteprima Open Graph. Verificare che titolo, selettore della disciplina e primo lucchetto siano visibili nello stesso telefono e che il titolo dell’anteprima si legga a 300 px.

## Pubblicazione su Vercel

1. Verificare che l’utilizzo previsto rientri nelle condizioni Hobby. Vercel riserva il piano agli usi personali o non commerciali. La gratuità del pilota, da sola, non stabilisce l’ammissibilità dell’acquisizione di scuole. [Condizioni Vercel, sezione 4](https://vercel.com/legal/terms#4-hobby-plan)
2. Importare il repository come progetto Next.js e impostare **Root Directory** su `landing`. Le pagine statiche sono distribuite dalla CDN. `regions: ["fra1"]` indica la regione di esecuzione delle funzioni.
3. Configurare contatti e informativa per l’ambiente di destinazione. Per un dominio personalizzato usare `NEXT_PUBLIC_SITE_URL`. In sua assenza viene usato il dominio di produzione fornito da Vercel.
4. Verificare in anteprima il passaggio a WhatsApp, la bozza email e, se abilitato, l’arrivo di una richiesta di prova a una casella controllata. Per il modulo, provare anche un errore e la correzione con JavaScript disattivato. Controllare il primo schermo a 360 e 390 px, la galleria letta in verticale, il confronto «Oggi / Con Skill Practice» e l’anteprima del link su un telefono.
