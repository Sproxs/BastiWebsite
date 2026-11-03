# Konzept: Reise-Galerie „Fester Sucher“, als Teil der Werkschau

> **Ersetzt durch `2026-11-03-reise-galerie-filmstreifen-design.md`** (Nutzerentscheidung
> 2026-11-03, Schritt 30). Der Slider aus den Schritten 25–29 ist zurückgebaut; dieses
> Dokument bleibt nur als Nachvollzug stehen.

## Context

Basti möchte die Bewerbungsseite um eine kleine Fotoausstellung ergänzen. Die Fotos sind
von **derselben Reise wie der Reisevlog** in der Werkschau. Zweck laut Nutzer:
**Persönlichkeit zeigen**, also wer Basti ist und wo er war. Fotografisches Können steht
dabei nicht im Vordergrund. Ausgearbeitet mit `superpowers:brainstorming`,
`impeccable` (shape, Projektkontext, Surface-Brief `src-pages-index-astro`, Modus
**Experience**: das Werk führt, die Oberfläche tritt zurück) und `emil-design-eng`
(Bewegungsentscheidungen). Die Galerie **erweitert die bestehende Welt „Sucher“**
(impeccable: INCUMBENT_WORLD, in-world extension). Sie bringt keinen neuen Look.

## Job, Publikum, Ergebnis

- **Wer:** Ausbildende, die viele Bewerbungen sichten (PRODUCT.md). Sie kommen von den
  Videos in der Werkschau.
- **Ergebnis:** In 20–30 Sekunden ein persönlicher Eindruck: ruhig, sorgfältig, ein Mensch
  mit Blick für Orte. Die Galerie darf **nicht lauter sein als die Videos**.
- **Produktspezifische Wahrheit:** Die Fotos sind das Gegenstück zum Vlog derselben
  Reise. Bewegtbild und Standbild zeigen dieselbe Welt.

## Entschieden vom Nutzer (2026-11-01)

- 6–10 Fotos dieser einen Reise, jedes mit **Ortsname**.
- **Teil der Werkschau:** ein Block am Ende von `<section id="werkschau">`, nach den
  Videos, mit einer **`h3`**-Überschrift. Kein eigener Eintrag in der Navigation; die
  Navigation bleibt bei 4 Zielen (die mobile Leiste passt bei 320 px nur mit 4).
- **Desktop/Tablet:** Seitwärts-Fahrt. Die Bühne bleibt beim Scrollen stehen (sticky),
  die Fotos fahren horizontal durch.
- **Handy:** Wisch-Reihe mit Einrasten pro Bild, keine gekoppelte Fahrt.
- **Zentraler Moment „Fester Sucher“:** Ein Sucher-Rahmen steht fest in der Bühnenmitte,
  die Fotos ziehen hindurch. Das Foto im Rahmen ist voll da, die anderen sind
  zurückgenommen. Ort und `n/N` stehen als Messwert am Rahmen.
- Überschrift bleibt `TODO(content)`. Fotos, Orte und Alt-Texte sind vorerst markierte
  Platzhalter.
- Kleiner Querverweis zum Reisevlog.

## Ausgestaltung (meine Entscheidungen, zur Prüfung)

**Sucher-Logik aus dem Design-System, konsequent angewandt:**
- Der feste Rahmen nutzt `Viewfinder.astro`. Die Galerie hat zwei Zustände, die dem
  Design-System folgen („aktiv = geschlossener Rahmen, inaktiv = Eckwinkel“):
  - **Ein Foto sitzt mittig im Rahmen:** Der Rahmen **schließt sich** zur
    durchgezogenen Linie (bestehende Keyframes/Transitions `motion-frame-close/open`
    wiederverwenden). Das Foto ist bei voller Deckkraft.
  - **Zwischen zwei Fotos:** offene Eckwinkel. Alle Fotos sind zurückgenommen (neues
    Token `--gallery-dim-opacity`, Kontrast der Ortslabels bleibt davon unberührt).
- Der Rahmen bleibt Tinte, **kein Rot**. Rot bleibt „aufnahmebereit“ (Mail-Kontakt).
- **Einheitliches Format 3:2** für alle Fotos (`object-fit: cover`, optionaler Fokuspunkt
  je Foto als `object-position` in den Daten). Grund: Ein fester Rahmen verlangt feste
  Bildmaße. Gemischte Hoch/Quer-Formate würden den Rahmen leer lassen oder überlaufen.
  Das ersetzt die frühere Idee mit gemischten Formaten.
- **Messwert-Zeile** unter dem Rahmen: `ORT · 3/8` in `.readout` (Martian Mono,
  Versalien, Tabellenziffern), linksbündig am Rahmen.
