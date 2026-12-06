// Einstellungen der LAN-Party-Seite (Vorlage für neue LAN-Partys)
window.LAN_CONFIG = {
  // Firebase Realtime Database (Live-Sync). Leer = Demo-Modus, Stand nur lokal im Browser.
  firebaseUrl: "https://lan-party-21b98-default-rtdb.europe-west1.firebasedatabase.app",

  // Eigener Datenbank-Pfad, damit die alte LAN-Party nicht gestört wird.
  dbKey: "lanvorlage",

  // Wann der Countdown auf null läuft (Europe/Berlin, im Dezember +01:00)
  startAt: "",

  // true = die LAN-Party startet erst, wenn jemand auf der Seite "LAN-Party starten" drückt (mit Countdown).
  // false = Start automatisch zur Uhrzeit in startAt.
  manualStart: true,
  countdownSec: 10,

  title: "LAN-Party",
  dateLabel: "TT.MM.JJJJ",

  // true = LAN-Party beendet: nichts mehr abhakbar, Ergebnis nur noch Ansicht
  locked: false,

  // Zeitpunkt, an dem die Zeit angehalten wird (leer = Zeit der letzten geschafften Hürde)
  endAt: "",

  // Hürden, die nicht zählen sollen (aus Versehen abgehakt). Format "teamid|stageid", z. B. "team2|league"
  ignore: [],

  // Teams stehen noch nicht fest. Namen und Mitglieder kann jeder auf der Seite
  // unter "Teams bearbeiten" eintragen. Hier nur die Voreinstellung.
  teams: [
    { id: "team1", name: "Team 1", color: "#22d3ee", members: [] },
    { id: "team2", name: "Team 2", color: "#f472b6", members: [] }
  ],

  // Hürden in der Reihenfolge, in der sie angezeigt werden. group:
  //   "fixed" = feste Reihenfolge, "free" = beliebige Reihenfolge (nach dem Cut),
  //   "solo"  = nur einer aus dem Team muss es schaffen, "final" = großes Finale (zuletzt)
  // start = Spielstartbeschreibung, goal = Gewinnbeschreibung
  // img = Bild in assets/ (leer = Emoji), url = Link (leer = kein Button), urlLabel = Beschriftung des Buttons
  // flagsSource: hier werden die verlorenen Flaggen pro Team eingetragen
  // flagsFrom + goalBase: Ziel = goalBase + verlorene Flaggen (Harry: 5 Kuchenstücke plus Flaggen)
  stages: [
    { id: "ltfa", group: "fixed", title: "Learn to Fly 2 Arcade", sub: "Pinguin zum Fliegen bringen", emoji: "🐧", img: "assets/learntofly.png",
      url: "https://www.coolmathgames.com/0-learn-to-fly-2?variant=next",
      start: "Die Webseite über den Link öffnen und den Arcade-Modus starten.",
      goal: "Schafft die Arcade-Challenge." },
    { id: "iq", group: "fixed", title: "IQ-Test", sub: "Wer ist am schlauesten?", emoji: "🧠", img: "",
      url: "https://www.profiling-institut.de/iq-test-kostenlos/",
      start: "Die Webseite über den Link öffnen und den Test starten.",
      goal: "Schafft im IQ-Test einen Wert von mindestens 115." },
    { id: "btd2", group: "fixed", title: "Bloons TD 2", sub: "Tower Defense", emoji: "🎈", img: "assets/bloons.png",
      url: "https://www.crazygames.com/game/bloons-tower-defense-2",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Spielt bis zur festgelegten Runde. Die Runde wird noch festgelegt." },
    { id: "pokerogue", group: "fixed", title: "PokeRogue", sub: "Pokémon-Roguelike im Browser", emoji: "🔴", img: "",
      url: "https://pokerogue.net",
      start: "Die Webseite über den Link öffnen und einen neuen Lauf starten.",
      goal: "Erreicht Welle 25." },
    { id: "cod", group: "fixed", title: "Call of Duty", sub: "Flaggen vom Gegner sammeln", emoji: "🔫", img: "", url: "",
      start: "Das Programm auf deinem Computer starten.",
      goal: "Sammelt die Flaggen des Gegners ein. Wie viele Flaggen ein Team dabei verliert, entscheidet über das nächste Spiel.",
      flagsSource: true },
    { id: "harry", group: "fixed", title: "Harry the Hamster", sub: "The Quest for the Golden Wheel", emoji: "🐹", img: "assets/harry.png",
      url: "https://www.spiele-kostenlos-online.de/puzzlespiele/raetselspiele/harry-the-hamster-2/",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Habt als Team 5 Kuchenstücke gleichzeitig, plus die Flaggen, die ihr im letzten Spiel verloren habt.",
      flagsFrom: "cod", goalBase: 5 },
    { id: "league", group: "fixed", title: "League of Legends", sub: "Ein Spiel gewinnen", emoji: "🛡️", img: "assets/lol.png", url: "",
      start: "League of Legends starten.",
      goal: "Gewinnt ein League-Spiel." },
    { id: "switch", group: "fixed", title: "Switch Sports", sub: "Jeder gegen die schwerste KI", emoji: "⚔️", img: "", url: "",
      start: "Switch Sports starten.",
      goal: "Jeder aus dem Team hat einmal gegen die schwerste KI gewonnen." }
  ]
};
