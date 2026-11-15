# Deploy — statisches Hosting

Die Seite ist ein rein statischer Astro-Build (`output: "static"`). Kein Backend, kein
SSR, keine Umgebungsvariablen (weder `import.meta.env` noch `process.env` in `src/` oder
`astro.config.mjs`). Hoster ist **Cloudflare Pages** (entschieden am 2026-10-20). Die
einzige Hoster-Datei im Repo ist `public/_headers`; Einrichtung siehe
„Cloudflare Pages einrichten" unten.

## Build

| | |
|---|---|
| Node | mindestens die `engines.node`-Angabe der installierten Astro-Version (beim Stand von Schritt 40, Astro 7.4.12 laut `package-lock.json`: `>=22.23.4`; nachsehen mit `node -p "require('astro/package.json').engines.node"`). `.nvmrc` legt Hauptversion `24` fest, mit der entwickelt wird; Cloudflare Pages liest `.nvmrc` beim Build |
| Installation | `npm ci` |
| Build-Befehl | `npm run build` (führt `astro build` aus) |
| Ausgabeordner | `dist/` |
| Telemetrie | `npx astro telemetry disable` (einmal je Maschine bzw. frischer Installation; passend zur DSGVO-Regel) |

Hoster-Einstellungen: Build command `npm run build`, Publish directory `dist`.

## Inhalt von `dist/`

- `index.html`, `impressum/index.html`, `datenschutz/index.html` (die drei Seiten)
- `404.html` (Fehlerseite, siehe „404-Verhalten“; nicht in der Sitemap)
- `sitemap-index.xml`, `sitemap-0.xml` (von `@astrojs/sitemap`)
- `robots.txt` (Endpoint `src/pages/robots.txt.ts`, verweist auf die Sitemap)
- `og-image.png`, `favicon.svg` (aus `public/`)
- `_headers` (aus `public/`, Sicherheits-Header und Cache-Regeln für Cloudflare Pages)
- `_astro/` (Fonts als woff2, CSS, JS-Bundles der Seitenskripte, optimierte Bilder als
  webp: Video-Poster und Reisefotos in mehreren Größen; Dateinamen mit Content-Hash)

## Annahmen an den Hoster

- **Hosting an der Domain-Wurzel.** Die Footer-Links sind absolut (`/impressum/`,
  `/datenschutz/`), ebenso `/favicon.svg`, `/og-image.png`. Ein Unterpfad-Hosting
  (`example.de/basti/`) funktioniert nicht ohne Änderung.
- **Trailing Slash.** Astro erzeugt Verzeichnisse mit `index.html`
  (`dist/impressum/index.html`), und Sitemap/Canonical nutzen die Form mit Slash
  (`/impressum/`). Der Hoster muss `/impressum/` auf `impressum/index.html` auflösen
  (bei Netlify, Vercel, GitHub/Cloudflare Pages Standard). `/impressum` ohne Slash sollte
  auf `/impressum/` weiterleiten (ebenfalls üblicherweise Standard); sonst nur die Slash-Form
  verlinken.
- **404.** Unbekannte Pfade liefert der Hoster als `404.html` mit Status 404 aus
  (siehe „404-Verhalten“).

## Header (`public/_headers`)

Gilt für jede Antwort (`/*`):

| Header | Wert | Zweck |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | kein MIME-Sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | nach außen nur der Origin. Nicht strenger (`no-referrer`): YouTube verweigert eingebettete Player ohne Referer. |
| `X-Frame-Options` | `DENY` | keine Einbettung in fremde Seiten (ältere Browser) |
| `Content-Security-Policy` | `frame-ancestors 'none'; object-src 'none'; base-uri 'self'` | Einbettungsschutz (aktueller Standard) und zwei Regeln, die schon vor dem ersten Inline-Skript gelten sollen; der Rest der CSP steht im `<meta>` (siehe unten) |
| `Strict-Transport-Security` | `max-age=31536000` | nur HTTPS, ein Jahr. Bewusst ohne `includeSubDomains`/`preload`: unter `pages.dev` ist Preload nicht möglich, und bei einer späteren eigenen Domain soll HSTS keine Subdomains ungefragt mit erfassen. |
| `Permissions-Policy` | siehe unten | Gerätefunktionen aus |

