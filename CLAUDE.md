# CLAUDE.md — Arbeitsregeln für dieses Repo

Dieses Repo baut die persönliche Single-Page-Website von Basti: eine Bewerbungsmappe für
eine Ausbildungsstelle im Video-/Medienbereich. Zielgruppe sind Ausbildende und
Personalverantwortliche, die Bewerbungen sichten und schnell erfassen wollen, wer er ist,
was er schon gemacht hat und wie man ihn erreicht; daneben Kontakte aus seinem Umfeld
(Details: `PRODUCT.md`). Die Seite ist deutschsprachig, besteht aus einer Seite (keine Unterseiten außer den
rechtlich nötigen und der 404-Seite) und wird statisch gehostet (Netlify/Vercel/Pages).

Der Bauplan steht in `docs/TASKS.md`. Diese Datei ist das Regelwerk: Design-System,
harte Regeln, Projektstruktur. Bei Widerspruch zwischen `docs/TASKS.md` und dieser Datei
gewinnt diese Datei; bei Unklarheit wird gefragt, nicht angenommen.

## Arbeitsablauf je Schritt

Gilt für jeden Schritt aus `docs/TASKS.md`, in jeder Sitzung, ohne Ausnahme:

1. **`docs/progress.md` lesen.** Stand, nächster Schritt, offene Entscheidungen,
   Erkenntnisse früherer Sitzungen.
2. **`docs/TASKS.md` lesen.** Den anstehenden Schritt mit Zweck, Umfang, Gate.
3. **Relevante Abschnitte dieser Datei lesen.** Design-System bei UI-Arbeit, harte
   Regeln immer. Wenn etwas unklar ist: **fragen, nicht annehmen** — außer im
   „Autonomer Nachtlauf"-Modus (siehe unten), dort gilt eine klar umrissene Ausnahme.
4. **Implementieren.**
5. **Gate selbst prüfen.** Die im Schritt genannten Befehle ausführen und die Ausgabe
   ansehen. Nicht behaupten, sondern ausführen.
6. **`docs/progress.md` fortschreiben.** Nach jedem abgeschlossenen Teilschritt aus der
   „Umfang"-Liste, und zwingend bevor eine Sitzung endet — auch mitten in einem Schritt.
7. **Unabhängige Abnahmeprüfung beauftragen.** Siehe Abschnitt unten. Hartes Gate.
8. **Befunde beheben, dann erneut prüfen lassen — mit einem frischen Agenten.**
   Wiederholen, bis das Urteil „bestanden" lautet.
9. **Status in `docs/TASKS.md` aktualisieren**, **`docs/progress.md` abschließend
   fortschreiben** (Urteil und Commit nachtragen).
10. **Ein Commit für den Schritt.** Erst nach „bestanden".

## Stack & Werkzeuge

- **Astro** als Framework, statischer Build (`output: "static"`). Kein SSR, kein Backend.
- **Handgeschriebenes CSS** mit CSS-Variablen. Kein Tailwind, kein CSS-in-JS, keine
  UI-Komponentenbibliothek (kein Bootstrap, kein MUI, kein shadcn).
- **Kein jQuery, keine schweren Animations-Frameworks als Laufzeit-CDN.** Wird eine
  Motion-Bibliothek gebraucht, ist sie eine npm-Abhängigkeit, die der Astro-Build selbst
  bündelt — niemals ein `<script src="https://...">`-Tag zu einem fremden Host.
- **npm** für Abhängigkeiten. Keine weiteren Build-Tools nebenher.
- Formatierung über Prettier mit der offiziellen Astro-Plugin-Konfiguration (wird in
  Schritt 01 eingerichtet).

## Projektstruktur

```
src/
  pages/
    index.astro          # einzige Seite; Impressum/Datenschutz als eigene Routen
    impressum.astro
    datenschutz.astro
  sections/               # je eine Datei pro Seitenabschnitt (Hero, Werkschau, Kontakt)
  components/             # wiederverwendbare Bausteine (Card, ThemeToggle, VideoEmbed, ...)
  data/                   # alle Inhalte: Projekte, Reisefotos, Kontakt-Links, Texte
  assets/                 # Bilddateien für astro:assets (Image/getImage) — nie public/
  styles/
    tokens.css            # alle Design-Variablen (Farbe, Abstand, Typografie, Motion)
    base.css              # Reset, globale Grundformate
  fonts/                  # selbst gehostete Variable-Font-Dateien (woff2)
public/                   # statische Dateien ohne Verarbeitung (Favicon, robots.txt, OG-Bild)
docs/
  TASKS.md                # Bauplan mit Schritten und Gates
  progress.md             # laufender Stand; erste Leseanweisung jeder Sitzung
```

