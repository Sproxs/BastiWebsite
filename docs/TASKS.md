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

**Status:** fertig — Abnahme bestanden (2026-10-11, 1. Prüfrunde), Commit 553876f; entfallen durch Schritt 45 (Nutzerentscheidung 2026-11-15)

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

**Status:** fertig — Abnahme bestanden (2026-10-12, 3. Prüfrunde), Commit 72df505; entfallen durch Schritt 45 (Nutzerentscheidung 2026-11-15)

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

## 18 — Rückfragen aus 16/17 umsetzen: deutsche Anker, „↗" bei externen Links

**Zweck:** Die Antworten des Nutzers auf die offenen Fragen aus Schritt 16/17
(2026-10-31) in den Code übernehmen. Kleiner Schritt, kein Umbau.

**Entscheidungen des Nutzers (2026-10-31):** Anker-ids deutsch, weil in der Adresszeile
sichtbar; externe Links mit „↗" statt „(öffnet neuen Tab)"; Umschalter-Label „Dunkel"
bleibt; Mail-Kontakt im Hero bleibt; `CLAUDE.md` „Animation & Motion" bleibt,
`PRODUCT.md` wurde daran angeglichen (Bewegung ausdrucksstark, lenkt nie von den
Arbeiten ab).

**Umfang:**
- `src/data/sections.ts`: ids `ueber-mich`, `werkschau`, `lebenslauf`, `kontakt` (nur
  ASCII, keine Umlaute). Alle Stellen, die eine id fest verdrahten (CSS, Skripte,
  `aria-labelledby`, Links), mitziehen; keine toten Anker.
- `src/sections/Kontakt.astro`: externe Links tragen sichtbar „↗" (`aria-hidden`), der
  Hinweis „öffnet neuen Tab" bleibt für Screenreader als visuell versteckter Text
  erhalten.
- Die bereits geänderten `PRODUCT.md` und `docs/progress.md` gehen mit in den Commit.

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund.
- Alle vier Navigationsanker springen zur richtigen Sektion (mit und ohne JavaScript),
  `aria-current="location"` folgt weiterhin; `grep` findet keine alten ids (`#about`,
  `#works`, `#cv`, `#contact`) mehr.
- Externer Link: zugänglicher Name enthält den Neuer-Tab-Hinweis, sichtbar ist nur „↗".

**Status:** fertig — Abnahme bestanden (2026-10-31, 1. Prüfrunde), Commit siehe Git-Log ("Step 18")

## 19 — Bewegungsschicht ausbauen: Kamera-Effekte

**Zweck:** Die Seite bekommt mehr Bewegung und Effekte, alle aus der Kamera-/Sucher-Welt
des Design-Systems „Sucher". Gestaltet nach dem impeccable-Skill
(`.agents/skills/impeccable/reference/animate.md`), Bewegung nach den emilkowalski-Skills
(`.agents/skills/animate/`, `emil-design-eng/`, `review-animations/`,
`animation-performance/`). Setzt Schritt 18 voraus.

**Entscheidungen des Nutzers (2026-10-31):** Bisher zu wenig Animationen und Effekte.
Gewählt wurden alle sieben vorgeschlagenen Effekte (Liste unten). Bewusst nicht:
Parallax-Ebenen, „magnetische" Buttons, Mauszeiger-Fadenkreuz, weiches Scrollen.

**Grenzen (aus CLAUDE.md, gehen den Skills vor):**
- Animiert werden nur `transform`, `opacity`, `filter`. Kein `clip-path`, kein
  `width`/`height`/`top`/`left`/`margin`. Kein CLS durch Animation.
