// Einstellungen der LAN-Party-Seite (05.12.2026)
window.LAN_CONFIG = {
  // Firebase Realtime Database (Live-Sync). Leer = Demo-Modus, Stand nur lokal im Browser.
  firebaseUrl: "https://lan-party-21b98-default-rtdb.europe-west1.firebasedatabase.app",

  // Eigener Datenbank-Pfad, damit die alte LAN-Party nicht gestört wird.
  dbKey: "lan2026dez",

  // Wann der Countdown auf null läuft (Europe/Berlin, im Dezember +01:00)
  startAt: "2026-12-05T20:00:00+01:00",

  title: "LAN-Party",
  dateLabel: "05.12.2026",

  // true = LAN-Party beendet: nichts mehr abhakbar, Ergebnis nur noch Ansicht
  locked: false,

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
    { id: "cod", group: "fixed", title: "Call of Duty", sub: "Flaggen vom Gegner sammeln", emoji: "🔫", img: "", url: "",
      start: "Das Programm auf deinem Computer starten.",
      goal: "Sammelt die Flaggen des Gegners ein. Wie viele Flaggen ein Team dabei verliert, entscheidet über das nächste Spiel.",
      flagsSource: true },
    { id: "harry", group: "fixed", title: "Harry the Hamster", sub: "The Quest for the Golden Wheel", emoji: "🐹", img: "assets/harry.png",
      url: "https://www.spiele-kostenlos-online.de/puzzlespiele/raetselspiele/harry-the-hamster-2/",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Habt als Team 5 Kuchenstücke gleichzeitig, plus die Flaggen, die ihr im letzten Spiel verloren habt.",
      flagsFrom: "cod", goalBase: 5 },
    { id: "ltf1", group: "fixed", title: "Learn to Fly 1", sub: "Pinguin zum Fliegen bringen", emoji: "🐧", img: "",
      url: "https://flashlegacy.com/game/learn-to-fly",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Spielt das Spiel durch." },
    { id: "ltf2", group: "fixed", title: "Learn to Fly 2", sub: "Pinguin zum Fliegen bringen", emoji: "🐧", img: "assets/learntofly.png",
      url: "https://www.coolmathgames.com/0-learn-to-fly-2?variant=next",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Spielt das Spiel durch. Einer aus dem Team macht zusätzlich alle Achievements." },
    { id: "btd2", group: "fixed", title: "Bloons TD 2", sub: "Tower Defense", emoji: "🎈", img: "assets/bloons.png",
      url: "https://www.crazygames.com/game/bloons-tower-defense-2",
      start: "Die Webseite über den Link öffnen und das Spiel starten.",
      goal: "Spielt bis zur festgelegten Runde. Die Runde wird noch festgelegt." },
    { id: "iq", group: "fixed", title: "IQ-Test", sub: "Wer ist am schlauesten?", emoji: "🧠", img: "", url: "",
      start: "Die Webseite über den Link öffnen. Der Link folgt noch.",
      goal: "Der IQ-Test wird gemacht. Die genaue Aufgabe folgt noch." },
    { id: "switch", group: "free", title: "Switch Sports", sub: "Schwertkampf gegen die schwere KI", emoji: "⚔️", img: "", url: "",
      start: "Switch Sports starten und Schwertkampf wählen.",
      goal: "Die schwere KI im Schwertkampf besiegen." },
    { id: "farmer", group: "solo", title: "The Farmer Was Replaced", sub: "Programmieren und Farm automatisieren", emoji: "🌾", img: "",
      url: "https://store.steampowered.com/app/2060160/The_Farmer_Was_Replaced/", urlLabel: "Download (Steam) ↗",
      start: "Das Spiel herunterladen und installieren.",
      goal: "Nur einer im Team muss es schaffen. Das wird irgendwann nebenbei gespielt. Die genaue Aufgabe folgt noch." },
    { id: "league", group: "final", title: "League of Legends", sub: "Das große Finale", emoji: "🛡️", img: "assets/lol.png", url: "",
      start: "League of Legends starten.",
      goal: "Gewinnt ein League-Spiel." }
  ]
};
