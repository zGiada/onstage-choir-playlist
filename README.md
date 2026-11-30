# OnStage Modern Choir · Playlist 🎶

Una paginetta per studiare le canzoni del coro **On Stage Modern Choir**: scegli il tuo nome, vedi la scaletta della prossima data e ascolti subito la traccia della tua voce (presa dalla cartella Drive del coro).

Il sito è statico: niente database e niente server. Funziona su GitHub Pages così com'è.

## Struttura

| File | Cosa contiene |
|---|---|
| `data.js` | **L'unico file da modificare**: persone, scalette, canzoni e tracce |
| `index.html` | La pagina |
| `style.css` | Lo stile |
| `app.js` | La logica (di norma non serve toccarla) |

## Pubblicare su GitHub Pages

1. Carica questi 4 file nella radice.
2. Vai su **Settings → Pages**.
3. In *Build and deployment* scegli **Deploy from a branch**, poi branch `main` e cartella `/ (root)`, e premi **Save**.
4. Dopo un minuto il sito è online su https://zgiada.github.io/onstage-choir-playlist/.

Per provarlo in locale basta aprire `index.html` con un doppio clic.

## Aggiornare i contenuti (`data.js`)

### Una nuova scaletta
```js
scalette: [
  { data: "2027-01-15", titolo: "Prove di gennaio", canzoni: ["mama", "june", "moved"] },
]
```
All'apertura il sito mostra in automatico la prossima data in arrivo. Le date passate restano visibili in grigio.

### Una persona
```js
{ nome: "Giulia R.", voce: "mezzi", eccezioni: { "mama": "contralti" } }
```
- `voce` può essere `bassi`, `tenori`, `contralti`, `mezzi` o `soprani`.
- `eccezioni` è facoltativo e serve per le canzoni in cui quella persona canta un'altra parte. Si indica una sezione oppure l'id preciso di una traccia.

### Una canzone nuova
Ogni file su Drive ha un ID. È la parte del link tra `/d/` e `/view`:
`https://drive.google.com/file/d/`**`1D0J0-yBsFMT898ykN8rmVyWKKmuCjnpZ`**`/view`

```js
"nome-canzone": {
  titolo: "Nome Canzone",
  cartella: "ID_DELLA_CARTELLA",
  tracce: [
    { nome: "Uomini",    id: "ID_FILE", voci: ["bassi", "tenori"] },
    { nome: "Contralti", id: "ID_FILE", voci: ["contralti"] },
    { nome: "Base",      id: "ID_FILE", voci: [] }   // [] = traccia generica
  ],
  materiali: [{ nome: "Testo", id: "ID_PDF" }]
}
```

## Come sceglie la traccia
Per ogni canzone, in quest'ordine:
1. la traccia scelta a mano dalla persona su questo dispositivo;
1. la traccia "Solista", se la persona si è segnata come solista;
2. l'eccezione impostata in `data.js`;
3. la traccia della sua sezione;
4. una sezione vicina, se manca la sua (per esempio mezzi → soprani → contralti; si configura in `ripiego`);
5. la prima traccia disponibile.

## Funzioni per chi studia
- **Traccia:** un menu a tendina in ogni canzone. Il segno ✓ indica la traccia di default per la tua voce.
- **Sono solista:** si attiva canzone per canzone ed è personale, quindi più persone possono essere soliste nello stesso brano. Se la canzone ha una traccia "Solista", parte quella.
- **Testo + audio:** toccando "Testo", "Partitura" o "Accordi" si apre una pagina con il PDF del Drive e il player sotto. Da lì si può anche cambiare traccia senza perdere il punto.
- **Studiata:** la casella aggiorna la barra di avanzamento della scaletta.

## Da sapere
- **Audio**: i file restano su Drive e il sito li riproduce direttamente. Se un browser non ci riesce, al loro posto compare il player di Google Drive. I file devono essere condivisi con "Chiunque abbia il link", come lo è già la cartella OMC.
- **Velocità**: il pulsante `1×` rallenta a 0,9×, 0,8× e 0,7× senza cambiare l'intonazione. È comodo per imparare i passaggi difficili.
- **Salvataggio**: le scelte personali (persona, tracce cambiate, canzoni "studiate") sono salvate nel browser del dispositivo. Non passano da un telefono a un computer.