- `filter` (Unschärfe) nur auf Text und Linien, nie auf Bildern (Audit, Schritt 16).
- `prefers-reduced-motion: reduce` schaltet jede neue Animation ab (nicht nur
  „sanfter" — CLAUDE.md geht dem Skill vor); Inhalte stehen dann sofort im Endzustand.
- Jede Dauer, Kurve, Distanz, Unschärfe und Taktung ist ein Token in `tokens.css`, beide
  Themes; Kurven aus dem bestehenden Satz (`--ease-out`, `--ease-in-out`; für reine
  Hover-Zustände `--ease-hover` nach review-animations STANDARDS „hover → ease“, seit
  Schritt 17 im Einsatz), keine geratenen Werte.
- Hover nur hinter `@media (hover: hover) and (pointer: fine)`; tastaturausgelöste
  Aktionen werden nicht animiert (Ergebnis erscheint sofort).
- Ohne JavaScript ist nichts versteckt oder unscharf; das Ergebnis jeder Animation ist
  der normale, lesbare Zustand. Endlosschleifen pausieren außerhalb des Sichtbereichs.
- Keine Bibliothek, solange CSS/WAAPI reichen. Kein externer Request.

**Umfang:**
1. **Einschalt-Sequenz im Hero** (einmal beim Laden): Die Eckwinkel des Hero-Suchers
   „suchen" kurz und rasten ein (Autofokus: Skalierung leicht über, dann 1), der Name
   zieht Schärfe (`filter: blur(…)` → 0), der Claim folgt versetzt, zuletzt geht der
   Aufnahmepunkt an. Gesamt ca. 0,9 s, CSS-Animation (läuft auch bei belastetem
   Main-Thread). Der Name startet nicht bei `opacity: 0` (LCP). Mit der bestehenden
   Scrub-Animation (`data-scrub`) sauber kombinieren (z. B. auf einem inneren Element),
   ohne dass sich die beiden gegenseitig überschreiben.
2. **REC-Blinken:** Der Aufnahmepunkt neben dem Mail-Kontakt (Hero, Kontakt) blinkt
   ruhig wie eine Aufnahmeanzeige (`opacity`, Taktung als Token); bei Hover über die Mail
   schneller, ohne sichtbaren Sprung. Pausiert außerhalb des Sichtbereichs. Der Punkt im
   Theme-Umschalter blinkt nicht (er zeigt einen Zustand).
3. **Gleitender Rahmen in der Navigation:** Statt dass der geschlossene Rahmen des aktiven
   Abschnitts umspringt, gleitet er beim Scrollen zum nächsten Eintrag. Ohne Skalieren
   der Haarlinien in ihrer Dicke: senkrechte Seiten per `translateX`, waagerechte Linien
   per `translateX` + `scaleX` (Dicke bleibt). Nach einem Klick/Tastendruck auf einen
   Nav-Link steht er sofort am Ziel (Sprung ist nicht animiert, siehe Schritt 17).
   Ohne JavaScript unverändert wie bisher.
4. **Überschriften ziehen Schärfe:** Jede Abschnittsüberschrift (`h2`) wird beim
   Hereinscrollen von leicht unscharf zu scharf (scroll-getrieben über `view()`,
   `IntersectionObserver`-Fallback wie die bestehenden Reveals). Spätestens wenn die
   Überschrift im oberen Drittel steht (auch nach einem Ankersprung), ist sie scharf.
5. **Hover auf den Video-Postern:** Die Eckwinkel ziehen sich zusammen, eine
   Messwert-Zeile in Martian Mono erscheint (z. B. „REC ●" plus vorhandene Messwerte aus
   `src/data/projects.ts`; fehlende Werte werden nicht erfunden, sondern weggelassen bzw.
   als `TODO(content)` geführt), der Play-Knopf rückt leicht vor. Darf den bestehenden
   Fokus-Moment des Suchers (`data-viewfinder="focus"`) nicht überschreiben. Bei
   Tastaturfokus erscheint die Zeile sofort, ohne Animation.
6. **Verschluss beim Theme-Wechsel:** Zwei Balken (eigenes Token, in beiden Themes
   dieselbe Monitor-Schwarz-Fläche) schließen sich von oben und unten per `scaleY`, das
   Theme wechselt im geschlossenen Moment, die Balken öffnen sich wieder; ca. 350 ms
   gesamt. `pointer-events: none`, `aria-hidden`, blockiert keine Eingabe; ein
   schneller zweiter Klick bricht sauber ab. Per Tastatur ausgelöst (`event.detail === 0`)
   wechselt das Theme sofort ohne Verschluss. `aria-pressed` stimmt jederzeit.
7. **Timecode im Header** (nur Startseite, neben der Fortschrittslinie): Zähler in
   Martian Mono, Label-Größe, Tabellenziffern, Format `HH:MM:SS:FF` (25 fps), abgeleitet
   aus der Scrollposition (Pixel je Frame als Token). `aria-hidden` (Dekor-Messwert).
   Text wird nur geschrieben, wenn sich der Wert ändert, gedrosselt per
   `requestAnimationFrame`. Darf den Header nie um eine Zeile höher machen (Kopplung an
   `--header-offset`): unterhalb der Breite, in der er nicht mehr in die Zeile passt,
   ausgeblendet. Kontrast AA in beiden Themes.
- Kommentarkopf in `src/styles/motion.css` an die neue Bewegungsrichtung anpassen
  („ruhig" → ausdrucksstark, nie von den Arbeiten ablenkend, siehe `PRODUCT.md`).

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund.
- Jeder der sieben Effekte im Browser nachgewiesen (Screenshot oder Messung des
  Zwischen- und Endzustands), in beiden Themes, bei 360 px und 1440 px.
- `prefers-reduced-motion: reduce` (emuliert): keine der neuen Animationen läuft, alles
  steht sofort im Endzustand, kein Verschluss, kein Blinken.
- Ohne JavaScript: alle Inhalte lesbar und scharf, Anker funktionieren.
- CLS 0 beim Laden und beim Scrollen (PerformanceObserver `layout-shift`).
- Header-Höhe bei 360/390/640/1024/1440 px unverändert gegenüber Schritt 18
  (Timecode darf keine Zeile hinzufügen).
- Theme-Umschalter: Maus → Verschluss; Tastatur → sofort; Doppelklick → kein hängender
  Zustand; `aria-pressed` korrekt.
- Konsole ohne Fehler/Warnungen; vor jeder Interaktion nur Requests an die eigene Domain.
- 360 px ohne horizontalen Scroll; Kontrast AA in beiden Themes.
- Bewegungsprüfung nach `review-animations` ohne offenen Befund.

**Status:** fertig — Abnahme bestanden (2026-10-31, 2. Prüfrunde), Commit siehe Git-Log ("Step 19")

## 20 — Feinschliff Bewegung nach Nutzer-Feedback

**Zweck:** Drei Punkte aus der Sichtung von Schritt 19 durch den Nutzer (2026-10-31)
beheben. Analyse nach impeccable `animate` und emilkowalski `review-animations`/`animate`
(Browser-Nachstellung mit verlangsamter Wiedergabe). Grenzen aus Schritt 19 gelten
unverändert (nur `transform`/`opacity`/`filter`, Tokens, reduzierte Bewegung = aus,
Tastatur sofort, Hover gegated, kein CLS, Header-Höhe unverändert).

**Entscheidungen des Nutzers (2026-10-31):** alle drei Korrekturen wie vorgeschlagen;
Punkt im Theme-Umschalter in beiden Zuständen rot gefüllt.

**Umfang:**
1. **Einschalt-Sequenz im Hero zu schnell, wirkt nicht.** Befund: Unschärfe 8px → 0 in
   500 ms mit `--ease-out` ist nach ~150 ms praktisch weg (nur ein Flackern); Eckwinkel
   schwingen nur 4 %; alles startet fast gleichzeitig, keine Ursache-Wirkung-Folge.
   Neu: eine lesbare Abfolge von ca. 1,5 s gesamt (impeccable: bewusst gestalteter
   Einstiegsmoment). (a) Eckwinkel starten deutlich weiter von ihrer Endlage entfernt als in
   Schritt 19 (Startabstand je Ecke waagerecht und senkrecht mindestens doppelt so groß
   wie mit `scale(1.04)`, bei jeder Breite ab 360 px) und „suchen" sichtbar (mehr als
   eine Gegenbewegung) bevor sie einrasten. Nach oben begrenzt die Header-Linie den
   Platz (Hero-Abstand `--space-4`): die Ecken dürfen sie nie berühren, deshalb darf die
   Suche auch von innen (zu eng) beginnen und nach außen überschießen, ca. 0,7 s, `--ease-in-out`;
   (b) erst wenn sie einrasten, zieht der Name Schärfe (stärkere Anfangsunschärfe,
   ca. 0,7 s, `--ease-in-out`, weil eine Bewegung auf dem Bildschirm, keine
   Ein-/Ausblendung); (c) der Claim folgt kurz versetzt; (d) zuletzt geht der
   Aufnahmepunkt an. Text bleibt durchgehend `opacity: 1` (sofort lesbar, LCP). Alle
   Werte als Tokens; Scrub (`data-scrub`) und Fokus-Moment unberührt.
2. **Punkt im Theme-Umschalter wird im hellen Modus zum Kreis.** Befund: „aus" wird als
   1px-Umriss eines 8px-Punkts gezeichnet und liest sich wie ein „o"/Fehler. Neu: der
   Punkt ist in beiden Zuständen rot gefüllt (Nutzerentscheidung); den Zustand trägt
   `aria-pressed`. Kommentar in `ThemeToggle.astro` anpassen.
3. **Rahmen um die Video-Poster sieht beim Hover falsch aus.** Befund: Hover skaliert den
   ganzen `.viewfinder` (Eckwinkel + geschlossener Rahmen) auf 0.98; bei ~860px
   Posterbreite sind das ~17px je Seite, der Rahmen sitzt aber nur `--viewfinder-offset`
   außerhalb und rutscht ins Bild, wird auf dunklem Poster zur schiefen, halb verdeckten
   Kante, die Linie wird durch die Skalierung unscharf. Neu: beim Hover wird nichts am
   Sucher skaliert; stattdessen rücken die vier Eckwinkel einzeln um einen festen
   Abstand (Token, wenige px) nach innen (`translate`), unabhängig von der Postergröße,
   ohne je ins Bild zu ragen; Linienstärke bleibt. Der geschlossene Rahmen des
   Fokus-Moments bleibt in Lage und Stärke unverändert. REC-Zeile und vorrückender
   Play-Knopf bleiben. Fokus-Moment (`data-viewfinder="focus"`) darf nicht brechen.

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund,
  `npx prettier --check src`.
- Einschalt-Sequenz: Bildfolge mit verlangsamter Wiedergabe zeigt die Reihenfolge
  Eckwinkel suchen → einrasten → Name scharf → Claim → Punkt; Gesamtdauer 1,3–1,7 s;
  Name nie unter `opacity: 1`.
- Umschalter: Punkt hell und dunkel gefüllt rot (Screenshot beider Themes);
  `aria-pressed` korrekt.
- Poster-Hover: Screenshot Ruhe/Mitte/Ende bei 360 und 1440 px in beiden Themes — kein
  Teil des Rahmens oder der Eckwinkel überlappt das Posterbild, Linien scharf (keine
  Skalierung im berechneten `transform` des Suchers); Fokus-Moment weiter intakt.
- Reduzierte Bewegung: nichts davon läuft; ohne JS alles scharf; CLS 0; Konsole leer;
  nur eigene Domain; 360 px ohne horizontalen Scroll; Kontrast AA in beiden Themes.
- Bewegungsprüfung nach `review-animations` ohne offenen Befund.

**Status:** fertig — Abnahme bestanden (2026-10-31, 2. Prüfrunde), Commit siehe Git-Log ("Step 20")

## 21 — Polish: Abstände mobil/desktop, Typografie-Hierarchie, generische Stylings

**Zweck:** Polish-Durchgang über die ganze Startseite auf Wunsch des Nutzers (2026-10-31),
nach impeccable `polish` und `typeset`. Verfeinerung, kein Redesign: Design-System
„Sucher", Inhalte, Bewegung (Schritte 19/20) und Verhalten bleiben. Grundlage ist eine
Messung im gebauten Stand bei 360/768/1440 px (`reducedMotion: reduce`, hell).
Der Detektor `impeccable detect --json src` meldet keinen Befund.

**Befunde und Umfang:**
1. **Rollenkollision Claim/h2.** Der Hero-Claim (200) hat dieselbe Größe wie jede `h2`
   (52 px bei 1440, 32 px bei 360). Neu: eigener Token für den Claim, deutlich zwischen
   `--font-size-lead` und `--font-size-heading` (bei jeder Breite mindestens 15 % kleiner
   als `h2`, größer als Lead). Der Claim bleibt Gewicht 200.
2. **Name im Hero bricht bei 360 px mitten im Wort ohne Trennstrich** („TODO(conten|t)",
   „Künstlernam|e"). Neu: kein Wortbruch ohne Trennstrich (`hyphens: auto` bei
   `lang="de"`, `overflow-wrap` so, dass nur noch im Notfall gebrochen wird). Die
   Display-Größe am unteren Ende so senken, dass sie bei 360 px höchstens ca. 44 px
   beträgt, oben bleibt `6rem`. Das Display muss bei jeder Breite mindestens 1,4× `h2` sein.
   Gilt sinngemäß für `h2`/`h3` (Überschriften: `text-wrap: balance`, Fließtext `pretty`,
   falls nicht schon gesetzt).
3. **Zeilenhöhe mehrzeiliger Titel.** Die Werkschau-`h3` übernimmt `--line-height-heading`
   (1.05). Bei mehrzeiligen Projekttiteln (mobil wahrscheinlich) ist das zu eng. Neu:
   ein Token für Titel-Zeilenhöhe (ca. 1.2) für `h3`. Display und `h2` bleiben eng.
4. **Profil-Links in Kontakt zu klein und zu lose.** Sie sind 14 px (`--font-size-small`)
   und haben ca. 52 px Zeilenabstand: der primäre Kontaktweg wirkt wie eine Fußnote und
   zerfällt optisch. Neu: Profil-Links in Fließtextgröße. Sie bleiben ≥ 44 px Touch-Ziel,
   aber die Liste wird ohne zusätzlichen Leerraum zwischen den Zielen gestapelt
   (zusammengehörige Gruppe eng, Abstand zur Mail-Zeile größer als zwischen den Links).
5. **Sektionstakt mobil zu groß.** `--space-section` ergibt bei 360 px 117,6 px
   Abstand zwischen Sektionen, bei einer 32-px-`h2` und kurzen Sektionen (Über mich
   247 px hoch). Neu: unteres Ende ca. 64–80 px bei 360 px, oberes Ende (Desktop, ca.
   182 px bei 1440) unverändert. Der Grundtakt bleibt eine gemeinsame Variable.
6. **Gruppierung Werkschau-Eintrag prüfen und angleichen:** Titel → Meta eng
   (`--space-stack`), Meta → Hinweistext klar abgesetzt, Eintrag → nächster Eintrag
   deutlich größer als jede Binnenlücke (Gestaltgesetz der Nähe). Gleiches Muster
   für Lebenslauf-Stationen (Jahr/Titel/Beschreibung) prüfen. Nur angleichen, wo die
   Messung eine Abweichung zeigt.
7. **Generische Standard-Stylings:** Sektionen, Header, Footer, `ThemeToggle`,
   `VideoEmbed` gegen `craft-floor.md` (impeccable) prüfen und gefundene Standardmuster
   entfernen (z. B. Schatten, Rundungen, graue Allerwelts-Kleintexte ohne Rolle,
   zentrierte Standard-Buttons, Standard-Fokusringe des Browsers, Standard-Unterstreichung
   ohne gesetzte `text-underline-offset`/Stärke). Was im Design-System festgelegt ist
   (Mono-Versalien für Messwerte, Eckwinkel, ein Rot), bleibt. Der Hinweistext zum
   Zwei-Klick-Player bleibt wörtlich (Pflicht laut Video-Konzept). Der Platzhalter-Poster
   bleibt, er wird durch Bastis Poster ersetzt.

**Grenzen:** Alle Werte als Tokens in `tokens.css` (beide Themes, falls farbig); jeder
Abstand ein Vielfaches von 4 px bzw. ein `clamp()` aus `--space-*`. Keine Texte ändern,
keine neuen Elemente, keine Bewegung ändern. Header-Höhe und `--header-offset` bleiben
unverändert. Diff möglichst klein (Richtwert < 300 Zeilen).

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund,
  `npx prettier --check src`.
- Gemessene Werte bei 360/768/1440 px (berechnete `font-size`/`line-height`/Abstände)
  belegen die Punkte 1–6, inkl. Screenshots aller drei Breiten in beiden Themes.
- 360 px: kein Wortbruch ohne Trennstrich in `h1`/`h2`/`h3`, kein horizontaler Scroll.
- `impeccable detect --json src` ohne Befund.
- Kontrast AA in beiden Themes, Fokusring sichtbar, Touch-Ziele ≥ 44 px, CLS 0,
  Konsole leer, nur eigene Domain; reduzierte Bewegung und Einschalt-Sequenz unverändert
  funktionsfähig.

**Status:** fertig — Abnahme bestanden (2026-10-31, 1. Prüfrunde), Commit siehe Git-Log ("Step 21")

## 22 — Glass-Utilities: drei Stufen, gezielt eingesetzt

**Zweck:** Auf Wunsch des Nutzers (2026-11-01) eine Reihe subtiler Glass-Utility-Klassen
im globalen CSS. impeccable `craft-floor` nennt „Glass und Blur als Dekoration" ein
Standardmuster. Deshalb werden die Klassen nur dort eingesetzt, wo das Glas eine
Funktion hat: ein Monitor-Overlay über bewegtem/scrollendem Bild.

**Entscheidungen des Nutzers (2026-11-01):** Klassen bauen und sofort gezielt einsetzen
(Sticky-Header, REC-/Messwert-Zeile über den Postern). Die Stufen passen sich dem Theme
an: dunkel weiß getönt, Kante `rgba(255,255,255,0.08)`; hell tintengetönt, Kante aus
Tinte bei ca. 0.08. Light/Medium/Dark bezeichnen die Stärke, nicht die Farbe.

**Nachtrag nach 1. Umsetzung (2026-11-01):** Die Tönung mit 0.05–0.2 Deckkraft fiel an
beiden Einsatzstellen in beiden Themes durch: Header-Links über durchscrollendem eigenem
Text ca. 1,0:1, OSD höchstens 2,5:1. Der Nutzer hat entschieden, die Werte umzudrehen: die
Fläche hat die Seitenfarbe (`--color-bg`) und ist zu 80/88/95 % deckend, also 5–20 %
durchsichtig. Blur und Glanzkante bleiben. Nachgerechneter ungünstigster Fall (über
Schwarz, Weiß, Rot und Seitentext):

| Fläche | ink | muted | accent |
|---|---|---|---|
| 95 % | ≥ 15,6 | ≥ 7,1 | ≥ 4,7 |
| 88 % | ≥ 13,1 | ≥ 5,9 | ≥ 4,0 |
| 80 % | ≥ 9,9 | dunkel 4,41 | ≥ 3,3 |

Gedämpfter Text (`--color-muted`) braucht daher mindestens die 88-%-Stufe.

**Umfang:**
1. **Tokens in `tokens.css`, beide Themes:** pro Stufe Blur und Flächen-Deckkraft:
   - Light: 6px, 95 %;
   - Medium: 10px, 88 %;
   - Dark: 16px, 80 %.

   Die Fläche hat die Farbe von `--color-bg` des jeweiligen Themes mit dieser Deckkraft.
   Die Glanzkante ist 1px (`--line-hair`), im dunklen Theme `rgba(255,255,255,0.08)`, im
   hellen Tinte bei ca. 0.08. Paare über `light-dark()` plus den bestehenden
   `@supports`-Rückfall und den manuellen Theme-Override (alle drei Stellen wie bei den
   übrigen `--color-*`). Keine rohen Farbwerte außerhalb von `tokens.css`.
2. **Utility-Klassen in `src/styles/base.css`:** `.glass-light`, `.glass-medium`,
   `.glass-dark`, jeweils:
   - Tönung als Hintergrund,
   - `backdrop-filter: blur(...)` (plus `-webkit-`-Präfix),
   - Glanzkante als 1px-Rahmen,
   - Radius 0 (Design-System).

   Ohne `backdrop-filter`-Unterstützung (`@supports not`) fällt die Klasse auf eine
   deutlich deckendere Fläche aus `--color-bg` zurück, damit der Text lesbar bleibt.
   Ein kurzer Kommentar sagt, wofür die Klassen gedacht sind: Overlays über Bild oder
   scrollendem Inhalt, nicht als Dekoration auf ruhiger Fläche.
3. **Einsatz Sticky-Header** (`Header.astro`): Die deckende Fläche wird durch
   `glass-medium` ersetzt (88 %). Die bestehende Unterkante (`--color-line`) bleibt die einzige
   Linie unten, keine doppelte Kante. Header-Höhe und `--header-offset` bleiben
   unverändert, gleitender Nav-Rahmen und Fortschrittslinie bleiben.
4. **Einsatz Poster-Overlay** (`VideoEmbed.astro`): Die REC-/Messwert-Zeile
   (`.video-embed__osd`) bekommt `glass-medium` als Hinterlegung, inklusive Glanzkante. Ihre Bewegung aus
   Schritt 19/20 bleibt unverändert.
5. **Lesbarkeit ist Gate, nicht Wunsch.** An jeder Einsatzstelle wird der Kontrast im
   ungünstigsten Fall gemessen:
   - der Text über dem dunkelsten und dem hellsten Bildinhalt, der dahinter liegen kann
     (beim Header z. B. ein dunkles Poster im hellen Theme),
   - Annahme: der Blur mittelt das Bild nicht aufhellend,
   - Tönung plus schlechtester Hintergrund ergeben die effektive Fläche,
   - Ziel AA, also 4,5:1 für Text und 3:1 für Fokusring und Aufnahmepunkt.

   Hält eine Stelle das mit den Werten aus Punkt 1 nicht, werden die Klassenwerte nicht
   verbogen. Diese Stelle wird dann nicht umgestellt, und der Bericht nennt den Messwert.

**Grenzen:** Nur `transform`/`opacity`/`filter` animieren; `backdrop-filter` wird nicht
animiert. Keine neuen Elemente außer wo zwingend nötig. Keine Texte ändern.
Reduzierte Bewegung, Einschalt-Sequenz, Shutter und Timecode bleiben unverändert. Kein CLS.
Radius 0.

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund,
  `npx prettier --check src`, `impeccable detect --json src` ohne Befund.
- Kontrastmessung nach Punkt 5 für jede Einsatzstelle in beiden Themes, mit Zahlen.
- Screenshots bei 360/1440 px in beiden Themes: Header über Poster, Header über
  Text, Poster-Hover mit OSD; dazu derselbe Zustand mit erzwungenem `@supports`-Rückfall.
- Fokusring sichtbar, Touch-Ziele ≥ 44 px, Konsole leer, nur eigene Domain, 360 px ohne
  horizontalen Scroll.

**Status:** fertig — Abnahme bestanden (2026-11-01, 2. Prüfrunde), Commit siehe Git-Log ("Step 22")

## 23 — Glas sichtbarer machen, Play-Knopf und Zwei-Klick-Hinweis als Glas

**Zweck:** Rückmeldung des Nutzers zu Schritt 22 (2026-11-01): Das Glas ist zu
unauffällig. Analyse nach impeccable (`bolder`, `animate`, `craft-floor`): Glas wird nur
durch das sichtbar, was dahinter liegt. Die Seite ist fast überall eine einfarbige Fläche.
Mehr Durchsicht kostet Lesbarkeit (bei 80 % fällt `muted` im dunklen Theme unter AA).
Deshalb bekommt das Glas eigene Erkennungsmerkmale, die Deckkraft bleibt. Zusätzlich wird
es dort eingesetzt, wo immer ein Bild dahinter liegt.

**Entscheidungen des Nutzers (2026-11-01):** alle drei Maßnahmen für die Sichtbarkeit
(Farbverstärkung, Lichtkante, Glas als Zustand), Deckkraft unverändert. Zusätzliche
Einsatzstellen: Play-Knopf auf Postern, Zwei-Klick-Hinweis als Glasleiste aufs Poster,
mobile Navigation unten (eigener Schritt 24).

**Umfang:**
1. **Farbverstärkung und stärkerer Blur:** Die Glass-Klassen bekommen
   `backdrop-filter: blur(...) saturate(...)`, beide Werte als Tokens. Die
   Sättigung liegt bei ca. 1,6–1,8. Der Blur je Stufe wird deutlich stärker, ca.
   8 / 14 / 20 px. Die Flächen-Deckkraft (95/88/80 %) bleibt. `-webkit-`-Präfix und
   Rückfall wie in Schritt 22, im `dist`-CSS nachweisen.
2. **Lichtverlauf:** ein kaum sichtbarer Lichtverlauf von oben nach unten (Token, je
   Theme). Kein Schatten-Halo, Radius 0. Der Verlauf fließt in die Kontrastrechnung ein.
   Die Kanten bleiben die feine 0.08-Kante aus Schritt 22.
   ~~Hellere Glanzlinie oben (1px)~~: **entfällt** (Nutzerentscheidung 2026-11-01 nach
   Sichtung). Keine zusätzliche Linie oben, weder innen noch außen.
3. **Glas als Zustand (Header):** Ganz oben auf der Seite (nichts läuft unter dem Header
   durch) wirkt der Header flach: der Lichtverlauf ist aus. Sobald Inhalt unter dem
   Header liegt, blendet er ein.
   - Technik: bevorzugt `animation-timeline: scroll()` mit kurzem Bereich. Rückfall ohne
     Scroll-Timeline: ein passiver, per `requestAnimationFrame` gedrosselter
     Scroll-Handler im Header-Script, der einen Zustand setzt. `motion.ts` läuft nur auf
     der Startseite und nicht bei reduzierter Bewegung, der Header-Zustand gilt aber auf
     allen Seiten (Klarstellung der Hauptsitzung nach der Umsetzung).
   - Animiert wird nur `opacity` des Lichtverlaufs. Die Glasfläche
     selbst bleibt immer da, damit der Kontrast nie absinkt.
   - Ohne JS und bei `prefers-reduced-motion: reduce` springt der Zustand ohne Übergang.
4. **Play-Knopf als Glas** (`VideoEmbed.astro`): Der schwarze Play-Kasten wird zu
   `glass-medium` direkt über dem Posterbild. Er bleibt eckig (Radius 0), das Dreieck in
   Tintenfarbe. Sein Vorrücken beim Hover/Fokus aus Schritt 19 bleibt. Das Dreieck muss
   als Nicht-Text-Kontrast mindestens 3:1 gegen die effektive Fläche halten.
5. ~~Zwei-Klick-Hinweis als Glasleiste aufs Poster~~ — **entfällt** (Nutzerentscheidung
   2026-11-01 nach Sichtung des Zwischenstands): Der Hinweis bleibt wie vor Schritt 23
   grauer Text unter der Bildunterschrift, ohne Glas. Der Hinweis-Teil von
   `VideoEmbed.astro` und `Werkschau.astro` ist identisch mit dem Stand vor Schritt 23.

**Grenzen:**
- Nur `transform`, `opacity` und `filter` animieren; `backdrop-filter` wird nicht animiert.
- Alle Werte als Tokens, beide Themes.
- Header-Höhe und `--header-offset` unverändert. Kein CLS.
- Keine Texte ändern.
- Verschluss-Effekt, Einschalt-Sequenz, Timecode, gleitender Rahmen und
  Fortschrittslinie bleiben unverändert.
- Kein `backdrop-filter` direkt auf `.site-header` (Containing Block des Shutters).

**Gate:**
- `npm run build` ohne Fehler und Warnungen, `npx astro check` ohne Befund,
  `npx prettier --check src`, `impeccable detect --json src` ohne Befund; Präfixe im
  `dist`-CSS belegt.
- Kontrast im ungünstigsten Fall je Einsatzstelle × Theme × Textfarbe, gerechnet mit
  Lichtverlauf, über Schwarz, Weiß, beiden Rottönen, Seitentext **und gesättigten
  Primärfarben** (Rot, Grün, Blau). Text ≥ 4,5:1, Fokusring, Aufnahmepunkt und
  Play-Dreieck ≥ 3:1. Zusätzlich an Screenshot-Pixeln nachgemessen.
- Screenshots bei 360 und 1440 px in beiden Themes:
  - Header ganz oben (flach) und gescrollt (Glas mit Lichtkante), über Poster und über Text;
  - Poster in Ruhe, beim Hover und mit Fokus;
  - Rückfall ohne `backdrop-filter`.
- Reduzierte Bewegung: kein Übergang; ohne JS lesbar.
- Fokusring sichtbar, Touch-Ziele ≥ 44 px, Konsole leer, nur eigene Domain, 360 px ohne
  horizontalen Scroll.
- Netzwerk: vor dem Klick keine Anfrage an Vimeo/YouTube.

**Status:** fertig — Abnahme bestanden (2026-11-01, 2. Prüfrunde), Commit siehe Git-Log ("Step 23")

## 24 — Mobile Navigation als Glasleiste unten

**Zweck:** Nutzerentscheidung (2026-11-01). Auf schmalen Bildschirmen liegt die
Sprungnavigation als Glasleiste unten im Daumenbereich, der Header oben wird flacher.
Baut auf Schritt 23 auf.

**Umfang:**
1. **Navigation unten:** Unterhalb der bestehenden Header-Schwelle (heute zweizeilig
   unter ca. 40rem) wird dieselbe `<nav>` per CSS zur festen Leiste am unteren Rand
   (`glass-medium`, Lichtkante oben).
   - Kein zweites Nav-Element im DOM, Tab-Reihenfolge und `aria-current` unverändert.
   - Sie berücksichtigt `env(safe-area-inset-bottom)`.
   - 4 Ziele je ≥ 44×44 px.
2. **Header oben mobil einzeilig** (Theme-Umschalter, Timecode, Fortschrittslinie wie
   bisher). `--header-offset` wird für mobil neu berechnet und stimmt mit der gemessenen
   Höhe überein. Damit ist auch die bekannte Abweichung zwischen ca. 434 und 640 px
   (progress.md) mit abgedeckt.
3. **Nichts wird verdeckt** (WCAG 2.4.11). Header-Höhe = `--header-offset` auch auf
   Impressum/Datenschutz (Befund aus Abnahme 23: dort bei 360 px 61 px gegenüber 105 px):
   - `scroll-padding-bottom` bzw. der Abstand am Seitenende ist so gesetzt, dass Sprungziele,
     fokussierte Elemente und Footer-Links (Impressum/Datenschutz) nie unter der Leiste
     liegen. Auch der letzte Inhalt der Seite ist erreichbar.
   - Gilt auch auf Impressum und Datenschutz.
4. **Gleitender Nav-Rahmen** funktioniert in der unteren Leiste genauso (Bewegung auf der
   x-Achse, reduzierte Bewegung = sofort).
5. **Kontrast** der Links auf der Leiste im ungünstigsten Fall (wie Schritt 23).

**Grenzen:**
- Desktop-Header unverändert.
- Nur `transform`, `opacity` und `filter` animieren. Kein CLS.
- Verschluss-Effekt deckt weiter den ganzen Viewport ab, auch die untere Leiste.
- Keine Texte ändern.
- Ohne JS funktionieren die Anker.

**Gate:**
- Build, `astro check`, `prettier`, `impeccable detect` wie üblich.
- 320/360/390/430/640/768 px: Header-Höhe = `--header-offset`; Sprung zu jeder Sektion
  landet sichtbar unter dem Header; der letzte Footer-Link ist voll sichtbar und
  klickbar; Tab durch die Seite: kein Fokus unter der Leiste.
- Screenshots 360 px hell und dunkel, oben, Mitte und Ende; 1440 px unverändert gegenüber
  vorher.
- Kontrast AA, Touch-Ziele ≥ 44 px, Konsole leer, nur eigene Domain, kein horizontaler
  Scroll, reduzierte Bewegung ohne Übergänge.

**Status:** fertig — Abnahme bestanden (2026-11-01, 1. Prüfrunde), Commit siehe Git-Log ("Step 24")

## 25 — Reise-Galerie: Grundlage mit festem Sucher (Wisch-Reihe)

**Zweck:** Nutzerentscheidung (2026-11-01). Am Ende der Werkschau zeigt eine kleine
Fotoausstellung 6–10 Fotos der Reise, aus der auch der Reisevlog stammt. Sie soll
Persönlichkeit zeigen. Konzept (verbindlich, bei Unklarheit dort nachlesen):
`docs/superpowers/specs/2026-11-01-reise-galerie-design.md`. Dieser Schritt baut Daten,
Komponente und die **Wisch-Reihe mit festem Sucher auf allen Breiten**. Die Seitwärts-Fahrt
am Desktop folgt in Schritt 26 und baut darauf auf.

**Umfang:**
1. **Daten** `src/data/gallery.ts`:
   ```ts
   export interface GalleryPhoto {
     image: ImageMetadata; // statischer Import, bis zur Lieferung das Platzhalterbild
     place: string; // Ortsname, sonst "TODO(content): Ort"
     alt: string; // sonst "TODO(content): Alt-Text"
     focus?: string; // optional, wird zu object-position (z. B. "50% 30%")
   }
   export const gallery: {
     heading: string; // "TODO(content): Überschrift der Reise-Galerie"
     relatedProjectId?: string; // id des Vlog-Projekts, bis dahin weggelassen
     photos: GalleryPhoto[]; // 7 Platzhalter-Einträge
   };
   ```
   Platzhalterbild `src/assets/gallery-placeholder.png`, 3:2, klar generisch (gleiche
   Machart wie `poster-placeholder.png`; erzeugt z. B. per `sharp` aus `node_modules`).
2. **Vlog-Kennung:** `Project` in `src/data/projects.ts` bekommt `id?: string`.
   `Werkschau.astro` setzt sie, falls vorhanden, als `id` auf das `<article>`. Die
   Platzhalterprojekte bekommen **keine** `id`.
3. **Komponente** `src/components/TravelGallery.astro`, in `Werkschau.astro` nach
   `.works__list` eingebunden, innerhalb der `<section id="werkschau">`:
   - Wrapper `<div class="gallery" role="region" aria-labelledby="galerie-heading"
     data-gallery>` mit eigener Luft nach oben (`--space-section`).
   - `<h3 id="galerie-heading" data-sharpen>` mit `gallery.heading`, kleiner als das
     `h2` „Werkschau“.
   - Bühne `.gallery__stage`: Darin liegt **ein** fester `Viewfinder` über der Mitte
     (neues Prop `frame?: boolean` rendert `.viewfinder__frame`, **ohne**
     `data-viewfinder="focus"`, damit der vertikale Fokusmoment nicht greift).
   - Reihe `.gallery__track`: `<ul>` aus `<li><figure>`. Das Bild läuft über `<Image>` aus
     `astro:assets`, ist 3:2 mit `object-fit: cover` und `object-position` aus `focus`.
     Ab dem zweiten Bild `loading="lazy"`. Jede Figur hat ein `figcaption` mit dem Ort,
     visuell versteckt (neue Utility `.visually-hidden` in `base.css`).
   - Die Reihe ist ein horizontaler Scroll-Container mit `scroll-snap-type: x mandatory`
     und `scroll-snap-align: center`. Seitliches Innen-Padding sorgt dafür, dass erstes und
     letztes Foto mittig einrasten können. Sie hat `tabindex="0"` und einen sichtbaren
     Fokusring. Die Scrollbar ist dezent bzw. ausgeblendet, das Wischen bleibt nativ.
   - Messwert-Zeile `<p class="gallery__readout readout" aria-hidden="true"
     data-gallery-readout hidden>`, Format `ORT · n/N`, linksbündig an der Rahmenkante.
4. **Zustand (JS)** als eigenes Modul `src/scripts/gallery.ts`, gestartet aus
   `index.astro` wie `motion.ts`:
   - Ermittelt pro Scroll-Frame (rAF-gedrosselt, erst lesen, dann schreiben), welches Foto
     der Rahmenmitte am nächsten ist.
   - Setzt am Wrapper `data-gallery-state="locked"`, wenn dieses Foto bis auf eine
     Toleranz mittig sitzt (Token), sonst `"between"`, dazu `data-current="<index>"`.
   - Schreibt `Ort · n/N` in die Messwert-Zeile und entfernt deren `hidden`. Liegt ein
     Ort nur als `TODO(content)` vor, zeigt die Zeile nur `n/N`.
   - Läuft auch bei reduzierter Bewegung, denn ein Textwechsel ist keine Bewegung.
5. **Zustandsdarstellung (CSS, `motion.css`, nur unter `no-preference`):**
   - `locked`: Der Rahmen ist geschlossen, das aktuelle Foto voll, die anderen auf
     `--gallery-dim-opacity`.
   - `between`: Eckwinkel, alle Fotos auf `--gallery-dim-opacity`.
   - Nur Transitions, keine Keyframes. Schließen mit `--duration-state` /
     `--ease-in-out`, Öffnen mit `--duration-fast`, Deckkraft mit `--ease-hover`.
   - Bei reduzierter Bewegung und ohne JS: Eckwinkel statisch, alle Fotos voll.
6. **Vlog-Verweis:** nach der Reihe eine Zeile „Die Reise als Video“ als Link auf
   `#<relatedProjectId>`. Er wird **nur** gerendert, wenn `relatedProjectId` gesetzt ist
   und ein Projekt mit dieser `id` existiert.
7. **Tokens** in `tokens.css` (hell und dunkel, wo farbrelevant): Fotobreite bzw.
   -höhe der Bühne je Breakpoint, Abstand zwischen Fotos, `--gallery-dim-opacity`,
   Mitten-Toleranz für `locked`.
8. **Doku:**
   - Platzhalter-Register in `CLAUDE.md`: Reise-Fotos, Orte, Alt-Texte, Überschrift und
     Vlog-Zuordnung (`relatedProjectId` + `id` am Vlog-Projekt).
   - `PRODUCT.md` „Evidence on Hand“: Fotos der Vlog-Reise.
   - Surface-Brief `.impeccable/surfaces/src-pages-index-astro.md`, STORY: die Galerie
     nach den Videos.

**Grenzen:**
- Keine Sticky-Fahrt, keine `animation-timeline` für die Galerie (Schritt 26).
- `sections.ts`, `sectionNav` und `Header.astro` unverändert, Navigation bleibt bei 4
  Zielen.
- Kein `blur` auf Fotos, keine Hover-Effekte, kein Rot und kein Glas in der Galerie,
  kein Stagger, keine Lightbox, keine Pfeile oder Punkte.
- Messwert-Zeile wechselt ohne Animation.
- Nur `transform`/`opacity` animieren, CLS = 0.
- Vor jeder UI-Änderung `.agents/skills/impeccable/reference/craft-floor.md` lesen.

**Gate:**
- `npm run build` ohne Warnungen, `npx astro check`, `npx prettier --check .`,
  `.agents/skills/impeccable/scripts/impeccable detect --json` auf die geänderten
  UI-Dateien.
- 320/360/390/430/768/1440 px:
  - Die Reihe rastet je Foto mittig ein, der Rahmen sitzt deckungsgleich auf dem
    eingerasteten Foto, `n/N` stimmt am ersten, mittleren und letzten Foto.
  - Kein horizontaler Seiten-Scroll, untere Nav unverändert, „Werkschau“ ist während der
    Galerie aktiv.
- Reduzierte Bewegung (emuliert): keine Transitions, alle Fotos voll, Zeile aktualisiert
  sich.
- Ohne JS: Reihe wischbar, alle Fotos voll, keine Messwert-Zeile sichtbar.
- Tastatur: Tab erreicht die Reihe mit sichtbarem Fokusring, Pfeiltasten scrollen. Das
  `h3` folgt in der Überschriftenhierarchie auf das `h2` „Werkschau“.
- Vlog-Link wird mit den Platzhalterdaten **nicht** gerendert. Mit Test-`id` +
  `relatedProjectId` springt er unter den Header. Testwerte danach zurücknehmen, mit
  `git diff` prüfen.
- Kontrast AA hell und dunkel (Messwert-Zeile, Verweis), Touch-Ziele ≥ 44 px, Konsole
  leer, Netzwerk nur eigene Domain. Screenshots 360 px und 1440 px, hell und dunkel.
- `dist/`: neue `TODO(content)` nur an den registrierten Stellen.

**Status:** fertig — Abnahme bestanden (2026-11-01, 1. Prüfrunde), Commit siehe Git-Log ("Step 25")

## 26 — Reise-Galerie: Seitwärts-Fahrt am Desktop

**Zweck:** Nutzerentscheidung (2026-11-01, Konzept siehe Schritt 25). Ab Tablet bleibt
die Galerie-Bühne beim Scrollen stehen, und die Fotos fahren durch den festen Sucher.
Baut auf Schritt 25 auf; Zustände, Messwert-Zeile und Daten bleiben unverändert.

**Umfang:**
1. **Gekoppelte Fahrt** ab dem Tablet-Breakpoint, nur unter
   `@supports (animation-timeline: view())` und `prefers-reduced-motion: no-preference`:
   - Ein hoher Außencontainer gibt die Scroll-Strecke vor (Token „Strecke je Foto“ ×
     Anzahl, Anzahl als `style="--gallery-count: N"` aus den Daten). Darin liegt die Bühne
     mit `position: sticky` unter dem Header (`--header-offset`).
   - Die Reihe wird zur nicht scrollbaren Zeile, `translateX` läuft **linear** über eine
     benannte `view-timeline` des Außencontainers. Start: Foto 1 mittig im Rahmen. Ende:
     letztes Foto mittig. Danach scrollt die Seite normal weiter zum Lebenslauf.
2. **Zustand im Fahrmodus:** `gallery.ts` misst die Mitte gegen die *transformierten*
   Positionen (`getBoundingClientRect`), sodass `locked`/`between` und `n/N` genau wie in
   der Wisch-Reihe funktionieren.
3. **Rückfall:** Ohne `animation-timeline` (z. B. Firefox), bei reduzierter Bewegung und
   unterhalb des Breakpoints bleibt die Wisch-Reihe aus Schritt 25. Kein JS-Nachbau der
   Fahrt.
4. **Tokens:** Strecke je Foto, ggf. Bühnenhöhe im Fahrmodus.
5. **Breites Fenster im Fahrmodus** (Nutzerentscheidung 2026-11-02, nach 1. Prüfrunde):
   Ohne Einrasten steht ein Foto bei der Fahrt fast nie exakt mittig.
   - Deshalb gilt ein Foto **nur im Fahrmodus** schon als `locked`, wenn es ungefähr mittig
     steht. Richtwert: ±35 % der Fotobreite, eigenes Token.
   - Der Rahmen ist so die meiste Zeit geschlossen und das Foto voll da. Nur im kurzen
     Übergang zwischen zwei Fotos öffnet er sich, wie ein Verschluss.
   - Gegen Flackern an der Grenze gibt es eine kleine Hysterese (Token).
   - Kein Scroll-Snapping im Fahrmodus, keine stufenlose Abdunkelung.
   - Die Wisch-Reihe behält ihre enge Toleranz.
   - Folge: Bei einem Halt neben der Mitte ist der Rahmen geschlossen, liegt aber nicht
     deckungsgleich auf dem Foto. Das ist so gewollt.

**Grenzen:**
- Nur `transform`/`opacity`, CLS = 0, kein horizontaler Seiten-Scroll.
- Nav und Fortschrittslinie nicht umbauen. Nur prüfen, dass sie bei der längeren
  Werkschau stimmen.
- Bestehende Kamera-Effekte (Schritte 19/20) bleiben unverändert und stören die Fahrt nicht.
- Keine Texte ändern.

**Gate:**
- Build, `astro check`, `prettier`, `impeccable detect` wie in Schritt 25.
- 768/1024/1440 px (Chromium): Die Bühne bleibt stehen, alle Fotos laufen nacheinander
  mittig durch den Rahmen. Rahmen geschlossen bei mittigem Foto, Eckwinkel dazwischen,
  `n/N` stimmt. Kein Festhängen, keine Leerstrecke vor dem ersten oder nach dem letzten
  Foto. Screenshots bei Anfang, Mitte und Ende, hell und dunkel.
- Die Sprungnavigation zu „Werkschau“ und „Lebenslauf“ landet korrekt, die
  Fortschrittslinie läuft stetig.
- Firefox (oder `animation-timeline` per DevTools deaktiviert) und reduzierte Bewegung:
  Wisch-Reihe aus Schritt 25, voll funktionsfähig.
- CLS = 0 (Performance-Panel), Konsole leer, nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-02, 2. Prüfrunde), Commit siehe Git-Log ("Step 26")