- Auf dem Handy gilt **dasselbe Konzept**: Die Wisch-Reihe rastet mittig ein
  (`scroll-snap-align: center`), der Rahmen liegt fest über der Mitte der Reihe, und die
  Messwert-Zeile steht darunter. Das gibt ein Bild auf allen Geräten.

**Bewegung (emil-design-eng):**
- Die Fahrt ist an das Scrollen gekoppelt: `translateX` über eine `view-timeline` des
  hohen Außencontainers, **linear**, CSS-only. Sie beginnt mit Foto 1 im Rahmen und endet
  mit dem letzten Foto im Rahmen; danach scrollt die Seite normal weiter.
- Rahmen schließen/öffnen und Abdunkeln laufen als **Transitions, keine Keyframes**
  (unterbrechbar, weil der Zustand beim Scrollen schnell hin und her wechseln kann).
  Schließen mit `--duration-state` + `--ease-in-out`, Öffnen schneller mit
  `--duration-fast` (asymmetrisch: das System antwortet schnell). Die Deckkraft folgt mit
  `--ease-hover`.
- Messwert-Zeile wechselt **ohne Animation**. Sie ändert sich sehr oft, deshalb würde jede
  Animation träge wirken.
- **Kein `blur` auf Fotos** (bestehende Regel in motion.css: blur nur auf Text). Keine
  Hover-Effekte, denn die Fotos sind nicht interaktiv. Kein Stagger, kein Scale-Zoom.
- Die `h3` bekommt `data-sharpen` wie die Sektionsüberschriften, damit die Galerie zum
  Rest passt.

**Zustandserkennung (JS, klein):** In `src/scripts/motion.ts` (oder einem eigenen
kleinen Modul, das dort gestartet wird) erkennt ein `IntersectionObserver` bzw. eine
Messung pro Scroll-Frame, welches Foto der Rahmenmitte am nächsten ist. Er setzt
`data-gallery-state="locked|between"` und `data-current` und schreibt Ort und `n/N` in
die Messwert-Zeile. Das folgt dem bestehenden Muster: erst lesen, dann schreiben, keine
geerbten Custom Properties pro Frame.

**Robustheit:**
- **Ohne JS:** Die Fahrt läuft trotzdem, alle Fotos sind voll sichtbar, der Rahmen zeigt
  statische Eckwinkel. Die Messwert-Zeile wird ausgeblendet, bis das Script sie aktiviert.
  Jedes Foto hat sein eigenes, visuell verstecktes `figcaption` mit dem Ort.
- **Ohne `animation-timeline`** (z. B. Firefox): Es gilt die Wisch-Reihe mit Sucher auf
  allen Breiten. Die Fahrt wird nicht per JS nachgebaut.
- **`prefers-reduced-motion: reduce`:** Wisch-Reihe, keine Transitions, nichts wird
  abgedunkelt (alle Fotos voll). Rahmen statisch, Messwert-Zeile aktualisiert sich trotzdem
  (das ist keine Bewegung).
- **Screenreader:** Die Messwert-Zeile ist `aria-hidden` (sonst würde sie beim Scrollen
  ständig vorgelesen). Die Galerie ist `role="region"` mit `aria-labelledby` auf die `h3`,
  jedes Foto ein `<figure>` mit Alt-Text und Ort.
- **Tastatur:** Die Wisch-Reihe ist fokussierbar (`tabindex="0"`, sichtbarer Fokusring)
  und scrollt mit den Pfeiltasten. Im Sticky-Modus genügt normales Scrollen.
- **Vlog-Verweis:** `Project` bekommt ein optionales `id` (Anker auf dem `<article>`),
  die Galerie-Daten ein `relatedProjectId`. Ohne echten Treffer wird **kein Link**
  gerendert (Lehre 3 in progress.md). Der Verweis steht nach der Fahrt, nicht in der Bühne.

## Nicht-Ziele / Anti-Ziele

- **Nicht-Ziele:** Lightbox/Großansicht, Pfeile oder Punkte, Filter, mehrere Reisen,
  EXIF, Download, eigener Navigationseintrag, Unterseite.
- **Anti-Ziele** (gescheitert, auch wenn es technisch läuft): Man hängt beim Scrollen fest
  oder es ruckelt. Ein Template-Karussell. Rot oder Glas als Dekoration in der Galerie.
  Die Galerie ist lauter als die Videos. Die ganze Seite scrollt horizontal. Layoutsprünge.

## Constraints (CLAUDE.md, verbindlich)

- Bilder über `astro:assets` mit responsiven Größen und `loading="lazy"`. Ausnahme ist
  höchstens das erste Bild, falls es im Rahmen sofort sichtbar ist.
- Alle neuen Werte als Tokens in `tokens.css`, hell und dunkel gemeinsam: Bühnenhöhe,
  Fotobreite, Abstand zwischen Fotos, Scroll-Strecke je Foto und Abdunkelung.
