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
- `sitemap-index.xml`, `sitemap-0.xml` (von `@astrojs/sitemap`)
- `robots.txt` (Endpoint `src/pages/robots.txt.ts`, verweist auf die Sitemap)
- `og-image.png`, `favicon.svg` (aus `public/`)
- `_headers` (aus `public/`, Cache-Regeln für Cloudflare Pages)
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
- Eine eigene 404-Seite existiert nicht (nicht im Umfang).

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