## 27 — Reise-Galerie: Foto zentriert sich beim Stillstand

**Zweck:** Nutzerentscheidung (2026-11-02). Durch das breite Fenster aus Schritt 26
(Umfang 5) bleibt die Fahrt oft stehen, während das Foto noch versetzt zum geschlossenen
Rahmen sitzt. Künftig gilt: **Sobald das Scrollen stoppt, scrollt die Seite sanft nach,
bis das Foto mittig im festen Rahmen steht.** Der Rahmen bleibt fest, das Foto bewegt
sich. Die Nutzerin hat das ausdrücklich der Variante „Rahmen gleitet zum Foto“
vorgezogen. Ausgearbeitet mit `emil-design-eng` und `impeccable/reference/animate.md`.

**Umfang:**
1. **Auslöser:** Stillstand des Seiten-Scrollens im Fahrmodus.
   - Erkannt über `scrollend` **plus** eine kurze Ruhezeit ohne weiteren Scroll oder
     Eingabe (Token `--gallery-settle-delay`). Wo der Browser `scrollend` nicht kennt,
     gilt die Ruhezeit nach dem letzten `scroll`.
   - Die Ruhezeit ist auch mit `scrollend` nötig: Chromium meldet `scrollend` nach jeder
     einzelnen Mausrad-Rastung. Ohne Ruhezeit würde das Nachscrollen zwischen zwei
     Rastungen anlaufen und gleich wieder abbrechen, was als Zucken sichtbar wäre.
     Festgestellt in der Umsetzung, 2026-11-02.
   - Nur wenn **alle** Bedingungen erfüllt sind:
     - der Fahrmodus ist aktiv (CSS-Scope wie die Lock-Parameter in Schritt 26),
     - die Bühne ist angedockt (die Seite steht innerhalb der Fahrtstrecke),
     - die Galerie meldet `locked`,
     - der Versatz zur Rahmenmitte ist größer als eine Mindestschwelle (Token, z. B.
       1 px).
   - Bei `between` passiert nichts.