**Permissions-Policy:** aus (`=()`) sind `accelerometer`, `bluetooth`, `camera`,
`display-capture`, `geolocation`, `gyroscope`, `hid`, `idle-detection`, `magnetometer`,
`microphone`, `midi`, `payment`, `screen-wake-lock`, `serial`, `usb`,
`xr-spatial-tracking` — nichts davon nutzt die Seite. Die vier Funktionen des
Video-Players (`autoplay`, `encrypted-media`, `fullscreen`, `picture-in-picture`) sind für
die Seite selbst und genau die zwei erlaubten Player-Hosts
(`https://www.youtube-nocookie.com`, `https://player.vimeo.com`) offen: Die Policy des
Top-Dokuments begrenzt, was ein `<iframe allow="…">` überhaupt bekommen kann; `(self)`
allein würde dem Player Vollbild und den Start per Klick nehmen. Nur Namen, die Chromium
kennt — ein unbekannter Name erzeugt eine Konsolenwarnung bei jedem Seitenaufruf
(`browsing-topics` wurde deshalb gestrichen). Firefox wertet den Header nicht aus.

Cloudflare setzt `X-Content-Type-Options` und `Referrer-Policy` schon selbst; sie stehen
trotzdem in `_headers`, damit sie nicht von einer Hoster-Voreinstellung abhängen. Sie
werden trotzdem nur einmal ausgeliefert, Cloudflare führt beide zusammen (geprüft
2026-11-14, siehe „Prüfung auf der Vorschau“).

Wird ein Player-Host ergänzt, muss er an zwei Stellen stehen: in der Allowlist
`src/data/videoHosts.json` (daraus lesen `VideoEmbed.astro`, `frame-src` in
`astro.config.mjs` und `scripts/verify-release.mjs`) und in der Permissions-Policy in
`public/_headers`.

## Content-Security-Policy

**Entscheidung (Schritt 40):** CSP ja. Skripte nur aus eigenen Dateien oder per Hash,
kein `'unsafe-inline'` für Skripte. Für `style`-Attribute gilt `style-src-attr
'unsafe-inline'`. Diese Abweichung von „ohne `unsafe-inline`“ (TASKS.md 40, Punkt 2) hat
der Nutzer am 2026-11-14 nach Prüfrunde 1 ausdrücklich entschieden („So lassen“),
festgehalten in `docs/progress.md` unter „Offene Entscheidungen des Nutzers“ und als
Nachtrag in TASKS.md 40. Begründung: Der Filmstreifen bekommt Bildpositionen und die
Lage der Streifen beim Build als `style`-Attribute ins Markup. Diese Attribute wären
nur mit einem riskanten Umbau zu vermeiden, und ein Stilattribut kann keinen Code
ausführen. Astro 7
(`security.csp`, stabil seit Astro 6) berechnet beim Build für jede Seite SHA-256-Hashes
aller Inline-Skripte und -Styles und schreibt sie in ein
`<meta http-equiv="content-security-policy">`. Konfiguration in `astro.config.mjs`:

```
default-src 'self'; frame-src https://www.youtube-nocookie.com https://player.vimeo.com;
object-src 'none'; base-uri 'self'; form-action 'none';
script-src 'self' 'sha256-…' …; style-src 'self';
style-src-elem 'self' 'sha256-…' …; style-src-attr 'unsafe-inline'
```

- **Skripte:** nur eigene Dateien und gehashte Inline-Skripte. Das Theme-Init-Skript
  (Anti-FOUC) steht vor dem `<meta>` im `<head>` und läuft deshalb unabhängig von der
  Policy vor dem ersten Paint; JSON-LD ist ein Datenblock und fällt nicht unter
  `script-src`.
- **Styles:** `<link>` und `<style>` nur eigen bzw. gehasht. `style-src-attr
  'unsafe-inline'` (Nutzerentscheidung 2026-11-14, siehe oben) ist nötig, weil das
  build-generierte Markup `style`-Attribute trägt (Spaltenlage des Filmstreifens als
  CSS-Variablen, Fokuspunkte der Fotos als `object-position` in Filmstreifen und Monitor). Schreibzugriffe aus Skripten über das CSSOM
  (`element.style`, `adoptedStyleSheets` in `film.ts`) fallen nicht unter die CSP.
- **Einschränkungen von Astros CSP**, die hier nicht greifen: kein `<ClientRouter />`
  (die Seite nutzt die native View-Transition-API), kein Shiki (keine Markdown-Inhalte;
  `markdown.syntaxHighlight: false`, sonst warnt der Build).
- `frame-ancestors` wirkt nicht im `<meta>` und steht deshalb im Header. Header- und
  Meta-Policy gelten gleichzeitig.
