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

# Audit Schritt 39 — Cross-Browser und Mobil

Datum: 2026-11-14. Gegen einen statischen Server auf `dist/` (127.0.0.1). Playwright 1.65.1 im Scratch-Ordner (nicht im Repo): Chromium 1255 (Headless Shell), WebKit (Playwright-Build für Windows, Safari-Engine), Firefox 159. Externe Player-Hosts im Test per `page.route` durch eine leere Seite ersetzt (kein echter YouTube-Abruf).

## Befunde und Behebungen

| # | Engine | Befund | Ursache | Behebung |
|---|---|---|---|---|
| 1 | WebKit | Theme-Umschalter mit Bewegung: `TypeError` in der Konsole, das Thema wechselte nicht | WebKit führt Modul-Skripte aus, bevor die Stylesheets geladen sind (`document.styleSheets.length` 0); `getComputedStyle` lieferte leere Tokens, `animate()` bekam `duration: NaN` und `easing: ""` | `ThemeToggle.astro` liest Dauern und Kurve erst beim Klick; fehlen sie, wechselt es sofort ohne Verschluss |
| 2 | WebKit | Gleiche Ursache, ohne Meldung: Abschnitts-Erkennung (`--nav-observer-margin`) und Timecode (`--motion-timecode-fps`, `--motion-timecode-px-per-frame`) lasen leere Werte | wie 1 | neues `src/scripts/styled.ts`: `await styled()` wartet, bis jedes verlinkte Stylesheet geladen oder fehlgeschlagen ist (spätestens bis `load`); genutzt in `Header.astro`, `motion.ts` und `film.ts` vor dem Lesen der Tokens |
| 3 | Firefox | Nach dem Video-Klick je zwei Konsolenwarnungen „Permissions Policy: Skipping unsupported feature name autoplay / encrypted-media“ | Firefox kennt diese beiden Namen im `allow`-Attribut nicht | `VideoEmbed.astro` baut `allow` aus einer Liste: Chromium filtert über `document.featurePolicy.features()`, Firefox (eigene Autoplay-Regel, erkennbar an `navigator.getAutoplayPolicy`) ohne die beiden Namen, sonst (Safari) unverändert |
| 4 | alle, Telefon quer | Monitor auf einem quer gehaltenen Telefon (z. B. 568×320, 658×320): Foto lief über Kopfzeile und „Schließen“, das nicht mehr antippbar war | Telefon-Anordnung (Foto in voller Breite 3:2, Knöpfe darunter) griff nur nach Breite ≤ 40rem, unabhängig von der Höhe | Telefon-Anordnung in `PhotoMonitor.astro` nur noch bei `(max-width: 40rem) and (orientation: portrait)`; quer gilt die bestehende Anordnung mit den Knöpfen seitlich |
| 5 | iOS (aus Code) | Kein `text-size-adjust`: iOS Safari vergrößert Text beim Drehen ins Querformat eigenmächtig | fehlende Angabe | `base.css`: `-webkit-text-size-adjust: 100%; text-size-adjust: 100%` an `html` (Zoomen per Geste bleibt möglich) |

## Prüfungen aus Umfang 1 (Gate)

Matrix: 3 Engines × 360/1440 px × hell/dunkel × Bewegung/reduziert = 24 Läufe, dazu der Rückfall ohne View Transitions (`startViewTransition` per Init-Skript entfernt) in 3 Engines × 360/1440 px × hell/dunkel = 12 Läufe. 360 px mit `hasTouch` (Chromium und WebKit zusätzlich `isMobile`), Bedienung dort per Tap.

