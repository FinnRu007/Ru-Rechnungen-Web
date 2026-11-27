# Ru-Rechnungen-Web

Website von **Ru-Services** unter <https://ru-services.de>. Statisches
HTML/CSS/JS, kein Build-Schritt, läuft über GitHub Pages mit eigener Domain
(`CNAME`).

Design nach dem gemeinsamen Regelwerk in
[`Ru-Design/DESIGN.md`](https://github.com/FinnRu007/Ru-Design). Abweichungen:
Die Schriften liegen lokal unter `fonts/` statt über Google Fonts
(Datenschutz, keine Verbindung zu Google beim Seitenaufruf). Seit Oktober 2026
ist die Website bewusst konservativer gestaltet (Zielgruppe kleine Betriebe
und Handwerk): dunkleres Blau `#1E3A8A`, kleine Ecken, größere Schrift, keine
verspielten Effekte, Ansprache mit „Sie“.

## Struktur

```
index.html                         Ru-Services: Unternehmen, Angebot, Grundsätze,
                                   Nachhaltigkeit, Standort (DE- und EU-Flagge), Kontakt
rechnungen/index.html              Rechnungsprogramm: Vorteile, E-Rechnung, ZUGFeRD/FeRD,
                                   Screenshot-Rundgang, Funktionen, Anfrage, FAQ
rechnungen/pflichtangaben/         Pflichtangaben auf Rechnungen mit Gesetzeslinks
rechnungen/e-rechnung-erstellen/   Werkzeug: E-Rechnung (ZUGFeRD, Profil EN 16931, PDF/A-3)
                                   im Browser erstellen. erzeugen.js = Berechnung, XML, PDF;
                                   ersteller.js = Formular, Vorschau, Download; srgb.icc
rechnungen/e-rechnung-lesen/       Werkzeug: ZUGFeRD/XRechnung im Browser lesen (leser.js)
webseiten/seo-geo-check/           Werkzeug: SEO- und GEO-Check einer Webseite. analyse.js =
                                   Prüfpunkte und Noten, pruefer.js = Abruf und Anzeige
tests/seo-geo-check.e2e.js         Test des Checks mit echten Webseiten (GitHub Actions)
vereine/index.html                 KI-Wissensportal für Vereine: eigenständiges,
                                   gefördertes Projekt (grün, eigene Navigation)
vereine/werkzeuge.js               Interaktive Werkzeuge der Vereinsseite: KI-Check,
                                   Prompt-Baukasten, Zeitspar-Rechner, Datenschutz-Ampel,
                                   Vorher-Nachher-Regler, Praxistest. Läuft nur im Browser
vereine/arena-daten.js             Praxistest: Aufgaben und unveränderte Antworten der
                                   KI-Modelle. Neue Modelle und Aufgaben hier eintragen
games/index.html                   Spieleseite (ru-services.de/games/): eigenständig, ohne
                                   Links zur Firmenseite, noindex, nur lokale Schriften
games/games.js                     Liste der Spiele. Neues Spiel: Ordner unter games/ und
                                   hier einen Eintrag ergänzen
games/rexi-will-fliegen/           Spiel „Rexi will fliegen“ (eine HTML-Datei, Canvas, Web Audio)
impressum.html                     Impressum (§ 5 DDG)
datenschutz.html                   Datenschutzerklärung (DSGVO)
404.html                           Fehlerseite
styles.css                         komplettes Design (Tokens aus Ru-Design)
script.js                          Menü, Lightbox, alte Anker (auch #preis, #download,
                                   #video auf /rechnungen/), Kopieren-Knopf
fonts/                             Manrope und Inter (woff2, SIL OFL 1.1), Liberation Sans
                                   (ttf, unverändert, SIL OFL 1.1) für die Rechnungs-PDF
vendor/pdfjs/                      pdf.js 4.10.38 legacy build (Apache-2.0), für beide Werkzeuge
vendor/pdf-lib/                    pdf-lib 1.17.1 und @pdf-lib/fontkit 1.1.1 (MIT), nur für
                                   „E-Rechnung erstellen“, wird erst beim Erstellen geladen
img/screenshots/                   Programm-Screenshots
img/flags/                         Flaggen Deutschland und EU (SVG)
img/foerderung/                    Logo Landesprogramm 2.000 x 1.000 Euro (NRW)
robots.txt, sitemap.xml, llms.txt  Suchmaschinen und KI-Assistenten
```

Alle Pfade sind absolut (`/styles.css`), weil die Seite unter der eigenen
Domain im Wurzelverzeichnis liegt. Lokal testen: `python3 -m http.server`
im Repo-Ordner, dann <http://localhost:8000>.

## Rechtliches, bitte beachten

- **Keine Preise, keine Free-Version** (Wunsch des Inhabers, 26.10.2026): Die
  Produktseite zeigt nur die Vorteile des Programms. Statt Download gibt es den
  Knopf „Jetzt anfragen“ (E-Mail). Das Erklärvideo ist entfernt, weil es die
  kostenlose Version zeigt; der YouTube-Abschnitt in `datenschutz.html` ist
  deshalb ebenfalls gestrichen. Kommt ein Video zurück, Zwei-Klick-Lösung und
  Datenschutz-Abschnitt wieder einbauen (Git-Historie).
- **Keine externen Ressourcen** beim Seitenaufruf (keine Google Fonts, kein CDN,
  kein Tracking). Neue Einbindungen immer erst in `datenschutz.html` aufnehmen.
- **ZUGFeRD-Logo**: `img/zugferd/zugferd-logo.svg` (Datei von ferd-net.de,
  nur der graue Vorschau-Rahmen entfernt). Eingebunden in `rechnungen/index.html`
  im Abschnitt `#zugferd`, verlinkt auf www.ferd-net.de. Regeln: nur auf weißem
  Grund, Freiraum der Datei erhalten, nur proportional skalieren. Jeden neuen
  Verwendungsort innerhalb einer Woche nach Veröffentlichung an das FeRD melden
  (wingender@awv-net.de).
- **Pflichtangaben-Seite**: Stand Oktober 2026. Bei Gesetzesänderungen
  (UStG, UStDV, BMF-Schreiben) anpassen und das Datum oben ändern.
- **Vereine**: gefördert durch das Land NRW („2.000 x 1.000 Euro für das
  Engagement“, bewilligt Oktober 2026). Getrennt: Startseite, Rechnungen, Impressum
  und Datenschutz zeigen nur den Menüreiter „Vereine“, sonst keine Inhalte
  zum Projekt, und die Vereinsseite
  nennt Ru-Services nur dezent (Fußzeile, E-Rechnung-Leser, „Wer steckt
  dahinter“). Keine Preise, kein Download-Knopf, keine Werbung auf der
  geförderten Seite. Förderhinweis steht in
  `#foerderung` und oben im Hero, mit dem Programmlogo
  `img/foerderung/logo-2000x1000-engagement-nrw.png` (unverändert, auf weißem
  Grund, nur proportional skalieren). Vorgaben aus dem
  Bewilligungsbescheid haben Vorrang. Vereine nur mit deren Einverständnis
  namentlich nennen.

## Pflege

- **Screenshots**: PNGs nach `img/screenshots/` legen (Namen siehe
  `img/screenshots/README.md`).
- **Neue Programmversion**: als GitHub-Release in **diesem** Repo
  veröffentlichen (die Update-Suche im Programm liest die Release-Seite).
  Die Website verlinkt derzeit keinen Download.
- **Preise**: stehen derzeit nirgends. Falls sie zurückkommen: Text in
  `rechnungen/index.html`, JSON-LD `offers` und `llms.txt`.
- **Ort**: auf der Website steht als Sitz nur „Nordrhein-Westfalen“. Die volle
  Anschrift steht nur dort, wo sie Pflicht ist (Impressum, Datenschutz).

## Deployment

GitHub Pages: *Settings → Pages*, Branch `main`, Ordner `/` (root), Custom
Domain `ru-services.de`, *Enforce HTTPS* an. Jeder Push auf `main`
veröffentlicht neu.

## Werkzeug „E-Rechnung erstellen“ prüfen

Nach Änderungen an `rechnungen/e-rechnung-erstellen/erzeugen.js` eine
Beispielrechnung erzeugen und mit einem Prüfwerkzeug prüfen, zum
Beispiel Mustang (`java -jar Mustang-CLI.jar --action validate --source
Rechnung.pdf`, prüft PDF/A-3 mit veraPDF und die XML mit den
EN-16931-Regeln) oder mit den Prüfdateien aus dem FeRD-Paket ZUGFeRD 2.5.2.
Stand 24.10.2026: Beispiele mit 19 %, 7 %, Kleinunternehmer, Leistungszeitraum
und mehrseitiger Rechnung sind gültig (PDF/A-3B konform, 0 Regelverstöße),
ebenso mit Logo (PNG mit Transparenz, JPG, SVG). Ein hochgeladenes Logo wird
im Browser über ein Canvas neu gezeichnet (höchstens 1200 Pixel, PNG oder
JPG in RGB), damit die PDF/A-Datei gültig bleibt. Der Knopf „PDF und XML
zusammen“ packt beide Dateien ohne Kompression in eine ZIP-Datei
(Funktion `zip` in `erzeugen.js`). Die Vorschau zeichnet pdf.js in der
echten Pixeldichte des Bildschirms und zeichnet nach Zoom oder
Größenänderung neu.
Das ZUGFeRD-Logo wird auf dieser Seite bewusst nicht verwendet.

## Werkzeug „SEO- und GEO-Check“

`/webseiten/seo-geo-check/` prüft eine eingegebene Webseite auf SEO
(Suchmaschinen) und GEO (Sichtbarkeit in KI-Antworten) und zeigt Stärken,
Schwächen und Tipps. Die Noten (0 bis 100) ergeben sich aus gewichteten
Prüfpunkten in `analyse.js` (gut = voll, verbesserbar = halb, fehlt = 0,
Hinweise zählen nicht).

**Abruf:** Eine statische Seite kann fremde Webseiten wegen CORS nicht direkt
lesen. `pruefer.js` versucht deshalb nacheinander: direkt, Jina AI Reader
(`r.jina.ai`, Quelltext ohne JavaScript, danach mit Browser), `api.cors.lol`,
`api.allorigins.win`, `api.codetabs.com`. Klappt nichts, kann der Quelltext
von Hand eingefügt werden. Stand 08.11.2026 (Test von GitHub aus): Jina
antwortet zuverlässig in etwa einer Sekunde, die anderen Dienste waren oft
überlastet (Fehler 429, 522) und bleiben nur als Ersatz. corsproxy.io
verlangt inzwischen einen API-Schlüssel und ist deshalb nicht dabei. Neue
oder geänderte Dienste immer auch in `datenschutz.html#seo-geo-check` und im
Hinweis auf der Werkzeugseite eintragen.

**Test:** Workflow „SEO-GEO-Check Test“ (läuft bei Änderungen am Werkzeug oder
von Hand unter Actions). Er ruft das Werkzeug unter der echten Domain auf
(Dateien lokal ausgeliefert), prüft rund zehn echte Webseiten und legt
Screenshots als Artifact ab (1 Tag Aufbewahrung).
