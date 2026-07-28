# Glamour Treatments by Michelle Ajouri — Website

Neu gebaute, statische Website (HTML/CSS/JS, kein Build-Prozess nötig) für Glamour Treatments in Neuburg an der Donau. Fertig für GitHub Pages.

## Struktur

```
index.html                   Startseite
kosmetik.html                 Leistungsseite: Kosmetik
wimpern-augenbrauen.html       Leistungsseite: Wimpern & Augenbrauen
kosmetische-beratung.html      Leistungsseite: Hautanalyse & Beratung
kontakt.html                   Kontaktseite mit Formular & Karte
impressum.html                 Impressum
datenschutz.html                Datenschutzerklärung
partials/header.html            Gemeinsamer Header/Navigation (wird per JS eingebunden)
partials/footer.html            Gemeinsamer Footer (wird per JS eingebunden)
assets/css/style.css            Gesamtes Design
assets/js/include.js            Lädt Header/Footer, Navigation, Cookie-Banner
assets/js/main.js               Formular, Scroll-Animationen, Bild-Fallback
assets/img/                     Bilder (siehe Hinweis unten)
robots.txt, sitemap.xml, .nojekyll   SEO & GitHub-Pages-Konfiguration
```

Header und Footer liegen nur **einmal** in `partials/` und werden auf jeder Seite automatisch per JavaScript geladen (`assets/js/include.js`). Ändere Navigation, Adresse oder Öffnungszeiten künftig nur an **einer** Stelle.

## Deployment auf GitHub Pages (Schritt für Schritt)

1. Neues Repository auf GitHub erstellen (z. B. `michelle-website`).
2. Den kompletten Inhalt **dieses Ordners** (alles, was neben dieser README liegt) in das Repository ziehen/pushen — die Dateien müssen im Root-Verzeichnis des Repos liegen, nicht in einem Unterordner.
3. Im Repository: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, Branch: `main`, Ordner: `/ (root)`.
4. Nach ca. 1–2 Minuten ist die Seite unter `https://<dein-github-name>.github.io/<repo-name>/` erreichbar.
5. Für die eigene Domain `michelleajouri.de` später: Datei `CNAME` mit Inhalt `michelleajouri.de` ins Root-Verzeichnis legen und beim Domain-Provider einen entsprechenden DNS-Eintrag (CNAME/ALIAS auf `<dein-github-name>.github.io`) setzen. Danach in den Pages-Einstellungen die Custom Domain eintragen.

## Wichtig: Bilder

Aus der aktuellen Live-Seite (michelleajouri.de) konnten aus diesem Arbeitsbereich heraus keine echten Fotos automatisch heruntergeladen werden (Netzwerk-Sandbox-Beschränkung). Die Seite ist deshalb so gebaut, dass sie **ohne** Fotos bereits elegant aussieht: Alle Bildflächen (Klasse `.frame`) zeigen einen hochwertigen Verlaufs-Platzhalter, sobald kein Bild gefunden wird.

So trägst du echte Fotos nach:

1. Lade deine Fotos (z. B. aus dem WordPress-Blog oder neue Aufnahmen) in `assets/img/` hoch, **mit exakt diesen Dateinamen**:
   - `hero.jpg` – großes Bild im Hero-Bereich der Startseite
   - `service-kosmetik.jpg`, `service-lash-brow.jpg`, `service-beratung.jpg` – die drei Leistungs-Kacheln
   - `studio-intro.jpg` – Bild im Methoden-Bereich
   - `treatments-side.jpg` – Bild auf der Kosmetik-Seite (Massage)
   - `gallery-1.jpg` bis `gallery-6.jpg` – Ergebnis-Galerie
   - `logo.jpg` – für Social-Media-Vorschau (Open Graph)
2. Fertig — sobald die Datei im Ordner liegt, wird sie automatisch anstelle des Platzhalters angezeigt (kein Code-Änderung nötig).

## Impressum & Datenschutz — bitte vor Live-Schaltung prüfen

- Im Impressum sind Umsatzsteuer-ID/Steuernummer bewusst mit `[ergänzen]` markiert, da diese Angaben nicht vorlagen. Bitte ergänzen bzw. Kleinunternehmerstatus prüfen.
- Beide Seiten wurden inhaltlich sorgfältig nach aktuellem Muster (DDG, DSGVO, MStV) aufgebaut, ersetzen aber keine individuelle Rechtsberatung. Empfehlung: einmal von Steuerberater/IHK/Anwalt gegenprüfen lassen, bevor die Domain live geht.

## Lokal testen

Die Seite lädt Header/Footer per `fetch()` aus `partials/`. Das funktioniert automatisch, sobald sie über GitHub Pages (https) läuft. Willst du **vor** dem Hochladen lokal testen, starte einen kleinen lokalen Server im Ordner, z. B.:

```bash
python3 -m http.server 8000
```

und öffne dann `http://localhost:8000` im Browser (nicht die Datei direkt per Doppelklick öffnen — sonst bleiben Header/Footer leer).

## Was wurde gegenüber der alten Seite verbessert?

- Klare Informationsarchitektur: eigene Unterseiten für jede Leistungsgruppe statt einer überladenen Startseite.
- Rechtssichere Impressum-/Datenschutz-Struktur inkl. Hinweisen zu GitHub Pages, Google Fonts, Google Maps, externem Buchungssystem und WhatsApp/Instagram.
- Mobile Navigation, Scroll-Animationen, FAQ-Akkordeon, Cookie-Hinweis, Kontaktformular mit Validierung.
- Ein zentrales Design-System (`style.css`) statt Inline-Styles, damit Farben/Abstände/Typografie an einer Stelle gepflegt werden.
- Header/Footer nur einmal gepflegt (`partials/`) und automatisch auf allen Seiten eingebunden.