2. **Nachscrollen:** Es ist eine eigene, kurze Scroll-Animation per rAF. Natives
   `behavior: "smooth"` ist nicht steuerbar und deshalb ungeeignet.
   - Ziel: das Foto exakt mittig. Die Scroll-Distanz ergibt sich aus der Geometrie der
     Fahrt (Verhältnis Scroll-Strecke zu Verschiebung). Ein Verhältnis 1:1 wird nicht
     angenommen, weil `--gallery-ride-step` vom Verschieben abweichen darf.
   - Kurve `--ease-out`: Sie setzt mit Schwung ein und schließt so an das eigene Scrollen
     an, dann bremst sie weich ab. Für die Auswertung in JS liest das Skript die Kurve aus
     dem Token (Cubic-Bezier) oder bildet sie gleichwertig nach.
   - Dauer aus einem Token (`--duration-gallery-settle`, Richtwert 300–400 ms). Sie
     darf mit der Distanz wachsen, bleibt aber gedeckelt.
3. **Der Nutzer hat immer Vorrang:**
   - Jede Eingabe bricht das Nachscrollen **sofort** ab, ohne Rücksprung: `wheel`,
     `touchstart`, `pointerdown`, `keydown`.
   - Während ein Zeiger gedrückt ist (z. B. Scrollbar-Ziehen), wird nicht nachgescrollt,
     erst nach dem Loslassen und erneutem Stillstand.
   - Das eigene Nachscrollen löst selbst kein weiteres Nachscrollen aus.
4. **Nicht auslösen:**
   - nach Sprüngen der Navigation bzw. Anker, wenn die Seite dabei außerhalb der
     Fahrtstrecke landet,
   - in der Wisch-Reihe (≤ 40rem, ohne `animation-timeline`, IO-Pfad),
   - bei `prefers-reduced-motion: reduce`,
   - ohne JS (dann einfach kein Nachscrollen).
5. **Tokens** in `tokens.css`: Dauer, Ruhezeit-Rückfall, Mindestschwelle, ggf. Deckel
   der Dauer.
6. **Nur vorwärts nachziehen** (Nutzerentscheidung 2026-11-02, nach 1. Prüfrunde).
   - Anlass: Mit „nach jedem Stillstand mittig“ und dem breiten Fenster wirkte das
     Nachscrollen wie ein Magnet. Langsames Mausrad (ab ca. 250 ms je Rastung) oder
     einzelne Pfeiltasten wurden jedes Mal zurückgezogen, die Fahrt hing bei Foto 1 fest.
   - Nachgescrollt wird **nur in Richtung der letzten eigenen Scrollbewegung**. Ein Foto,
     das noch auf die Mitte zuläuft, wird mittig gezogen. Ein Foto, das die Mitte schon
     passiert hat, bleibt liegen: kein Nachscrollen, kleiner Versatz bleibt, der Rahmen
     schließt wie in Schritt 26.
   - Der Nutzer wird **nie gegen seine Scrollrichtung** bewegt.
   - **Nach Tastatur-Scrollen** (Pfeile, Bild auf/ab, Leertaste, Pos1/Ende) wird gar
     nicht nachgescrollt (emil-design-eng: keine Animation auf Tastaturaktionen). Das
     gilt bis zur nächsten Nicht-Tastatur-Scrollbewegung.
   - Das Gate „nach jedem Stillstand mit `locked` mittig“ gilt damit nur, wenn das Foto
     noch vor der Mitte liegt (in Scrollrichtung gesehen).
   - Zusätzlich muss gelten: Langsames Mausrad (150–400 ms je Rastung) und einzelne
     Pfeiltasten kommen stetig voran (Netto-Fortschritt > 0, nie rückwärts).

**Grenzen:**
- Kein CSS-Scroll-Snapping auf `html` (zu breite Wirkung auf die ganze Seite).
- Rahmen, Zustände, Messwert-Zeile, Fahrt-Geometrie und Wisch-Reihe bleiben unverändert.
- Nav und Fortschrittslinie nicht umbauen. Keine Texte ändern.
- Keine Layout-Eigenschaften animieren, CLS = 0.

**Gate:**
- Build, `astro check`, `npx prettier --check src`, `impeccable detect` wie in Schritt 26.
- 768/1024/1440 px, hell und dunkel, Chromium, Mausrad (100-px-Schritte) und weiches
  Scrollen: Nach jedem Stillstand mit `locked` steht das Foto innerhalb von Dauer +
  Ruhezeit mittig im Rahmen (Abweichung ≤ 1 px). Bei `between` bewegt sich nichts.
- Abbruch: Mausrad, Taste und Klick während des Nachscrollens stoppen es im selben Frame.
  Es gibt keinen Rücksprung und kein erneutes Nachscrollen, bis wieder Stillstand ist.
- Sprung über die Navigation zu „Werkschau“ und „Lebenslauf“ landet unverändert. Am
  Anfang und Ende der Fahrt wird nicht über die Strecke hinaus gescrollt.
- Rückfälle (≤ 640 px, reduzierte Bewegung, ohne `animation-timeline`, ohne JS): kein
  Nachscrollen, Verhalten wie Schritt 25/26.
- CLS 0, Konsole leer, nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-02, 2. Prüfrunde), Commit siehe Git-Log ("Step 27")

## 28 — Reise-Galerie: Wisch-Reihe lebendig (Fotos atmen, Rahmen sucht)

**Zweck:** Nutzerentscheidung (2026-11-02), erarbeitet im Dialog mit `impeccable`
(adapt/animate) und `emil-design-eng`. Die Wisch-Reihe am Handy „fühlt sich tot an“: Sie
ist funktional, aber es fehlt der Kamera-Moment, den die Desktop-Fahrt hat. Wischen soll
sich wie Schwenken mit einer Kamera anfühlen. Es bleibt **ruhiger als die Videos**.
Betrifft die Wisch-Reihe überall (≤ 40rem sowie die Desktop-Rückfälle ohne
`animation-timeline`, mit Einschränkung in Punkt 3). Die Desktop-Fahrt (Schritte 26/27)
bleibt unverändert.

**Umfang:**
1. **Fotos atmen mit** (stufenlos, am Finger gekoppelt):
   - Jedes Foto bekommt eine Scroll-Animation entlang der Wischachse
     (`animation-timeline: view(inline)` bzw. eine benannte `view-timeline` mit
     `inline`-Achse relativ zur Reihe).
   - Zur Mitte hin: volle Deckkraft und volle Größe. Zum Rand hin:
     `--gallery-dim-opacity` und eine leichte Verkleinerung (neues Token, Richtwert 0.94).
   - Linear, nur `transform`/`opacity`, CSS-only, nur unter `no-preference` und
     `@supports`.
   - Wo das greift, **ersetzt** es in der Wisch-Reihe das binäre Abdunkeln aus Schritt 25
     (`locked`/`between`). Es wird nicht doppelt gedimmt.
   - Ohne Unterstützung bleibt das binäre Abdunkeln aus Schritt 25.
2. **Rahmen sucht und rastet ein:**
   - **Solange die Reihe scrollt** (Zustand aus `gallery.ts`, z. B.
     `data-gallery-motion="moving"`), öffnen sich die vier Eckwinkel ein Stück nach außen
     (neues Distanz-Token). Das läuft über die vorhandene Eck-Mechanik `--vf-x`/`--vf-y` je
     `.viewfinder__corner`, mit `--duration-fast` und `--ease-out`.
   - **Beim Einrasten** (`locked` nach Ruhe) ziehen sie mit einem kurzen Überschwingen nach
     innen zusammen und schließen zum Rahmen. Bewegungssprache wie die Hunt/Lock-Sequenz im
     Hero, aber kurz: gesamt etwa 250 ms (Token).
   - Unterbrechbar: Wird währenddessen weitergewischt, kehrt die Bewegung ohne Sprung um.
     Transitions oder WAAPI, keine neu startenden Keyframes.
   - Die Erkennung von „scrollt/ruht“ in `gallery.ts` folgt dem bestehenden Muster: erst
     lesen, dann schreiben, Ruhe über `scrollend` plus Rückfall.
3. **Foto breiter am Handy:** `--gallery-photo-share` im Mobil-Block etwa 84 cqi statt
   76 cqi. Die Nachbarn bleiben als schmale Streifen sichtbar. Abstand zwischen den Fotos
   weiterhin ≥ 2 × `--viewfinder-offset`, damit Eckwinkel, auch geöffnet, nie in ein
   Nachbarfoto ragen. `--gallery-photo-height-max` prüfen.
4. **Tokens** für Skalierung, Öffnungsdistanz der Ecken, Überschwinger und Dauer in
   `tokens.css`.

**Grenzen:**
- Desktop-Fahrt, Nachscrollen (27), Messwert-Zeile (wechselt weiter sofort), Daten und
  Texte unverändert. Nav und Fortschrittslinie nicht umbauen.
