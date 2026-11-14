# Deploy — statisches Hosting

Die Seite ist ein rein statischer Astro-Build (`output: "static"`). Kein Backend, kein
SSR, keine Umgebungsvariablen (weder `import.meta.env` noch `process.env` in `src/` oder
`astro.config.mjs`). Hoster ist **Cloudflare Pages** (entschieden am 2026-10-20). Die
einzige Hoster-Datei im Repo ist `public/_headers`; Einrichtung siehe
„Cloudflare Pages einrichten" unten.

## Build

| | |
|---|---|
| Node | `>=22.12.0` (Mindestversion von Astro 7.3.8, aus dessen `engines`; `.nvmrc` legt Hauptversion `24` fest, mit der entwickelt wurde (24.18.0); Cloudflare Pages liest `.nvmrc` beim Build) |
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
- `_astro/` (Fonts als woff2, CSS, optimiertes Poster; Dateinamen mit Content-Hash)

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
trotzdem in `_headers`, damit sie nicht von einer Hoster-Voreinstellung abhängen. Auf
der Vorschauadresse prüfen, ob sie doppelt ausgeliefert werden (harmlos, aber unschön).

Wird ein Player-Host ergänzt, muss er an drei Stellen stehen: Allowlist in
`VideoEmbed.astro`, `frame-src` in `astro.config.mjs`, Permissions-Policy in
`public/_headers`.

## Content-Security-Policy

**Entscheidung (Schritt 40): CSP ja, ohne `'unsafe-inline'` für Skripte.** Astro 7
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
  'unsafe-inline'` ist nötig, weil Markup `style`-Attribute trägt (Fokuspunkte der Fotos,
  Spalten des Filmstreifens, Monitor). Schreibzugriffe aus Skripten über das CSSOM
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
   **`site.domain` in `src/data/site.ts` MUSS vor dem Deploy gesetzt sein** (https-URL),
   sonst enthalten Sitemap, Canonical, `og:*` und `robots.txt` `https://example.invalid`.
   Ebenfalls `name`, `description`, `meta.ogImageAlt` in `site.ts` setzen.
2. `public/og-image.png` und `public/favicon.svg` durch echte Dateien ersetzen
   (aktuell generische Platzhalter).
3. Frisch bauen und `dist/` auf Platzhalter prüfen:

   ```
   npm run build
   grep -rE "TODO\(content\)|example\.invalid" dist
   ```

   Erwartet nach vollständiger Befüllung: keine Treffer (Exit-Code 1 von `grep`).
   Im jetzigen Platzhalterzustand gibt es Treffer in `index.html`, `impressum/index.html`,
   `datenschutz/index.html`, `robots.txt`, `sitemap-0.xml`, `sitemap-index.xml`.
4. Audit-Schritte aus `docs/audit.md` wiederholen: Netzwerk nur eigene Domain vor
   Interaktion, keine Konsolenmeldungen, Kontrast beider Themes, kein horizontaler
   Scroll ab 360 px, Touch-Ziele, Lighthouse. Kontrast der Play-Buttons gegen die echten
   Poster-Frames neu ansehen.
5. `npx astro check` und `npm run build` ohne Fehler/Warnungen.

## Allgemeine Empfehlungen zum Hoster

- `Cache-Control: public, max-age=31536000, immutable` für `/_astro/*` (Dateinamen
  enthalten Content-Hashes); HTML dagegen nicht langfristig cachen. Umgesetzt in
  `public/_headers`.
- HTTPS erzwingen; Weiterleitung `www` auf Apex (oder umgekehrt) passend zur gesetzten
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

3. Der Projektname bestimmt die Vorschau-Adresse `https://<projektname>.pages.dev`.
   Jeder Push auf `master` deployt neu, andere Branches erzeugen öffentliche
   Vorschau-URLs.

**Muss aus bleiben** (sonst externe Requests vor jeder Interaktion bzw. fremdes Skript,
Verstoß gegen die DSGVO-Regel in `CLAUDE.md`):

- **Web Analytics** des Pages-Projekts (bindet `static.cloudflareinsights.com` ein).
- Bei einer über Cloudflare verwalteten Domain zusätzlich: Zaraz, Rocket Loader und
  sonstige Skript-Injektionen. *Email Address Obfuscation* fügt ein Skript von der
  eigenen Domain (`/cdn-cgi/…`) ein und schreibt `mailto:`-Links um; nach dem Aktivieren
  der Domain im Netzwerk-Panel prüfen und im Zweifel ausschalten.

**Caching:** `public/_headers` landet unverändert als `dist/_headers` und setzt für
`/_astro/*` ein Jahr unveränderliches Caching. HTML behält den Pages-Standard
(Revalidierung bei jedem Request).

**Domain:** Solange keine eigene Domain feststeht, bleibt `site.domain` ein
`TODO(content)`. Die `pages.dev`-Adresse ist öffentlich erreichbar; Sitemap, Canonical
und `og:*` zeigen dort noch auf `https://example.invalid`. Ist die Domain da: unter
*Custom domains* im Pages-Projekt hinzufügen, `site.domain` in `src/data/site.ts` setzen,
Go-live-Checkliste oben abarbeiten.

**Rechtliches:** Vor dem öffentlichen Bewerben der Seite müssen Impressum und
Datenschutzerklärung echt befüllt sein. Die Datenschutzerklärung muss Cloudflare als
Hoster nennen (US-Anbieter, verarbeitet IP-Adressen der Besucher).