Inhalte gehören nach `src/data/`, niemals direkt ins Markup der Sektionen.

## Harte Regeln (kein Ermessen)

- **Keine externen Requests zur Laufzeit.** Keine Google Fonts, keine CDNs, keine
  Analytics/Tracking-Skripte, keine Embeds (Vimeo/YouTube/Spotify o.ä.), die ohne
  vorherigen Klick des Besuchers laden. Grund: DSGVO-Konformität ohne Cookie-Banner.
  Jeder Build wird mit geöffnetem Netzwerk-Panel geprüft — es darf vor jeder Interaktion
  ausschließlich an die eigene Domain gehen.
- **Jeder Design-Wert ist eine CSS-Variable.** Farben, Abstände, Schriftgrößen, Radien,
  Animationsdauern, Easing-Kurven stehen in `src/styles/tokens.css`. Kein Hex-Code, kein
  rohes `px`- oder `ms`-/`s`-Literal in Komponenten- oder Sektions-CSS — immer
  `var(--token-name)`.
- **Beide Themes (hell/dunkel) werden immer gemeinsam gepflegt.** Ein Token, das nur in
  einem Theme definiert ist, ist ein Fehler, keine spätere Aufgabe.
- **Platzhalter sind markiert, nie erfunden.** Fehlt ein Name, ein Projekttitel, ein
  Jahr, eine Impressumsangabe: `TODO(content): <was fehlt>` im Code UND Eintrag im
  Platzhalter-Register unten. Niemals einen plausiblen Wert raten oder einsetzen.
- **`prefers-reduced-motion: reduce` schaltet Animationen ab**, nicht nur langsamer.
  Das ist ein A11y-Gate, keine Design-Entscheidung.
- **Animiert werden ausschließlich `transform`, `opacity`, `filter`.** Niemals `width`,
  `height`, `top`, `left`, `margin` animieren (Layout-Thrashing, schlecht für CLS).
- **Bilder laufen über `astro:assets`** (`<Image>` / `getImage`), nie ein rohes `<img>`
  mit einer Datei direkt aus `public/` für Inhaltsbilder (Poster-Frames, Fotos). Icons
  und Favicon sind davon ausgenommen.
- **Code, Dateinamen, CSS-Klassen, Variablennamen und Commit-Messages: Englisch.**
  Sichtbare Seitentexte, diese Datei und `docs/TASKS.md`: Deutsch.
- **Videos niemals direkt eingebettet.** Siehe „Video-Konzept" unten — immer
  Zwei-Klick-Lösung.

## Design-System

Verbindlicher Gestaltungsrahmen. Die Verbote stehen wörtlich wie vom Auftraggeber
festgelegt; Typografie, Farbe und Layout wurden am 2026-10-31 mit dem Nutzer für das
System **„Sucher"** (Kamera-Sucher/Field-Monitor) neu gefasst. Richtungsvertrag:
`.impeccable/surfaces/src-pages-index-astro.md`, Produktgrundlage: `PRODUCT.md`.

> **Forbidden:** No Inter, Roboto, Arial, or default system fonts. No purple-to-blue
> gradients, no centered default heroes, no three-card icon rows with identical padding.
>
> **Typography:** Ausdruck entsteht durch extremen Gewichtskontrast und Präzision,
> nicht durch eine auffällige Schrift. Eine saubere, selbst gehostete Grotesk an beiden
> Gewichtsenden (200 vs. 800), eine Monospace nur für Messwerte.
>
> **Color & Theme:** Commit to a single dominant color with one sharp, high-contrast
> accent. Store everything in CSS variables.
>
> **Layout & Spacing:** Avoid strict symmetrical grids everywhere. Emphasize whitespace
> and a calmly broken grid: few, deliberate offsets instead of one in every section.

Konkretisierung für dieses Projekt:

- **Schrift:** Hanken Grotesk (Variable Font) als einzige Textschrift, Gewichte
  200 / 400 / 800: 800 für Headlines, 200 für Sublines/Claims daneben, 400 nur für
  Fließtext (200 ist bei 17 px Fließtext zu dünn). Nie die Stufen dazwischen.
- **Messwerte:** Martian Mono (Variable Font) ausschließlich für Messwerte (Jahr, Rolle,
  Dauer), in einer einzigen Label-Größe, Versalien, Tabellenziffern. Kein Mono als
  „Technik-Kostüm" für andere Texte.
