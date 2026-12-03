# Design System · Cantina, vendemmia

Salvato da `/interface-design` dopo aver costruito `dopo.html`.
In un progetto vero vive in `.interface-design/system.md` e viene ricaricato a ogni sessione.

## Direction

**Personality:** Precision & Density, al buio
**Foundation:** lavagna (verde-grigio scuro, una sola tinta)
**Depth:** borders-only (righe di gesso a bassa opacità)

**Intent:** il cantiniere alle 6:40, tablet a parete in una cantina in penombra.
Deve decidere da quale vasca cominciare. Lo schermo deve sembrare la lavagnetta di gesso
appesa alla vasca: quieta, leggibile da un metro e mezzo, esatta.

**Signature:** la curva della densità che scende verso il secco (995), una per vasca,
sulla stessa scala, allineata al giorno di fermentazione, con la curva attesa in filigrana,
e le vasche disposte per fila come stanno in cantina.

## Tokens

### Spacing
Base: 4px
Scale: 4, 8, 12, 16, 24, 32
Densità: 12–16px dentro i pannelli, 24px tra le zone

### Colors
```
--lavagna:      #151a18   fondo
--lavagna-2:    #1b211f   pannelli, celle (+3% luminosità)
--lavagna-3:    #232a27   hover (+6%)
--incavo:       #0f1312   campi di testo (più scuri del pannello)
--gesso:        #eceae1   testo primario
--gesso-2:      rgba(236,234,225,.74)  secondario
--gesso-3:      rgba(236,234,225,.54)  terziario, etichette
--gesso-4:      rgba(236,234,225,.34)  solo righe e assi
--riga:         rgba(236,234,225,.09)  bordo standard
--riga-2:       rgba(236,234,225,.17)  bordo di controlli e pannelli in evidenza
--mosto:        #c95b84   curve dei rossi
--paglierino:   #c9d28f   curve dei bianchi
--brace:        #f0643c   solo urgenza (sopra soglia)
--gesso-giallo: #f2c94c   attenzione (fermentazione lenta)
--glicole:      #6cc3e0   raffreddamento in corso
```

### Radius
Scale: 6px (spunte), 8px (pulsanti, campi), 10px (celle vasca), 14px (pannello Adesso, dialoghi)

### Typography
Numeri delle vasche: Big Shoulders Stencil 800, come dipinti sull'acciaio
Testo: Atkinson Hyperlegible Next 400 / 500 / 700, leggibile da lontano con poca luce
Letture (densità, temperature, ore): Atkinson Hyperlegible Mono 500–600, `tabular-nums`
Scala (rapporto ~1,25 da 15px): 12, 13, 15, 19, 24, 30, 38, 60, 88 (solo il numero della vasca in allarme)
Weights: 400, 500, 700

## Patterns

### Pannello Adesso (punto focale)
- Uno solo per schermo, in alto a sinistra, colonna di 400px
- Padding 20px · radius 14px · fondo `--brace` al 9% + anello interno `--brace` al 38%
- Numero vasca 88px stencil · temperatura 60px/700 in `--brace`
- Stati: urgente (brace) → glicole aperto (glicole) → rimandato (lavagna-2), sempre con un annulla

### Cella vasca
- Pulsante intero (apre "Registra lettura" con la vasca già scelta)
- Padding 12px · radius 10px · fondo `--lavagna-2` · anello `--riga`
- Numero 38px stencil · densità 30px mono · curva che riempie lo spazio rimasto
- Stato urgente: anello 1,5px `--brace`; raffreddamento: anello 1,5px `--glicole`

### Pulsante
- Altezza 44px · padding 0 16px · radius 8px · 15px/700
- Primario: pieno `--gesso` su testo `--lavagna`; secondario: anello `--riga-2`
- `:active` scale(.97) · transizioni 120–150ms `cubic-bezier(.23,1,.32,1)`

### Riga lavoro
- Griglia 48px (ora, mono) · testo · 44px (spunta nativa con area 44×44)
- Numeri vasca in stencil 17px accanto al titolo; fatto = barrato e `--gesso-4`

## Decisions

| Decision | Rationale | Date |
|----------|-----------|------|
| Tema scuro unico | Cantina in penombra: lo schermo a parete non deve abbagliare | 2026-10-07 |
| Niente sidebar né fila di KPI | Il cantiniere deve sapere cosa fare, non quanti serbatoi ha | 2026-10-07 |
| Curve allineate al giorno di fermentazione | Con le date di calendario le vasche partono sfalsate e non si confrontano | 2026-10-07 |
| Brace solo per l'urgenza | Se il colore decora, non può più dire "attenzione" | 2026-10-07 |
| Letture in mono | Come sul display del mostimetro e del termometro; le cifre restano in colonna | 2026-10-07 |
