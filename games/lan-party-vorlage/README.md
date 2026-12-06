# LAN-Party Vorlage

Statische Seite (HTML, CSS, JavaScript), Live-Sync über Firebase Realtime Database.

## Neue LAN-Party anlegen
1. Ordner kopieren, z. B. nach `games/lan-party-TT-MM/`.
2. In `config.js` einen neuen `dbKey` setzen (sonst teilen sich zwei Partys den Stand), `dateLabel` und die Spiele (`stages`) anpassen.
3. Pushen. Die Seite ist dann unter https://ru-services.de/games/<ordner>/ erreichbar.

## Start und Pause
- `manualStart: true`: Die Party startet erst, wenn jemand auf "LAN-Party starten" drückt. Danach läuft der Countdown (`countdownSec`) bei allen gleichzeitig, dann beginnt die Zeit.
- `manualStart: false`: Start automatisch zur Uhrzeit `startAt`.
- Pause: Der Knopf "Pause" oben hält die Zeit für alle an, Abhaken ist dann gesperrt. "Weiter" setzt fort. Pausen zählen nicht in die Hürdenzeiten.

## Weitere Einstellungen
- `stages`: Spiele. `group` ist `fixed`, `free`, `solo` oder `final`
- `ignore`: Hürden, die nicht zählen sollen, z. B. `["team2|league"]`
- `locked: true` beendet die Party: Zeit steht, nur noch Ansicht. Optional `endAt` für eine feste Endzeit.

## Testen
`index.html?test=20` startet den Countdown lokal in 20 Sekunden, ohne etwas zu speichern.