- Beide als `woff2` in `src/fonts/` selbst gehostet, per `@font-face` eingebunden —
  keine `<link>`-Einbindung von fonts.googleapis.com.
- **Theme:** zwei vollständige Farbsätze (hell/dunkel) in `tokens.css`, je Rolle ein Paar
  über `light-dark()` plus `@supports`-Rückfall für Browser ohne `light-dark()`. Start
  richtet sich nach `prefers-color-scheme`, manueller Umschalter überschreibt und merkt
  sich die Wahl. Kreideweiß (hell) bzw. Monitor-Schwarz (dunkel) als Fläche, Tinte nahezu
  rein, **ein einziges Aufnahme-Rot** als Akzent, nur für „aktiv/aufnahmebereit"
  (Fokusring, Mail-Kontakt mit Aufnahmepunkt, Fortschrittslinie). Kein zweiter Akzentton.
- **Form:** Radius 0 überall; das einzige Runde ist der Aufnahmepunkt. Haarlinien-
  Eckwinkel statt Kästen. Aktiv = geschlossener Rahmen (durchgezogene Linie), inaktiv =
  Eckwinkel — Zustand über die Linienart, nicht über eine zweite Farbe. Ausnahme
  Video-Poster (Nutzerentscheidung 2026-11-14): dort kein geschlossener Rahmen, der
  aktive Zustand ist die Verriegelung der Eckwinkel.
- **Raster:** jeder Abstand ein Vielfaches von 4 px (`--space-*`). Gemeinsames
  12-Spalten-Raster, ruhig gebrochen: wenige bewusste Versatzbewegungen (Hero-Claim,
  Werkschau, Kontakt) statt in jeder Sektion. Gemeinsamer Grundtakt `--space-section`,
  Dichte variiert bewusst (luftige Werkschau; der dichte Lebenslauf als Gegenpol entfiel
  mit Schritt 45, die Seite ist eine reine Projektschau: Hero → Werkschau → Kontakt).
  Kein Abschnitt sieht aus wie der vorherige nur mit anderem Text.
- **Hierarchie:** `h2` (`--font-size-heading`) ist größer als jeder Text ihrer Sektion.
  Keine Abschnittsnummern, keine Kicker über Überschriften.

**So nicht** (konkrete Negativbeispiele, zur Selbstprüfung vor jedem Commit):
1. Ein zentrierter Hero mit Logo oben, Headline mittig, Subline darunter, Button darunter
   — das Standardmuster jedes Template-Baukastens.
2. Drei (oder vier) gleich breite Karten mit Icon oben, Titel, Text, identischem
   Innenabstand, in einer Reihe.
3. Ein Verlauf von Violett nach Blau als Hintergrund oder Button-Farbe.

## Animation & Motion

Ausdrucksstarke, ausgeprägte Bewegung ist gewollt und Teil des Produkts. **Bei einem
echten Konflikt zwischen Optik und Performance-Kennzahl gewinnt die Optik** — Lighthouse
ist hier Richtwert, kein Gesetz. Das hebt aber die folgenden Grenzen nicht auf, die
unabhängig vom Performance-Score gelten:

- Keine Layout-Sprünge (CLS) durch Animation — das ist ein Stabilitätsfehler, kein
  Stilmittel. Siehe Regel „nur `transform`/`opacity`/`filter`" oben.
- `prefers-reduced-motion: reduce` schaltet ab, siehe harte Regeln.
- Eine Motion-Bibliothek ist erlaubt (z. B. für Scroll-Choreografie), wird aber immer als
  npm-Paket gebündelt, nie per CDN geladen — sonst verletzt sie die DSGVO-Regel.
- Bevorzugte Technik: native CSS Scroll-Driven Animations
  (`animation-timeline: view()`/`scroll()`), mit `IntersectionObserver` als Fallback für
  Browser ohne Unterstützung. Erst wenn das nicht reicht, eine Bibliothek erwägen.

## Video-Konzept

Projekte sind Video-/Filmarbeiten. Eingebunden wird ausschließlich als **Zwei-Klick-Embed**:

1. Auf der Seite liegt zunächst nur ein optimiertes Poster-Frame (über `astro:assets`)
   plus Titel und ein sichtbarer Play-Button.
2. Ein Hinweistext erklärt, dass ein Klick den Player des externen Anbieters
   (Vimeo/YouTube) nachlädt und dabei eine Verbindung zu dessen Server herstellt.
