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

  // Teams stehen noch nicht fest. Namen und Mitglieder kann jeder direkt auf der Seite
  // unter "Teams bearbeiten" eintragen. Hier nur die Voreinstellung.
  teams: [
    { id: "team1", name: "Team 1", color: "#22d3ee", members: [] },
    { id: "team2", name: "Team 2", color: "#f472b6", members: [] }
  ],

  // Hürden. group:
  //   "fixed" = feste Reihenfolge (zuerst)
  //   "free"  = beliebige Reihenfolge (nach dem Cut)
  //   "solo"  = nur einer aus dem Team muss es schaffen
  // img = Bild in assets/ (leer = Emoji), url = Link zum Spiel (leer = kein Button)
  // ACHTUNG: Zuordnung und Untertitel sind vorläufig, bitte prüfen.
  stages: [
    { id: "harry",  group: "fixed", title: "Harry the Hamster",       sub: "The Quest for the Golden Wheel", emoji: "🐹", img: "assets/harry.png",      url: "https://www.spiele-kostenlos-online.de/puzzlespiele/raetselspiele/harry-the-hamster-2/" },
    { id: "ltf2",   group: "fixed", title: "Learn to Fly 2",          sub: "Pinguin zum Fliegen bringen",    emoji: "🐧", img: "assets/learntofly.png", url: "https://www.coolmathgames.com/0-learn-to-fly-2?variant=next" },
    { id: "ltf1",   group: "fixed", title: "Learn to Fly 1",          sub: "Pinguin zum Fliegen bringen",    emoji: "🐧", img: "assets/learntofly.png", url: "" },
    { id: "btd5",   group: "fixed", title: "Bloons TD 5",             sub: "Tower Defense",                  emoji: "🎈", img: "assets/bloons.png",     url: "https://www.spiele-kostenlos-online.de/strategiespiele/tower-defense/bloons-tower-defense-5/" },
    { id: "farmer", group: "fixed", title: "The Farmer Was Replaced", sub: "Programmieren und Farm automatisieren", emoji: "🌾", img: "",              url: "" },
    { id: "cod",    group: "fixed", title: "Call of Duty",            sub: "Shooter",                        emoji: "🔫", img: "",                      url: "" },
    { id: "btd2",   group: "free",  title: "Bloons TD 2",             sub: "Tower Defense",                  emoji: "🎈", img: "assets/bloons.png",     url: "" },
    { id: "iq",     group: "free",  title: "IQ-Test",                 sub: "Wer ist am schlauesten?",        emoji: "🧠", img: "",                      url: "" },
    { id: "switch", group: "solo",  title: "Switch Sports",           sub: "Schwertkampf gegen die schwere KI gewinnen", emoji: "⚔️", img: "",          url: "" }
  ]
};
