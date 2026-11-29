// Einstellungen der LAN-Party-Seite
window.LAN_CONFIG = {
  // Firebase Realtime Database URL (Live-Sync). Leer = Demo-Modus, Stand nur lokal im Browser.
  firebaseUrl: "https://lan-party-21b98-default-rtdb.europe-west1.firebasedatabase.app",

  // Zeitbonus in Minuten für den Sieger eines Duells (Call of Duty)
  duelBonusMinutes: 10,

  // true = LAN-Party beendet: nichts mehr abhakbar, Ergebnis nur noch Ansicht
  locked: true,

  teams: [
    { id: "team1", name: "Team 1", color: "#22d3ee", members: ["Leon", "Gerrit", "Finn"] },
    { id: "team2", name: "Team 2", color: "#f472b6", members: ["David", "Silas", "Maxim"] }
  ],

  // Hürden in Reihenfolge. group "start" = feste Reihenfolge, group "cut" = nach dem Cut beliebige Reihenfolge.
  // img = Bild in assets/ (leer = Emoji), url = Link zum Spiel (leer = kein Button)
  stages: [
    { id: "cod",     group: "start", type: "duel", title: "Call of Duty", sub: "Team gegen Team · Sieger bekommt 10 Min Vorsprung", emoji: "🔫", img: "", url: "" },
    { id: "harry",   group: "start", title: "Harry the Hamster 2",     sub: "The Quest for the Golden Wheel", emoji: "🐹", img: "assets/harry.png",      url: "https://www.spiele-kostenlos-online.de/puzzlespiele/raetselspiele/harry-the-hamster-2/" },
    { id: "opengs",  group: "start", title: "OpenGuessr",              sub: "Orte auf der Welt erraten",      emoji: "🌍", img: "",                      url: "https://openguessr.com/" },
    { id: "ltf",     group: "start", title: "Learn to Fly 2",          sub: "Pinguin zum Fliegen bringen",    emoji: "🐧", img: "assets/learntofly.png", url: "https://www.coolmathgames.com/0-learn-to-fly-2?variant=next" },
    { id: "bloons",  group: "start", title: "Bloons TD 6",             sub: "Tower Defense",                  emoji: "🎈", img: "assets/bloons.png",     url: "https://www.spiele-kostenlos-online.de/strategiespiele/tower-defense/bloons-tower-defense-5/" },
    { id: "kizi",    group: "start", title: "Kizi Kart",               sub: "Eine Runde unter 1 Minute",      emoji: "🏎️", img: "",                      url: "https://kizi.com/games/kizi-kart" },
    { id: "arena",   group: "cut",   title: "League of Legends Arena", sub: "Platz 1 oder 2",                 emoji: "⚔️", img: "assets/lol.png",        url: "" },
    { id: "mario",   group: "cut",   title: "Mario Party",             sub: "Rekord knacken",                 emoji: "🎲", img: "",                      url: "" },
    { id: "lolnorm", group: "cut",   title: "League Normal",           sub: "Spiel gewinnen",                 emoji: "🛡️", img: "assets/lol.png",        url: "" }
  ]
};
