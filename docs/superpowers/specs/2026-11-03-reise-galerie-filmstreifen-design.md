# Konzept: Reise-Galerie als Filmstreifen am Reisevlog

> **Notiz 2026-11-14 (Schritte 35 und 36):** Platz geändert, kein Reisevlog
> (Nutzerentscheidung 2026-11-14). Der Filmstreifen steht jetzt in der Werkschau fest
> unter den Videos, nach dem letzten Werk, ohne Zuordnung zu einem Projekt und ohne eigene
> Überschrift (Schritt 36; in Schritt 35 kurz in „Über mich“); `relatedProjectId` entfällt.
> Aussehen, Monitor und Bewegung bleiben wie hier beschrieben.

Ersetzt `docs/superpowers/specs/2026-11-01-reise-galerie-design.md` (Slider „Fester
Sucher“, Schritte 25–29). Ausgearbeitet am 2026-11-03 mit `superpowers:brainstorming`,
`impeccable` (Projektkontext, `animate`, `craft-floor`; Modus **Experience**,
Erweiterung der bestehenden Welt „Sucher“, kein neuer Look) und `emil-design-eng` /
`review-animations` (Bewegungsentscheidungen). Klickbarer Entwurf:
`.superpowers/brainstorm/4458-1793741755/content/filmstreifen.html` (lokal, nicht im Repo).

## Warum

Der Slider nahm laut Nutzer „zu viel Platz ein dafür, dass es nur einzelne Bilder
sind“. Die Fotos sollen nur eines leisten: **zeigen, dass Basti wirklich auf der Reise
war**, von der der Reisevlog handelt. Sie sind Beleg, kein eigenes Werk, und dürfen nie
lauter sein als die Videos.

## Ziele

- Alle Fotos sind auf einen Blick sichtbar, ohne Wischen oder Blättern.
- Die Fotos sind groß genug, um sie in der kleinen Ansicht zu erkennen.
- Ein Klick oder Tippen öffnet eine Großansicht.
- Die Fotos hängen sichtbar am Reisevlog. Video und Fotos gehören zusammen.
- Die Form erzählt selbst „Material von der Reise“: ein Filmstreifen.

## Nicht-Ziele

- Keine eigene Sektion, kein Navigationseintrag (Navigation bleibt bei 4 Zielen).
- Keine eigene Überschrift über den Fotos (siehe Entscheidung 6).
- Kein Slider, keine Seitwärts-Fahrt, kein fester Sucher mehr.
- Keine Bildbearbeitung, Filter oder Filmkorn auf den Fotos.

## Anti-Ziele (wäre ein Fehlschlag, auch wenn es funktioniert)

- Die Fotos ziehen mehr Aufmerksamkeit als der Vlog.
- Der Filmstreifen wirkt wie ein Retro-Kostüm (Sepia, Kratzer, Korn, schräg gelegt).
- Auf dem Handy entsteht seitliches Scrollen.
- Vor einer Interaktion lädt etwas von einer fremden Domain.

## Vom Nutzer entschieden (2026-11-03)

1. **Form:** Filmstreifen (Variante 1 von 6 Skizzen).
2. **Ort:** direkt am Reisevlog, nicht als eigener Block nach den Videos.
3. **Großansicht:** Klick auf ein Foto öffnet eine größere Version.
4. **Größe:** Die Bilder sollen in der kleinen Ansicht groß sein. Deshalb wird der Film
   am Desktop in mehrere gestapelte Streifen geschnitten statt in eine Reihe gequetscht.
5. **Handy:** Der Film läuft als **ein** Streifen senkrecht nach unten, ein Bild pro
   Reihe in voller Breite.

## Gestaltung

### Platz auf der Seite

- Der Filmstreifen steht in der Werkschau **direkt nach dem `<article>` des Vlog-Projekts**
  als eigenes Element im 12-Spalten-Raster der Werkschau-Liste und läuft über alle
  12 Spalten. Rechts läuft er bis an den Rand des Viewports (Anschnitt), als liefe der
  Film weiter. Das ist ein bewusster Rasterbruch in der Werkschau, die laut
  `CLAUDE.md` einen Versatz haben darf.
- Abstand zum Vlog darüber: klein (`--space-*`, der Streifen gehört zum Vlog). Abstand
  zum nächsten Projekt darunter: der normale Abstand zwischen Werken
  (`--space-entry`).
