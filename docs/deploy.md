# Deploy — statisches Hosting

Die Seite ist ein rein statischer Astro-Build (`output: "static"`). Kein Backend, kein
SSR, keine Umgebungsvariablen (weder `import.meta.env` noch `process.env` in `src/` oder
`astro.config.mjs`). Der Hoster steht noch nicht fest, deshalb liegt bewusst keine
Hoster-Konfigurationsdatei im Repo (kein `netlify.toml`, `vercel.json`, `_headers`,
`_redirects`, `CNAME`, Workflow).

## Build

| | |
|---|---|
| Node | `>=22.12.0` (Mindestversion von Astro 7.3.8, aus dessen `engines`; `package.json` und `.nvmrc` legen nichts fest. Entwickelt mit Node 24.18.0) |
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

## Nur falls der Hoster feststeht (unverbindliche Empfehlung)

- `Cache-Control: public, max-age=31536000, immutable` für `/_astro/*` (Dateinamen
  enthalten Content-Hashes); HTML dagegen nicht langfristig cachen.
- HTTPS erzwingen; Weiterleitung `www` auf Apex (oder umgekehrt) passend zur gesetzten
  `site.domain`.
- Keine Header/Skripte des Hosters aktivieren, die externe Requests oder Tracking
  einführen (Analytics-Add-ons, Cookie-Banner-Injection) — widerspricht der DSGVO-Regel.
