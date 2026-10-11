# progress.md — Stand des Projekts

Letzte Aktualisierung: 2026-10-11

## Aktueller Stand

Schritt 01 (Projektgerüst) ist inhaltlich fertig und committet (`957cb5f`). Der
Arbeitsablauf aus `CLAUDE.md` wird gerade um zwei Dinge ergänzt: diese Datei
(`docs/progress.md`) als laufendes Gedächtnis zwischen Sitzungen, und eine unabhängige
Abnahmeprüfung als hartes Gate nach jedem Schritt. Eine erste, rückwirkende Prüfung von
Schritt 01 lief bereits (siehe „Letzte Abnahmeprüfung" unten) und fand keine inhaltlichen
Mängel am Projektgerüst selbst — nur die hier gerade entstehenden Prozess-Artefakte
fehlten noch. Eine zweite Prüfrunde gegen den fertig committeten Stand steht aus.

## Nächster Schritt

Schritt 02 — Design-Tokens & Schriften, Theme-Umschalter. Gate: beide Themes vollständig,
Schriften laden lokal, kein externer Font-Request im Netzwerk-Panel. Erster konkreter
Handgriff: Bricolage Grotesque + Archivo als `woff2` besorgen und in `src/fonts/` legen,
dann `@font-face` in `src/styles/base.css`. **Vorher: Akzentfarbe mit dem Nutzer klären**
(siehe „Offene Entscheidungen" unten) — nicht ungefragt festlegen.

## Abgeschlossene Schritte

| Schritt | Datum | Abnahme | Commit |
|---|---|---|---|
| 01 — Projektgerüst | 2026-10-11 | 1. Prüfrunde: inhaltlich clean, Prozess-Artefakte fehlten noch (siehe unten); 2. Prüfrunde folgt gegen committeten Stand | `957cb5f` |

## Offene Entscheidungen des Nutzers

- **Akzentfarbe** (hell + dunkel). Blockiert den Abschluss von Schritt 02. Muss dem
  Nutzer zur Abnahme vorgelegt werden, siehe `CLAUDE.md` Platzhalter-Register.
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

## Letzte Abnahmeprüfung

**1. Prüfrunde** (2026-10-11, rückwirkend auf Schritt 01, vor Einführung des harten
Gates): Urteil NICHT BESTANDEN. Alle vier Befunde betrafen ausschließlich die
Prozess-Artefakte, die in derselben Sitzung gerade erst eingeführt wurden
(`docs/progress.md` existierte noch nicht, die neue Status-Zeilen-Konvention war noch
nicht angewendet, `CLAUDE.md`/`docs/TASKS.md` waren zum Prüfzeitpunkt selbst unversioniert
in Bearbeitung). Inhaltlich zum Projektgerüst selbst fand der Agent **keine** Mängel:
Build lief fehlerfrei, Umfang-Liste vollständig erfüllt, keine harte Regel verletzt, kein
Vorgriff auf spätere Schritte, keine erfundenen Inhalte, Prettier-konform.

**2. Prüfrunde:** steht aus, folgt gegen den committeten Stand nach Abschluss dieser
Sitzung.
