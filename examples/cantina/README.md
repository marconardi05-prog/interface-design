# Stessa richiesta, due cantine

Un esempio completo di cosa fanno le tre skill di questo repository, sullo stesso brief:

> una dashboard per seguire le fermentazioni in cantina durante la vendemmia

| File | Cos'è |
|------|-------|
| `index.html` | La vetrina: visore con le tre versioni, segni di revisione, confronto prima/dopo, test di sfocatura e scambio font |
| `prima.html` | La versione generata: il prompt da solo |
| `ripulita.html` | La stessa dopo `/interface-design:design-deslop` |
| `dopo.html` | Lo stesso brief ricostruito con `/interface-design` e approvato da `/interface-design:design-review` |
| `dati.js` | Vasche, letture e lavori: gli stessi per tutte e tre le versioni |
| `segni.js` | Lo strato dei segni a matita, comandato dalla vetrina |
| `system.md` | Il sistema salvato dalla skill (in un progetto vero: `.interface-design/system.md`) |

Per vederlo in locale serve un server statico, perché la vetrina carica le dashboard in iframe e legge `system.md`:

```bash
cd examples/cantina
python3 -m http.server 8000
# poi apri http://localhost:8000
```

Cantina, vasche, letture e persone sono di esempio.