- Hashes ändern sich mit jedem geänderten Inline-Skript; da sie beim Build entstehen,
  ist nichts nachzupflegen. Verändert der Hoster das HTML (Rocket Loader, Auto-Minify,
  injizierte Skripte), passen sie nicht mehr — siehe „Muss aus bleiben“.

Geprüft lokal (Node-Server, der `dist/_headers` anwendet) in Chromium, WebKit und Firefox
bei 360/1440 px, hell/dunkel: keine `securitypolicyviolation`, Theme-Umschalter, Monitor
(View Transition), Video nach Klick. Playwright-Screenshots in WebKit erzeugen eine
CSP-Meldung („Refused to apply a stylesheet“), weil Playwright dafür ein Stylesheet
einschleust — ein Testartefakt, kein Fehler der Seite.

### Prüfung auf der Vorschau (2026-11-14)

Vorschau des Branches `preview-step-40` auf Cloudflare Pages:
`https://preview-step-40.bastiwebsite.pages.dev`. Lokaler Vergleichsbuild aus demselben
Stand (`npm run build`).

```
curl -sI https://preview-step-40.bastiwebsite.pages.dev<pfad>
```

| Pfad | Status | `Cache-Control` |
|---|---|---|
| `/` | 200 | `public, max-age=0, must-revalidate` |
| `/impressum/` | 200 | `public, max-age=0, must-revalidate` |
| `/datenschutz/` | 200 | `public, max-age=0, must-revalidate` |
| `/gibt-es-nicht` (unbekannt) | 404 | `no-store` |
| `/_astro/hanken-grotesk-variable.CaVRRdDk.woff2` | 200 | `public, max-age=31536000, immutable` |
| `/impressum` (ohne Slash) | 308, `Location: /impressum/` | — |

- Alle sechs Header aus `_headers` (`X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`, `Content-Security-Policy`, `Strict-Transport-Security`,
  `Permissions-Policy`) kommen auf jeder dieser Antworten mit den Werten aus der Tabelle
  oben, auch auf 404 und 308.
- Kein Header doppelt: Die Header-Namen jeder Antwort, kleingeschrieben, mit
  `sort | uniq -d` geprüft, ergeben keine Treffer. `x-content-type-options` und
  `referrer-policy` erscheinen je einmal.
- HTML unverändert: Die ausgelieferten Dateien sind byte-gleich mit dem lokalen Build
  (`cmp` ohne Unterschied für `/` ↔ `dist/index.html`, `/impressum/`,
  `/datenschutz/`, `/gibt-es-nicht` ↔ `dist/404.html`). Cloudflare verändert das HTML
  also nicht, und die CSP-Hashes im `<meta>` passen zu den ausgelieferten Inline-Skripten.

  ```
  diff <(curl -s https://preview-step-40.bastiwebsite.pages.dev/) dist/index.html
  diff <(curl -s https://preview-step-40.bastiwebsite.pages.dev/gibt-es-nicht) dist/404.html
  ```

- **Nur auf Vorschauadressen:** Cloudflare hängt dort `x-robots-tag: noindex` an (auf
  200-Antworten, nicht auf 404/308). Das steht nicht in `_headers`. Die Produktion
  `https://bastiwebsite.pages.dev/` liefert am selben Tag keinen `x-robots-tag`
  (`curl -sI` geprüft; dort läuft noch der Stand von `master` ohne die Header aus
  Schritt 40).
- Cloudflare setzt außerdem selbst `Access-Control-Allow-Origin: *` sowie `Report-To`
  und `Nel` (Network Error Logging an `a.nel.cloudflare.com`). Diese Header kommen vom
  Hoster und stehen nicht in `_headers`.

## 404-Verhalten

`src/pages/404.astro` wird zu `dist/404.html`. Cloudflare Pages liefert diese Datei für
jeden unbekannten Pfad mit Status 404 aus (ohne `404.html` behandelt Pages die Seite als
Single-Page-App und antwortet mit 200 und der Startseite). Die Seite trägt
`<meta name="robots" content="noindex">`, kein `canonical` und kein `og:url` (sie hat
keine eigene Adresse) und ist per `filter` in `astro.config.mjs` aus der Sitemap
ausgeschlossen. Texte in `src/data/notFound.ts`. Chromium und WebKit melden bei einer
404-Antwort „Failed to load resource … 404“ in der Konsole — das ist der Status selbst,
kein Fehler.

