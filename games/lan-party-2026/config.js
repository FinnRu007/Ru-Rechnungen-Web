// Einstellungen der LAN-Party-Seite
window.LAN_CONFIG = {
  // Firebase Realtime Database URL, z.B. "https://mein-projekt-default-rtdb.europe-west1.firebasedatabase.app"
  // Leer lassen = Demo-Modus (Stand nur lokal im Browser, kein Live-Sync zwischen Geräten)
  firebaseUrl: "https://lan-party-21b98-default-rtdb.europe-west1.firebasedatabase.app",

  // PINs zum Abhaken. Leer ("") = kein Schutz für diese Gruppe.
  // admin darf beide Teams bedienen.
  pins: { admin: "", team1: "", team2: "" },

  teams: [
    { id: "team1", name: "Team 1", color: "#22d3ee" },
    { id: "team2", name: "Team 2", color: "#f472b6" }
  ],

  // Reihenfolge der Hürden. group "start" = feste Reihenfolge, group "cut" = nach dem Cut beliebige Reihenfolge.
  // img = Bild in assets/ (leer = Emoji als Platzhalter), url = Link zum Spiel (leer = kein Button)
  stages: [
    { id: "harry",   group: "start", title: "Harry the Hamster",       sub: "Los geht's",                  emoji: "🐹", img: "",                    url: "" },
    { id: "opengs",  group: "start", title: "Opengesser",              sub: "Geo raten",                   emoji: "🌍", img: "",                    url: "" },
    { id: "ltf",     group: "start", title: "Learn to Fly 2",          sub: "Pinguin zum Fliegen bringen", emoji: "🐧", img: "assets/learntofly.png", url: "https://www.coolmathgames.com/0-learn-to-fly-2?variant=next" },
    { id: "bloons",  group: "start", title: "Bloons TD 6",             sub: "Tower Defense",               emoji: "🎈", img: "assets/bloons.png",     url: "https://www.spiele-kostenlos-online.de/strategiespiele/tower-defense/bloons-tower-defense-5/" },
    { id: "arena",   group: "cut",   title: "League of Legends Arena", sub: "Platz 1 oder 2",              emoji: "⚔️", img: "assets/lol.png",        url: "" },
    { id: "mario",   group: "cut",   title: "Mario Party",             sub: "Rekord knacken",              emoji: "🎲", img: "",                    url: "" },
    { id: "lolnorm", group: "cut",   title: "League Normal",           sub: "Spiel gewinnen",              emoji: "🛡️", img: "assets/lol.png",        url: "" }
  ]
};
