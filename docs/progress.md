# progress.md — Stand des Projekts

Letzte Aktualisierung: 2026-10-11

## Aktueller Stand

Schritt 01 ist fertig und abgenommen. Schritt 02 (Design-Tokens & Schriften,
Theme-Umschalter) ist implementiert und lokal geprüft, aber **noch nicht durch die
unabhängige Abnahmeprüfung gelaufen und noch nicht committet** — das ist der nächste
Handgriff. Gebaut: `src/styles/tokens.css` (vollständige Token-Sätze hell/dunkel:
Farbe, Abstand, Radius, Schriftgrößen, Motion), `src/styles/base.css` (`@font-face` für
beide selbst gehosteten Variable Fonts + Reset), `src/components/ThemeToggle.astro`
(Umschalter mit `localStorage`-Persistenz, Anti-FOUC-Inline-Script in `index.astro`).
Eigene Prüfung per Headless-Chromium (siehe unten) war sauber: keine externen Requests,
keine Konsolenfehler, Umschalter persistiert über Reload, Schriftgewichte 200/800 laden
sichtbar unterschiedlich.

## Nächster Schritt

Schritt 02 fertigstellen: unabhängige Abnahmeprüfung (hartes Gate) beauftragen, Befunde
falls nötig beheben, Status in `docs/TASKS.md` setzen, committen. Danach Schritt 03 —
Inhaltsmodell & Platzhalterdaten in `src/data/`.

## Abgeschlossene Schritte

| Schritt | Datum | Abnahme | Commit |
|---|---|---|---|
| 01 — Projektgerüst | 2026-10-11 | Bestanden (2. Prüfrunde, siehe unten) | `957cb5f` |
| 02 — Design-Tokens & Schriften, Theme-Umschalter | 2026-10-11 | 1. Runde: px/ms (3 Funde); 2. Runde: rem (2 Funde); 3. Runde: unitless line-height (1 Fund) — alle behoben; 4. Runde folgt | *(noch kein Commit)* |

## Offene Entscheidungen des Nutzers

- ~~**Akzentfarbe** (hell + dunkel)~~ — entschieden am 2026-10-11: **„Arbeitsindigo"**.
  Dem Nutzer wurden mehrere Richtungen als Artifact mit echten Hero-Mockups in Hell/Dunkel
  vorgelegt (drei Runden: erst vier gedämpfte Neutral+Pop-Varianten, vom Nutzer als „zu
  KI-generisch" abgelehnt; dann sechs Varianten aus echten Film-/Laborprozessen; dann auf
  Wunsch sechs Blautöne). Gewählt: „03 Arbeitsindigo" aus der Blau-Runde — Begründung im
  Artifact: „die Arbeitskleidung am Set, nicht der Bildschirm, ein warmer, verwaschener
  Denim-Navy". Werte (übernommen als vollständiges Dominant+Akzent-System für beide
  Themes, noch nicht final AA-geprüft):
  - Hell: Fläche `#E6E2D8`, Text `#201C14`, Akzent `#2E4559`
  - Dunkel: Fläche `#171510`, Text `#EEE9DC`, Akzent `#6E8FA8`
- Alle übrigen Platzhalter aus dem Platzhalter-Register in `CLAUDE.md` (Name, Claim,
  Domain, Projekte, Timeline, Kontakt, Impressum, OG-Bild, Favicon) sind offen, blockieren
  aber keinen der nächsten Schritte — sie werden dort als `TODO(content):` eingesetzt.

## Erkenntnisse für spätere Sitzungen

- Stack: Astro `7.3.8`, Prettier `3.9.10` mit `prettier-plugin-astro` `1.1.1`.
- Astro-Telemetrie ist deaktiviert (`astro telemetry disable`), passend zum
  DSGVO-Grundsatz des Projekts — bei einer Neuinstallation (neue Maschine, neuer
  `node_modules`) ggf. erneut ausführen.