3. Erst der Klick lädt das `<iframe>`/den Player nach. Vor diesem Klick darf im
   Netzwerk-Panel keine Anfrage an den externen Anbieter sichtbar sein.
4. Kein Autoplay beim Laden der Seite. Erst der Klick des Besuchers auf das Poster startet die Wiedergabe direkt (mit Ton, Nutzerentscheidung 2026-11-14), damit kein zweiter Klick im Player nötig ist.
5. Der Hero zeigt **kein** bewegtes Showreel — er ist rein typografisch (siehe
   Design-System). Bewegung im Hero kommt ausschließlich aus CSS/Scroll-Motion, nicht aus
   Video.
6. `videoUrl` in `src/data/projects.ts` ist eine fertige, datenschutzfreundliche
   Embed-URL (`player.vimeo.com/video/{id}` oder `www.youtube-nocookie.com/embed/{id}`),
   kein gewöhnlicher Watch-Link. Die Komponente prüft das gegen eine Host-Allowlist;
   keine eigene Plattform-Erkennung/URL-Umwandlung. Liegt keine gültige URL vor, zeigt
   der Klick eine Zwischenmeldung statt eines `<iframe>` mit kaputter Quelle.

## Barrierefreiheit & Mobil (Gates)

- Semantische Landmarks (`header`, `main`, `nav`, `footer`, Sektionen mit `<section>`
  und `aria-label`/Heading).
- Sichtbarer Fokusring auf allen interaktiven Elementen, Tastaturpfad erreicht jedes
  interaktive Element in sinnvoller Reihenfolge.
- Kontrast mindestens WCAG AA — **in beiden Themes separat geprüft**.
- Alt-Texte für alle Inhaltsbilder; dekorative Bilder mit leerem `alt=""`.
- Fehlerfrei und ohne horizontalen Scroll ab 360 px Breite.
- Touch-Ziele mindestens 44×44 px.

## SEO & Metadaten

- `<html lang="de">`.
- Pro Seite: `<title>` und Open-Graph-Bild (eigen gehostet, kein externer Bildgenerator).
  Keine Meta-Description (Nutzerentscheidung 2026-11-15, Schritt 48).
- Strukturierte Daten vom Typ `Person`.
- Sitemap wird vom Astro-Build erzeugt.
- Eine sinnvolle, lineare Überschriftenhierarchie (`h1` einmal, dann `h2` pro Sektion).

## Abnahmeprüfung durch einen unabhängigen Agenten

Nach jedem Schritt, **vor** dem Commit, prüft ein frischer Agent die Umsetzung gegen die
Anforderungen. Hartes Gate: ohne Urteil „bestanden" kein Commit, kein nächster Schritt.

- Diese Datei autorisiert die Nutzung des Agent-Tools ausdrücklich für diesen Zweck.
- Start als Typ `general-purpose` (nicht `Explore` — der ist für Code-Review und
  Spezifikationsabgleich nicht vorgesehen).
- Der Agent arbeitet **nur lesend**: Dateien lesen, Befehle zur Prüfung ausführen (z. B.
  `npm run build`), nichts ändern. Befunde behebt die Hauptsitzung.
- Er bekommt **keine** Zusammenfassung des Gebauten, keine Begründungen aus der Sitzung,
  keine Behauptung, das Gate sei erfüllt — er muss selbst nachvollziehen, nicht
  bestätigen, was ihm gesagt wird.
- Bei „nicht bestanden": beheben, dann ein *neuer* Agent prüft erneut. Wiederholen bis
  „bestanden".

Prompt-Vorlage (Platzhalter `<NN>`/`<Name>` ausfüllen):

```
Du bist unabhängiger Prüfer für das Repo D:\Projects\BastiWebsite.
Es wird behauptet, Schritt <NN> aus docs/TASKS.md sei fertig. Prüfe das selbst nach.

Lies zuerst:
- D:\Projects\BastiWebsite\CLAUDE.md (vollständig)
- D:\Projects\BastiWebsite\docs\TASKS.md, Abschnitt "<NN> — <Name>"

Sieh dir dann den tatsächlichen Zustand an:
- git status und git diff (bzw. git show für bereits committete Arbeit)
- die betroffenen Dateien selbst

Prüfe konkret:
1. Ist das Gate des Schritts erfüllt? Führe die nötigen Befehle selbst aus
   (z. B. npm run build) und urteile nach der Ausgabe, nicht nach Behauptung.
2. Ist jeder Punkt der "Umfang"-Liste des Schritts umgesetzt?
3. Wird eine der harten Regeln aus CLAUDE.md verletzt?
4. Wird gegen "Design-System" oder die "So nicht"-Liste verstoßen (bei UI-Arbeit)?
5. Wurde Arbeit aus späteren Schritten vorgezogen (siehe "Nicht tun")?
6. Wurden Inhalte erfunden statt als TODO(content) markiert?

Regeln für dich:
- Nur lesen und Befehle ausführen. Ändere keine Datei.
- Keine Verbesserungsvorschläge zum Stil, die nicht in CLAUDE.md gefordert sind.
- Bei Unsicherheit urteile streng: lieber ein Befund zu viel als eine durchgelassene
  Regelverletzung.

Antworte in dieser Form:
URTEIL: BESTANDEN | NICHT BESTANDEN
BEFUNDE:
- Datei:Zeile — verletzte Regel (Zitat aus CLAUDE.md) — was konkret falsch ist
GEPRÜFTE BEFEHLE:
- <Befehl> → <Ergebnis>
```

