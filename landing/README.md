# Skill Practice — Landing Page

Sito vetrina standalone per presentare **Skill Practice** a scuole e maestri di Kung Fu tradizionale (e raccogliere richieste di pilota gratuito).

Mantiene deliberatamente separati codice, Service Worker, manifest e SEO rispetto alla PWA operativa FESK in `../skill-practice/`.

## Sviluppo locale

```bash
cd landing
npm install
npm run dev
```

Apri `http://localhost:3000`.

## Schermate dell'app

Le immagini in `public/screens/` e l'anteprima `src/app/opengraph-image.png` sono screenshot delle pagine reali di `../skill-practice` (Allenamento, Scheda, Scuola, Progressi), renderizzate con dati dimostrativi neutri: nessun utente, video o marchio reale.

Per rigenerarle dopo una modifica all'interfaccia dell'app:

```bash
cd ../skill-practice && npm run build   # CSS e font compilati dell'app
cd ../landing && npm run screens
```

Lo script (`scripts/app-screens/capture.mjs`) legge `skill-practice` in sola lettura, sostituisce query, azioni e servizi Next con le fixture di `scripts/app-screens/fixtures/`, blocca ogni richiesta esterna e usa esbuild e Playwright già installati in `../tools/video`. I dati dimostrativi sono in `fixtures/data.js`.

## Controlli prima del deploy

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploy gratuito su Vercel (Hobby — 0 €/mese)

1. Su Vercel clicca **Add New → Project** e importa questo stesso repository Git.
2. Imposta **Root Directory** su `landing` (lascia il framework preset **Next.js**).
3. Imposta le variabili d'ambiente elencate in `.env.example` (Production e Preview):
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: numero WhatsApp in formato internazionale, solo cifre (es. `393401234567`).
   - `NEXT_PUBLIC_CONTACT_EMAIL`: email pubblica del pulsante "Scrivimi un'email".
   - `NEXT_PUBLIC_FOUNDER_NAME`: opzionale, nome mostrato nella nota di chi risponde.
   - `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`: opzionali; il modulo di richiesta compare solo se sono configurati (Resend Free: fino a 3.000 email/mese).

   Un canale non configurato non viene mostrato. In produzione la build si ferma se non c'è nessun canale di contatto: meglio un deploy fallito che una pagina senza modo di risponderti.
4. Clicca **Deploy**.

### SEO e anteprima WhatsApp inclusi

- Rendering statico (SSG) su CDN Edge (`fra1`).
- Immagine Open Graph `1200×630` (`src/app/opengraph-image.png`, generata con `npm run screens` dalla schermata reale dell'app) e favicon (`src/app/icon.tsx`).
- Titolo entro 60 caratteri e descrizione entro 155 (`src/lib/site-config.ts`): oltre, Google li tronca.
- `robots.txt` (`src/app/robots.ts`) e `sitemap.xml` (`src/app/sitemap.ts`) automatici.
- Dati strutturati JSON-LD (`SoftwareApplication`, `Organization`, `FAQPage`) sincronizzati con le FAQ visibili.