- **Zuordnung:** über das bestehende Paar `Project.id` (in `projects.ts`) und
  `gallery.relatedProjectId` (in `gallery.ts`). Solange beides fehlt (heute: alle
  Projekte sind Platzhalter), steht der Streifen **nach dem letzten Werk** der Liste.
  So bleibt er in der Entwicklung sichtbar und springt an den Vlog, sobald Basti die
  Zuordnung setzt.

### Der Streifen

- **Filmträger:** eine dunkle Fläche (neues Token `--color-film`). Hell: Negativschwarz
  (die Tinte). Dunkel: eine Stufe heller als das Monitor-Schwarz plus Haarlinie als
  Kante (`--color-film-edge`), sonst verschwindet er im Hintergrund.
- **Perforation:** quadratische Löcher (Radius 0) in der Hintergrundfarbe der Seite,
  oben und unten (am Handy links und rechts). Das ist echte Filmgeometrie, kein
  Dekor-Muster; als CSS-Gradient oder SVG umsetzbar.
- **Bilder:** 3:2, `object-fit: cover`, `object-position` aus `focus`. Schmaler Steg
  zwischen den Bildern.
- **Randbeschriftung:** unter jedem Bild im Filmrand die Bildnummer (`01`, `02`, …) in
  Martian Mono, **in der einzigen Label-Größe** (`--font-size-label`), Farbe
  `--color-film-print`. Kein Unicode-Pfeil als Zierde (`craft-floor`: keine
  Glyphen als Icons); wenn ein Richtungszeichen gewünscht ist, dann als kleines SVG.
- **Aufteilung am Desktop:** höchstens 5 Bilder pro Streifen, gleichmäßig verteilt
  (`Streifen = aufrunden(N / 5)`, `pro Streifen = aufrunden(N / Streifen)`). Beispiele:
  6 → 3 + 3, 7 → 4 + 3, 10 → 5 + 5. Alle Bilder haben in allen Streifen dieselbe Größe;
  ein kürzerer letzter Streifen endet mit leerem Film (Vorspann).
- **Tablet (40–64 rem, Annahme):** höchstens 3 Bilder pro Streifen nach derselben
  Regel, damit die Bilder nicht zu klein werden.
- **Handy (unter 40 rem, der bestehende Breakpoint):** ein einziger senkrechter Streifen,
  ein Bild pro Reihe in voller Breite, Perforation links und rechts, Bildnummer unter
  dem Bild im Steg. Kein Anschnitt, kein seitliches Scrollen.
- **Messwert-Zeile unter dem Film:** links „`07 Bilder`“ (Anzahl aus den Daten, als
  Messwert in Martian Mono). Fährt die Maus über ein Bild oder hat ein Bild den Tastaturfokus,
  zeigt sie dessen Ort (`03 · Ort`; nur die Nummer in Mono, der Ort in Hanken
  Grotesk 400, Korrektur 2026-11-04). Ort als `TODO(content)` → nur die Nummer. Rechts
  „Bild antippen zum Vergrößern“ (Text als Platzhalter-freier Hinweis, keine
  Erfindung) in Hanken Grotesk 400, nicht in Mono. Korrektur 2026-11-04: „· dieselbe
  Reise“ entfällt; CLAUDE.md erlaubt Mono ausschließlich für Messwerte und hat Vorrang
  vor dieser Spezifikation. Die Zeile ist `aria-hidden`, weil jedes Bild seinen Ort im
  zugänglichen Namen trägt; ein Live-Bereich würde beim Überfahren dauernd vorlesen.

### Zustände der Bilder

- **Ruhe:** alle Bilder voll sichtbar.
- **Hover (nur `hover: hover` und `pointer: fine`):** die anderen Bilder treten auf
  eine reduzierte Deckkraft zurück (Lichtpult). Um das Bild legen sich die Eckwinkel
  (inaktiver Zustand, wie das Design-System es vorsieht).
- **Tastaturfokus:** sichtbarer Fokusring im Aufnahme-Rot (bestehendes Fokus-Token)
  plus Eckwinkel.
- **Drücken:** leichtes Zusammenziehen (`scale` 0.97) als Rückmeldung.

### Großansicht („Monitor“)

- Natives `<dialog>` über `showModal()`, füllt den Viewport, Fläche in der
  Hintergrundfarbe des Themes. Seite dahinter scrollt nicht (Scroll-Sperre ohne
  Layout-Sprung).
- **Oben:** links Aufnahmepunkt (das einzige Runde) mit `03 / 07`, rechts
  „Schließen“ mit gezeichnetem Kreuz (SVG, nicht `✕`).
- **Mitte:** das Foto so groß wie möglich bei 3:2, mit **geschlossenem Rahmen**
  (aktiver Zustand) aus dem bestehenden `Viewfinder` (`frame`).