## `docs/progress.md` pflegen

Zweck: eine spätere Sitzung soll in zwei Minuten arbeitsfähig sein, ohne den Verlauf neu
erschließen zu müssen. Feste Abschnitte, in dieser Reihenfolge:

```markdown
# progress.md — Stand des Projekts

Letzte Aktualisierung: YYYY-MM-DD
Modus: Interaktiv | Autonomer Nachtlauf aktiv seit <Zeitstempel>

## Aktueller Stand
Zwei bis vier Sätze: was fertig ist, was gerade läuft, was als Nächstes dran ist.

## Nächster Schritt
Schritt NN — Name. Gate: … . Erster konkreter Handgriff: … .

## Abgeschlossene Schritte
| Schritt | Datum | Abnahme | Commit |

## Offene Entscheidungen des Nutzers
Blockierende Punkte, die nur der Auftraggeber beantworten kann (z. B. Akzentfarbe),
inklusive Fragen, die der Entscheidungs-Agent im Nachtlauf nicht sicher entscheiden
konnte (siehe „Autonomer Nachtlauf").

## Autonome Entscheidungen
Log der vom Entscheidungs-Agenten getroffenen Entscheidungen: Schritt, Zeitstempel,
Entscheidung, Begründung. Nur im Nachtlauf relevant, bleibt als Nachvollzug stehen.

## Nachtlauf-Protokoll
Fortlaufendes, zeitgestempeltes Log eines Nachtlaufs (ergänzen, nicht überschreiben):
ein bis zwei Zeilen pro Ereignis — Schritt begonnen, Abnahmerunde X: Ergebnis,
Entscheidung getroffen, Schritt committet, Nachtlauf beendet (Grund).

## Erkenntnisse für spätere Sitzungen
Was nicht aus dem Code hervorgeht: Paketversionen, Fallstricke, bewusst verworfene Wege.

## Letzte Abnahmeprüfung
Datum, geprüfter Schritt, Urteil, noch offene Befunde.
```

Fortschreiben: nach jedem abgeschlossenen Teilschritt aus der „Umfang"-Liste eines
Schritts, und zwingend bevor eine Sitzung endet — auch mitten in einem Schritt. Ein
Abbruch mitten in der Arbeit darf nie dazu führen, dass diese Datei den letzten Stand
nicht mehr zeigt.

## Arbeitsteilung mit Subagenten

Zweck: das Kontextfenster der Hauptsitzung klein halten, ohne Projektwissen zu
verlieren. Das Wissen steckt nicht im Chatverlauf, sondern in `CLAUDE.md`,
`docs/TASKS.md` und `docs/progress.md` — jeder Agent liest es sich selbst an. Die
Hauptsitzung orchestriert, verifiziert und committet; sie liest so wenig wie möglich
selbst.

**Drei Rollen, nie dieselbe Instanz für zwei davon:**

- **Umsetzungs-Agent** (`general-purpose`): baut einen Schritt. Bekommt nur die
  Schrittnummer und den Verweis auf die drei Dokumente, nicht deren Inhalt. Darf
  Dateien ändern, aber **nicht committen** und **`docs/progress.md` nicht selbst
  fortschreiben** (sonst schreiben zwei Stellen gleichzeitig daran). Er berichtet
  stattdessen zurück.
- **Entscheidungs-Agent** (`general-purpose`, `model: "opus"`): bei echten
  Interpretationsfragen, siehe „Autonomer Nachtlauf".
- **Prüf-Agent** (`general-purpose`, pro Runde frisch): hartes Gate, siehe
  „Abnahmeprüfung durch einen unabhängigen Agenten". Nie der Agent, der gebaut hat.

