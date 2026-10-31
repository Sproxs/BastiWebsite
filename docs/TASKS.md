# TASKS.md — Bauplan

Dieser Plan setzt `CLAUDE.md` um. Bei Widerspruch gewinnt `CLAUDE.md`. Ein Schritt =
ein Commit. Der verbindliche Ablauf für jeden Schritt steht in `CLAUDE.md` unter
„Arbeitsablauf je Schritt" — insbesondere: zuerst `docs/progress.md` lesen, am Ende
jedes Schritts eine unabhängige Abnahmeprüfung als hartes Gate.

Status-Angabe: `offen` / `läuft` / oder bei Abschluss
`fertig — Abnahme bestanden (YYYY-MM-DD), Commit <hash>`. Ein Schritt ohne vermerkte
Abnahme gilt nicht als fertig. Diese Datei wird nach jedem abgeschlossenen Schritt
aktualisiert.

## 01 — Projektgerüst

**Zweck:** Lauffähiges Astro-Projekt mit der in `CLAUDE.md` festgelegten Ordnerstruktur,
Formatierung, Git-Repo.

**Umfang:**
- `git init`, `.gitignore` (node_modules, dist, .astro).
- Astro-Projekt (`output: "static"`), TypeScript-Grundkonfiguration.
- Ordner gemäß „Projektstruktur" in `CLAUDE.md` anlegen (leer, wo nötig mit `.gitkeep`
  oder einer Platzhalterdatei).
- Prettier + offizielles Astro-Plugin.
- `package.json`-Skripte: `dev`, `build`, `preview`.

**Gate:** `npm run build` erzeugt `dist/` ohne Fehler.

**Status:** fertig — Abnahme bestanden (2026-10-11), Commit 957cb5f

---

## 02 — Design-Tokens & Schriften, Theme-Umschalter

**Zweck:** Das Design-System aus `CLAUDE.md` wird technisch verfügbar: beide Themes,
beide Schriften, Umschalter.

**Umfang:**
- Bricolage Grotesque + Archivo als `woff2` in `src/fonts/`, `@font-face` in
  `src/styles/base.css`.
- `src/styles/tokens.css`: vollständige Token-Sätze für hell und dunkel (Farbe, Abstand,
  Radius, Schriftgrößen, Motion-Dauer/Easing).
- **Akzentfarbe dem Nutzer zur Abnahme vorlegen** (offener Punkt im
  Platzhalter-Register) — nicht ungefragt endgültig festlegen.
- Theme-Umschalter-Komponente: respektiert `prefers-color-scheme`, manuelle Wahl
  übersteuert und bleibt erhalten (`localStorage`, kein externer Dienst).

**Gate:** Beide Themes sind vollständig (keine fehlenden Token in einem der beiden),
Schriften laden lokal, Netzwerk-Panel zeigt keinen externen Font-Request.

**Status:** fertig — Abnahme bestanden (2026-10-11, 4. Prüfrunde), Commit a5d0708

---

## 03 — Inhaltsmodell & Platzhalterdaten

**Zweck:** Alle Inhalte bekommen eine typisierte Heimat in `src/data/`, getrennt vom
Markup.

**Umfang:**
- Datenstrukturen für: Person/Hero, Über-mich-Text, Projekte (Titel, Jahr, Rolle,
  Poster-Bildpfad, Video-Link), Timeline-Einträge, Kontakt-Links, Impressums- und
  Datenschutzdaten.
- Platzhalterwerte gemäß Platzhalter-Register in `CLAUDE.md`, jeweils mit
  `TODO(content):`-Kommentar.

**Gate:** Jeder Platzhalter aus dem Register in `CLAUDE.md` hat eine entsprechende
`TODO(content):`-Markierung in `src/data/`.

**Status:** fertig — Abnahme bestanden (2026-10-11, 1. Prüfrunde), Commit 5452202

---

## 04 — Layout-Hülle + typografischer Hero

