/* ============================================================
   SPIELE (ru-services.de/games/)
   ------------------------------------------------------------
   Jeder Block zwischen { und } ist ein Spiel. Neues Spiel:
   1. Ordner unter games/ anlegen, z. B. games/mein-spiel/
      mit index.html (und optional cover.jpg).
   2. Hier einen Block kopieren und anpassen.
   Die Spieleseiten verlinken bewusst nicht auf die Firmenseite.

   Felder:
   - name         : Name des Spiels
   - ordner       : Ordnername unter games/ (ohne Schrägstriche)
   - status       : "Neu" | "Aktiv" | "In Entwicklung"
   - genre        : kurze Einordnung, z. B. "Flug & Upgrades"
   - beschreibung : Freitext
   - steuerung    : kurze Info zur Steuerung
   - cover        : Bild im Spielordner, z. B. "cover.jpg" (optional)
   ============================================================ */

const GAMES = [
  {
    name: "Klingen & Zauber",
    ordner: "klingen-und-zauber",
    status: "Neu",
    genre: "Koop-Abenteuer",
    beschreibung:
      "Bis zu vier Helden kämpfen sich gemeinsam durch 20 Räume voller Monster, Fallen und Bosse. " +
      "Sechs Klassen mit je drei Wegen, Relikte, Skill-Baum und drei Schwierigkeiten. " +
      "Läuft über einen eigenen Server: Ist er gerade aus, wartet die Seite und leitet weiter, sobald er startet.",
    steuerung: "Tastatur und Maus · online zusammen spielen",
    cover: "cover.jpg",
  },
  {
    name: "SchwingQuest",
    ordner: "schwingquest",
    status: "Neu",
    genre: "Lernspiel",
    beschreibung:
      "Lernspiel zum Uni-Fach Schwingungen: durch Welten laufen, springen und Aufgaben lösen. " +
      "Kampf-Quiz, Formel-Schmiede, Rechen-Tore und Karteikarten am Lagerfeuer. " +
      "Schwache Themen tauchen später wieder auf, der Fortschritt wird im Browser gespeichert.",
    steuerung: "Tastatur · WASD bewegen, Leertaste springen",
    cover: "cover.svg",
  },
  {
    name: "LAN-Party 05.12.2026",
    ordner: "lan-party-05-12",
    status: "Neu",
    genre: "Live-Turnier",
    beschreibung:
      "Countdown bis zum Start, zwei Teams und zwei Balken, die mit jeder geschafften Hürde vorrücken. " +
      "Spiele in fester oder beliebiger Reihenfolge, manche muss nur einer im Team schaffen. " +
      "Der Stand wird live für alle angezeigt, am Ende gibt es eine große Siegesshow.",
    steuerung: "Handy oder Browser · Hürden per Tipp abhaken",
    cover: "assets/learntofly.png",
  },
  {
    name: "Rexi will fliegen",
    ordner: "rexi-will-fliegen",
    status: "Neu",
    genre: "Flug & Upgrades",
    beschreibung:
      "Rexi ist ein kleiner T-Rex mit kurzen Ärmchen, der unbedingt fliegen will. " +
      "Von der Rampe rutschen, durch zwölf Gebiete gleiten, Bernstein sammeln und in " +
      "Omas Werkstatt aufrüsten. Sechs Planeten, ein frecher Rivale namens Dr. Düster, " +
      "24 Herausforderungen, Tagesaufgaben, ein Freundebuch, Hüte und Farben für Rexi " +
      "und über 150 Ziele.",
    steuerung: "Tastatur · Leertaste und Pfeiltasten",
    cover: "cover.jpg",
  },
  {
    name: "LAN-Party 28.11.2026",
    ordner: "lan-party-2026",
    status: "Beendet",
    genre: "Live-Turnier",
    beschreibung:
      "Zwei Teams, ein Zeitstrahl voller Minigames. Wer zuerst alle Hürden schafft, gewinnt. " +
      "Der Stand wird live für alle angezeigt.",
    steuerung: "Handy oder Browser · Hürden per Tipp abhaken",
    cover: "assets/lol.png",
  },
];