- Kein Rot, kein Glas, kein `blur` auf Fotos, keine Hover-Effekte.
- Nur `transform`/`opacity`, CLS = 0.
- `prefers-reduced-motion: reduce`: kein Atmen, kein Suchen, statischer Zustand wie
  Schritt 25.

**Gate:**
- Build, `astro check`, `npx prettier --check src`, `impeccable detect` wie üblich.
- 320/360/390/430 px, hell und dunkel, Chromium mit Touch-Emulation bzw. per
  Scroll-Skript:
  - Atmen: Beim halben Wischweg sind beide Fotos sichtbar zwischen dim und voll, die
    Skalierung liegt zwischen Token und 1. Eingerastet: aktuelles Foto opacity 1,
    scale 1, Rahmen deckungsgleich (±1 px).
  - Suchen: Während des Scrollens sind die Ecken geöffnet. Nach dem Einrasten sind sie
    geschlossen, das Überschwingen ist messbar und bleibt in Token-Grenzen. Bei
    Unterbrechung gibt es keinen Sprung.
  - Eckwinkel ragen nie in ein Nachbarfoto. Kein horizontaler Seiten-Scroll. Die untere
    Nav ist unverändert.
- Reduzierte Bewegung: weder Atmen noch Suchen. Ohne `animation-timeline`: binäres
  Abdunkeln wie Schritt 25, Suchen funktioniert. Ohne JS: Reihe wischbar, alle Fotos
  voll.
- Desktop-Fahrt bei 1024/1440: unverändert (Stichprobe: Zustände, Nachscrollen).
- Kontrast der Messwert-Zeile AA, CLS 0, Konsole leer, nur eigene Domain. Screenshots
  360 px hell und dunkel: eingerastet, halber Wischweg, während des Suchens.

**Status:** fertig — Abnahme bestanden (2026-11-02, 1. Prüfrunde), Commit siehe Git-Log ("Step 28")

## 29 — Reise-Galerie: Feinschliff nach Abnahme 28

**Zweck:** Nutzerentscheidungen (2026-11-02) zu den zwei Hinweisen aus der Abnahme von
Schritt 28.

**Umfang:**
1. **Kein Suchen nach Tastatur-Scrollen:** Scrollt die Wisch-Reihe durch Tastatur
   (Pfeile, Bild auf/ab, Leertaste, Pos1/Ende), wird `data-gallery-motion="moving"`
   nicht gesetzt. Die Ecken öffnen sich nicht und es gibt kein Überschwingen. Der
   Rahmen-Zustand wechselt ohne die Such-Bewegung.
   - Grund: emil-design-eng, „keine Animation auf Tastaturaktionen“. Das ist konsistent
     mit Schritt 27, Umfang 6.
   - Die Erkennung „Tastatur oder andere Eingabe“ folgt dem Muster aus Schritt 27
     (`lastInput`). Das Atmen (scroll-gekoppelt, CSS) bleibt, denn es ist keine
     ausgelöste Animation, sondern hängt an der Position.
2. **Luft für die Messwert-Zeile:** Die Zeile `ORT · n/N` rückt um einen Rasterschritt
   (`--space-1`, 4 px) vom Foto ab. So berührt die geöffnete untere linke Ecke sie nie.
   - Das gilt für alle Modi über das bestehende Abstands-Token.
   - Wird die Bühnenhöhe der Fahrt aus diesem Abstand berechnet
     (`--gallery-ride-stage-height`), muss sie konsistent mitziehen.

**Grenzen:** Sonst nichts ändern (Fahrt, Nachscrollen, Atmen, Daten, Texte, Nav).

**Gate:**
- Build, `astro check`, `npx prettier --check src`, `impeccable detect`.
- 320/360/390/430 px:
  - ArrowRight/ArrowLeft auf der fokussierten Reihe: Ecken bleiben ohne Transform (kein
    Öffnen, kein Überschwingen), das Einrasten stimmt, `n/N` stimmt.
  - Wischen per Touch-Emulation bzw. Scroll: Suchen funktioniert unverändert.
  - Geöffnete Ecke zur Messwert-Zeile: Abstand ≥ 4 px.
- Desktop-Fahrt 1024/1440: Bühne angedockt, Foto 1 und Foto N mittig an Anfang und Ende,
  Nachscrollen unverändert, Messwert-Zeile vollständig im Viewport (auch 1024×600).
- CLS 0, Konsole leer, nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-02, 1. Prüfrunde), Commit siehe Git-Log ("Step 29")

## 30 — Reise-Galerie neu: Slider zurückbauen, Filmstreifen am Reisevlog (statisch)

**Zweck:** Nutzerentscheidung (2026-11-03): Der Slider aus den Schritten 25–29 nimmt zu
viel Platz ein. Die Fotos werden zu einem Filmstreifen direkt am Reisevlog. Konzept
(verbindlich, bei Unklarheit dort nachlesen):
`docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md`. Dieser Schritt
entfernt den Slider vollständig und baut den Streifen **ohne JavaScript und ohne
Bewegung**. Die Großansicht folgt in 31, die Bewegung in 32.

**Umfang:**
1. **Rückbau Slider:**
   - `src/components/TravelGallery.astro` löschen.
   - `src/scripts/gallery.ts` löschen, Import und Kommentar in `src/pages/index.astro`
     entfernen.
   - In `src/styles/motion.css` alle Blöcke für `[data-gallery]`, `motion-gallery-ride`
     und `motion-gallery-breathe` sowie die Galerie-Zeilen im Kopfkommentar entfernen.
   - In `src/styles/tokens.css` alle `--gallery-*`-, `--duration-gallery-*`- und
     `--ease-gallery-*`-Tokens entfernen, die danach niemand mehr liest (mit `grep`
     prüfen).
   - `Viewfinder.astro`: Modus `frame` bleibt (Schritt 31 nutzt ihn); den Kommentar,
     der auf die Galerie verweist, aktualisieren. `.visually-hidden` in `base.css` nur
     entfernen, wenn kein Nutzer übrig ist.
2. **Daten** `src/data/gallery.ts`: `heading` und alles zum Verweis „Die Reise als
   Video“ entfallen. `relatedProjectId` bleibt und bestimmt nur noch den Platz.
   Kopfkommentar auf das neue Konzept umstellen. Die 7 Platzhalter bleiben.
3. **Komponente** `src/components/FilmStrip.astro` (neu):
   - Wurzel: `<div class="film" role="group" aria-label="Fotos von der Reise">`, **kein**
     `<article>` (siehe Punkt 4).
   - Ein einziges `<ol>` für alle Bilder (die Teilstreifen entstehen per CSS, siehe
     unten; Korrektur 2026-11-03: „ein `<ol>` je Teilstreifen“ widersprach „ein DOM
     für alle Breiten“, weil Desktop und Tablet verschieden schneiden), je Bild ein
     `<li>`. Jedes Bild ist ein
     `<a class="film__frame">` mit `href` auf die **große Fassung** (`getImage` aus
     `astro:assets`, Zielbreite als dokumentierte Konstante in der Komponente, z. B.
     1920 px). Darin ein `<Image>`: 3:2, `object-fit: cover`, `object-position` aus
     `focus`, ab dem zweiten Bild `loading="lazy"`, `sizes` passend zur Aufteilung.
   - Zugänglicher Name des Links: „Bild n von N vergrößern“, plus „: Ort“, wenn der Ort
     kein `TODO(content)` ist. `alt` aus den Daten.
   - Bildnummer im Filmrand (`01`, `02`, …), `aria-hidden`, in `--font-size-label`, Farbe
     `--color-film-print`. Kein Unicode-Pfeil.
   - Aufteilung im Build berechnet: ab 64 rem höchstens 5, von 40 bis 64 rem höchstens 3
     Bilder pro Streifen, gleichmäßig (`Streifen = ceil(N / max)`, `pro Streifen =
     ceil(N / Streifen)`). **Ein** DOM für alle Breiten: Die Bilder liegen in einem
     Grid, die Teilstreifen entstehen per CSS (z. B. Spaltenzahl als Custom Property je
     Breakpoint und Film-Hintergrund pro Grid-Zeile). Kein doppeltes Markup.
   - Unter 40 rem: ein einziger senkrechter Streifen, ein Bild pro Reihe in voller
     Breite, Perforation links und rechts, Bildnummer im Steg darunter.
   - Perforation: quadratische Löcher in `--color-bg`, Radius 0. Gradient oder SVG ist
     Umsetzungswahl.
   - Kürzerer letzter Streifen: gleiche Bildgröße, der Rest ist leerer Film.
   - Anschnitt rechts (ab 40 rem): Der Film läuft um `--space-gutter` über die
     Inhaltsbreite hinaus bis an die Kante des Seitencontainers (`--measure-page`),
     nicht bis an den Viewport. Bildgröße aus der Inhaltsbreite der 12 Spalten.
   - Messwert-Zeile unter dem Film, `aria-hidden="true"`: links `NN Bilder` (Anzahl aus
     den Daten, zweistellig, als Messwert in Martian Mono), rechts „Bild antippen zum
     Vergrößern“ in Hanken Grotesk 400 (`--font-size-small`). Der Ort beim Überfahren
     folgt in 31. (Korrektur 2026-11-04 nach Abnahme: „· dieselbe Reise“ entfällt und
     der Hinweis steht nicht in Mono, weil CLAUDE.md Mono ausschließlich für Messwerte
     erlaubt; CLAUDE.md hat Vorrang.)
   - Fokus ohne Bewegung: bestehender Fokusring plus Eckwinkel (`Viewfinder`,
     Standardmodus) am Bild. Das Lichtpult-Dimmen folgt in 32. Bildnummern halten
     Abstand zu Fokusring und Eckwinkel (`--film-mark-clear`), auch zum nächsten Bild
     im senkrechten Streifen.
4. **Platz in `Werkschau.astro`:**
   - Der Streifen steht direkt **nach** dem `<article>`, dessen `id` gleich
     `gallery.relatedProjectId` ist. Ohne Treffer (heute der Fall) steht er nach dem
     letzten Werk in `.works__list`.
   - Er ist ein eigenes Grid-Element über alle 12 Spalten (`grid-column: 1 / -1`). Die
     Links/Rechts-Versatzregeln der Werke auf `.work:nth-of-type(odd|even)` umstellen
     (der Streifen ist kein `<article>` und zählt nicht mit), Mobil-Reset entsprechend.
   - Abstand Vlog → Streifen klein, Streifen → nächstes Werk `--space-entry`. Nur über
     Tokens.
5. **Tokens** in `tokens.css`, hell und dunkel, mit `@supports`-Rückfall:
   `--color-film`, `--color-film-edge`, `--color-film-print`, dazu Steg, Lochgröße,
   Lochabstand, Randbreite, Abstand Vlog → Streifen. Hell: Film = Tinte, Kante
   transparent. Dunkel: Film eine Stufe über `--dark-bg`, Kante als Haarlinie.
6. **Doku:**
   - `CLAUDE.md`, Platzhalter-Register: „Überschrift der Galerie“ streichen,
     „Reise-Galerie“-Zeilen auf „Filmstreifen am Reisevlog“ umformulieren,
     „Vlog-Zuordnung“ steuert nur noch den Platz, keinen Link mehr.
   - `PRODUCT.md` „Evidence on Hand“ und `.impeccable/surfaces/src-pages-index-astro.md`
     (STORY) wie in der Spezifikation, Abschnitt „Folgen für Dokumente“.
   - Alte Spezifikation `2026-11-01-reise-galerie-design.md`: Kopfvermerk „ersetzt durch
     2026-11-03-reise-galerie-filmstreifen-design.md“.

**Grenzen:**
- Kein JavaScript für die Galerie, keine Animation, kein Dialog (31/32).
- Kein Rot außer dem bestehenden Fokusring, kein Glas, kein Filmkorn, keine Drehung.
- `sections.ts`, Navigation und `VideoEmbed.astro` unverändert.
- Vor jeder UI-Änderung `.agents/skills/impeccable/reference/craft-floor.md` lesen.
- Der Diff ist durch den Rückbau groß; neu geschriebene Zeilen bleiben möglichst unter
  ~300.

**Gate:**
- `npm run build` ohne Warnungen, `npx astro check`, `npx prettier --check src`,
  `.agents/skills/impeccable/scripts/impeccable detect --json` auf die geänderten
  UI-Dateien.
- `grep -rn "gallery-\|TravelGallery\|data-gallery" src` zeigt keine toten Tokens oder
  Selektoren mehr.
- 320/360/390/430/768/1024/1440/1920 px, hell und dunkel:
  - Kein horizontaler Seiten-Scroll, der Anschnitt endet an der Containerkante.
  - Aufteilung bei 6/7/10 Fotos (Testwerte, danach zurücknehmen und mit `git diff`
    prüfen): ab 64 rem 3+3 / 4+3 / 5+5, dazwischen nach der 3er-Regel, unter 40 rem ein
    senkrechter Streifen. Alle Bilder gleich groß.
  - Die Werke behalten ihren Links/Rechts-Versatz, auch wenn der Streifen zwischen
    ihnen steht (Test-`id` am mittleren Projekt plus `relatedProjectId`, danach
    zurücknehmen).
- Ohne JS: Ein Klick auf ein Bild öffnet die große Bilddatei der eigenen Domain.
- Tastatur: Tab erreicht jedes Bild in Reihenfolge, der Fokusring ist sichtbar.
- Kontrast AA für Bildnummer auf Film und Messwert-Zeile in beiden Themes. Touch-Ziele
  ≥ 44 px. Konsole leer, nur eigene Domain, CLS 0.
- `dist/`: `TODO(content)` nur an registrierten Stellen, kein Ort-Platzhalter im
  zugänglichen Namen.

**Status:** fertig — Abnahme bestanden (2026-11-03, 1. Prüfrunde), Commit siehe Git-Log ("Step 30"); vertiefte Nachprüfung 2026-11-04: 1. Runde nicht bestanden (Fokus-Eckwinkel berührten Bildnummern, Mono-Hinweistext, `sizes` an 640 px), nach Behebung 2. Runde bestanden, Commit siehe Git-Log ("Step 30 follow-up")

## 31 — Reise-Galerie: Großansicht „Monitor“

**Zweck:** Ein Klick auf ein Bild im Filmstreifen öffnet eine Großansicht. Konzept:
`docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md`, Abschnitt
„Großansicht“. Dieser Schritt baut Funktion und Zustände **ohne Übergänge**; die
Bewegung folgt in 32.