**Ablauf je Schritt:**

1. Hauptsitzung liest nur den Kopf von `docs/progress.md` und den betreffenden
   Abschnitt in `docs/TASKS.md`.
2. Umsetzungs-Agent beauftragen.
3. Dessen Bericht entgegennehmen. Selbst nur verifizieren, nicht nachlesen:
   `git status`, `git diff --stat`, `npm run build`, `npx astro check`.
4. Prüf-Agent beauftragen (hartes Gate, 5-Runden-Limit).
5. Befunde gehen an einen **frischen** Umsetzungs-Agenten, mit dem Prüfbericht
   wörtlich im Auftrag.
6. Erst nach „bestanden": Hauptsitzung schreibt `docs/progress.md` und
   `docs/TASKS.md` fort und committet.

**Der Bericht des Umsetzungs-Agenten enthält knapp:** geänderte/neue Dateien; jede
getroffene Design-Entscheidung in einem Satz; das Ergebnis der eigenen Gate-Prüfung
mit Befehl und Ausgabe; offene Punkte und Risiken.

**Kontext, der nur im Bericht stand, ist verloren.** Alles, was eine spätere Sitzung
braucht — Paketversionen, Fallstricke, bewusst verworfene Wege —, trägt die
Hauptsitzung in „Erkenntnisse für spätere Sitzungen" nach. Musste ein Agent etwas
wissen, das in keinem der drei Dokumente stand, gehört genau das dort hinein.

**Nach einem abgebrochenen Agenten** (Fehler, Limit, Abbruch) immer `git status` und
`git diff` prüfen, bevor etwas festgeschrieben wird: Agenten setzen für Tests
temporäre Werte ein und können sie bei einem Abbruch nicht mehr zurücknehmen. Eine
Suche nach bekannten Teststrings greift ins Leere — der Agent benutzt eigene.

## Autonomer Nachtlauf

