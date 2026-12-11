# Zeus va in pensione

Un gioco da tavolo comico e didattico sugli dei dell'Olimpo, da stampare e ritagliare.

Zeus annuncia che tra un anno andrà in pensione e lascerà il trono al dio più amato dai mortali. I giocatori sono gli dei: gareggiano per la Fede dei mortali, ma devono anche collaborare per tenere a bada Eris, la dea della discordia, e i propri vizi. Se l'Olimpo crolla, vince Eris e perdono tutti.

| | |
|---|---|
| Età | dai 10 anni, adatto alle famiglie |
| Giocatori | da 1 a 8 (a scuola, fino a 8 squadre) |
| Durata | circa 60 minuti |
| Tipo | ibrido: si collabora per salvare l'Olimpo, vince un solo dio |

Ogni carta racconta un fatto vero della mitologia greca, nel riquadro «Lo sapevi?».

## Scarica e stampa

**[zeus-va-in-pensione-print-and-play.pdf](zeus-va-in-pensione-print-and-play.pdf)** (26 pagine A4)

Il PDF contiene il regolamento completo, la plancia dell'Olimpo, le 12 schede degli dei, le carte Preghiera, Eris, Cameo e Aiuto, i segnalini e le pedine.

- Stampa in formato **A4** e scala **100%** ("Dimensioni effettive"), mai "Adatta alla pagina".
- Le carte sono a coppie di fogli, fronte e retro: stampa fronte-retro capovolgendo sul **lato lungo**.
- Per carte, schede e segnalini è meglio un cartoncino da 160–200 g/m².
- Prima di stampare tutto, prova con un solo foglio di carte per controllare l'allineamento.

Il regolamento si può leggere anche qui: [REGOLAMENTO.md](REGOLAMENTO.md).

## Cosa c'è nel repository

| File | Cosa contiene |
|---|---|
| `zeus-va-in-pensione-print-and-play.pdf` | il gioco pronto da stampare |
| `REGOLAMENTO.md` | il regolamento completo |
| `sorgenti/print-and-play.html` | la pagina da cui si genera il PDF |
| `sorgenti/dati.js` | dei, carte Preghiera, Eris e Cameo, stagioni |
| `sorgenti/icone.js` | i simboli dei domini e dei segnalini |

## Modificare le carte e rigenerare il PDF

Tutti i testi del gioco sono in `sorgenti/dati.js`. Per creare un PDF nuovo:

1. Modifica `dati.js` (per esempio una carta Preghiera o il potere di un dio).
2. Apri `sorgenti/print-and-play.html` con Chrome o Edge.
3. Stampa con "Salva come PDF", formato A4, margini "Nessuno", grafica di sfondo attiva.

Aggiungendo `#controllo` all'indirizzo della pagina compare l'elenco dei testi che escono dai bordi delle carte.

## Licenza

*Zeus va in pensione* è distribuito con licenza [Creative Commons Attribuzione - Non commerciale - Condividi allo stesso modo 4.0 Internazionale (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it).

Puoi stamparlo, giocarlo, usarlo a scuola e modificarlo, citando l'autore. Non puoi venderlo, e le versioni modificate vanno condivise con la stessa licenza.
