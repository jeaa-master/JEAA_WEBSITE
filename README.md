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

## Struttura

```
index.html   pagina principale
assets/      immagini e loghi dei partner
```