**Umfang:**
1. **Komponente** `src/components/PhotoMonitor.astro`, einmal in `FilmStrip.astro`
   gerendert: natives `<dialog class="monitor" aria-label="Foto in groß">`.
   - Kopfzeile: links Aufnahmepunkt plus `nn / NN` als Messwert, rechts Knopf
     „Schließen“ mit SVG-Kreuz (≥ 44 × 44 px).
   - Mitte: das große Bild mit `Viewfinder frame` (geschlossener Rahmen), so groß wie
     möglich bei 3:2. Linke und rechte Bildhälfte sind Klickflächen für zurück/weiter
     (`aria-hidden`, nicht fokussierbar; Tastatur nutzt Pfeiltasten und Mini-Leiste).
   - Fuß: Ort (weggelassen bei `TODO(content)`) in Hanken Grotesk 400, nicht in Mono
     (Korrektur 2026-11-04: CLAUDE.md erlaubt Martian Mono ausschließlich für Messwerte,
     ein Ortsname ist keiner; CLAUDE.md hat Vorrang), darunter ein Mini-Film mit
     allen Bildern als Knöpfe („Bild n“). Das aktuelle hat `aria-current="true"`, ist
     voll und gerahmt, die anderen sind gedimmt. Am Handy läuft die Leiste bei Bedarf
     seitlich innerhalb des Dialogs.
   - Die großen Fassungen kommen aus den `href` der Streifen-Links, die Mini-Leiste nutzt
     die kleinen Bilder. Kein zweites Bildset erzeugen.
2. **Skript** `src/scripts/film.ts` (neu), aus `index.astro` geladen wie `motion.ts`:
   - Funktionen `open(index: number): void`, `close(): void`, `show(index: number): void`.
   - Fängt Klicks auf `.film__frame` ab (`preventDefault`) und öffnet per `showModal()`.
   - Weiter/zurück über Klickflächen, Mini-Leiste, `ArrowLeft`/`ArrowRight` und Wischen
     per Pointer Events. Das Wischen löst aus, wenn die Strecke **oder** die
     Geschwindigkeit eine Schwelle überschreitet (Tokens, per `getComputedStyle`
     gelesen). An den Enden wird umgebrochen.
   - Schließen per Esc (`cancel`-Ereignis), „Schließen“ und Browser-Zurück. Öffnen legt
     per `history.pushState` einen Eintrag an; Schließen per Knopf oder Esc ruft
     `history.back()`; `popstate` schließt ohne weiteren History-Schritt.
   - Fokus beim Öffnen auf „Schließen“, beim Schließen auf den Streifen-Link des zuletzt
     gezeigten Bildes.
   - Lädt das große Bild beim Anzeigen und danach die beiden Nachbarn vor.
   - Die Seite scrollt nicht, solange der Dialog offen ist, ohne Layout-Sprung
     (Scrollbar-Platz halten, z. B. `scrollbar-gutter: stable`).
   - Messwert-Zeile unter dem Streifen: bei Hover oder Fokus eines Bildes `nn · Ort`
     (nur `nn`, wenn der Ort `TODO(content)` ist), sonst wieder die Anzahl. Ohne
     Animation. Nur `nn` steht in Mono, „· Ort“ in Hanken Grotesk 400 (Korrektur
     2026-11-04, wie oben: CLAUDE.md hat Vorrang).
3. **Tokens:** Wischschwelle (Strecke), Geschwindigkeitsschwelle, Dimm-Deckkraft der
   Mini-Leiste, Mini-Bildbreite, Innenabstände des Monitors.

**Grenzen:**
- Keine Übergänge, keine View Transitions (Schritt 32). Ohne JS bleibt das Verhalten aus
  Schritt 30.
- Kein Zoomen oder Schwenken im großen Bild, kein Autoplay.

**Gate:**
- Build, `astro check`, `npx prettier --check src`, `impeccable detect`.
- 360 und 1440 px, hell und dunkel:
  - Öffnen per Klick und per Enter auf dem fokussierten Bild; `nn / NN` und Ort stimmen
    für das erste, ein mittleres und das letzte Bild.
  - Pfeiltasten, Klickflächen, Mini-Leiste und Wischen (Touch-Emulation, langsam-lang
    und schnell-kurz) wechseln korrekt, Umbruch an den Enden in beide Richtungen.
  - Esc, „Schließen“ und Browser-Zurück schließen. Danach liegt der Fokus auf dem
    richtigen Bild im Streifen. Ein weiteres Browser-Zurück verlässt nicht versehentlich
    die Seite und öffnet den Monitor nicht erneut.
  - Die Seite scrollt hinter dem offenen Dialog nicht, kein Layout-Sprung beim Öffnen
    oder Schließen (CLS 0). Tab bleibt im Dialog.
- Netzwerk: vor dem ersten Klick keine Anfrage nach einer großen Fassung, danach nur
  eigene Domain.
- Kontrast AA im Monitor, Touch-Ziele ≥ 44 px, Konsole leer.

**Status:** fertig — Abnahme bestanden (2026-11-04, 1. Prüfrunde), Commit siehe Git-Log ("Step 31")

## 32 — Reise-Galerie: Bewegung für Filmstreifen und Monitor

**Zweck:** Die Bewegung aus der Spezifikation (Abschnitt „Bewegung“, Tabelle) auf
Streifen und Monitor bringen. Grundlage: `impeccable/reference/animate.md` und
`emil-design-eng`.

**Umfang:**
1. **Einlauf (ab 40 rem):** Jeder Teilstreifen wird einmal von rechts „transportiert“
   (`translateX` von einem kleinen Versatz auf 0, dazu Deckkraft),
   `animation-timeline: view()`, Bereich über Tokens. Unter 40 rem **keine**
   Einlauf-Animation. Ohne Unterstützung steht der Streifen still.
2. **Lichtpult** (nur `hover: hover` und `pointer: fine`): Die anderen Bilder gehen auf
   Dimm-Deckkraft, am Bild erscheinen die Eckwinkel (`opacity`, leichtes `scale`),
   `--duration-fast`.
3. **Drücken:** `scale(0.97)` auf `:active`, `--duration-fast`, `--ease-out`.
4. **Monitor öffnen/schließen:** View Transition mit gemeinsamem Element (Bild im
   Streifen ↔ großes Bild). Öffnen etwa 300 ms mit `--ease-out`, Schließen etwa
   200 ms. Ohne `document.startViewTransition`: Deckkraft-Blende des Dialogs
   (`@starting-style`), Schließen schneller als Öffnen.
5. **Bildwechsel:** per Klick oder Mini-Leiste eine kurze Überblendung mit leichtem
   Weichzeichnen (`filter: blur`, unter 200 ms); per Pfeiltaste **sofort**. Beim Wischen
   folgt das Bild dem Finger (`transform` direkt am Element, nicht über eine geerbte
   Custom Property) und schnappt sonst mit `--ease-out` zurück.
6. Neue Tokens nur, wo keine bestehende Dauer oder Kurve passt.
7. Ergänzung 2026-11-05 (Hinweis 1 aus der Abnahme von Schritt 31): Die Messwert-Zeile
   unter dem Streifen bleibt immer einzeilig — Nummer/Anzahl und Hinweis teilen sich
   denselben Platz, solange ein Ort angezeigt wird, tritt der Hinweis zurück (unsichtbar,
   Zeile bleibt), und ein Ort, der breiter ist als die Zeile, endet mit Auslassungspunkten;
   so ändert Hover oder Fokus nie die Höhe und nichts darunter verschiebt sich.

**Grenzen:**
- `prefers-reduced-motion: reduce` schaltet alle Punkte oben ab. Dimmen, Rahmen und
  Zähler wechseln dann ohne Übergang.
- Nur `transform`, `opacity`, `filter`. Unterbrechbare Zustände (Hover, Dimmen) über
  Transitions, nicht Keyframes.
- Kein Stagger innerhalb eines Streifens, kein Bounce.

**Gate:**
- Build, `astro check`, `npx prettier --check src`, `impeccable detect`.
- Bewegung in Zeitlupe (DevTools Animations, 10–25 %): kein Sprung am Ende des
  Einlaufs. Die View Transition landet deckungsgleich in Streifen und Monitor, auch nach
  einem Bildwechsel im Monitor (Schließen fliegt zum *aktuellen* Bild).
- Schnell hintereinander öffnen/schließen und schnell blättern: kein hängender Zustand,
  kein doppelter Dialog.
- Reduzierte Bewegung (emuliert): keine Transition, keine Animation, keine View
  Transition; alles bleibt bedienbar.
- Touch-Emulation: keine Hover-Dimmung nach dem Tippen.
- CLS 0, Konsole leer, nur eigene Domain. Zum Schluss den Diff am Maßstab von
  `review-animations` (emilkowalski) prüfen: Urteil „Approve“.

**Status:** fertig — Abnahme bestanden (2026-11-05, 2. Prüfrunde), Commit siehe Git-Log ("Step 32")

## 33 — Bewegung nachschärfen (Filmtransport, Monitor-Flug, Leuchttisch, Scroll-Tempo, Poster-Eckwinkel)

**Zweck:** Nutzer-Feedback 2026-11-14: Die Bewegungen sind in der Idee richtig, wirken
aber noch nicht ausgearbeitet. Audit nach `improve-animations` (emilkowalski) gegen
Stand `d872432`; Umsetzung mit `animate`. Keine neuen Effekte darüber hinaus.

**Umfang:**
1. **Filmtransport im Monitor:** Schritt zum Nachbarbild per Klick auf eine Hälfte, per
   Wisch oder per Mini-Film-Klick auf den direkten Nachbarn (auch über das Ende hinweg):
   das gezeigte Bild läuft zur einen Seite hinaus, das nächste von der anderen herein,
   nebeneinander wie Bilder auf einem Film (`translateX` um eine Fensterbreite,
   `--duration-monitor-step`, `--ease-out`). Nach einem Wisch ab der Stelle, an der der
   Finger das Bild ließ, und mindestens mit Fingertempo (nicht kürzer als
   `--duration-monitor-step-min`). Sprünge im Mini-Film über mehr als ein Bild: weiter
   Überblendung mit leichtem Weichzeichnen. Pfeiltasten/Tastendruck: sofort.
2. **Monitor öffnen/schließen:** Flug des Fotos auf der Drawer-Kurve `--ease-morph`
   (`cubic-bezier(0.32, 0.72, 0, 1)`), 400 ms auf / 300 ms zu. Kopf- und Fußleiste des
   Monitors kommen beim Öffnen als eigene Snapshots kurz nach dem Foto
   (`--motion-monitor-chrome-delay`, `--duration-state`, Deckkraft + kleiner Anstieg) und
   gehen beim Schließen sofort und schnell (`--duration-fast`).
3. **Leuchttisch ohne Flackern:** Auf dem Steg zwischen zwei Bildern hält der Streifen
   `--film-dim-hold`, bevor er aufhellt; Abdunkeln, das gehoverte Bild und das Verlassen
   des Streifens reagieren sofort. Gilt auch mit reduzierter Bewegung (Verzögerung, keine
   Bewegung).
4. **Gleiches Scroll-Tempo:** `--motion-range-in-end: entry calc(0% + 20vh)` statt
   `entry 100%` — Reveals und die Verriegelung der Eckwinkel hängen nicht mehr von der
   Elementhöhe ab.
5. **Video-Poster nur mit Eckwinkeln** (Nutzerentscheidung): kein geschlossener Rahmen
   mehr am Poster; der aktive Zustand ist dort die Verriegelung der Eckwinkel. Der Monitor
   behält seinen Rahmen.

**Grenzen:** wie Schritt 32 — nur `transform`/`opacity`/`filter`, jeder Wert ein Token,
`prefers-reduced-motion: reduce` schaltet alle Bewegung ab, Tastaturaktionen sofort.

**Gate:**
- Build ohne Warnungen, `astro check`, `npx prettier --check src`.
- Browser (Playwright/DevTools): Poster ohne `.viewfinder__frame`; View Transition mit
  `--ease-morph` 400/300 ms, Kopf/Fuß verzögert; Klick rechts/links transportiert in die
  richtige Richtung; Mini-Film-Sprung >1 überblendet; Pfeiltaste ohne Animation; Steg
  zwischen zwei Bildern ohne Aufhellen; reduzierte Bewegung ohne jede Animation.
- Konsole leer, nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 33")

## 34 — Monitor: sichtbare Knöpfe „Vorheriges/Nächstes Bild“

**Zweck:** Nutzer-Feedback 2026-11-14: In der Großansicht fehlen sichtbare Knöpfe zum
Durchklicken (die Bildhälften sind unsichtbar und für Tastatur/Screenreader verborgen).
Platzierung nach Nutzerentscheidung: seitlich am Foto.

**Umfang:**
1. Zwei `<button>` links und rechts neben dem Foto, vertikal mittig, Pfeil-Icon
   (gezeichnet wie das Schließen-Kreuz), `aria-label` „Vorheriges Bild“ / „Nächstes Bild“,
   Bedienvokabular `.control-marks`, Touch-Ziel mindestens `--touch-target-min`.
2. Unter 40 rem (kein Platz neben dem Foto): beide Knöpfe direkt unter dem Foto, an seinen
   beiden Enden; Foto und Knöpfe als Gruppe vertikal mittig.
3. Per Zeiger: Filmtransport in Knopfrichtung (wie die Bildhälften, Schritt 33); per
   Tastatur (Enter/Leertaste) sofort. Wrap-around an beiden Enden.
4. Tab-Reihenfolge im Dialog: Schließen → Vorheriges → Nächstes → Mini-Film; die
   Tab-Schleife schließt die Knöpfe ein.
5. Beim Öffnen per View Transition kommen die Knöpfe mit Kopf/Fuß nach dem Foto
   (`monitor-prev`/`monitor-next`), beim Schließen gehen sie sofort.

**Grenzen:** Bildhälften, Pfeiltasten, Wischen bleiben. Keine neuen Farben; nur Tokens;
reduzierte Bewegung ohne jede Animation.

**Gate:** Build ohne Warnungen, `astro check`, `npx prettier --check src`; Browser bei
1440/1024/360 px, hell/dunkel: Knöpfe sichtbar, ≥ 44×44 px, kein horizontaler Scroll,
Klick und Enter schalten richtig (inkl. Wrap), Tab-Reihenfolge wie oben, Konsole leer, nur
eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 34")

## 35 — Reisefotos in „Über mich“, ohne Reisevlog

**Zweck:** Nutzerentscheidung 2026-11-14: Basti zeigt keinen Reisevlog. Die Reisefotos
(Filmstreifen + Monitor, Schritte 30–34) sollen nur belegen, dass er wirklich dort war,
und gehören deshalb zur Person, nicht zur Werkschau. Die Werkschau zeigt nur noch die
drei YouTube-Videos (keins davon ist ein Reisevlog).

**Umfang:**
1. `src/sections/Werkschau.astro`: Filmstreifen samt Platzierungslogik
   (`gallery.relatedProjectId`, „nach dem Vlog, sonst nach dem letzten Werk“) entfernen;
   Kommentare ohne Vlog-/Filmstreifen-Bezug.
