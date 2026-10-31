# Audit Schritt 13

Datum: 2026-10-14. Gegen `astro preview` (Port 4411) des `dist/`-Builds. Playwright 1.64 (Chromium) und Lighthouse laufen im Scratch-Ordner außerhalb des Projekts.

## Befunde und Behebungen

| # | Befund | Behebung |
|---|---|---|
| 1 | `/favicon.ico` lieferte 404 (Definition „fertig": keine Konsolenfehler) | Generisches Platzhalter-Favicon `public/favicon.svg` (damals flächig `#2e4559`; seit Schritt 16 Monitor-Schwarz mit rotem Aufnahmepunkt, keine Initialen), in `SiteShell` per `<link rel="icon" type="image/svg+xml" href="/favicon.svg">` verlinkt, kein `/favicon.ico`-Link. `/favicon.svg` liefert 200 `image/svg+xml`. Register-Eintrag „Favicon" bleibt offen. |
| 2 | `--color-muted` Hell `#6f6a5c` = 4.17:1 auf `--color-bg` (unter AA) | Wert auf `#625d50` geändert (5.07:1; Dunkel unverändert 6.74:1). Token wird aktuell nirgends verwendet, ist aber Teil des Systems. |
| 3 | Lighthouse `label-content-name-mismatch`: Theme-Toggle hatte `aria-label` „Zwischen Hell- und Dunkelmodus wechseln", sichtbarer Text „Hell/Dunkel" (WCAG 2.5.3) | `aria-label="Hell/Dunkel: Farbmodus wechseln"` (enthält den sichtbaren Text). |
| 4 | Font-Swap verursachte Layout-Shift (siehe Abschnitt 4) | `<link rel="preload" as="font" crossorigin>` für beide woff2 in `SiteShell` (Asset-URLs per `?url`-Import, identisch zu den Hashes in der CSS). Kein externer Request. |
| 5 | `site.ts` Favicon-Platzhaltertext veraltet („folgt in Schritt 12") | Text aktualisiert (bleibt `TODO(content)`). |

## 1. Netzwerk (hart): bestanden

3 Seiten x 2 Themes (per `colorScheme`) x 320/360/1280 = 18 Läufe, jeweils vor jeder Interaktion, danach vollständig gescrollt:

| Messgröße | Ergebnis (alle 18 Läufe) |
|---|---|
| Requests an fremde Origins | 0 (Startseite: 6 Requests = HTML, 2 CSS, 2 woff2, 1 Poster; Unterseiten: 4) |
| Antworten >= 400 | 0 |
| Konsolenfehler/-warnungen/pageerror | 0 |
| Horizontaler Overflow (`scrollWidth` > Viewport) | 0 (320, 360, 1280) |

Interaktion (360 px, beide Systemthemen): Theme-Toggle wechselt, `localStorage.theme` gesetzt, Wahl überlebt Reload, kein Cookie. Klick auf Video-Play (Platzhalter-URL): kein `<iframe>`, Zwischenmeldung „TODO(content): Video folgt, sobald der Link vorliegt.", 0 neue Requests, 0 Konsolenmeldungen.

Favicon: Der Link ist auf allen 3 Seiten gesetzt, `/favicon.svg` = 200. Chromium-Headless lädt Favicons nicht automatisch; ein manueller Abruf von `/favicon.ico` zählt nicht und wird bei verlinktem Icon vom Browser nicht angefragt (curl darauf = 404, erwartungsgemäß, es ist nirgends verlinkt).

`dist/`-Greps:

| Suche | Ergebnis |
|---|---|
| Externe Hosts in `src`/`href`/`action`/`@import`/`url()`, JS und CSS | keine Ladeziele. Nur `https://example.invalid` (Ersatz-Domain, canonical/`og:*`/`twitter:image`/Sitemap/robots, gewollter Platzhalter) und der String `https://schema.org` als JSON-LD-`@context` (wird nicht geladen) |
| Cookies / `sessionStorage` / `indexedDB` | keine. `localStorage` nur Schlüssel `theme` (Anti-FOUC-Skript + Toggle) |
| `example.invalid` | je 5 Treffer pro HTML-Seite, `robots.txt`, `sitemap-0.xml`, `sitemap-index.xml` (Platzhalter-Domain, Register „Domain") |
| `TODO(content)` | 51 Startseite, 14 Impressum, 12 Datenschutz (sichtbare Platzhalter). Sonstige `TODO`/`FIXME` in `src`: 0 |

Register vs. Code: Jede Zeile des Platzhalter-Registers hat >= 1 `TODO(content)` im Code (`site.ts`: Name, Claim, Description, Domain, OG-Bild, OG-Alt, Favicon; `about.ts`; `projects.ts`; `timeline.ts`; `contact.ts`; `legal.ts`), und es gibt keinen `TODO(content)` ohne Register-Zeile.

## 2. Kontrast WCAG AA (hart): bestanden, beide Themes getrennt

**Neu gemessen am 2026-10-31 für das Design-System „Sucher" (Schritt 16); ersetzt die Arbeitsindigo-Werte vom 2026-10-14.** Gemessen als computed style im Browser (Playwright 1.64, Chromium, `astro preview`, Startseite 1440 px, `reducedMotion: reduce`), Kontrast nach WCAG 2.x gegen `--color-bg` (computed `background-color` von `body`). Jede Messung lief in vier Theme-Zuständen: System hell, System dunkel, System dunkel + Umschalter hell, System hell + Umschalter dunkel; die Overrides ergeben exakt die Werte des jeweiligen Themes.

| Paar (Messpunkt) | Hell | Dunkel | Mindestwert |
|---|---|---|---|
| Text `--color-ink` (`body`, `h2`) | 17.36 | 17.53 | 4.5 |
| Nebentext `--color-muted` (`.readout` Jahr/Rolle, Video-Hinweis, Footer) | 8.00 | 7.85 | 4.5 |
| Akzent `--color-accent` (Aufnahmepunkt, Fokusring, Mail-Link, Fortschrittslinie) | 5.29 | 6.02 | 4.5 (als Text) |
| Linien `--color-line` (Lebenslauf-Trennlinie, Footer-Linie, Umschalter-Rahmen, Scrollbar) | 3.34 | 3.67 | 3 |
| `--color-on-accent` auf `--color-accent` (Textauswahl) | 5.88 | 6.02 | 4.5 |
| Play-Dreieck `--color-bg` auf Play-Quadrat `--color-ink` | 17.36 | 17.53 | 3 |

Werte: hell `#f3f3ef` Fläche / `#0e0e0d` Tinte / `#4a4a46` Nebentext / `#85857f` Linie / `#c8102e` Akzent / `#ffffff` auf Akzent; dunkel `#0b0b0c` / `#f2f2ee` / `#a4a49e` / `#6b6b66` / `#ff4d4f` / `#0b0b0c`. Sucher-Eckwinkel und geschlossener Rahmen sind in `--color-ink` gezeichnet (17.36 / 17.53). Die Linie `on-accent/accent` ist aus den Tokenwerten gerechnet (Auswahl ist im Ruhezustand nicht sichtbar).

**`light-dark()`-Rückfall:** emuliert, indem alle Stylesheets der Seite im Browser mit unbekannter Funktion `light-dark-x(` statt `light-dark(` neu eingesetzt wurden (alle `light-dark()`-Farben werden ungültig, der Block `@supports not (color: light-dark(#000, #fff))` greift). Ergebnis in allen vier Theme-Zuständen identisch zur Tabelle oben (gleiche Farben, gleiche Kontraste), der Umschalter wirkt also auch ohne `light-dark()`.

Offen wie zuvor: Kontrast der Play-Fläche gegen echte Poster-Frames neu ansehen, sobald Motive existieren (die Fläche hat eine Haarlinie in `--color-bg` als Kante).

## 3. Mobil und A11y (hart): bestanden

| Prüfung | Ergebnis |
|---|---|
| Overflow 320/360/1280, 3 Seiten, 2 Themes, voll gescrollt | 0 |
| Touch-Ziele (alle `a`, `button`, ...) bei 320/360/1280, 3 Seiten, 2 Themes | alle >= 44x44, 0 darunter (Startseite 6, Unterseiten 4 Ziele) |
| Tab-Reihenfolge (Start: Toggle, 3 Play-Buttons, 2 Footer-Links; Unterseiten: Rückweg, Toggle, 2 Footer-Links) | entspricht der DOM-Reihenfolge, jedes Ziel erreichbar, Fokusring überall sichtbar |
| Landmarks | je Seite 1x `header`, `main`, `nav`, `footer`; alle `section` mit Überschrift |
| Überschriften | genau 1 `h1` je Seite, Hierarchie linear (h1, h2, h3) |
| Bilder | 3 Poster mit `alt` (aktuell TODO-Platzhaltertext), sonst keine Bilder; `<html lang="de">` |
| `prefers-reduced-motion: reduce` | 0 Animationen, 0 versteckte Reveal-Elemente (ohne Präferenz: 17 Animationen) |
| Systemthema-Start | hell: `rgb(243,243,239)`, dunkel: `rgb(11,11,12)` (Sucher, neu gemessen 2026-10-31; vorher Arbeitsindigo); Toggle überschreibt, persistiert über Reload, zweiter Klick schaltet zurück |

## 4. Lighthouse (Richtwert, Chromium 1248 per `CHROME_PATH`, simulierte Drosselung bei Mobile)

| Seite | Profil | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| Start | mobile | 99 | 100 | 100 | 100 | 0.9 s | 2.3 s | 0 ms | 0 |
| Start | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.5 s | 0 ms | 0 |
| Impressum | mobile | 99 | 100 | 100 | 100 | 0.8 s | 2.1 s | 0 ms | 0 |
| Impressum | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.5 s | 0 ms | 0 |
| Datenschutz | mobile | 99 | 100 | 100 | 100 | 0.8 s | 2.1 s | 0 ms | 0 |
| Datenschutz | desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.5 s | 0 ms | 0 |

Vor den Fixes: Mobile Perf 95/96/96, FCP 2.3 s. Verbleibende Hinweise (nur Score, nicht behoben): render-blockierendes CSS (2 kleine Dateien, 70-250 ms geschätzt; Abhilfe `build.inlineStylesheets` wäre eine Build-Konfigurationsänderung, hier bewusst nicht vorgenommen) und die Bildgröße des Poster-Platzhalters (7 KiB, wird ohnehin ersetzt). Keine Optik-/Motion-Abstriche für Scores.

Layout-Shift per PerformanceObserver (Playwright, 150 ms Latenz / 200 kB/s gedrosselt, 3 Läufe je Seite, deterministisch): Start 360 px 0.038, Start 1280 px 0.002, Datenschutz 1280 px 0.007, Impressum <= 0.0003. Ohne Drosselung: 0 Shifts. Ursache: Font-Swap der selbst gehosteten Fonts (`font-display: swap`) bei langsamer Leitung (Quellen: `.hero__name`, `.hero__claim`, `main`). Preload ist umgesetzt (kein externer Request); verbleibend nur bei langsamem Netz, alle Werte < 0.1 („gut"). Eine metrikangepasste Fallback-Schrift (`size-adjust`/`ascent-override` auf System-Schrift) wurde nicht gebaut: Aufwand und Spannung zum Design-Verbot für Default-Systemschriften stehen in keinem Verhältnis zu einem unkritischen Wert. Dokumentiert, nicht behoben.

## 5. Definition „fertig"

`npm run build` ohne Warnungen, `npx astro check` 0 Fehler/0 Warnungen/0 Hinweise, `npx prettier --check src astro.config.mjs` sauber. Kein `TODO` außer registrierten `TODO(content)`.

## Offene Punkte

- Kontrast der Play-Button-Kreise und des Rings gegen echte Poster-Frames erneut ansehen, sobald Motive existieren.
- Platzhalter bleiben (siehe Register): Name, Claim, Description, Domain, OG-Bild, Favicon, Inhalte, Rechtstexte.
- Nach dem Play-Klick wird die Zwischenmeldung ohne `role`/Live-Region eingefügt (Hinweis, kein Gate-Verstoß; nicht geändert).