- Inhalte in `src/data/gallery.ts`.
- Nur `transform`/`opacity` animieren, CLS = 0. Ab 360 px kein horizontaler Seiten-Scroll.
  Kontrast AA in beiden Themes, Fokusring sichtbar.
- Nav, `sections.ts` und `Header.astro` bleiben unverändert. Die aktive Markierung
  „Werkschau“ und die Fortschrittslinie müssen bei der längeren Werkschau korrekt bleiben
  (prüfen, nicht umbauen).

## Betroffene Dateien

- **neu:** `src/components/TravelGallery.astro`, `src/data/gallery.ts`,
  Platzhalterbild 3:2 in `src/assets/` (klar generisch, wie `poster-placeholder.png`)
- **geändert:** `src/sections/Werkschau.astro` (Galerie-Block nach `.works__list`, `id` auf
  `<article>`), `src/data/projects.ts` (optionales `id`), `src/styles/tokens.css`,
  `src/styles/motion.css` (Fahrt, Rahmen-Zustände, reduzierte Bewegung),
  `src/scripts/motion.ts` (Zustandserkennung)
- **wiederverwendet:** `Viewfinder.astro`, `.readout`, `isPlaceholder()`-Muster aus
  `Werkschau.astro`, `motion-frame-close/open`, Lese-/Schreib-Trennung aus `motion.ts`
- **Doku:** Platzhalter-Register in `CLAUDE.md` (Fotos, Orte, Alt-Texte, Überschrift,
  Vlog-Zuordnung), `PRODUCT.md` „Evidence on Hand“ (Reisefotos), Surface-Brief
  `.impeccable/surfaces/src-pages-index-astro.md` (STORY um die Galerie ergänzen),
  `docs/TASKS.md` neuer Schritt

## Vorgehen nach Freigabe

1. Konzept als `docs/superpowers/specs/2026-11-01-reise-galerie-design.md` ablegen.
2. Mit `superpowers:writing-plans` die Schritte in `docs/TASKS.md` schreiben
   (bestehendes Format: Zweck, Umfang, Grenzen, Gate). Voraussichtlich zwei Schritte,
   wegen der 300-Zeilen-Grenze:
   - **25 – Galerie-Grundlage:** Daten, Komponente, Wisch-Reihe mit festem Sucher und
     Messwert-Zeile auf allen Breiten, reduzierte Bewegung, Vlog-Verweis, Doku/Register
   - **26 – Seitwärts-Fahrt:** Sticky-Bühne und Scroll-Timeline ab Tablet, Rahmen-
     Zustände und Abdunkeln als Transitions, Firefox-Rückfall
3. Umsetzung nach CLAUDE.md: Umsetzungs-Agent, der vor UI-Änderungen
   `impeccable/reference/craft-floor.md` liest, dann unabhängige Abnahme mit frischem
   Agenten, `progress.md` und ein Commit pro Schritt.

## Verifikation (Gate-Entwurf)

- `npm run build` ohne Warnungen, `npx astro check`, `prettier --check`,
  `.agents/skills/impeccable/scripts/impeccable detect --json` auf den geänderten Dateien.
- **1024/1440 px:** Die Bühne bleibt stehen, Foto 1 bis N laufen durch den festen Rahmen.
  Rahmen geschlossen, wenn ein Foto mittig ist, Eckwinkel dazwischen. Danach geht es normal
  weiter zum Lebenslauf. Kein Festhängen, CLS = 0.
- **320/360/390/430 px:** Die Wisch-Reihe rastet mittig ein, der Rahmen sitzt auf dem
  Foto, `ORT · n/N` stimmt. Kein horizontaler Seiten-Scroll, die untere Nav ist
  unverändert, „Werkschau“ ist während der Galerie aktiv.
- **Reduzierte Bewegung (emuliert):** Wisch-Reihe, keine Transitions, keine Abdunkelung.
- **Firefox bzw. ohne `animation-timeline`:** Wisch-Reihe funktionsfähig. **Ohne JS:**
  Fahrt bzw. Reihe sichtbar, keine verwaiste Messwert-Zeile.
- **Tastatur:** Fokusring auf der Reihe, Pfeiltasten scrollen. Screenreader liest Alt-Text
  und Ort je Foto, ohne Dauerdurchsagen.
- Netzwerk nur eigene Domain, Konsole leer, Kontrast AA hell und dunkel (auch die
  Ortslabels). Screenshots hell und dunkel, Desktop-Fahrt bei Anfang, Mitte und Ende.
- Vlog-Link mit Platzhalterdaten **nicht** gerendert. Mit einer Test-`id` springt er
  korrekt (Testwert danach zurücknehmen).
- `dist/` enthält neue `TODO(content)` nur an registrierten Stellen.