**Zweck:** Grundgerüst der Seite (`index.astro`, globales Layout) und der erste
Eindruck: ein Hero, der die „So nicht"-Liste in `CLAUDE.md` sichtbar vermeidet.

**Umfang:**
- `src/layouts/` oder direkt `index.astro`: Grundstruktur mit `header`/`main`/`footer`.
- Hero-Sektion: asymmetrisch, nicht zentriert, extreme Gewichtsspanne zwischen Headline
  und Subline, kein Bild/Video (siehe Video-Konzept).

**Gate:** Hero enthält kein Bild, ist nachweislich nicht zentriert/symmetrisch
aufgebaut, nutzt mindestens zwei stark unterschiedliche Schriftgewichte.

**Status:** fertig — Abnahme bestanden (2026-10-11, 2. Prüfrunde), Commit 618add7

---

## 05 — Sektion „Über mich"

**Zweck:** Vorstellungstext.

**Umfang:** Komponente/Sektion mit Platzhaltertext aus `src/data/`, Layout passend zum
asymmetrischen Grundprinzip.

**Gate:** Darstellung bricht nicht bei 360 px Breite, kein horizontaler Scroll.

**Status:** fertig — Abnahme bestanden (2026-10-11, 1. Prüfrunde), Commit 553876f

---

## 06 — Werkschau: Projektraster mit Poster-Frames

**Zweck:** Die 3–6 Projekte sichtbar machen — vorerst nur als Poster-Frames, noch ohne
Video-Interaktion (die folgt in Schritt 07).

**Umfang:**
- Projektraster/-liste aus `src/data/`, Poster-Bilder über `astro:assets`.
- Noch keine Video-Funktionalität — reine Darstellung von Titel, Jahr, Rolle, Bild.

**Gate:** 3–6 Projekte werden aus der Datendatei gerendert, alle Bilder laufen über
`astro:assets` (kein rohes `<img src="/...">`).

**Status:** fertig — Abnahme bestanden (2026-10-12, 1. Prüfrunde), Commit c2d8902

---

## 07 — Zwei-Klick-Video-Embed als Island

**Zweck:** Das Video-Konzept aus `CLAUDE.md` technisch umsetzen.

**Umfang:**
- Interaktive Astro-Island-Komponente: Poster + Play-Button + Hinweistext → Klick ersetzt
  durch `<iframe>` des externen Anbieters.
- Kein Autoplay, kein Ton beim Start.

**Gate:** Im Netzwerk-Panel ist vor dem Klick nachweislich keine Anfrage an den externen
Video-Anbieter zu sehen; nach dem Klick lädt der Player.

**Status:** fertig — Abnahme bestanden (2026-10-12, 2. Prüfrunde), Commit 1dae854

---

## 08 — Timeline / Lebenslauf

**Zweck:** Chronologischer Werdegang.

**Umfang:** Semantische Liste (`<ol>`) mit Timeline-Einträgen aus `src/data/`.

**Gate:** Vollständig per Tastatur durchlaufbar (falls Einträge interaktiv sind,
z. B. ausklappbar), semantisch korrektes Listenmarkup.

**Status:** fertig — Abnahme bestanden (2026-10-12, 3. Prüfrunde), Commit 72df505

---

## 09 — Kontakt-Sektion

**Zweck:** Kontaktaufnahme ausschließlich über Links, kein Formular.

**Umfang:** E-Mail-Link (`mailto:`) und externe Profil-Links aus `src/data/`.

**Gate:** Kein `<form>`, keine Anfrage an einen Formular-Dienst (Formspree o. ä.).

**Status:** fertig — Abnahme bestanden (2026-10-14, 3. Prüfrunde), Commit 94bb7a1 + Nachbesserung (Touch-Ziele, Umbruch) im Folgecommit

---

## 10 — Impressum & Datenschutz

**Zweck:** Rechtlich nötige Unterseiten.

**Umfang:** `impressum.astro`, `datenschutz.astro`, von Footer/Nav aus verlinkt,
Platzhalterdaten markiert.