2. `src/sections/UeberMich.astro`: `<FilmStrip />` nach der Biografie, als eigenes
   Grid-Element über alle 12 Spalten; mobil (einspaltig) ebenso. **Keine** Überschrift,
   keine eigene Zeile für den Streifen (Nutzerentscheidung) — die bestehende
   Messwert-/Hinweiszeile des Streifens bleibt.
3. `src/components/FilmStrip.astro`: Abstand nach oben nicht mehr über
   `--space-entry` der Werkschau-Liste verrechnen (die Über-mich-Sektion hat keinen
   `row-gap`), sondern eigenes Token. Kommentare auf „Über mich“ umstellen.
4. `src/styles/tokens.css`: `--film-gap-vlog` ersetzen durch ein Token für den Abstand
   Biografie → Filmstreifen (sichtbar zur Biografie gehörend, kleiner als
   `--space-section`, aus `--space-*`). Kommentare ohne Vlog-Bezug.
5. `src/data/gallery.ts`: `relatedProjectId` aus dem Modell entfernen; Kopfkommentar:
   Reisefotos in „Über mich“.
6. `src/data/projects.ts`: Verweise auf den Reisevlog/Filmstreifen in Kommentaren
   entfernen bzw. neutral fassen.
7. `CLAUDE.md`, Platzhalter-Register: Bereich „Filmstreifen am Reisevlog“ wird
   „Reisefotos (Über mich)“; „Fotos derselben Reise wie der Reisevlog“ → „6–10 Reisefotos“;
   Zeile „Vlog-Zuordnung“ streichen; „Betrifft“ → „Über mich, Filmstreifen“.
8. Spec `docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md`: kurze
   Notiz oben — Platz geändert, kein Vlog (Nutzerentscheidung 2026-11-14).

**Grenzen:** Bewegung, Monitor, Tastatur-/Wischlogik, Bildgrößen-Logik unverändert
(außer `sizes`, falls sich die verfügbare Breite dadurch ändert — dann nachziehen). Keine
neuen Farben, nur Tokens, beide Themes. Keine Inhalte erfinden.

**Gate:** Build ohne Warnungen, `npx astro check`, `npx prettier --check src`;
`grep -rni "vlog\|relatedProjectId" src` ohne Treffer; Browser bei 1440/1024/360 px,
hell/dunkel: Filmstreifen unter der Biografie in „Über mich“, Werkschau nur Videos mit
intakter Links/Rechts-Abwechslung, kein horizontaler Scroll, Klick auf ein Foto öffnet
den Monitor (inkl. View Transition), Navigation/`aria-current` stimmt weiter, Konsole leer,
nur eigene Domain; reduzierte Bewegung ohne Animation.