## Go-live-Checkliste

1. Platzhalter aus dem Register in `CLAUDE.md` ersetzen (Inhalte in `src/data/`).
   `site.domain` in `src/data/site.ts` ist bereits gesetzt (`https://bastiwebsite.pages.dev`,
   Nutzerentscheidung 2026-11-14, keine gekaufte Domain); Sitemap, Canonical, `og:*`,
   JSON-LD und `robots.txt` nutzen diese Adresse. Nur bei einem Wechsel auf eine eigene
   Domain anpassen (siehe „Domain“ unten); ist der Wert kein gültiger https-Origin,
   fällt `resolveSite` auf `https://example.invalid` zurück. Welche Felder in `site.ts`
   und den übrigen `src/data`-Dateien noch Platzhalter sind, meldet der Release-Wächter
   (Punkt 3); hier steht bewusst keine Ist-Liste, weil sie mit jedem Inhalt veraltet.
2. `public/og-image.png` und `public/favicon.svg` sind seit Schritt 48 endgültig (siehe
   „Vorschaubild und Favicon“ unten). Nur nach einer Namensänderung das Vorschaubild neu
   erzeugen.
3. Release-Wächter laufen lassen (baut selbst neu und prüft dann `dist/`):

   ```
   npm run verify:release
   ```

   Exit-Code 0 und „keine Befunde“ heißt versandfertig, Exit-Code 1 listet die Befunde
   nach Art. Das Skript (`scripts/verify-release.mjs`, reines Node ohne Abhängigkeit)
   meldet:
   - Warnungen oder Fehler von `npm run build`;
   - `TODO(content)` und `example.invalid` in jeder Textdatei von `dist/` (HTML, XML,
     TXT, JSON-LD, JS, CSS, SVG, `_headers`), mit Datei und Ausschnitt;
   - tote interne Verweise (`href`, `src`, `srcset`, `poster`, `og:image`/`og:url`,
     `url()` in CSS) einschließlich fehlender Anker, und `mailto:` ohne gültige Adresse;
   - fehlendes `og:image` oder `<link rel="icon">` je Seite, ein OG-Bild, das nicht
     1200×630 groß ist, und die früheren generischen Platzhalterdateien `og-image.png`
     und `favicon.svg` (am Inhalt erkannt, falls sie versehentlich zurückkehren);
   - Ressourcen, die vor jeder Interaktion von einem fremden Host laden (`<script src>`,
     ladende `<link>`-Arten, `<img>`, `<iframe>`, Medien, CSS-`url()`). Nicht gemeldet
     werden gewöhnliche Links `<a href>`, `data-*`-Attribute (die Embed-URL lädt erst
     nach dem Klick) und der Inhalt von JSON-LD und CSP;
   - Video-URLs in `src/data/projects.ts` und im gebauten `data-video-url` außerhalb der
     Allowlist `src/data/videoHosts.json`;
   - Sitemap- und `robots.txt`-Einträge, die nicht auf eine vorhandene eigene Seite zeigen
     oder die Fehlerseite enthalten.
   - unter „Platzhalter in Quelldaten (src/data, gerendert oder nicht)“ jedes String-Literal in
     `src/data/*.ts` und `src/data/*.json`, dessen Wert mit `TODO(content)` beginnt, mit
     Datei, Zeile und Wert, auch wenn es im Build nicht erscheint (z. B. ein Feld, das
     eine Komponente als Platzhalter gar nicht rendert). Kommentare
     (`// TODO(content): …`, auch JSDoc mit Beispielwerten) sind Verweise aufs Register
     und kein Befund; ebenso der Marker als Argument einer Prüfung wie
     `value.startsWith("TODO(content)")`. Ein Wert, der als Konstante mehrfach benutzt
     wird, zählt einmal (an seiner Definition). Gerenderte Platzhalter stehen zusätzlich
     unter „Platzhalter TODO(content)“ (aus `dist/`); beide Kategorien zählen also
     teilweise dieselbe Lücke doppelt.

   `npm run verify:release -- --no-build` prüft ein vorhandenes `dist/`, ohne neu zu
   bauen. Den Exit-Code direkt lesen, nicht über eine Pipe (`… | tail` liefert den von
   `tail`).

   **Maßgeblich für den aktuellen Stand ist allein die Ausgabe des Wächters.** Diese
   Datei nennt bewusst keine Befundzahl: Jeder eingepflegte Inhalt ändert sie. Solange
   noch Platzhalter offen sind, erscheinen sie typischerweise in den Kategorien
   „Platzhalter in Quelldaten“, „Platzhalter TODO(content)“ und „OG-Bild/Favicon“
   (generische Platzhalterdateien); andere Kategorien deuten auf einen Fehler im Code.
   Momentaufnahme nur zur Orientierung, Stand nach Schritt 48 (2026-11-15): Exit 0, keine
   Befunde (die restlichen Platzhalter sind entfallen bzw. gesetzt).

   **Nicht vom Wächter erfasst** — bleibt auch bei 0 Befunden offen und ist vor dem
   Go-live einzeln abzuhaken:
   - Bastis Bestätigung der nur vermuteten Orte von Foto 03 und 04 (stehen schon als
     echter Text in `src/data/gallery.ts`, daher kein Platzhalter);
   - Bastis Freigabe von Impressum und Datenschutzerklärung (inkl. des Satzes
     „Telefonnummer auf Anfrage per E-Mail“) und Aktualisierung des Stand-Datums
     `legal.datenschutzStand`;
   - Einverständnis der erkennbaren Personen auf Foto 05/06;
   - Test auf echten Geräten (`docs/audit.md`, „Checkliste echtes Gerät“);
   - Kontrast der Play-Buttons gegen die echten Poster-Frames (Punkt 4);
   - YouTube-Einstellungen der Videos (Punkt 6);
   - Cloudflare-Auftragsverarbeitungsvertrag (DPA) fürs Konto bestätigen und DPF-Liste
     (Cloudflare, Google) prüfen;
   - Cloudflare-Skripteinbindungen auf der Live-Seite aus (siehe „Muss aus bleiben“; der
     Wächter prüft nur `dist/`).