**Gate:** Beide Seiten existieren, sind erreichbar verlinkt, offene Angaben sind als
`TODO(content):` markiert.

**Status:** fertig — Abnahme bestanden (2026-10-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 10")

---

## 11 — Motion-Schicht: Scroll-Choreografie

**Zweck:** Die in `CLAUDE.md` festgelegte ausgeprägte Bewegung umsetzen, ohne die
Motion-Grenzen zu verletzen.

**Umfang:**
- Scroll-getriebene Übergänge zwischen/innerhalb der Sektionen, bevorzugt native CSS
  Scroll-Driven Animations mit `IntersectionObserver`-Fallback.
- Nur `transform`/`opacity`/`filter` animiert.
- `prefers-reduced-motion: reduce` deaktiviert die gesamte Schicht.

**Gate:** Mit aktivierter „reduzierte Bewegung"-Einstellung im Betriebssystem/Browser
läuft keine der Scroll-Animationen; ohne diese Einstellung ist die Choreografie aktiv.

**Status:** fertig — Abnahme bestanden (2026-10-14, 3. Prüfrunde), Commit siehe Git-Log ("Step 11")

---

## 12 — SEO: Meta, Open Graph, strukturierte Daten, Sitemap

**Zweck:** Auffindbarkeit und korrekte Social-Media-Vorschau.

**Umfang:** Title, Meta-Description, Open-Graph-Tags inkl. Bild, `Person`-strukturierte
Daten, Sitemap-Generierung im Build.

**Gate:** Social-Preview (z. B. per Debugger-Tool oder manueller Prüfung der Tags) zeigt
korrekte Daten; `dist/` enthält eine Sitemap.

**Status:** fertig — Abnahme bestanden (2026-10-14, 2. Prüfrunde), Commit siehe Git-Log ("Step 12")

---

## 13 — Audit: Lighthouse, Mobil, Kontraste, Netzwerkprüfung

**Zweck:** Alle Gates aus `CLAUDE.md` gesammelt verifizieren, bevor deployt wird.

**Umfang:**
- Lighthouse-Lauf (Richtwert, siehe „Optik gewinnt"-Regel — kein hartes Abbruchkriterium
  allein deswegen).
- Mobil-Check ab 360 px.
- Kontrastprüfung in beiden Themes.
- Netzwerk-Panel-Kontrolle: nur eigene Domain vor jeder Interaktion.

**Gate:** Netzwerk-Panel-Kontrolle bestanden (hart), Mobil- und Kontrast-Gates bestanden
(hart); Lighthouse-Ergebnis dokumentiert (Richtwert).

**Status:** fertig — Abnahme bestanden (2026-10-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 13"); Bericht in `docs/audit.md`

---

## 14 — Deploy-Konfiguration für statisches Hosting

**Zweck:** Die Seite ist bei einem statischen Hoster deploybar.

**Umfang:** Build-Befehl und Ausgabeordner (`dist/`) dokumentieren, ggf.
Hoster-spezifische Konfigurationsdatei (z. B. `netlify.toml` oder `vercel.json`) nur
dann anlegen, wenn der Hoster feststeht.

**Gate:** Dokumentierter Build-Befehl + Ausgabeordner; Konfigurationsdatei vorhanden,
falls Hoster zu diesem Zeitpunkt bekannt ist.

**Status:** fertig — Abnahme bestanden (2026-10-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 14"); Dokumentation in `docs/deploy.md`, keine Hoster-Datei (Hoster steht nicht fest)

---

## 15 — Cloudflare-Pages-Konfiguration

**Zweck:** Der in Schritt 14 offen gelassene Hoster steht fest (Cloudflare Pages, Entscheidung
vom 2026-10-20, siehe `docs/progress.md`). Das Repo enthält die dazu passende Konfiguration
und eine Einrichtungsanleitung.

**Umfang:**
- `public/_headers`: langes, unveränderliches Caching nur für `/_astro/*` (Dateinamen mit
  Content-Hash); HTML wird nicht langfristig gecacht.
- `.nvmrc` mit der Node-Hauptversion der Entwicklung, damit der Pages-Build dieselbe
  Version nutzt.
- `docs/deploy.md`: Abschnitt zur Einrichtung von Cloudflare Pages (Git-Anbindung,
  Build-Einstellungen, Einstellungen, die wegen der DSGVO-Regel aus bleiben müssen,
  Hinweis zu Domain/`site.domain`).
- Keine Domain eintragen und nichts erfinden: `site.domain` bleibt `TODO(content)`,
  solange keine Domain feststeht.

**Gate:** `npm run build` ohne Fehler und Warnungen; `dist/_headers` vorhanden und
inhaltsgleich mit `public/_headers`; Anleitung in `docs/deploy.md` vorhanden.

**Status:** fertig — Abnahme bestanden (2026-10-20, 2. Prüfrunde), Commit siehe Git-Log ("Step 15")

---

## 16 — Design-System „Sucher" übernehmen

**Zweck:** Das am 2026-10-31 mit dem Nutzer entwickelte Design-System „Sucher"
(Kamera-Sucher/Field-Monitor; Entwurf `src/styles/tokens.next.css`, Richtungsvertrag
`.impeccable/surfaces/src-pages-index-astro.md`, Produktgrundlage `PRODUCT.md`) ersetzt
„Arbeitsindigo" und die bisherigen Schriften auf der ganzen Seite. Dabei werden die
Befunde des impeccable-Audits vom 2026-10-31 behoben, soweit sie nicht den Header
betreffen. Gestaltet und geprüft nach dem impeccable-Skill (`.agents/skills/impeccable/`).

**Entscheidungen des Nutzers (2026-10-31), verbindlich für diesen Schritt:**
- Hanken Grotesk bleibt die einzige Textschrift; das Auftraggeber-Zitat in `CLAUDE.md`
  wird für „Sucher" neu gefasst (Ausdruck durch extremen Gewichtskontrast und Präzision,
  nicht durch eine auffällige Schrift).
- Das gebrochene Raster bleibt, aber ruhiger: Asymmetrie im 4-px-Modul, wenige bewusste
  Versatzbewegungen statt in jeder Sektion; kein Abschnitt gleicht dem vorigen.
- Der Fortschrittsbalken bleibt, als dünne Linie im Aufnahme-Rot.

**Umfang:**

*Regelwerk und Grundlagen*
- `CLAUDE.md` anpassen: Einleitung/Zielgruppe (Bewerbungsmappe für eine
  Ausbildungsstelle, Ausbildende statt Auftraggeber); Zitat im Abschnitt
  „Design-System" neu fassen (siehe Entscheidung oben; die Verbote zu Inter/Roboto/Arial,
  Violett-Blau-Verläufen, zentriertem Hero und Dreier-Kartenreihe bleiben wörtlich);
  „Konkretisierung" auf Sucher umschreiben (Hanken Grotesk 200/400/800, Martian Mono nur
  für Messwerte, Kreideweiß/Monitor-Schwarz, ein Aufnahme-Rot, Radius 0, 4-px-Raster,
  ruhig gebrochenes Raster); Platzhalter-Register-Zeile „Design" aktualisieren.