**Status:** fertig — Abnahme bestanden (2026-11-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 35")

## 36 — Reisefotos unter die Videos

**Zweck:** Nutzerentscheidung 2026-11-14 (nach Schritt 35): Die Reisefotos gehören doch
nicht nach „Über mich“, sondern unter die Videos der Werkschau. Weiterhin ohne Vlog-Bezug
und ohne eigene Überschrift.

**Umfang:**
1. `src/sections/UeberMich.astro`: `<FilmStrip />` und den Kommentar dazu wieder entfernen.
2. `src/sections/Werkschau.astro`: `<FilmStrip />` nach dem letzten Werk, als eigenes
   Grid-Element über alle 12 Spalten der Werkschau-Liste (fester Platz am Ende, keine
   Zuordnung zu einem Projekt). Die Links/Rechts-Abwechslung zählt weiter nur
   `<article>`. Kommentare anpassen.
3. `src/components/FilmStrip.astro` und `src/styles/tokens.css`: `--film-gap-bio`
   ersetzen. Der Streifen steht als eigener Block unter den Videos, mit dem normalen
   Abstand zwischen zwei Werken (`--space-entry`, also kein zusätzlicher
   `margin-block-start`), damit er nicht wie ein Anhang des letzten Videos wirkt.
   Kommentare anpassen.
4. `src/data/gallery.ts`, `CLAUDE.md` (Platzhalter-Register „Reisefotos (Über mich)“ →
   „Reisefotos (Werkschau)“, „Betrifft“ → „Werkschau, Filmstreifen“), `PRODUCT.md`,
   `.impeccable/surfaces/src-pages-index-astro.md` (STORY) und die Notiz im Spec
   `docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md` auf den
   neuen Platz umstellen.

**Grenzen:** Wie Schritt 35: Bewegung, Monitor, Tastatur-/Wischlogik unverändert, `sizes`
nur nachziehen, falls sich die Breite ändert. Keine neuen Farben, nur Tokens. Keine
Inhalte erfinden.

**Gate:** Build ohne Warnungen, `npx astro check`, `npx prettier --check src`;
`grep -rni "vlog\|relatedProjectId\|film-gap-bio" src` ohne Treffer; Browser bei
1440/1024/360 px, hell/dunkel: Filmstreifen direkt nach dem dritten Video in der Werkschau,
„Über mich“ ohne Streifen, Werkschau-Abwechslung intakt, kein horizontaler Scroll, Klick
auf ein Foto öffnet den Monitor (inkl. View Transition), `aria-current` stimmt, Konsole
leer, nur eigene Domain; reduzierte Bewegung ohne Animation.

**Status:** fertig — Abnahme bestanden (2026-11-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 36")

## 37 — Filmstreifen: Einlauf von links ab dem zweiten Streifen

**Zweck:** Nutzerwunsch 2026-11-14: Der obere Filmstreifen läuft rechts über den Rand
hinaus; der nächste soll links vom Rand wieder hereinkommen, als liefe ein einziger Film
weiter.

**Umfang:**
1. Ab 40 rem beginnt jeder Streifen nach dem ersten am linken Rand des Seiten-Containers
   (eine `--space-gutter` vor den 12 Spalten, spiegelbildlich zum Auslauf rechts), ohne
   Filmkante; Träger und Perforation laufen durch. Nur der erste Streifen beginnt mit der
   Filmkante.
2. Für beide Schnitte (breit/mittel) berechnet der Build pro Bild, ob es einen Streifen
   nach dem ersten beginnt (`--film-head-wide`/`--film-head-mid`).
3. Bildgrößen und -positionen, Messwert-Zeile und Telefon-Ansicht (unter 40 rem, ein
   senkrechter Streifen) bleiben unverändert.
4. Ergänzung (Nutzerentscheidung 2026-11-14): Der letzte Streifen läuft nicht mehr rechts
   aus, sondern endet mit der Filmkante, einen Steg (`--film-bar`) nach dem Ende der 12
   Spalten — spiegelbildlich zum Anfang des ersten Streifens; ein kürzerer letzter Streifen
   füllt bis dorthin mit leerem Film (`--film-end` am letzten Bild).
5. Perforation an der Endkante: Im letzten Streifen (wenn er nicht zugleich der erste ist)
   zählen die Löcher vom Ende her, sodass das letzte Loch genau `--film-perf-inset` vor der
   Endkante sitzt wie das erste nach der Anfangskante; keine angeschnittenen Löcher an einer
   Kante. Besteht der Film aus einem einzigen Streifen (beide Kanten), sitzen die Löcher
   mittig dazwischen, an beiden Enden gleicher Abstand, nie ein angeschnittenes Loch.

**Grenzen:** Kein horizontaler Scroll; nur Tokens; Einlauf-Animation (Schritt 32) und
Leuchttisch unverändert.

**Gate:** Build ohne Warnungen, `astro check`, `npx prettier --check src`; Browser bei
360/640/641/1023/1024/1440/1920 px: Bildpositionen und Messwert-Zeile wie vorher, kein
horizontaler Scroll, Streifen 2+ reichen links bis an den Container-Rand ohne Filmkante,
der letzte Streifen endet rechts mit Filmkante einen Steg nach den 12 Spalten (auch
kürzerer letzter Streifen bei 641–1023 px), Perforation ohne Versatz; Konsole leer.

**Status:** fertig — Abnahme bestanden (2026-11-14, 2. Prüfrunde), Commit siehe Git-Log ("Step 37")

## 38 — Versandfest I: bekannte Restbefunde und Worst-Case-Inhalte

**Zweck:** Die Seite wird in Bastis Bewerbung verlinkt (Plan „versandfest“, 2026-11-14).
Alle in früheren Abnahmen notierten, noch offenen Hinweise werden geschlossen, und das
Layout muss echte Inhalte jeder realistischen Länge aushalten, bevor sie eingepflegt werden.

**Umfang:**
1. Monitor: Nach einem Doppelklick während der Übergangs-Transition landet der Fokus auf
   „Schließen“, nicht auf `body` (Fokus nach `finished` erneut setzen).
2. Monitor-Verlauf: Nach Schließen per Zurück und dann Vorwärts bzw. Neuladen mit offenem
   Monitor bleibt kein veralteter Verlaufseintrag; ein Zurück verlässt dann nicht dieselbe
   Seite ohne sichtbare Wirkung.
3. Messwert-Zeile bei 360 px: Ortsnamen bis 30 Zeichen werden vollständig angezeigt
   (einzeilig mit Auslassungspunkten nur als Notfall, wie in Schritt 32 festgelegt), und der
   Fokus auf ein Bild verschiebt den Inhalt darunter nicht.
4. Nach dem Aufräumen der View Transition bleibt kein leeres `style=""` an `<html>`.
5. Worst-Case-Prüfung (Skill `break-ui`) mit **temporären** Daten: Name 40 Zeichen, E-Mail
   45 Zeichen ohne natürliche Umbruchstelle, Claim zwei Zeilen, Ort 30 Zeichen, Bio
   1500 Zeichen, sechs Timeline-Stationen mit langen Titeln, Description 160 Zeichen. Jeder
   Bruch (Überlauf, horizontaler Scroll, abgeschnittener Text, Layout-Sprung) wird im Code
   behoben. Die Testdaten werden danach vollständig zurückgenommen (`git diff src/data`
   leer).

**Grenzen:** Keine neuen Inhalte, keine Gestaltungsänderung über die Reparatur hinaus; nur
Tokens; Bewegung (Schritte 32/33) unverändert.

**Gate:** Build ohne Warnungen, `astro check`, `npx prettier --check src`; Browser bei
360/640/1024/1440 px, hell/dunkel, reduzierte Bewegung: Punkte 1–4 nachgestellt und
behoben; Worst-Case-Daten ohne horizontalen Scroll und ohne abgeschnittenen Text;
`git diff src/data` nach Rücknahme leer; Konsole leer; nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-14, 2. Prüfrunde), Commit siehe Git-Log ("Step 38")

## 39 — Versandfest II: Cross-Browser und Mobil

**Zweck:** Safari/iOS, Firefox und echte Touch-Geräte wurden nie geprüft; Ausbildende
öffnen den Link oft am Handy.

**Umfang:**
1. Playwright mit WebKit und Firefox zusätzlich zu Chromium: Seite, Monitor (inkl.
   Rückfall ohne View Transitions), Zwei-Klick-Video, Theme-Umschalter, reduzierte
   Bewegung, Tastaturpfad.
2. Mobil-Prüfung (Skill `mobile-native`): Viewport-Höhen, Tap-Highlight, Safe-Area,
   Scroll-Sperre des Monitors unter iOS, Touch-Ziele ≥ 44×44 px.
3. Befunde beheben; Ergebnisse in `docs/audit.md`.
4. Kurze Checkliste für einen Test auf einem echten iPhone und Android-Gerät in
   `docs/audit.md` (führt der Nutzer aus).

**Grenzen:** Keine Gestaltungsänderung über Fehlerbehebung hinaus.

**Gate:** Build ohne Warnungen, `astro check`, `prettier --check src`; alle Prüfungen aus
Punkt 1 in allen drei Engines bei 360 und 1440 px ohne Fehler, Konsole leer in allen drei.

**Status:** fertig — Abnahme bestanden (2026-11-14, 1. Prüfrunde), Commit siehe Git-Log ("Step 39")

## 40 — Versandfest III: Hosting-Härtung

**Zweck:** Sicherheits-Header und ein sauberes Verhalten bei unbekannten Adressen.

**Umfang:**
1. `public/_headers`: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`,
   Schutz vor Einbettung in fremde Seiten, HSTS.
2. Content-Security-Policy nur, wenn sie mit der CSP-Unterstützung der installierten
   Astro-Version ohne `unsafe-inline` sauber umsetzbar ist; sonst bewusst weggelassen und
   begründet in `docs/deploy.md`.
   Nachtrag (Nutzerentscheidung 2026-11-14, nach Prüfrunde 1): „ohne `unsafe-inline`“ gilt
   für Skripte. `style-src-attr 'unsafe-inline'` ist zulässig, weil der Filmstreifen
   Bildpositionen als `style`-Attribute aus dem Build schreibt; Stilattribute können keinen
   Code ausführen.
3. Eigene 404-Seite `src/pages/404.astro` im Design-System „Sucher“ (Nutzerentscheidung
   2026-11-14): Überschrift, kurzer Hinweis, Link zur Startseite; `noindex`, nicht in der
   Sitemap; Cloudflare Pages liefert sie mit Status 404 aus.
4. Prüfung auf einer Cloudflare-Pages-Vorschauadresse (Header wirken lokal nicht).

**Gate:** Header per `curl -I` auf der Vorschauadresse belegt; dort Konsole ohne
CSP-Verletzungen, Video lädt nach Klick, Netzwerk vor Interaktion nur eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-14, 4. Prüfrunde), Commit siehe Git-Log ("Step 40")

## 41 — Versandfest IV: Rechtstexte (Entwurf)

**Zweck:** Impressum und Datenschutzerklärung auf aktuellem Rechtsstand, aus belegten
technischen Fakten; Freigabe durch Basti. Keine Rechtsberatung.

**Umfang:**
1. Verweise „§ 5 TMG“ → „§ 5 DDG“ (TMG seit 14.05.2024 ersetzt).
2. Datenschutzerklärung als strukturierte Abschnitte in `src/data/legal.ts`, gerendert mit
   `h2` je Abschnitt.
3. Entwurf nur aus Verarbeitungen, die nachweislich stattfinden (Code + Netzwerk-Panel):
   Hosting Cloudflare Pages, YouTube-nocookie nach Klick, `localStorage` für die
   Theme-Wahl, selbst gehostete Schriften, E-Mail-Kontakt, keine Cookies/Analytics;
   Betroffenenrechte, Beschwerderecht. Personenangaben bleiben `TODO(content)`.
5. Beispielimpressum (Nutzerwunsch 2026-11-14): vollständige Struktur nach § 5 DDG und
   § 18 Abs. 2 MStV (Angaben, Kontakt, inhaltlich Verantwortlicher) mit sichtbar
   markierten Platzhaltern in eckigen Klammern (z. B. „[Vor- und Nachname]“) — keine
   erfundenen, realistisch wirkenden Namen, Adressen oder Telefonnummern (CLAUDE.md).
4. Rechtsgrundlagen per Recherche aktuell belegt; Entwurfsstatus in `docs/progress.md`.

**Gate:** Build ohne Warnungen; jede genannte Verarbeitung findet statt, keine
stattfindende fehlt (gegen Netzwerk-Panel und `grep` nach Storage/externen Hosts geprüft).

**Status:** fertig — Abnahme bestanden (2026-11-15, 4. Prüfrunde), Commit siehe Git-Log ("Step 41")

## 42 — Versandfest V: Release-Wächter

**Zweck:** Die Go-live-Checkliste wird zum Skript, das einen fehlerhaften Stand stoppt.

**Umfang:**
1. `scripts/verify-release.mjs` + `npm run verify:release`: baut und bricht ab bei
   `TODO(content)`/`example.invalid` in `dist/`, toten internen Links, fehlendem
   OG-Bild/Favicon, externen Skript-/Stylesheet-Hosts, Video-URLs außerhalb der Allowlist.
2. Frischer Klon + `npm ci && npm run build` geprüft; `npm audit` ohne hohe Befunde.
3. `docs/deploy.md`: Go-live-Checkliste nutzt das Skript; Hinweis zur Einbettbarkeit der
   YouTube-Videos (öffentlich/nicht gelistet, Einbetten erlaubt).

**Gate:** Skript meldet im jetzigen Platzhalterzustand die erwarteten Befunde (Exit ≠ 0)
und mit temporär gefüllten Testwerten 0 Befunde; Testwerte danach zurückgenommen.

**Status:** fertig — Abnahme bestanden (2026-11-15, 1. Prüfrunde), Commit siehe Git-Log ("Step 42")

## 43 — Versandfest VI: Inhaltsabfrage an Basti

**Zweck:** Alle fehlenden Inhalte gesammelt und mit Format-/Längenvorgaben anfordern.

**Umfang:** Fragebogen zu jedem Eintrag des Platzhalter-Registers (inkl.
Freigabe Datenschutz-Entwurf, Impressum mit Wohnadresse oder c/o-Service).

**Gate:** Jeder Registereintrag hat eine Frage.

**Status:** fertig — Abnahme bestanden (2026-11-15, 2. Prüfrunde), Commit siehe Git-Log ("Step 43")

## 44 — Go-live

**Zweck:** Echte Inhalte, Domain, finale Gesamtabnahme, Release-Freeze.

**Umfang:** Inhalte in `src/data/*`; Platzhalter-Register leer; `site.domain` gesetzt;
Cloudflare-Skriptinjektionen aus; `npm run verify:release` = 0 Befunde; Live-Prüfung;
Gesamtabnahme durch frischen Prüf-Agenten; Tag `v1.0-bewerbung`; Release-Freeze in
`docs/deploy.md`.

**Gate:** wie Umfang, auf der Live-Domain.

**Status:** offen (nach 46 und 47; Inhalte seit Schritt 48 vollständig, offen sind Bastis Freigaben und Prüfpunkte laut `docs/deploy.md` „Nicht vom Wächter erfasst“)

## 45 — Reine Projektschau: Lebenslauf und „Über mich“ entfernen

**Reihenfolge:** nach 41, vor 42–44 umgesetzt (Nummer 45 nur, um 42–44 nicht umzunummerieren).

**Zweck:** Nutzerentscheidung 2026-11-15: Die Seite ist eine reine Projektschau. Die
Sektionen „Lebenslauf“ (Schritt 08) und „Über mich“ (Schritt 05) entfallen vollständig
(nicht in den Hero gefaltet); die Sprungnavigation bleibt, gekürzt auf die verbleibenden
Ziele. Neue Seitenfolge: Hero (Name, Claim, Mail) → Werkschau (Videos + Filmstreifen) →
Kontakt. Navigation: Werkschau · Kontakt.

**Umfang:**
1. `src/pages/index.astro`: `UeberMich` und `Lebenslauf` nicht mehr importiert/eingebunden.
2. Gelöscht: `src/sections/Lebenslauf.astro`, `src/sections/UeberMich.astro`,
   `src/data/timeline.ts`, `src/data/about.ts`.
3. `src/data/sections.ts`: Einträge `about` und `cv` entfernt; `sectionNav` = Werkschau, Kontakt.
4. Tote Motion-Pfade entfernt: in `src/styles/motion.css` alles zu `[data-reveal="rule"]`/
   `.cv__rule` und `[data-reveal="rise"]`/`@keyframes motion-rise` (nativ, IO-Fallback,
   reduced-motion/instant) samt Kopfkommentar; `src/scripts/motion.ts` entsprechend.
   Dadurch verwaiste Tokens in `src/styles/tokens.css` entfernt (beide Themes), betroffene
   Kommentare angepasst. Nur Entfernen — keine noch genutzte Bewegung verändern.
5. `src/components/Header.astro`: Kommentare zu „vier Labels“ angepasst; Verdichtung
   `@media (max-width: 22rem)` und Timecode-Media-Queries für zwei Labels nachgemessen
   (320/360/768/1024/1440 px) und nur geändert, wo die Messung es verlangt. Mobile
   Glasleiste mit zwei Labels sauber.
6. `src/sections/Werkschau.astro`: Kommentare, die Lebenslauf/vier Navigationsziele nennen,
   korrigiert; Abstand Hero → Werkschau gemessen.
7. Dokumente: `CLAUDE.md` (Projektstruktur-Beispiel, Design-System „Raster“ ohne
   Lebenslauf, Platzhalter-Register ohne Biografie/Profilbild/Timeline — als entfallen
   vermerkt), `PRODUCT.md` (reine Projektschau, Evidence on Hand),
   `.impeccable/surfaces/src-pages-index-astro.md` (Sektionsfolge). Historische Dokumente
   (`docs/audit.md`, `docs/superpowers/specs/*`) bleiben unverändert.

**Gate:** `npm run build` ohne Fehler/Warnungen, `npx astro check` ohne Befund; in `src/`
keine Treffer mehr für `cv__`, `UeberMich`, `Lebenslauf`, `timeline` (außer
`animation-timeline`), `data/about`, `data-reveal="rule"`/`"rise"`; `dist/index.html` ohne
`id="ueber-mich"`/`id="lebenslauf"`, genau ein `h1`, `h2` nur Werkschau und Kontakt,
Navigation mit genau zwei Links; bei 320/360/768/1440 px in hell und dunkel kein
horizontaler Scroll, keine Konsolenfehler, Header bekommt keine zusätzliche Zeile, vor
Interaktion nur Requests an die eigene Domain.

**Status:** fertig — Abnahme bestanden (2026-11-15, 1. Prüfrunde), Commit siehe Git-Log „Step 45“

## 46 — Hero im Querformat kompakt

**Zweck:** Nutzerentscheidung 2026-11-15: Mit dem echten Namen und dem längeren Claim
rutscht im Querformat der Mail-Kontakt im Hero unter die erste Bildschirmkante (gemessen
in der Abnahme von `07b4ff6`: 844×390 Hero-Unterkante 448 px, 568×320 396 px).

**Umfang:**
1. Nur bei niedriger Bildschirmhöhe (Querformat am Telefon) wird der Hero so kompakt,
   dass Name, Claim und Mail-Kontakt im ersten Bildschirm liegen — über Abstände,
   Schriftgrößen-Tokens und Rahmenhöhe, nicht über Abschneiden von Text.
2. Hochformat und Desktop bleiben pixelgleich (Vorher/Nachher-Messung).
3. Nur Tokens; Bewegung (Hero-Motion) unverändert; `prefers-reduced-motion` unverändert.

**Gate:** Build ohne Warnungen, `astro check`, `prettier --check src`; im Diff kein rohes
Literal (px/rem/em/ms/s/Hex/unitless Design-Wert) außerhalb von `tokens.css` und dem
begründeten `@media`-Breakpoint; Browser (Chromium, WebKit) bei 844×390, 740×360, 568×320:
Mail-Kontakt vollständig im ersten Bildschirm, kein horizontaler Scroll, kein
abgeschnittener Text; bei 360×800, 390×844, 1024×768, 1440×900: Hero unverändert gegenüber
vorher (Vorher/Nachher-Messung der Boxen); Hero-Motion mit Bewegung unverändert (gleiche
Animationen laut `getAnimations()`), mit `prefers-reduced-motion: reduce` keine laufende
Animation im Hero (die bestehende scroll-gebundene Header-Animation `header-glass-lit` ist
nicht Gegenstand); Konsole leer.

**Status:** offen

## 47 — Geplanter Rebuild für das Alter im Hero

**Zweck:** Nutzerentscheidung 2026-11-15: Das Alter im Claim wird beim Build berechnet;
die statische Seite soll sich am Geburtstag automatisch neu bauen, damit das Alter ohne
manuellen Eingriff stimmt.

**Umfang:**
1. Cloudflare-Pages-Deploy-Hook (vom Nutzer im Cloudflare-Dashboard angelegt; die URL ist
   ein Geheimnis und kommt nie ins Repo).
2. GitHub-Actions-Workflow `.github/workflows/scheduled-rebuild.yml`: läuft nur einmal im
   Jahr am Geburtstag (Nutzerentscheidung 2026-11-15, statt täglich) kurz nach Mitternacht
   Europe/Berlin, plus ein zweiter Lauf am selben Tag als Absicherung (GitHub-Zeitpläne
   können sich verzögern oder ausfallen), plus manueller Start; ruft den Hook per
   `curl -X POST` aus einem Repository-Secret auf. Der Zeitplan steht in UTC; die
   Umrechnung berücksichtigt, ob am Geburtstag Sommer- oder Winterzeit gilt, und muss zum
   Geburtsdatum in `src/data/site.ts` passen; im
   Workflow stehen nur Tag und Monat, nie das Geburtsjahr. Ein Kommentar im Workflow und
   in `site.ts` verweist jeweils auf die andere Stelle.
3. `docs/deploy.md`: Einrichtung (Hook anlegen, Secret setzen), Prüfung, Abschalten.

**Grenzen:** Keine neue npm-Abhängigkeit; kein externer Dienst außer Cloudflare und
GitHub; keine Laufzeitänderung an der Seite.

**Gate:** Workflow-Syntax gültig (`gh workflow view` nach dem Push); beide Zeitplan-
Einträge (UTC) ergeben in Europe/Berlin den Geburtstag laut `src/data/site.ts`, der erste
kurz nach Mitternacht, der zweite später am selben Tag (per Skript aus `site.ts`
nachgerechnet, ohne das Datum auszugeben); im Workflow steht kein Geburtsjahr; die Hook-URL
steht nirgends im Repo (`git grep -E` über alle Dateien und `git log -p` mit dem Muster
`deploy_hooks/[0-9a-f-]{20,}`, das nur auf eine echte Hook-ID passt, nicht auf diese
Zeile), sie kommt nur aus dem Secret (`gh secret list` zeigt es); der Workflow
nutzt keine fremden Actions (`uses:`) und ruft außer dem Cloudflare-Hook keinen Host auf;
Kommentar
im Workflow und in `site.ts` verweist jeweils auf die andere Stelle; `docs/deploy.md`
beschreibt Einrichtung (Hook, Secret), Prüfung und Abschalten; `package.json` und
`src/` unverändert außer dem Verweis-Kommentar in `site.ts` (`git diff --stat`); manueller
Lauf (`gh workflow run`) löst einen Cloudflare-Build aus (neue Deployment-ID); Live-Seite
danach unverändert erreichbar und `npm run build` liefert dasselbe `dist/` wie vorher.

**Status:** offen

## 48 — Restliche Platzhalter entfernen, Favicon und Vorschaubild endgültig

**Zweck:** Nutzerentscheidung 2026-11-15: Für alle noch offenen Platzhalter kommt kein
Inhalt mehr. Was rechtlich nicht nötig ist, wird entfernt statt als `TODO(content)` zu
stehen. Favicon und Open-Graph-Bild werden endgültig aus dem Design-System „Sucher“
gestaltet (Nutzerentscheidung: roter Aufnahmepunkt; typografisches Vorschaubild).

**Umfang:**
1. Meta-Description: Felder und Tags (`description`, `og:description`,
   `twitter:description`) entfallen sauber; kein leeres Attribut, kein Platzhaltertext.
2. Jahr je Video: Feld und Messwert-Zeile entfallen, ohne Lücke oder Leerzeile im Layout.
3. Profil-Links im Kontakt: Liste entfällt samt Überschrift/Abstand; JSON-LD `sameAs`
   entfällt, wenn leer.
4. Ortsnamen der Reisefotos 05–10: kein Ort; Messwert-Zeile und zugängliche Namen ohne
   Platzhalter (vorhandenes Muster in `FilmStrip.astro`/`PhotoMonitor.astro` nutzen).
   Orte 01–04 bleiben (eingetragene Werte, 03/04 vermutet — Bestätigung bleibt offener
   Prüfpunkt, kein Platzhalter).
5. Favicon: `public/favicon.svg` als roter Aufnahmepunkt (Akzentfarbe aus `tokens.css`,
   in SVG als Literal zulässig, Wert mit Token-Kommentar), funktioniert auf hellem und
   dunklem Browser-Tab; kein `/favicon.ico`-404 in der Konsole.
6. Open-Graph-Bild: `public/og-image.png` 1200×630, typografisch: `site.name` in Hanken
   Grotesk 800 plus roter Aufnahmepunkt auf Kreideweiß oder Monitor-Schwarz, im Build
   bzw. per einmaligem Skript aus den selbst gehosteten Schriften erzeugt (keine externe
   Quelle, kein fremder Bildgenerator); `og:image:alt` beschreibt das Bild sachlich.
7. Platzhalter-Register in `CLAUDE.md`: alle betroffenen Zeilen als entfallen bzw.
   gesetzt markiert; `docs/content-request.md` und `docs/progress.md` nachziehen.
8. Der Release-Wächter erkennt die neuen Dateien nicht mehr als Platzhalter (Hash-Liste
   in `scripts/verify-release.mjs` entsprechend; neue Dateien nicht als Platzhalter
   eintragen).

**Grenzen:** Keine erfundenen Inhalte; Rechtstexte unverändert; nur Tokens im CSS;
Bewegung unverändert; keine neue Laufzeit-Abhängigkeit (für die einmalige Bilderzeugung
nur, was bereits installiert ist, oder ein reines Node-Skript ohne neue Abhängigkeit —
sonst fragen).

**Gate:** Build ohne Warnungen, `astro check`, `prettier --check src scripts`;
`npm run verify:release` = 0 Befunde (Exit 0); im Browser (Chromium, WebKit, Firefox) bei
360/1440, hell/dunkel: keine Lücke an den entfernten Stellen, kein horizontaler Scroll,
Konsole leer (auch kein Favicon-404), vor Interaktion nur eigene Domain; OG-Bild 1200×630
geprüft und angesehen; Favicon auf hellem und dunklem Tab sichtbar.

**Status:** fertig — Abnahme bestanden (2026-11-15; Code 1. Prüfrunde ohne Befund, Doku-Befunde danach behoben), Commit siehe Git-Log ("Step 48")