- `prettier` und `prettier-plugin-astro` stehen bewusst in `devDependencies`, nicht in
  `dependencies` (npm legt neu installierte Pakete sonst standardmäßig unter
  `dependencies` ab — das wurde nach der Installation korrigiert).
- Leere Ordner (`src/sections/`, `src/components/`, `src/data/`, `src/styles/`,
  `src/fonts/`, `public/`) tragen eine `.gitkeep`-Datei, da Git leere Verzeichnisse nicht
  trackt. Beim Befüllen in späteren Schritten darf die `.gitkeep` gelöscht werden, sobald
  eine echte Datei im Ordner liegt.
- `src/pages/index.astro` ist bisher nur eine technische Platzhalterseite ohne Hero/
  Sektionen — das ist beabsichtigt (Schritt 04 baut den Hero).
- **Schriftdateien besorgt über npm-Pakete `@fontsource-variable/bricolage-grotesque`
  und `@fontsource-variable/archivo`** (nur als einmalige Bezugsquelle für die `woff2`-
  Dateien — die Pakete selbst sind nach dem Kopieren wieder deinstalliert, kein
  Projekt-Dependency). Verwendet wurde jeweils die „standard"-Datei des `latin`-Subsets
  (deckt deutsche Umlaute/ß ab, U+0000–00FF; `latin-ext` war nicht nötig) — kombiniert
  Gewichts- und Breitenachse in einer Datei. Eigene `@font-face`-Regeln in `base.css`,
  keine Fontsource-eigene CSS importiert. Lizenzen liegen als `LICENSE-*.txt` neben den
  Fonts in `src/fonts/`. Bei einem Font-Update: gleiche Pakete erneut installieren, Datei
  aus `files/*-latin-standard-normal.woff2` kopieren, danach Paket wieder entfernen.
- **Lokale Prüfung ohne `chromium-cli`** (auf dieser Windows-Maschine nicht installiert):
  `npm install playwright@1.64.0 --no-save` in einem Scratch-Ordner außerhalb des
  Projekts, `npx playwright install chromium`, dann ein kleines Skript gegen
  `astro preview` (Port 4321) — prüft externe Requests, Konsolenfehler, Theme-Persistenz
  über Reload, Screenshots. Playwright wurde nicht ins Projekt installiert.

## Letzte Abnahmeprüfung

**1. Prüfrunde** (2026-10-11, rückwirkend auf Schritt 01, vor Einführung des harten
Gates): Urteil NICHT BESTANDEN. Alle vier Befunde betrafen ausschließlich die
Prozess-Artefakte, die in derselben Sitzung gerade erst eingeführt wurden
(`docs/progress.md` existierte noch nicht, die neue Status-Zeilen-Konvention war noch
nicht angewendet, `CLAUDE.md`/`docs/TASKS.md` waren zum Prüfzeitpunkt selbst unversioniert
in Bearbeitung). Inhaltlich zum Projektgerüst selbst fand der Agent **keine** Mängel:
Build lief fehlerfrei, Umfang-Liste vollständig erfüllt, keine harte Regel verletzt, kein
Vorgriff auf spätere Schritte, keine erfundenen Inhalte, Prettier-konform.

**2. Prüfrunde** (2026-10-11, gegen den committeten Stand nach `b911c57`, frischer
Agent): Urteil **BESTANDEN**. Ein benannter Formatbefund: Die Status-Zeile von Schritt 01
in `docs/TASKS.md` nutzte noch nicht das in derselben Datei vorgeschriebene Format
(Datum/Commit). Kein inhaltlicher Mangel — behoben, Status lautet jetzt
„fertig — Abnahme bestanden (2026-10-11), Commit 957cb5f". Alle übrigen Prüfpunkte
(Gate, Umfang-Liste, harte Regeln, kein Vorgriff, keine erfundenen Inhalte, Plausibilität
dieser Datei) ohne Befund.