- Hanken Grotesk und Martian Mono als Variable-Font-`woff2` (latin) nach `src/fonts/`,
  Lizenzen daneben, `@font-face` in `base.css`, Preloads in `SiteShell.astro`;
  Bricolage Grotesque und Archivo samt Lizenzen entfernen.

*Tokens*
- `src/styles/tokens.css` durch den Entwurf aus `tokens.next.css` ersetzen und dabei
  vervollständigen; `tokens.next.css` löschen. Pflicht-Ergänzungen:
  - `--weight-body: 400` für Fließtext (200 ist für 17-px-Fließtext zu dünn). 200/800
    bleiben die Gewichte für Headline/Subline nebeneinander.
  - Die Motion-Tokens, die `motion.css`/`motion.ts` brauchen:
    `--motion-range-in-start/-in-end/-out-start/-out-end`, `--motion-io-threshold`,
    `--motion-io-margin` (werden in `motion.ts` zur Laufzeit gelesen), `--motion-stagger`,
    `--motion-progress-height`, `--motion-scale-from` (nur falls weiter genutzt), eine
    zweite Distanz für die Hero-Scrub-Bewegung falls nötig, `--duration-reduced`
    (Pflicht-Abschaltung in `base.css`). Werte für ruhige Bewegung neu wählen.
  - `--optical-nudge` (Play-Dreieck).
  - Rückfall für Browser ohne `light-dark()`: `@supports not (color: light-dark(#000, #fff))`
    mit vollständigem hellem Farbsatz (gleiche Werte, gleiche Kontraste). Ohne Rückfall
    hätten ältere Browser gar keine Farben.
  - `color-scheme` nur an einer Stelle setzen (aus `base.css` entfernen, bleibt in
    `tokens.css`).
