# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Ausbilderinnen, Ausbilder und Personalverantwortliche von Betrieben, die eine
Ausbildungsstelle im Video-/Medienbereich vergeben. Sie öffnen die Seite meist aus einer
Bewerbung heraus (Link im Anschreiben oder Lebenslauf), vergleichen mehrere Bewerbungen
und wollen schnell einschätzen: Wer ist das, was hat er schon gemacht, kann man ihm
etwas anvertrauen?

Secondary: Kontakte aus Bastis Umfeld, die seine Arbeiten sehen wollen.

## Product Purpose

Persönliche Single-Page-Website von Basti als Portfolio zur Bewerbung um eine
Ausbildungsstelle, als reine Projektschau: Hero (Name, Claim, Mail) → Werkschau (Videos
und Filmstreifen) → Kontakt. Lebenslauf und „Über mich“ gibt es nicht
(Nutzerentscheidung 2026-11-15). Erfolg heißt: Die Lesenden nehmen ihn als verlässlichen, ernsthaften
Bewerber wahr, sehen seine bisherigen Videoarbeiten und nehmen Kontakt auf.

## Positioning

Ein Einsteiger ohne festgelegte Genre-Richtung, der bereits eigenständig Videos umgesetzt
hat. Die Seite soll Verlässlichkeit vermitteln („mit dem läuft es ruhig und
professionell"), nicht eine fertige künstlerische Handschrift behaupten.

## Capabilities and Constraints

- Deutschsprachig, eine Seite plus Impressum und Datenschutz, statisch gehostet (Astro).
- Keine externen Requests vor Nutzerinteraktion (DSGVO ohne Cookie-Banner); Videos nur
  als Zwei-Klick-Embed.
- Regeln und Stack im Detail: `CLAUDE.md`.

## Brand Commitments

- Ton: ruhig, sorgfältig, glaubwürdig in Inhalt und Gestaltung (Nutzerangabe,
  2026-10-31).
- Bewegung: ausdrucksstarke, ausgeprägte Bewegung ist gewollt (siehe `CLAUDE.md`
  „Animation & Motion“), lenkt aber nie von den Arbeiten ab (Nutzerentscheidung,
  2026-10-31).
- Gewünschter Gesamteindruck laut Nutzer: modern, minimalistisch, hohe Kontraste, edel.

## Evidence on Hand

Bestätigte Arbeiten: drei YouTube-Videos in der Werkschau (Titel, Poster und Embed-URL
gesetzt am 2026-11-14; ohne Jahresangabe, Schritt 48). Ein Reisevlog wird nicht gezeigt
(Nutzerentscheidung 2026-11-14). Stattdessen belegen Reisefotos (zehn Fotos mit Alt-Texten,
Ort nur bei Foto 01–04, Schritt 48) als Filmstreifen in der Werkschau unter den Videos, dass er dort war.
Name, Claim und E-Mail sind gesetzt (2026-11-15); Profil-Links entfallen (Schritt 48).
Stand der Inhalte: Platzhalter-Register in `CLAUDE.md`. Nichts darf erfunden werden.
Biografie und Lebenslauf-Stationen werden nicht mehr gebraucht: Die Seite ist eine reine
Projektschau (Nutzerentscheidung 2026-11-15).

## Product Principles

1. Die Arbeiten führen, die Oberfläche tritt zurück.
2. Verlässlichkeit zeigen statt behaupten: sauber, konsistent, fehlerfrei.
3. Schnell erfassbar für jemanden, der viele Bewerbungen sichtet.
4. Ehrlich mit dem Stand: Einsteiger, keine aufgeblasenen Ansprüche.

## Accessibility & Inclusion

WCAG AA in beiden Themes, Tastaturbedienbarkeit, `prefers-reduced-motion` schaltet
Animation ab, ab 360 px Breite ohne horizontalen Scroll (Details: `CLAUDE.md`).