4. Audit-Schritte aus `docs/audit.md` wiederholen: Netzwerk nur eigene Domain vor
   Interaktion, keine Konsolenmeldungen, Kontrast beider Themes, kein horizontaler
   Scroll ab 360 px, Touch-Ziele, Lighthouse. Kontrast der Play-Buttons gegen die echten
   Poster-Frames neu ansehen.
5. `npx astro check` ohne Fehler/Warnungen.
6. YouTube-Videos einbettbar: Für jedes Video in `src/data/projects.ts` in YouTube Studio
   prüfen: Sichtbarkeit „Öffentlich“ oder „Nicht gelistet“ (nicht „Privat“) und
   „Einbetten zulassen“ an. Sonst zeigt der Player nach dem Klick auf das Poster nur eine
   Fehlermeldung statt des Videos. Die Angabe „Speziell für Kinder“ muss zum Inhalt
   passen (bei diesen drei Videos: nein); für Kinder-Videos schränkt YouTube den
   eingebetteten Player ein. Danach auf der Live-Seite jedes Poster einmal anklicken.

## Vorschaubild und Favicon

Beide sind seit Schritt 48 endgültig und aus dem Design-System „Sucher“ gestaltet.

- `public/favicon.svg`: der rote Aufnahmepunkt auf transparentem Grund, von Hand
  geschrieben. Die Farbe wechselt per `prefers-color-scheme` zwischen den beiden
  Akzentwerten aus `src/styles/tokens.css` (`--light-accent` / `--dark-accent`), damit er
  auf hellem und dunklem Browser-Tab gleich gut steht. Ändert sich der Akzent in
  `tokens.css`, hier beide Werte nachziehen.
- `public/og-image.png` (1200×630): der Name aus `site.name` in Hanken Grotesk 800 oben
  links, darunter frei, unten rechts der rote Aufnahmepunkt, an den vier Ecken
  Haarlinien-Eckwinkel; Farben des dunklen Themes (Monitor-Schwarz, Tinte, Linie, Akzent).
  Der Alternativtext steht in `site.meta.ogImageAlt` und nennt den Namen aus `site.name`.

**Vorschaubild neu erzeugen** (nur nötig, wenn sich der Name ändert): Das Bild wurde
einmalig per Skript erzeugt, das bewusst nicht im Repo liegt (keine zusätzliche
Abhängigkeit). Vorgehen, ohne neue Abhängigkeit im Projekt:

1. Außerhalb des Repos eine HTML-Datei von 1200×630 px anlegen, die
   `src/fonts/hanken-grotesk-variable.woff2` per `@font-face` (als `file://`-URL) einbindet.
   Inhalt: Hintergrund `--dark-bg`; Name in Gewicht 800, etwa 172 px, Zeilenhöhe 0,92,
   Laufweite −0,035 em, Farbe `--dark-ink`, oben links (Abstand 92 px oben, 96 px links,
   Breite 880 px, bricht bei Bedarf um); Aufnahmepunkt 44 px, `--dark-accent`, 104 px von
   rechts und unten; vier Eckwinkel mit 56 px Schenkellänge und 2 px Linie in `--dark-line`,
   40 px vom Rand. Werte aus `src/styles/tokens.css` übernehmen.
2. Die Datei als `file://`-Seite (nicht per `setContent`, sonst lädt die Schrift nicht) in
   einem Headless-Browser öffnen, z. B. Playwright in einem eigenen Ordner außerhalb des
   Repos; auf `document.fonts.ready` warten und prüfen, dass die Schrift geladen ist.
3. Screenshot mit Viewport 1200×630 und `deviceScaleFactor` 1 als PNG nach
   `public/og-image.png` schreiben, das Bild ansehen.
4. `npm run verify:release` prüft danach Größe (1200×630) und dass es nicht die frühere
   Platzhalterdatei ist.

## Allgemeine Empfehlungen zum Hoster

- `Cache-Control: public, max-age=31536000, immutable` für `/_astro/*` (Dateinamen
  enthalten Content-Hashes); HTML dagegen nicht langfristig cachen. Umgesetzt in
  `public/_headers`.
- HTTPS erzwingen (unter `pages.dev` erledigt Cloudflare das selbst). Erst bei einer
  späteren eigenen Domain: Weiterleitung `www` auf Apex (oder umgekehrt) passend zu
  `site.domain`.
- Keine Header/Skripte des Hosters aktivieren, die externe Requests oder Tracking
  einführen (Analytics-Add-ons, Cookie-Banner-Injection) — widerspricht der DSGVO-Regel.

## Cloudflare Pages einrichten

Einmalig im Cloudflare-Dashboard (Workers & Pages → Create → Pages → Connect to Git):

1. GitHub-Repo `Sproxs/BastiWebsite` verbinden, Production branch `master`.
2. Build-Einstellungen:

   | | |
   |---|---|
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node-Version | kommt aus `.nvmrc` (keine Umgebungsvariable nötig) |

3. Der Projektname bestimmt die Produktionsadresse `https://<projektname>.pages.dev`
   (hier `https://bastiwebsite.pages.dev`, zugleich `site.domain`). Jeder Push auf
   `master` deployt neu, andere Branches erzeugen öffentliche Vorschau-URLs der Form
   `https://<branch>.<projektname>.pages.dev` (z. B.
   `https://preview-step-40.bastiwebsite.pages.dev`).

**Muss aus bleiben** (sonst externe Requests vor jeder Interaktion bzw. fremdes Skript,
Verstoß gegen die DSGVO-Regel in `CLAUDE.md`):

- **Web Analytics** des Pages-Projekts (bindet `static.cloudflareinsights.com` ein).
- Falls später eine eigene, über Cloudflare verwaltete Domain dazukommt, zusätzlich: Zaraz, Rocket Loader und
  sonstige Skript-Injektionen. *Email Address Obfuscation* fügt ein Skript von der
  eigenen Domain (`/cdn-cgi/…`) ein und schreibt `mailto:`-Links um; nach dem Aktivieren
  der Domain im Netzwerk-Panel prüfen und im Zweifel ausschalten.

**Caching:** `public/_headers` landet unverändert als `dist/_headers` und setzt für
`/_astro/*` ein Jahr unveränderliches Caching. HTML behält den Pages-Standard
(Revalidierung bei jedem Request).

**Domain:** Die Seite läuft ohne gekaufte Domain unter `https://bastiwebsite.pages.dev`
(Nutzerentscheidung 2026-11-14). `site.domain` in `src/data/site.ts` ist auf diese
Adresse gesetzt; Sitemap, Canonical, `og:*`, JSON-LD und `robots.txt` zeigen dorthin.
Kommt später doch eine eigene Domain dazu: unter *Custom domains* im Pages-Projekt
hinzufügen, `site.domain` umstellen, Go-live-Checkliste oben erneut abarbeiten.

**Rechtliches:** Vor dem öffentlichen Bewerben der Seite müssen Impressum und
Datenschutzerklärung echt befüllt sein. Die Datenschutzerklärung muss Cloudflare als
Hoster nennen (US-Anbieter, verarbeitet IP-Adressen der Besucher).