- Zuordnung alt → neu (kein Raten, keine neuen Werte erfinden):

  | alt | neu |
  |---|---|
  | `--font-display`, `--font-body` | `--font-sans` |
  | `--weight-thin` / `--weight-bold` / `--weight-regular` | `--weight-light` / `--weight-heavy` / `--weight-body` |
  | `--weight-medium` | entfällt → je nach Rolle `--weight-body` oder `--weight-heavy` |
  | `--font-size-xs` / `-sm` / `-base` / `-lg` | `--font-size-label` / `-small` / `-body` / `-lead` |
  | `--font-size-xl` | je nach Rolle `--font-size-lead` oder `--font-size-heading`; `h2` muss größer sein als jeder Inhalt seiner Sektion |
  | `--font-size-hero` | `--font-size-display` |
  | `--line-height-base` / `-tight` | `--line-height-body` / `--line-height-display` bzw. `-heading` |
  | `--border-width` | `--line-hair` |
  | `--radius-sm`, `--radius-pill` | `--radius-none` (Kreis: `--radius-dot`) |
  | `--color-accent-ink` | `--color-on-accent` |
  | `--measure-md` | `--measure-text` |
  | `--ease-standard` | `--ease-out` (Ein-/Ausblenden) bzw. `--ease-in-out` (Bewegung auf dem Bildschirm) |
  | `--size-indicator` | `--size-rec-dot` |
  | `--motion-distance-md` | `--motion-distance` |
  | `--motion-blur` | entfällt (siehe Bewegung) |

*Seite und Komponenten*
- `base.css`: neue Tokens, Browser-Oberflächen gestalten (`::selection`, `caret-color`,
  `text-underline-offset`, `font-variant-numeric: tabular-nums` für Messwerte); die
  globalen Regeln für `h1`–`h3` und `overflow-wrap` einmal hier, in den Sektionen nicht
  wiederholen (Audit: doppelte Deklarationen).
- Alle Sektionen, `SiteShell.astro`, `VideoEmbed.astro`, `impressum.astro`,
  `datenschutz.astro` auf das System umstellen:
  - Überschriften-Hierarchie: `h2` = `--font-size-heading`, größer als Claim, Jahreszahlen,
    E-Mail und Bio-Text (Audit: Überschrift war kleiner als Inhalt).
  - Rhythmus: gemeinsamer Grundtakt `--space-section`, Abstand unter Überschriften
    überall `--space-heading-after`, innerhalb eines Blocks `--space-stack`. Dichte
    variiert bewusst zwischen Sektionen (z. B. dichter Lebenslauf, luftige Werkschau);
    nicht jede Sektion bekommt denselben Abstand (Audit: gleichförmiger Rhythmus).
  - Eckwinkel statt Kästen; Monospace nur für Messwerte (Jahr, Rolle, Dauer). Keine
    Abschnittsnummern, keine Kicker über Überschriften.
  - Werkschau: kein gleichförmiges Kartenmuster (Audit). Titel nicht in Fließtextgröße,
    Poster im Eckwinkel-Rahmen, Messwerte als Mono-Zeile.
  - Ruhig gebrochenes Raster (siehe Entscheidung oben).
