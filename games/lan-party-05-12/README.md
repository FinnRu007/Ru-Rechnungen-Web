# LAN-Party 05.12.2026

Statische Seite (HTML, CSS, JavaScript), Live-Sync über Firebase Realtime Database.

## Online stellen
Den Ordner als `games/lan-party-05-12/` ins Repo Ru-Rechnungen-Web legen und pushen.
Die Seite ist dann unter https://ru-services.de/games/lan-party-05-12/ erreichbar.

## Einstellungen (config.js)
- `startAt`: Zeitpunkt, an dem der Countdown endet
- `teams`: Voreinstellung, Namen und Mitglieder kann jeder auf der Seite unter "Teams bearbeiten" ändern
- `stages`: Spiele in der Reihenfolge der Anzeige. `group` ist `fixed` (feste Reihenfolge), `free` (beliebig), `solo` (einer im Team reicht) oder `final` (Finale)
- `locked: true` sperrt die Seite nach der LAN-Party (nur noch Ansicht)

## Testen
`index.html?test=20` startet den Countdown lokal in 20 Sekunden, ohne etwas zu speichern.

## Neu (nach der LAN-Party 05.12.)
- `manualStart`, `countdownSec`: Start per Knopf statt per Uhrzeit (hier aus, Vorlage siehe `games/lan-party-vorlage/`)
- Pause-Knopf: hält die Zeit für alle an
- `ignore`: Hürden, die nicht zählen sollen
- `endAt`: fester Endzeitpunkt, wenn `locked: true`