- **Unten:** der Ort (bei `TODO(content)` weggelassen; Korrektur 2026-11-04: in Hanken
  Grotesk 400, nicht als Messwert in Mono, weil CLAUDE.md Mono ausschließlich für
  Messwerte erlaubt und Vorrang hat), darunter derselbe
  Film klein als Navigation: alle Bilder, das aktuelle voll mit Rahmen, die anderen
  gedimmt. Am Handy scrollt diese Mini-Leiste bei Bedarf seitlich *innerhalb* des
  Dialogs.
- **Bedienung:**
  - Klick auf die linke/rechte Bildhälfte, auf ein Bild der Mini-Leiste, Pfeiltasten
    links/rechts, Wischen am Touchgerät: vorheriges/nächstes Bild. Am Ende wird
    umgebrochen (nach dem letzten kommt das erste).
  - Esc, „Schließen“ oder die Zurück-Taste des Browsers/Handys schließen. Dafür legt
    das Öffnen einen History-Eintrag an; Schließen per Knopf/Esc nimmt ihn wieder
    zurück. (Ohne das verlässt die Zurück-Geste am Handy die Seite.)
  - Fokus beim Öffnen auf „Schließen“, beim Schließen zurück auf das Bild im Streifen,
    das zuletzt angezeigt wurde.
- **Bilder:** Die große Fassung wird über `getImage`/`<Image>` aus `astro:assets` in
  passender Breite erzeugt (eigene Domain) und erst beim Öffnen geladen; die beiden
  Nachbarn werden danach vorgeladen.
- **Ohne JavaScript:** Jedes Bild im Streifen ist ein Link auf seine große Fassung. Der
  Klick öffnet dann einfach die Bilddatei. Mit JS wird der Klick abgefangen und der
  Monitor geöffnet.

## Bewegung

Abgeleitet aus `impeccable/reference/animate.md` und den Regeln von Emil Kowalski.
Bestehende Tokens (`--duration-fast` 160 ms, `--duration-state` 250 ms,
`--ease-out`, `--ease-in-out`) werden genutzt; neue nur, wo keines passt.

| Moment | Bewegung | Begründung |
| --- | --- | --- |
| Streifen kommt ins Bild (Desktop/Tablet) | Jeder Streifen wird einmal von rechts „transportiert“: `translateX` von einem kleinen Versatz auf 0 plus Deckkraft, scroll-gekoppelt über `animation-timeline: view()` | Der eine autorisierte Moment dieses Elements; kommt aus der Welt (Filmtransport), nicht generisches Einblenden |
| Streifen am Handy | **keine** Einlauf-Animation | Das senkrechte Scrollen ist selbst schon der Filmtransport. Ein „fade-and-rise“ pro Bild wäre das generische Muster, das impeccable ablehnt |
| Hover | Deckkraft der anderen Bilder, Eckwinkel erscheinen (`opacity`, leichtes `scale`) mit `--duration-fast` | Rückmeldung; nur bei feinem Zeiger |
| Drücken | `scale(0.97)`, `--duration-fast`, `--ease-out` | Rückmeldung, dass der Klick ankam |
| Monitor öffnen | Das Bild wächst aus seinem Platz im Streifen in den Monitor (View Transition, gemeinsames Element), etwa 300 ms, `--ease-out` | Kontinuität: man sieht, welches Bild groß wird. 300 ms ist Overlay-Bereich laut impeccable |
| Monitor schließen | Rückweg in den Streifen, schneller als das Öffnen (etwa 200 ms) | Ausgang schneller als Eingang |
| Bildwechsel per Klick/Wischen | kurze Überblendung mit leichtem Weichzeichnen (unter 200 ms) | Weichzeichnen kaschiert das Überlappen zweier Bilder |
| Bildwechsel per Pfeiltaste | **sofort, ohne Animation** | Tastaturaktionen werden nie animiert |
| Wischen am Handy | Das Bild folgt dem Finger; losgelassen entscheidet Strecke **oder** Geschwindigkeit; sonst schnappt es zurück | Ein schneller Wisch genügt, auch ohne weite Strecke |

- Ohne Unterstützung für View Transitions: kurze Deckkraft-Blende des Dialogs.
- Ohne `animation-timeline`: Streifen steht einfach da.
- **`prefers-reduced-motion: reduce` schaltet alles oben ab** (harte Regel aus
  `CLAUDE.md`, schärfer als Emils „weniger, nicht null“). Zustände bleiben trotzdem
  erkennbar: Rahmen, Deckkraft und Zähler ändern sich, nur ohne Übergang.