- `VideoEmbed.astro`: Nach dem Klick geht der Tastaturfokus auf den geladenen Player bzw.
  die Zwischenmeldung, nicht an den Seitenanfang (Audit: Fokusverlust).
- `ThemeToggle.astro` und der `<header>` werden hier nur auf neue Token-Namen umgestellt;
  Umgestaltung und `aria-pressed` folgen in Schritt 17.

*Bewegung*
- Kein `filter: blur()` auf Elementen mit Bildern (Werkschau-Karten); Blur höchstens auf
  reinen Textelementen (Audit: teuerste Animation).
- Nicht jede Sektion bekommt dieselbe Einblendung (Audit). Ein bewusster Moment laut
  Richtungsvertrag: die Eckwinkel schließen sich zum Rahmen. Übrige Einblendungen
  zurückhaltend und je Sektion unterschiedlich.
- `motion.ts` (Fallback): Lesen und Schreiben trennen. Erst alle Messungen
  (`getBoundingClientRect`, `offsetTop`), dann alle Schreibvorgänge; das gilt beim Start
  und in `update()` (Audit: erzwungene Layout-Berechnungen).
- Fortschrittsbalken bleibt, im Aufnahme-Rot (`--color-accent`).
- `prefers-reduced-motion: reduce` schaltet weiterhin alles ab.

*Was mit den alten Farben zusammenhängt*
- `public/favicon.svg` (enthält noch `#2e4559`) auf die neue Palette umstellen; bleibt
  Platzhalter.
- `public/og-image.png` prüfen. Enthält es alte Farben und lässt es sich ohne
  Bildwerkzeug nicht neu erzeugen: als offenen Punkt in `docs/progress.md` vermerken,
  nicht verfälschen.
- `docs/audit.md`: Kontrastangaben für die neue Palette neu messen und ersetzen.
- `PRODUCT.md` und `.impeccable/` werden mit diesem Schritt committet.
- Keine Inhalte erfinden: alle `TODO(content)`-Platzhalter bleiben.

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund.
- Keine alten Token-Namen mehr in `src/` (jede linke Spalte der Zuordnungstabelle: 0
  Treffer), kein Hex-Wert außerhalb von `tokens.css`, `public/favicon.svg` ohne alte
  Palette, `tokens.next.css` existiert nicht mehr.
- Jedes Token in `tokens.css` wirkt: Es wird in `src/` außerhalb von `tokens.css`
  verwendet oder von einem solchen Token innerhalb von `tokens.css` referenziert
  (z. B. `--space-11` in `--space-section`). Nur zur Laufzeit gesetzte Properties
  (`--motion-index`, `--motion-progress`, `--motion-hero-progress`) sind ausgenommen.
- Kontrast WCAG AA in beiden Themes im Browser gemessen (Text, Nebentext, Akzent;
  Linien ≥ 3:1) und in `docs/audit.md` eingetragen; zusätzlich der `light-dark()`-Rückfall
  geprüft (Unterstützung deaktiviert oder älterer Browser).
- In jeder Sektion ist die `h2` größer als jeder Text ihres Inhalts.
- Nach Play-Klick per Tastatur bleibt der Fokus in der Werkschau.
- Kein `filter` auf Elementen, die ein `<img>` enthalten.
- 360 px ohne horizontalen Scroll; Netzwerk-Panel vor Interaktion nur eigene Domain.
- `.agents/skills/impeccable/scripts/impeccable detect --json src` ohne unbegründeten
  Befund.

**Status:** fertig — Abnahme bestanden (2026-10-31, 1. Prüfrunde), Commit 152fa7b

---

## 17 — Header neu: `Header.astro` mit mitlaufender Sprungnavigation