Ein vom Nutzer explizit aktivierter Modus, in dem mehrere Schritte aus `docs/TASKS.md`
hintereinander ohne Zwischen-Rückfrage durchlaufen werden. Aktiviert durch eine klare
Aufforderung des Nutzers (z. B. „lass die Schritte automatisch durchlaufen"), nicht von
selbst. Solange aktiv, trägt `docs/progress.md` oben
`Modus: Autonomer Nachtlauf aktiv seit <Zeitstempel>`. Jede neue Nutzer-Nachricht beendet
den Modus sofort — zurück zu „fragen, nicht annehmen", mit einer Zusammenfassung dessen,
was in der Zwischenzeit passiert ist.

**Was sich ändert:**

- **Kein Stopp zwischen Schritten.** Nach einem committeten, abgenommenen Schritt wird
  sofort mit dem nächsten offenen Schritt aus `docs/TASKS.md` weitergemacht — derselbe
  zehnstufige Arbeitsablauf, unverändert.
- **Die Umsetzung läuft über Subagenten** (siehe „Arbeitsteilung mit Subagenten"),
  damit die Hauptsitzung über viele Schritte hinweg arbeitsfähig bleibt.
- **Unklarheiten gehen zuerst an den Entscheidungs-Agenten**, nicht an den Nutzer.
  Beauftragt beim Implementieren (Schritt 4), sobald eine echte
  Interpretations-/Gestaltungsfrage auftritt, die weder durch die
  Platzhalter/`TODO(content)`-Regel noch durch eine bestehende Vorgabe in dieser Datei
  schon entschieden ist. `general-purpose`, `model: "opus"`:

  ```
  Du triffst eine Projektentscheidung für D:\Projects\BastiWebsite im Rahmen eines
  autonomen Nachtlaufs. Kein Mensch ist gerade erreichbar.

  Lies zuerst vollständig:
  - D:\Projects\BastiWebsite\CLAUDE.md
  - D:\Projects\BastiWebsite\docs\TASKS.md, Abschnitt "<NN> — <Name>"
  - D:\Projects\BastiWebsite\docs\progress.md

  Die konkrete Unklarheit:
  <präzise Beschreibung der Gabelung + die erwogenen Lesarten/Optionen>

  Entscheide, wenn möglich, im Sinne des Projektziels aus CLAUDE.md (Design-System,
  harte Regeln, bisherige Entscheidungen wie das Design-System "Sucher"). Bevorzuge die Option,
  die sich am leichtesten wieder ändern lässt, falls beide gleich gut vertretbar sind.

  Entscheide NICHT, sondern sag das klar, wenn:
  - echte Nutzerpräferenz nötig ist, die sich nicht aus CLAUDE.md ableiten lässt (reine
    Geschmacksfrage ohne Richtungsvorgabe im Dokument), UND
  - eine falsche Entscheidung teuer rückgängig zu machen wäre.

  Antworte in GENAU einer dieser beiden Formen:

  ENTSCHEIDUNG: <gewählte Option in einem Satz>
  BEGRÜNDUNG: <woraus aus CLAUDE.md/progress.md sich das ableitet>

  oder

  FRAGE AN NUTZER: <präzise, mit den konkreten Optionen>
  BEGRÜNDUNG: <warum hier keine sichere Projektziel-Ableitung möglich ist>
  VORLÄUFIGER DEFAULT: <was die Session bis zur Antwort trotzdem bauen soll, und warum
  das die sicherste/reversibelste Wahl ist>
  ```

  Bei „ENTSCHEIDUNG": damit weiterbauen, Eintrag unter „Autonome Entscheidungen" in
  `docs/progress.md`. Bei „FRAGE AN NUTZER": Frage wortwörtlich unter „Offene
  Entscheidungen des Nutzers" in `docs/progress.md` festhalten, **trotzdem** mit dem
  genannten vorläufigen Default weiterbauen, als „vorläufig, siehe offene Frage"
  markiert — die Pipeline blockiert nicht wegen einer einzelnen Frage.
- **Prüf-Limit: 5 Runden.** Erreicht ein Schritt 5 erfolglose Abnahmerunden
  („nicht bestanden" trotz Behebung der genannten Befunde), wird er nicht weiter
  versucht. Letzter Prüfbericht wortwörtlich unter „Blockierter Schritt" in
  `docs/progress.md`, Nachtlauf endet dort vollständig (spätere Schritte hängen vom
  blockierten ab — ein Überspringen wäre Qualitätsverlust).
- **Budget-Sicherung.** Vor jedem neuen Schritt: verbleibendes Token-Budget aus der
  Systemmeldung prüfen. Unter ~1,5 Mio. verbleibend: Nachtlauf sauber beenden statt
  einen Schritt zu beginnen, der nicht mehr fertig werden könnte.
- **Stopp-Bedingungen** (jede beendet den Nachtlauf, mit Notiz in `docs/progress.md`):
  alle Schritte bis 14 fertig · Prüf-Limit erreicht · Budget-Sicherung greift · neue
  Nutzer-Nachricht.

**Was sich NICHT ändert:** die unabhängige Abnahmeprüfung bleibt ein hartes Gate mit
frischem Agenten pro Runde; es werden weiterhin nie Inhalte erfunden (Platzhalter/
`TODO(content)` wie immer); Design-System, harte Regeln und „Nicht tun" gelten
unverändert; ein Schritt = ein Commit.

## Definition „fertig"

- `npm run build` läuft ohne Fehler und ohne Warnungen durch.
- Keine Fehler oder Warnungen in der Browser-Konsole.
- Netzwerk-Panel zeigt vor jeder Nutzerinteraktion ausschließlich Requests an die eigene
  Domain.
- Das Gate des bearbeiteten Schritts aus `docs/TASKS.md` ist erfüllt.
- Kein `TODO` im bearbeiteten Modul außer registrierten `TODO(content)`-Platzhaltern.
- Die unabhängige Abnahmeprüfung hat „bestanden" geurteilt.
- `docs/progress.md` ist fortgeschrieben.

## Nicht tun

- Keine Sektion oder Komponente bauen, deren Schritt in `docs/TASKS.md` noch nicht dran
  ist.
- Kein Backend, kein Kontaktformular mit Server-Anbindung.
- Kein Cookie-Banner — wird durch die DSGVO-Regel (keine externen Requests vor Klick)
  unnötig. Entsteht doch ein Bedarf dafür, ist das ein Zeichen, dass eine andere Regel
  verletzt wurde, nicht dass ein Banner fehlt.
- Keine zweite Sprachfassung.
- Keine Unterseiten außer Impressum, Datenschutz und der 404-Fehlerseite (404-Seite:
  Nutzerentscheidung 2026-11-14).
- Keine Inhalte erfinden (siehe harte Regeln) — auch keine „realistischen" Platzhalter
  wie erfundene Firmennamen oder Telefonnummern.

## Platzhalter-Register

Offene Inhalte, die vor dem Launch von Basti geliefert werden müssen. Jeder Eintrag
entspricht mindestens einem `TODO(content):` im Code.

| Bereich | Fehlende Angabe | Betrifft |
|---|---|---|
| Identität | ~~Vollständiger Name~~ — gesetzt: „Sebastian Roth“ (von Basti geliefert 2026-11-15) | Hero, `Person`-Metadaten, Footer |
| Identität | ~~Claim/Einzeiler für den Hero~~ — gesetzt 2026-11-15: Alter (beim Build aus dem nicht veröffentlichten Geburtsdatum berechnet), Bad Tölz, Ausbildungswunsch (Nutzerentscheidung) | Hero |
| Identität | ~~Domain~~ — gesetzt: `https://bastiwebsite.pages.dev` (keine gekaufte Domain, Nutzerentscheidung 2026-11-14) | Meta-Tags, Open-Graph-URLs, Sitemap-Basis |
| Design | ~~Konkrete Akzentfarbe~~ — entschieden: Design-System „Sucher" (Aufnahme-Rot auf Kreideweiß/Monitor-Schwarz, 2026-10-31; ersetzt „Arbeitsindigo"), siehe `PRODUCT.md` und `src/styles/tokens.css` | `tokens.css` |
| Über mich | ~~Biografietext~~ — entfallen: Sektion „Über mich" gestrichen (reine Projektschau, Nutzerentscheidung 2026-11-15, Schritt 45) | — |
| Über mich | ~~Profilbild (optional)~~ — entfallen mit der Sektion „Über mich" (Schritt 45) | — |
| Projekte | ~~Jahr je Projekt~~ — entfallen: kein Jahr, Messwert-Zeile gestrichen (Nutzerentscheidung 2026-11-15, Schritt 48); Titel, Poster, Embed-URL der drei YouTube-Videos gesetzt am 2026-11-14, Rolle entfällt | — |
| Timeline | ~~Stationen (Jahr, Titel, Beschreibung)~~ — entfallen: Sektion „Lebenslauf" gestrichen (reine Projektschau, Nutzerentscheidung 2026-11-15, Schritt 45) | — |
| Reisefotos (Werkschau) | ~~Ortsname für Foto 05–10~~ — entfallen: diese Fotos bleiben ohne Ort (Nutzerentscheidung 2026-11-15, Schritt 48). 01–02 Rio sicher erkannt; 03 Rio und 04 Viña del Mar nur vermutet — Bestätigung durch Basti bleibt offener Prüfpunkt, kein Platzhalter | Filmstreifen (zugänglicher Name je Bild, Messwert-Zeile, Großansicht) |
| Kontakt | ~~E-Mail-Adresse~~ — gesetzt: `rothbas16@gmail.com` (von Basti geliefert 2026-11-15) | Kontakt-Sektion, Impressum, Datenschutz (übernehmen `contact.email`) |
| Kontakt | ~~Profil-Links (z. B. Instagram, Vimeo, LinkedIn)~~ — entfallen: einziger Kontaktweg ist die E-Mail, kein `sameAs` im JSON-LD (Nutzerentscheidung 2026-11-15, Schritt 48) | — |
| Rechtliches | ~~Impressumsangaben nach § 5 DDG und § 18 Abs. 2 MStV~~ — gesetzt 2026-11-15: Name und Wohnanschrift; keine Telefonnummer veröffentlicht, zweiter Kontaktweg als Satz „Telefonnummer auf Anfrage per E-Mail“ (Nutzerentscheidung, EuGH C-298/07) | `src/data/legal.ts`, `impressum.astro` |
| Rechtliches | Datenschutzerklärung: Entwurf steht (2026-11-14, keine Rechtsberatung); offen ist nur die Freigabe durch Basti. E-Mail-Anbieter aus der Adresse abgeleitet: Gmail/Google Ireland; Aufsichtsbehörde aus der Anschrift: BayLDA (2026-11-15) | `src/data/legal.ts`, `datenschutz.astro` |
| Meta | ~~Meta-Description (ca. 150 Zeichen)~~ — entfallen: keine Description-Tags (Nutzerentscheidung 2026-11-15, Schritt 48) | — |
| Meta | ~~Open-Graph-Bild~~ — gesetzt 2026-11-15: typografisch, Name in Hanken Grotesk 800 mit rotem Aufnahmepunkt auf Monitor-Schwarz (Schritt 48; neu erzeugen siehe `docs/deploy.md`) | `public/og-image.png`, Meta-Tags |
| Meta | ~~Favicon~~ — gesetzt 2026-11-15: roter Aufnahmepunkt (Schritt 48) | `public/favicon.svg` |
