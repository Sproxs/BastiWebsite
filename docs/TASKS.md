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
