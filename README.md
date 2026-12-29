# JEAA Website: nuova versione

Questo branch (`jeaa-new-website`) contiene la **nuova versione** del sito JEAA, ancora in sviluppo.

## Branch

| Branch | Contenuto |
|---|---|
| `main` | Sito attuale, online su Vercel. Non modificarlo per lavorare sul nuovo sito. |
| `jeaa-new-website` | Nuovo sito in lavorazione (questo branch). |

Il nuovo sito resta su questo branch separato finché non è pronto per andare online.
Non fare merge su `main` senza accordo del team: ogni push su `main` aggiorna il sito live.

## Come lavorarci

```bash
git fetch
git switch jeaa-new-website
```

Il sito è statico: apri `index.html` nel browser. Nessun build step.

Le pagine `/newsletter` arrivano da un altro Worker (repo `riclentini/jeaa-newsletter`): `worker.js` inoltra solo quelle. Il menu ora porta alla pagina `news.html` (archivio newsletter); l'iscrizione è nella sezione `#newsletter` della home (`js/sections/newsletter.js`), che manda la richiesta a `/newsletter/subscribe`. Aprendo il file in locale l'iscrizione non funziona: per provarla usa `npm run dev:site` nel repo della newsletter.

## Struttura

```
index.html                  solo markup (HTML + SVG della scena)
news.html                   archivio newsletter (stesso tema, senza intro e sciatori)
privacy.html                privacy policy (provvisoria) e cookie; traduzioni in js/data/privacy-i18n.js
css/
  base/                     font, variabili, reset, bottoni, utility
  layout/                   nav, footer, responsive (media query)
  sections/                 uno stile per sezione (hero, what, services, ...)
  theme/bands.css           colori delle bande e override per sezioni scure
  components/               pop-up catalogo servizi
  pages/                    stili delle pagine secondarie (news, privacy)
js/
  boot.js                   prepara l'intro (caricato subito dopo <body>)
  core.js                   namespace JEAA + helper ($, $$, esc)
  data/                     contenuti: catalogo servizi, traduzioni it/de/en
  hero/                     neve e sciatori della scena iniziale
  sections/                 servizi, catalogo, team, partner, orari, iscrizione newsletter
  scroll.js, reveal.js, i18n.js, effects.js
  news-page.js              nav e menu mobile delle pagine News e Privacy
assets/
  fonts/                    font self-hosted
  images/logos/             loghi (unibz, JE, partner)
```

Note:
- L'ordine dei `<link>` CSS in `index.html` conta: alcune regole sovrascrivono le precedenti. Non riordinarli.
- Ogni file JS è un modulo `(function(){ ... })();`. Quello che serve a più file passa da `window.JEAA`.
- Per aggiungere un servizio: `js/data/services-data.js`. Per una traduzione: `js/data/i18n-data.js`.