| Prüfung | Ergebnis (alle Läufe) |
|---|---|
| Netzwerk vor Interaktion | nur eigene Domain, 0 Antworten ≥ 400 |
| Horizontaler Scroll (voll durchgescrollt) | 0 |
| Systemthema-Fläche hell/dunkel | `rgb(243,243,239)` / `rgb(11,11,12)` |
| Theme-Umschalter | wechselt, setzt `localStorage.theme`, überlebt Neuladen, zweiter Klick schaltet zurück |
| Zwei-Klick-Video | vor dem Klick kein Request an YouTube; danach `iframe` auf `youtube-nocookie.com/embed/…?autoplay=1` |
| Monitor | öffnet per Klick/Tap auf Bild 1 (Foto geladen), Fokus auf „Schließen“, `html` mit `overflow: hidden`, Seite dahinter scrollt nicht (Mausrad), „Weiter“ und Pfeiltaste blättern, Tab bleibt im Dialog, „Schließen“ räumt auf (`data-film-transition`, `data-film-morph`, `data-film-name` entfernt), Fokus zurück auf das zuletzt gezeigte Bild, Enter/Esc öffnen und schließen sofort |
| Monitor ohne View Transitions | wie oben, in allen drei Engines |
| Abschnitts-Erkennung, Timecode | nach dem Sprung trägt „Werkschau“ `aria-current`; Timecode läuft (mit Bewegung) |
| Reduzierte Bewegung | 0 laufende zeitbasierte Animationen nach dem Laden |
| Touch-Ziele | alle sichtbaren Links und Buttons ≥ 44×44 (Seite und offener Monitor) |
| Tastaturpfad 1440 px | Chromium/Firefox: Navigation (4) → Umschalter → 3 Videos → 10 Bilder → Impressum → Datenschutz, Fokusring (`:focus-visible`, Outline) an jedem Ziel; WebKit siehe unten |
| Konsole | leer in allen drei Engines (nach den Behebungen) |

Gemessene Engine-Fähigkeiten: alle drei haben `document.startViewTransition`, `animation-timeline: view()` und `light-dark()`. Der IntersectionObserver-Rückfall von `motion.ts` läuft daher in keiner der drei nativ (in früheren Schritten per `CSS.supports`-Override in Chromium geprüft).

## Mobil (Umfang 2, Skill `mobile-native`)

Geräteprofile: WebKit „iPhone 13“ und „iPhone SE“, Chromium „Pixel 7“ und „Galaxy S9+“, jeweils hoch und quer (8 Läufe).

| Punkt | Ergebnis |
|---|---|
| Viewport-Meta | `width=device-width, initial-scale=1, viewport-fit=cover`, kein Zoom-Verbot |
| Viewport-Höhen | kein `100vh`; Hero über `svh` (stabil beim Ein- und Ausfahren der Adressleiste), `body` mit `min-height: 100dvh` |
| Tap-Highlight | `-webkit-tap-highlight-color: transparent` (Chromium gemessen `rgba(0,0,0,0)`), eigenes `:active` an den Bedienelementen |
| Hover | jede sichtbare Hover-Regel hinter `(hover: hover) and (pointer: fine)`; einzig `.film__cell:hover` ohne Abfrage, setzt nur `z-index` (kein sichtbar haftender Zustand) |
| Safe-Area | Chromium mit `Emulation.setSafeAreaInsetsOverride` (hoch 47 oben/34 unten, quer 47 links/rechts/21 unten): Monitor-Polster ≥ Einsätze, `body` hält links/rechts frei, die untere Leiste (nur ≤ 40rem) polstert um den Home-Indikator |
| Scroll-Sperre Monitor | `html:has(.monitor[open]) { overflow: hidden }`, Dialog mit `overscroll-behavior: contain`; eine Touch-Scrollgeste (CDP) auf dem Monitor bewegt die Seite nicht; Wischen blättert |
| Touch-Ziele | ≥ 44×44 auf allen Profilen, Seite und Monitor |
| Querformat | Befund 4 behoben; Foto, Knöpfe, „Schließen“ und Mini-Film liegen im Viewport |

## Browser-Unterschiede ohne Fehler (dokumentiert, nicht geändert)

