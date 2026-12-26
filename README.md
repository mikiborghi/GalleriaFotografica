# Foto Gallery

Una galleria fotografica statica, pubblicabile gratuitamente con GitHub Pages.

## Come vedere il sito in locale
Apri `index.html` nel browser. Per una prova più affidabile puoi usare l'estensione Live Server di Visual Studio Code.

## Come aggiungere album e fotografie
1. Crea una cartella dentro `images`, ad esempio `images/estate-2026/`.
2. Carica lì le tue fotografie (`.jpg`, `.png`, `.webp`).
3. Apri `script.js` e modifica l'array `albums`.
4. Aggiungi un oggetto album con `id`, `title`, `date`, `description`, `cover` e `photos`.

Esempio:

```js
{
  id: "estate-2026",
  title: "Estate 2026",
  date: "Agosto 2026",
  description: "Giorni d'estate.",
  cover: "images/estate-2026/copertina.jpg",
  photos: [
    { src: "images/estate-2026/copertina.jpg", caption: "Il mare" },
    { src: "images/estate-2026/tramonto.jpg", caption: "Tramonto" }
  ]
}
```

Usa percorsi relativi che iniziano con `images/`. I nomi file distinguono maiuscole e minuscole.

## Pubblicazione con GitHub Pages
1. Carica tutti i file e le cartelle di questo progetto nel repository GitHub.
2. Nel repository apri **Settings → Pages**.
3. In **Build and deployment**, scegli **Deploy from a branch**.
4. Seleziona branch `main` e cartella `/ (root)`, poi premi **Save**.
5. Attendi qualche minuto. GitHub mostrerà l'indirizzo pubblico del sito nella stessa pagina.

Ogni volta che modifichi `script.js` o aggiungi immagini e fai commit su `main`, GitHub Pages aggiorna il sito.

## Note importanti
- Il sito è pubblico: chiunque abbia il link può vedere e scaricare le immagini.
- I file caricati nel repository pubblico sono a loro volta pubblici e possono essere copiati.
- GitHub è pensato per ospitare codice e file di progetto, non per archiviare grandi raccolte di fotografie. Verifica i limiti e le condizioni aggiornate di GitHub prima di caricare molti file o immagini molto pesanti.
- Il download ZIP dell'album richiede connessione internet e può dipendere dalle autorizzazioni CORS delle immagini. Le immagini caricate nella cartella `images/` del progetto sono la scelta più affidabile.
- Non caricare fotografie che non hai il diritto o il consenso di pubblicare.