- Animiert werden nur `transform`, `opacity`, `filter`. Kein Layout-Sprung (CLS 0).

## Daten

`src/data/gallery.ts` bleibt in der Form (`image`, `place`, `alt`, `focus`,
`relatedProjectId`, `photos`). `heading` entfällt (siehe Entscheidung 6). 6–10 Fotos,
heute 7 Platzhalter mit `src/assets/gallery-placeholder.png`.

## Was wegfällt

Alles, was nur dem Slider diente: Wisch-Reihe, Seitwärts-Fahrt, Einrasten, Atmen,
Rahmensuche, das Skript `src/scripts/gallery.ts` in seiner jetzigen Form, die
`[data-gallery]`-Blöcke in `motion.css` und die `--gallery-*`-Tokens, die nur der
Slider braucht. Der `frame`-Modus von `Viewfinder.astro` bleibt (der Monitor nutzt
ihn). Die Utility `.visually-hidden` bleibt, falls noch benutzt.

## Entscheidungen von mir (bitte prüfen)

1. **Tablet-Stufe** mit höchstens 3 Bildern pro Streifen zwischen 40 und 64 rem.
2. **Platz bis zur Zuordnung:** nach dem letzten Werk, bis `relatedProjectId` gesetzt ist.
3. **Keine Einlauf-Animation am Handy** (Begründung oben).
4. **Zurück-Taste schließt den Monitor** über einen History-Eintrag.
5. **Ohne JS** öffnet ein Klick die große Bilddatei direkt.
6. **Keine Überschrift (`h3`) über den Fotos.** Die Messwert-Zeile benennt den Film, der
   Streifen ist eine Gruppe mit zugänglichem Namen („Fotos von der Reise“). Damit
   entfällt der Register-Eintrag „Überschrift der Galerie“. Grund: Die Fotos hängen am
   Vlog, dessen Titel schon die Überschrift ist; eine zweite Überschrift wäre ein
   Kicker-artiger Zusatz.
7. **Umbruch am Ende** im Monitor (nach dem letzten das erste).
8. **Anschnitt rechts endet am Seitenrahmen, nicht am Viewport.** Der Film läuft um
   genau einen Rand-Abstand (`--space-gutter`) über die Inhaltsbreite hinaus bis an die
   Kante des Seitencontainers (`--measure-page`). Die Bildgröße richtet sich nach der
   Inhaltsbreite der 12 Spalten, der Überstand ist leerer Film (Vorspann). So bleiben
   die Bilder auch über 1440 px gleich groß und nie lauter als der Vlog.
9. **Der Verweis „Die Reise als Video“ entfällt.** Er wäre direkt neben dem Vlog
   überflüssig. Vor der Zuordnung wurde er ohnehin nicht gerendert, weil er
   `relatedProjectId` braucht. Code, Doc-Kommentar und Register-Eintrag werden
   angepasst. `relatedProjectId` bleibt, steuert aber jetzt nur noch den Platz des
   Streifens.
10. **Zuschnitt in Schritte:** drei Schritte in `docs/TASKS.md` (30 Rückbau des Sliders
    und statischer Filmstreifen, 31 Großansicht, 32 Bewegung). Der Slider wird in
    Schritt 30 vollständig entfernt, er muss dazwischen nicht weiterlaufen.

## Offen für den Bau (Sache des Umsetzenden)

- Genaue Token-Werte (Steg-Breite, Lochmaß, Deckkraft beim Hover, Versatz beim
  Einlauf), solange sie im 4-px-Raster liegen und die Gates halten.
- Ob die Perforation als Gradient oder SVG entsteht.
- Aufteilung von Markup, Skript und Stilen auf Dateien, im Rahmen der Projektstruktur.

## Folgen für Dokumente

- `CLAUDE.md` Platzhalter-Register: Eintrag „Überschrift der Galerie (h3)“ entfällt;
  „Reise-Galerie“-Einträge auf „Filmstreifen am Reisevlog“ umformulieren.
- `PRODUCT.md` „Evidence on Hand“: „für die Reise-Galerie am Ende der Werkschau“ →
  „als Filmstreifen am Reisevlog“.
- `.impeccable/surfaces/src-pages-index-astro.md`, STORY: „durch einen festen Sucher
  gewischt“ → „als Filmstreifen direkt am Reisevlog, ein Klick öffnet den Monitor“.
- Alte Spezifikation `2026-11-01-reise-galerie-design.md`: Kopfvermerk „ersetzt durch
  …filmstreifen-design.md“.