- **Safari/WebKit, Tab:** Tab springt standardmäßig nur zwischen Bedienelementen (Umschalter, Video-Buttons); Links (Navigation, Filmbilder, Rechtslinks) erst mit Wahltaste+Tab oder mit der Safari-Einstellung „Mit Tab-Taste Objekte auf Webseiten hervorheben“. Browser-Standard. Geprüft: alle Links stehen in der Tab-Reihenfolge (`tabIndex` 0) und zeigen beim Tastaturfokus den Fokusring.
- **Chromium, Monitor:** Mit `scrollbar-gutter: stable` und klassischer Scrollleiste ist der offene Dialog um die Rinnenbreite (15 px) schmaler als `innerWidth`; die Rinne zeigt die Seitenfläche in derselben Farbe, kein sichtbarer Unterschied.
- **Firefox:** Ob der YouTube-Player nach dem Poster-Klick sofort startet, entscheidet Firefox nach der eigenen Autoplay-Einstellung, nicht nach dem `allow`-Attribut.
- **Hero im Querformat (alle):** Bei Höhen unter etwa 385 px reicht der Hero-Rahmen über den ersten Viewport hinaus (`80svh` plus Header); mit dem langen `TODO(content)`-Namen deutlich, mit einem kurzen Namen um etwa 10 px. Inhaltsabhängig, nicht geändert; mit dem echten Namen erneut ansehen. Hochformat mit kurzem Namen: Rahmen passt zwischen Kopfzeile und untere Leiste.
- **Bewusst nicht gesetzt:** `theme-color` (Safari färbt die Leisten aus der Seitenfläche; ein fester Wert würde den manuellen Umschalter ignorieren), `touch-action: manipulation` (bei `width=device-width` kein 300-ms-Verzug), `user-select: none` an Buttons.

## Grenzen der Emulation

Playwright-WebKit unter Windows ist nicht iOS-Safari: echtes Touch-Scrollen, Gummiband-Effekt, Adressleiste und `svh`/`dvh`, echte Safe-Area-Werte, Langdruck-Menü auf Bildern, Autoplay mit Ton und die Wirkung von `overflow: hidden` auf `html` unter iOS zeigt nur ein Gerät. Headless-Chromium erzeugt unter `setSafeAreaInsetsOverride` aus einem Tap keinen `click` (Test-Artefakt, ohne Override klicken Taps normal); dort wurde per Esc geschlossen.

## Checkliste echtes Gerät (führt der Nutzer aus)

Auf einem iPhone (Safari) und einem Android-Telefon (Chrome), möglichst einem älteren Modell; die Seite über die Vorschau- oder Live-Adresse öffnen.

1. **Erster Eindruck hochkant:** Hero-Rahmen mit allen vier Eckwinkeln zwischen Kopfzeile und unterer Leiste; die Seite lässt sich mit dem Finger nicht seitlich verschieben.
2. **Adressleiste:** langsam scrollen, Adressleiste ein- und ausfahren lassen: nichts springt, die untere Leiste bleibt über dem Home-Indikator.
3. **Tippen:** Navigationslinks, „Dunkel“, Video-Poster: kein grauer oder blauer Blitz, sofortige Reaktion; nach dem Tippen bleibt kein Hover-Zustand hängen.
4. **Umschalter:** Verschluss läuft, Thema wechselt; nach Neuladen bleibt die Wahl.
5. **Video:** Poster antippen: Player lädt und startet (notieren, ob mit Ton oder ob ein zweites Tippen nötig ist).
6. **Monitor:** Filmbild antippen: Großansicht. Auf dem Foto hoch und runter wischen: die Seite dahinter bewegt sich nicht (auch kein Gummiband). Seitlich wischen: nächstes/voriges Bild. Mini-Film seitlich scrollen. „Schließen“: zurück an derselben Stelle. Zurück-Geste bzw. Zurück-Taste schließt den Monitor ebenfalls.
7. **Querformat:** Telefon drehen: Text wird nicht plötzlich größer. Monitor quer öffnen: Foto, Pfeile und „Schließen“ sichtbar und antippbar, an Notch/Kamera nichts abgeschnitten.
8. **Langdruck:** lange auf ein Filmbild drücken: ein Kontextmenü ist erwartbar (Link auf ein Bild); danach lässt sich die Seite normal bedienen.
9. **Bedienungshilfen:** iOS „Bewegung reduzieren“ bzw. Android „Animationen entfernen“ einschalten: keine Bewegung, alles bedienbar.
10. Auffälligkeiten mit Gerät, Browser-Version und Bildschirmfoto notieren.