**Zweck:** Der Header wird eine eigene Komponente im „Sucher"-System, bleibt beim
Scrollen sichtbar, führt zu den Abschnitten der Startseite und zeigt, wo man gerade ist.
Feine Micro-Interactions für Navigation und Hover. Gestaltet nach dem impeccable-Skill,
Bewegung nach den emilkowalski-Skills (`.agents/skills/animate/`, `emil-design-eng/`,
`review-animations/`). Setzt Schritt 16 voraus.

**Entscheidungen des Nutzers (2026-10-31):** `Header.astro` statt `Header.tsx` (kein
React); Sprungnavigation ja; Header läuft beim Scrollen mit (sticky); kein
Hamburger-Menü.

**Umfang:**
- `src/components/Header.astro` aus dem `<header>` in `SiteShell.astro` herauslösen;
  `SiteShell` bindet ihn ein. Bestehende Props und Logik bleiben: `showBackLink`
  (Rückweg auf Impressum/Datenschutz), `ThemeToggle`. Kein neues Framework.
- Header bleibt per `position: sticky` oben, auf allen Seiten; deckender Hintergrund aus
  `--color-bg`. Die Sprungnavigation erscheint nur auf der Startseite.
- Sprungnavigation zu „Über mich", „Werkschau", „Lebenslauf", „Kontakt"; die Sektionen
  bekommen dafür `id`s und ein `scroll-margin-top`, das die Header-Höhe abdeckt, auch
  wenn die Navigation bei 360 px in zwei Zeilen umbricht (Wert als Token). Funktioniert
  ohne JavaScript als reine Anker-Links. Kein Hamburger-Menü, nichts wird versteckt.
- Sprung ohne weiches Scrollen (kein `scroll-behavior: smooth`): Anker werden auch per
  Tastatur ausgelöst, und tastaturausgelöste Aktionen werden nicht animiert.
- Aktiver Abschnitt per `IntersectionObserver` mit `aria-current="location"`; sichtbar
  über die Linienart (Eckwinkel schließen sich zum Rahmen), nicht über eine zweite Farbe.
  Ohne JavaScript gibt es keine Markierung, aber nichts Falsches.
- Fortschrittsbalken (`index.astro`) mit dem Header abstimmen: Lage (Ober- oder
  Unterkante des Headers) und Stapelreihenfolge so, dass er nichts verdeckt und nicht
  verdeckt wird.
- Theme-Umschalter im Sucher-System umgestalten (Radius 0, Aufnahmepunkt statt Pill) und
  seinen Zustand für Screenreader melden (`aria-pressed` oder gleichwertig; Audit).
- Micro-Interactions: Hover nur hinter `@media (hover: hover) and (pointer: fine)`,
  `:active`-Rückmeldung, ausschließlich `transform`/`opacity`/`filter`, genaue
  Eigenschaften statt `transition: all`, Kurven und Dauern aus `tokens.css` (keine
  geratenen Werte), Fokus erscheint sofort; bei `prefers-reduced-motion: reduce` aus.
- Landmark `<nav aria-label="…">`, Touch-Ziele ≥ 44 × 44 px, sichtbarer Fokusring.

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund.
- Startseite: alle vier Anker springen zur richtigen Sektion, mit und ohne JavaScript;
  die Sektionsüberschrift ist danach bei 360 px und bei 1440 px nicht vom Header
  verdeckt. `aria-current="location"` folgt beim Scrollen.
- Unterseiten: Header mitlaufend, Rückweg vorhanden, keine Sprunglinks ins Leere.
- Fortschrittsbalken und Header überlagern sich nicht störend (Screenshot oben und
  mitten auf der Seite).
- Tastaturpfad: Navigation → Umschalter → Inhalt in sinnvoller Reihenfolge; Umschalter
  meldet seinen Zustand.
- 360 px ohne horizontalen Scroll; Kontrast AA in beiden Themes.
- Bewegungsprüfung nach `review-animations` ohne offenen Befund.

**Status:** fertig — Abnahme bestanden (2026-10-31, 1. Prüfrunde), Commit siehe Git-Log ("Step 17")
