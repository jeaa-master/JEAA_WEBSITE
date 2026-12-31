# Cose da sistemare prima di andare online

## 1. Foto del board

Mancano 4 foto su 11 (ora si vede il segnaposto "Foto da inserire"):

- [ ] IT & AI Vice Manager
- [ ] Art Director
- [ ] Business Manager
- [ ] HR & Audit Manager

Formato: `.webp`, 640x800, in `assets/images/team/`. Poi aggiungere `img:'nome-file'` (senza estensione) alla persona in `js/sections/team.js`.

## 2. Numero di membri e di persone del board

Prima verificare i numeri con il board, poi aggiornare il sito.

- [ ] Verificare il numero effettivo di membri (il sito dice 42)
- [ ] Verificare il numero di persone del board (il testo dice "Dieci responsabili", ma le card in `js/sections/team.js` sono 11)
- [ ] Aggiornare i numeri dopo la verifica

Dove cambiarli:

- `index.html`, sezione Chi siamo: `data-count="42"` ("studenti nel team")
- `index.html`, sezione Team: frase "Dieci responsabili, [...] un team di 42 studenti"
- `js/data/i18n-data.js`: la stessa frase, con le traduzioni DE e EN. La chiave italiana deve restare identica al testo in `index.html`, altrimenti la traduzione non funziona.

## 3. Check generale finale

Da fare per ultimo, quando i punti 1 e 2 sono chiusi.

- [ ] Testi, link e numeri corretti in tutte le pagine (`index.html`, `news.html`, `privacy.html`)
- [ ] Traduzioni IT / DE / EN complete
- [ ] Resa su telefono e desktop
- [ ] Iscrizione alla newsletter funzionante

### Privacy

- [ ] Far approvare a JEAA il testo di `privacy.html`, poi togliere "Versione provvisoria" e aggiornare la data
- [ ] Definire per quanto tempo si conserva la prova del consenso (nel testo è ancora "Stiamo definendo una durata precisa")
- [ ] Allineare le traduzioni in `js/data/privacy-i18n.js`
- [ ] Controllare che quanto scritto su cookie e fornitori corrisponda a quello che il sito fa davvero
- [ ] Avere l'ok di ogni persona del board per nome, foto e link LinkedIn
