# progress.md — Stand des Projekts

Letzte Aktualisierung: 2026-11-15, Sitzungsende (Plan „versandfest“: 38–43, 45, 48 fertig und live; **Schritt 46 umgesetzt, aber uncommittet und noch nicht abgenommen** — Abnahme wurde zum Sitzungsende abgebrochen; als Nächstes: 46 abnehmen → 47 → 44)
Modus: Interaktiv (Autonomer Nachtlauf beendet am 2026-10-14, alle Schritte 01–14 fertig; Schritt 15 interaktiv am 2026-10-20)

## SOFORT LESEN — Einstieg für die nächste Sitzung

1. **Alle Schritte 01–43, 45 und 48 sind fertig, unabhängig abgenommen, committet und gepusht** (Cloudflare Pages deployt jeden Push auf `master` automatisch; nach einem Push die Live-Seite prüfen) auf https://bastiwebsite.pages.dev (Domain gesetzt, keine gekaufte). Audit in `docs/audit.md`, Deploy und Go-live-Checkliste in `docs/deploy.md`.
2. **Inhalte:** Seit Schritt 48 (Nutzerentscheidung 2026-11-15) gibt es keine Inhalts-Platzhalter mehr; `npm run verify:release` (bzw. `node scripts/verify-release.mjs --no-build`, Exit-Code direkt lesen) muss Exit 0 melden — maßgeblich ist allein seine Ausgabe, hier steht bewusst keine Befundzahl. **Nicht vom Wächter erfasst** (feste Liste, bleibt offen bis abgehakt; deckt sich inhaltlich mit `docs/deploy.md`):
   - Bastis Bestätigung der nur vermuteten Orte von Foto 03 (Rio de Janeiro) und 04 (Viña del Mar);
   - Bastis Freigabe von Impressum und Datenschutzerklärung (inkl. „Telefonnummer auf Anfrage“, siehe „Offene Entscheidungen“);
   - Einverständnis der erkennbaren Personen auf Foto 05/06 (Fragebogen Frage 12);
   - Test auf echten Geräten (Fragebogen Frage 26, `docs/audit.md` „Checkliste echtes Gerät“);
   - Kontrast der Play-Buttons gegen die echten Poster-Frames (seit Schritt 13 offen, mit den echten YouTube-Postern noch nicht neu gemessen — Prüfpunkt für Schritt 44);
   - YouTube-Einstellungen der drei Videos (öffentlich oder nicht gelistet, „Einbetten zulassen“; `docs/deploy.md` Go-live-Checkliste Punkt 6);
   - Stand-Datum der Datenschutzerklärung (`legal.datenschutzStand`) vor dem Go-live aktualisieren;
   - Cloudflare-Auftragsverarbeitungsvertrag (DPA) fürs Konto bestätigen und DPF-Liste (Cloudflare, Google) prüfen (Fragebogen Frage 20/21);
   - Cloudflare-Skripteinbindungen auf der Live-Seite aus (Web Analytics, Zaraz, Rocket Loader, Email Obfuscation; der Wächter prüft nur `dist/`).
   Diese Liste deckt sich inhaltlich mit „Nicht vom Wächter erfasst“ in `docs/deploy.md`; bei Änderungen beide anpassen.

   Fragebogen: `docs/content-request.md`. Entfallen: Biografie, Profilbild, Timeline (Schritt 45).
3. **Vor dem Go-live (Schritt 44):** zuerst Schritte 46 (Hero im Querformat) und 47 (geplanter Rebuild für das Alter im Claim), siehe „Nächster Schritt“. Für 44 muss `npm run verify:release` Exit 0 melden (seit Schritt 48 erfüllt) und die Liste „Nicht vom Wächter erfasst“ abgehakt sein; danach Live-Prüfung laut `docs/deploy.md`.
4. **Nach einem abgebrochenen Agenten immer `git status`/`git diff` prüfen** (Agenten hinterlassen Testwerte).
5. **Projekte eingepflegt (2026-11-14, Inhalt, kein TASKS-Schritt):** drei YouTube-Videos von Basti in `src/data/projects.ts` (Titel wörtlich von YouTube, youtube-nocookie-Embed-URLs). Poster = YouTube-Vorschaubilder, einmalig nach `src/assets/poster-*.jpg` geladen (Live-Laden von i.ytimg.com hätte die DSGVO-Regel verletzt; Bike-packing hat kein maxres-Bild, daher sddefault 640×480 auf 640×360 beschnitten, Letterbox entfernt). Feld `role` entfernt (Nutzerentscheidung: Basti hat alles selbst gemacht). Jahr: entfällt seit Schritt 48 (vorher `TODO(content)`) (Upload-Datum 2026-11-12 ist nicht das Projektjahr). Bike-packing ist laut Nutzer NICHT der Reisevlog des Filmstreifens. Unabhängige Abnahme 2026-11-14: bestanden (ein veralteter Kommentar in VideoEmbed.astro danach korrigiert).
6. **Video-Klick startet sofort (2026-11-14, Nutzerentscheidung):** Der YouTube-Player zeigte nach dem Poster-Klick nur erneut Vorschaubild + eigenen Play-Knopf („es passiert nichts“). Jetzt hängt `VideoEmbed.astro` beim Klick `autoplay=1` an und setzt `allow="autoplay; …"`; das Video startet direkt mit Ton. CLAUDE.md „Video-Konzept“ Punkt 4 entsprechend geändert (kein Autoplay beim Laden, Klick startet mit Ton). Ältere Einträge hier („allow ohne autoplay“, „paused=true“) sind damit überholt. Unabhängige Abnahme: bestanden.
7. **Reine Projektschau (2026-11-15, Nutzerentscheidung, Schritt 45):** Sektionen „Lebenslauf“ und „Über mich“ ganz entfernt (nicht in den Hero gefaltet). Seite: Hero → Werkschau → Kontakt; Navigation: Werkschau · Kontakt. Gelöscht: `src/sections/Lebenslauf.astro`, `src/sections/UeberMich.astro`, `src/data/timeline.ts`, `src/data/about.ts`; Anker `#ueber-mich`/`#lebenslauf` gibt es nicht mehr. Basti muss Biografie, Profilbild und Stationen nicht mehr liefern. Umgesetzt in einem eigenen Worktree (Branch `step-45-project-showcase`), weil parallel eine andere Sitzung Schritt 42 baute; nach dessen Commit in `master` gemergt (Konflikt nur in `docs/progress.md`).
8. **Hero-Claim gesetzt (2026-11-15, Inhalt aus der parallelen Sitzung, Commit `07b4ff6`):** Claim = Alter, Herkunft Bad Tölz, Ausbildungswunsch (Nutzerentscheidung). Das Alter berechnet `ageAtBuild()` in `src/data/site.ts` beim Build aus dem Geburtsdatum (Datum des Build-Tags fest in `Europe/Berlin`; laut paralleler Sitzung mit 14 Randfällen getestet, u. a. um den Geburtstag herum). Das Geburtsdatum ist eingetragen, steht aber nur im Code des privaten Repos, nicht in `dist/` und nicht auf der Seite. Folge der statischen Seite: Nach Bastis Geburtstag stimmt das Alter erst nach einem neuen Build/Deploy — dafür Schritt 47 (geplanter Rebuild, siehe „Offene Entscheidungen“).

## Aktueller Stand

Stand 2026-11-15: Die Seite ist technisch versandfest (Schritte 38–42) und eine reine Projektschau (Schritt 45). Alle Inhalte sind gesetzt oder entfallen (Schritt 48: Name, Impressum, E-Mail, „Telefonnummer auf Anfrage per E-Mail“, Hero-Claim gesetzt; Meta-Description, Jahre, Profil-Links, Orte 05–10 entfallen; Favicon und Vorschaubild endgültig); `npm run verify:release` meldet Exit 0. Offen sind nur die Punkte „Nicht vom Wächter erfasst“ (SOFORT LESEN Punkt 2). Als Nächstes 46 → 47 → 44.

Historisch (Nachtlauf 2026-10, zur Nachvollziehbarkeit):

Der Nachtlauf hat **Schritt 03 bis 08 vollständig abgearbeitet** (jeweils implementiert,
unabhängig abgenommen, committet) und **Schritt 09 implementiert**, dessen Abnahme aber
nicht mehr abschließen können — der Prüf-Agent lief in ein API-Session-Limit
(zurückgesetzt 11:00 Europe/Berlin). Das ist eine Umgebungsgrenze, kein Qualitätsproblem:
der Prüfer hatte bis zum Abbruch keinen Befund gemeldet, und die Selbstprüfung von
Schritt 09 war sauber (siehe Protokoll).

Commits: `957cb5f`, `a5d0708`, `5452202`, `618add7`, `553876f`, `c2d8902`, `1dae854`,
`72df505` (Schritte 01–08) sowie der Schritt-09-Commit (siehe Tabelle unten).

Drei Lehren aus dem Nachtlauf, die für die restlichen Schritte gelten:
1. Bei dynamisch erzeugtem DOM immer die computed styles/boundingBox messen, nicht nur
   Funktion und Netzwerk — Astros CSS-Scoping greift dort nicht (Schritt 07).
2. Beim Vereinfachen von Selektoren die Spezifität mitprüfen und Mobil-Resets am echten
   Breakpoint nachmessen (Schritt 08, selbst verursachte Regression).
3. Platzhalterdaten dürfen nie zu echten Links/Quellen werden — `href`/`src` mit einem
   `TODO(content)`-String erzeugen 404s auf der eigenen Domain. Etablierte Linie:
   validieren und sonst sichtbaren Platzhaltertext statt eines kaputten Elements
   rendern (Schritte 07 und 09).
Gebaut in Schritt 02: `src/styles/tokens.css` (vollständige Token-Sätze hell/dunkel:
Farbe, Abstand, Radius, Border/Focus-Ring, Sizing, Measure, Schriftgrößen, Line-Height,
Motion), `src/styles/base.css` (`@font-face` für beide selbst gehosteten Variable Fonts
+ Reset), `src/components/ThemeToggle.astro` (Umschalter mit `localStorage`-Persistenz).
Die Abnahme brauchte vier Runden — nicht weil Substanzielles fehlte, sondern weil die
harte „jeder Design-Wert ist ein Token"-Regel in der Praxis sehr wörtlich gilt: Runde 1
fand rohe `px`/`ms`-Literale, Runde 2 (bei zu eng gefasster erster Suche) zusätzlich
`rem`-Literale, Runde 3 ein unitless `line-height: 1.5`. Runde 4 (zeilenweise, mit
explizitem Auftrag zur Vollständigkeit) fand nichts mehr. **Für künftige Schritte:**
bei der Selbstprüfung vor der Abnahme nicht nur nach `px`/`ms`/Hex grep-en, sondern nach
JEDER Einheit (`rem`, `em`, `vw`, `vh`, …) UND nach unitless Werten, die eine bewusste
Design-Entscheidung kodieren (z. B. `line-height`), bevor der Prüf-Agent beauftragt wird
— spart Runden. Strukturelle/intrinsische Werte (`margin:0`, `max-width:100%` auf
`img`, `border-radius:50%` für einen Kreis, Font-Fähigkeitsbereiche wie
`font-weight:200 800`) sind zurecht von der Tokenpflicht ausgenommen.

**Hinweis aus der 4. Prüfrunde (kein Schritt-02-Befund, aber vormerken):**
`--color-muted` unterschreitet auf hellem Grund WCAG AA für Fließtext (4.17:1 statt
4.5:1 nötig) — Token wird aktuell nirgends verwendet, daher kein Blocker, aber vor dem
ersten echten Einsatz (vermutlich Schritt 05 „Über mich" oder Schritt 13 Audit) den
Wert in `tokens.css` nachschärfen. (Historisch: erledigt in Schritt 13, hell auf 5.07:1.)

## Nächster Schritt

**Wiedereinstieg (2026-11-15, Sitzungsende):** Im Arbeitsbaum liegt die uncommittete Umsetzung von Schritt 46 (`src/sections/Hero.astro`, `src/styles/tokens.css`, +50 Zeilen: Höhen-Media-Query `(max-height: 30rem) and (orientation: landscape)`, Tokens `--font-size-display-compact`, `--font-size-claim-compact`, Variante von `--size-viewfinder`). Selbstprüfung des Umsetzers bestanden (Build, check, Prettier, Wächter Exit 0; Chromium/WebKit: Mail-Kontakt bei 844×390/740×360/568×320 im ersten Bildschirm, Hochformat/Desktop pixelgleich). Erster Handgriff: frischen Prüf-Agenten für Schritt 46 beauftragen (Vergleich gegen HEAD `cb228d7`), bei „bestanden“ committen und pushen. Danach Schritt 47: Secret `CF_PAGES_DEPLOY_HOOK` ist schon gesetzt, Workflow fehlt noch. Parallele Sitzung „reduce-page-to-project-showcase“ hat zugesagt, nur nach Absprache zu committen; vor jedem Commit `git diff --cached` prüfen.

Reihenfolge (Nutzerentscheidung 2026-11-15): erst Schritt 48 (Platzhalter entfernen), dann 46, dann 47, dann 44. Gates jeweils laut `docs/TASKS.md` (46 und 47 stehen dort).

1. **Schritt 46 — Hero im Querformat korrigieren:** kompakter nur bei niedriger Bildschirmhöhe; Hochformat und Desktop unverändert. Erster Handgriff: Hero-Unterkante bei 844×390 und 568×320 nachmessen (Ausgangswerte siehe „Offene Entscheidungen“).
2. **Schritt 47 — Geplanter Rebuild:** automatischer Neubau einmal im Jahr am Geburtstag kurz nach Mitternacht (Europe/Berlin) plus Absicherungslauf am selben Tag und manueller Start, damit das Alter im Claim stimmt. Erster Handgriff: Abschnitt 47 in `docs/TASKS.md` lesen.
3. **Schritt 44 — Go-live.** Gate laut `docs/TASKS.md` 44 („wie Umfang, auf der Live-Domain“): Inhalte in `src/data/*`, Platzhalter-Register leer, `site.domain` gesetzt (erledigt), Cloudflare-Skriptinjektionen aus (Web Analytics, Zaraz, Rocket Loader, Email Obfuscation; `docs/deploy.md`), `npm run verify:release` = 0 Befunde, die vom Wächter nicht erfassten Punkte aus „SOFORT LESEN“ Punkt 2 erledigt (inkl. Play-Button-Kontrast gegen die echten Poster), Live-Prüfung, Gesamtabnahme durch frischen Prüf-Agenten, Tag `v1.0-bewerbung`, Release-Freeze in `docs/deploy.md`. Inhalte sind seit Schritt 48 vollständig; offen sind nur die Punkte „Nicht vom Wächter erfasst“. Erster konkreter Handgriff: Fragebogen `docs/content-request.md` prüfen (welche Fragen erledigt sind, steht in seiner Einleitung), die interne Abgleichstabelle entfernen, als teilbares Claude-Dokument anlegen (Nutzerwunsch „beides“) und an Basti geben.

Hinweis aus der Abnahme der Inhaltspflege (Commit `b83eef6`, parallele Sitzung, 4. Runde bestanden) für Bastis Freigabe: Der Gmail-Absatz der Datenschutzerklärung verweist nicht auf „Übermittlung in die USA“.

## Abgeschlossene Schritte

| Schritt | Datum | Abnahme | Commit |
|---|---|---|---|
| 01 — Projektgerüst | 2026-10-11 | Bestanden (2. Prüfrunde, siehe unten) | `957cb5f` |
| 02 — Design-Tokens & Schriften, Theme-Umschalter | 2026-10-11 | Bestanden (4. Prüfrunde, siehe unten) | `a5d0708` |
| 03 — Inhaltsmodell & Platzhalterdaten | 2026-10-11 | Bestanden (1. Prüfrunde) | `5452202` |
| 04 — Layout-Hülle + typografischer Hero | 2026-10-11 | Bestanden (2. Prüfrunde) | `618add7` |
| 05 — Sektion „Über mich" | 2026-10-11 | Bestanden (1. Prüfrunde) | `553876f` |
| 06 — Werkschau | 2026-10-12 | Bestanden (1. Prüfrunde) | `c2d8902` |
| 07 — Zwei-Klick-Video-Embed | 2026-10-12 | Bestanden (2. Prüfrunde) | `1dae854` |
| 08 — Timeline / Lebenslauf | 2026-10-12 | Bestanden (3. Prüfrunde) | `72df505` |
| 09 — Kontakt-Sektion | 2026-10-14 | Bestanden (3. Prüfrunde) | `94bb7a1` + Nachbesserung im Folgecommit `7748f28` |
| 10 — Impressum & Datenschutz | 2026-10-14 | Bestanden (1. Prüfrunde) | `cb9752b` |
| 11 — Motion-Schicht | 2026-10-14 | Bestanden (3. Prüfrunde) | `0089276` |
| 12 — SEO | 2026-10-14 | Bestanden (2. Prüfrunde) | `f9efd6b` |
| 13 — Audit | 2026-10-14 | Bestanden (1. Prüfrunde) | `8107229` |
| 14 — Deploy-Dokumentation | 2026-10-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 14" |
| 15 — Cloudflare-Pages-Konfiguration | 2026-10-20 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 15" |
| 16 — Design-System „Sucher" übernehmen | 2026-10-31 | Bestanden (1. Prüfrunde) | `152fa7b` |
| 17 — Header neu mit Sprungnavigation | 2026-10-31 | Bestanden (1. Prüfrunde) | `85b698d` |
| 18 — Rückfragen 16/17: deutsche Anker, „↗" | 2026-10-31 | Bestanden (1. Prüfrunde) | `bade2aa` |
| 19 — Bewegungsschicht: Kamera-Effekte | 2026-10-31 | Bestanden (2. Prüfrunde) | `ecad119` |
| 20 — Feinschliff Bewegung nach Nutzer-Feedback | 2026-10-31 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 20" |
| 21 — Polish: Abstände, Typo-Hierarchie, Standard-Stylings | 2026-10-31 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 21" |
| 22 — Glass-Utilities (Header, Poster-OSD) | 2026-11-01 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 22" |
| 23 — Glas sichtbarer (Blur+Sättigung, Lichtverlauf, Header-Zustand, Play-Knopf) | 2026-11-01 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 23" |
| 24 — Mobile Navigation als Glasleiste unten | 2026-11-01 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 24" |
| 25 — Reise-Galerie: Grundlage mit festem Sucher (Wisch-Reihe) | 2026-11-01 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 25" |
| 26 — Reise-Galerie: Seitwärts-Fahrt am Desktop | 2026-11-02 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 26" |
| 27 — Reise-Galerie: Foto zentriert sich beim Stillstand | 2026-11-02 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 27" |
| 28 — Reise-Galerie: Wisch-Reihe lebendig (Fotos atmen, Rahmen sucht) | 2026-11-02 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 28" |
| 29 — Reise-Galerie: Feinschliff nach Abnahme 28 | 2026-11-02 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 29" |
| 30 — Reise-Galerie neu: Slider zurückbauen, Filmstreifen am Reisevlog (statisch) | 2026-11-03 | Bestanden (1. Prüfrunde); Nachprüfung 2026-11-04 bestanden (2. Runde) | siehe Git-Log „Step 30" und „Step 30 follow-up" |
| 31 — Reise-Galerie: Großansicht „Monitor“ | 2026-11-04 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 31" |
| 32 — Reise-Galerie: Bewegung für Filmstreifen und Monitor | 2026-11-05 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 32" |
| 33 — Bewegung nachschärfen | 2026-11-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 33" |
| 34 — Monitor: sichtbare Knöpfe „Vorheriges/Nächstes Bild“ | 2026-11-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 34" |
| 35 — Reisefotos in „Über mich“, ohne Reisevlog | 2026-11-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 35" |
| 36 — Reisefotos unter die Videos | 2026-11-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 36" |
| 37 — Filmstreifen: Einlauf von links ab dem zweiten Streifen, Filmkante am Ende | 2026-11-14 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 37" |
| 38 — Versandfest I: Restbefunde & Worst-Case | 2026-11-14 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 38“ |
| 39 — Versandfest II: Cross-Browser & Mobil | 2026-11-14 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 39“ |
| 40 — Versandfest III: Hosting-Härtung | 2026-11-14 | Bestanden (4. Prüfrunde) | siehe Git-Log „Step 40“ |
| 41 — Versandfest IV: Rechtstexte (Entwurf) | 2026-11-15 | Bestanden (4. Prüfrunde) | siehe Git-Log „Step 41“ |
| 42 — Versandfest V: Release-Wächter | 2026-11-15 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 42“ |
| 45 — Reine Projektschau (Lebenslauf/Über mich entfernt) | 2026-11-15 | Bestanden (1. Prüfrunde) | siehe Git-Log „Step 45“ |
| 43 — Versandfest VI: Inhaltsabfrage an Basti | 2026-11-15 | Bestanden (2. Prüfrunde) | siehe Git-Log „Step 43“ |
| 48 — Restliche Platzhalter entfernen, Favicon und Vorschaubild endgültig | 2026-11-15 | Bestanden (Code 1. Runde, Doku-Nachprüfung) | siehe Git-Log „Step 48“ |

## Offene Entscheidungen des Nutzers

- **Schritt 47 vorbereitet (2026-11-15):** Deploy Hook im Cloudflare-Pages-Projekt vom Nutzer angelegt; die URL liegt nur als GitHub-Secret `CF_PAGES_DEPLOY_HOOK` im Repo `Sproxs/BastiWebsite` (gesetzt 2026-11-15) — nie in Dateien oder Commits. Wurde im Chat geteilt; bei Bedarf im Cloudflare-Dashboard neu erzeugen und das Secret ersetzen.
- **Entschieden 2026-11-15 (Schritt 48):** Für alle restlichen Inhalts-Platzhalter kommt nichts mehr; was rechtlich nicht nötig ist, wird entfernt (Meta-Description, Jahr je Video, Profil-Links, Orte 05–10). Favicon: roter Aufnahmepunkt (endgültig). Vorschaubild: typografisch aus Name + Aufnahmepunkt. Reihenfolge jetzt 48 → 46 → 47 → 44.
- **Entschieden 2026-11-15 — Alter im Hero-Claim nach dem Geburtstag:** Die Seite ist statisch, das beim Build berechnete Alter (`07b4ff6`) stimmt nach Bastis Geburtstag erst nach einem neuen Deploy. Erwogen: manuell per Cloudflare „Retry deployment“ oder geplanter Rebuild. **Entscheidung: geplanter Rebuild** (automatischer, zeitgesteuerter Neubau der Seite) — nicht täglich, sondern nur einmal im Jahr am Geburtstag kurz nach Mitternacht (Europe/Berlin), mit einem zweiten Absicherungslauf am selben Tag, dazu manueller Start. Umsetzung und Details: Schritt 47 in `docs/TASKS.md`.
- **Entschieden 2026-11-15 — Hero im Querformat:** Gemessen (parallele Sitzung): bei 844×390 rutscht der Mail-Kontakt im Hero halb unter die erste Bildschirmkante (Hero-Unterkante 405 → 448 px), bei 568×320 360 → 396 px. **Entscheidung: korrigieren** — kompakter nur bei niedriger Bildschirmhöhe, Hochformat/Desktop unverändert. Umsetzung als Schritt 46 in `docs/TASKS.md`.
- **Zweiter Kontaktweg im Impressum (2026-11-15):** Nutzerentscheidung (zuletzt, ersetzt „Zeile entfernen“ vom selben Tag): Im Impressum steht neben der E-Mail der Satz „Telefonnummer auf Anfrage per E-Mail“ (EuGH C-298/07: zweiter schneller Kontaktweg neben der E-Mail; ob „auf Anfrage“ genügt, ist rechtlich nicht sicher: nach der Abnahme von `ff84c99` ist „Nummer auf Anfrage“ nach EuGH C-298/07 eher die Antwort auf den Sonderfall als ein vollwertiger zweiter Weg (z. B. Formular) — bewusst so entschieden, Teil von Bastis Freigabe). Commit `ff84c99`. Umgesetzt von der parallelen Sitzung in `src/data/legal.ts` und der Register-Zeile in `CLAUDE.md`.

- **Entschieden 2026-11-14:** keine Domain kaufen → `site.domain = https://bastiwebsite.pages.dev` (gesetzt; Seite dort bereits öffentlich, noch mit sichtbaren Platzhaltern; Cloudflare setzt bereits `nosniff`, `Referrer-Policy` und einen NEL-Header an `a.nel.cloudflare.com` — für Datenschutz-Entwurf Schritt 41 relevant; unbekannte Pfade liefern dort 200 → Schritt 40); eigene 404-Seite ja (Schritt 40, CLAUDE.md „Nicht tun“ angepasst); Beispielimpressum mit sichtbar markierten Platzhaltern (Schritt 41). (Impressum: Wohnanschrift eingebaut am 2026-11-15, erledigt.)
- **Entschieden 2026-11-14 (Schritt 41, nach Prüfrunde 1):** Cloudflare-NEL-Header (`Nel`/`Report-To`) bleiben; die Datenschutzerklärung begründet die Speicherung der NEL-Anweisung im Browser nach § 25 Abs. 2 Nr. 2 TDDDG und nennt die Berichtsfelder vollständig bzw. mit „unter anderem“. Der Hinweis am Video-Poster wird präzisiert (YouTube/Google, mögliche Speicherung auf dem Gerät, Übermittlung in die USA, Link zur Datenschutzerklärung). Stand-Datum der Datenschutzerklärung ist ein echtes Datum, kein Platzhalter — vor dem Go-live (Schritt 44) aktualisieren.
- **Entschieden 2026-11-14 (Schritt 40, nach Prüfrunde 1):** CSP bleibt mit `style-src-attr 'unsafe-inline'` (Skripte nur per Hash, kein `unsafe-inline` für Skripte). Grund: Filmstreifen schreibt Bildpositionen/Streifenlage als `style`-Attribute aus dem Build; Umbau wäre riskant, Stilattribute führen keinen Code aus.

- **Design-System „Sucher" — in Schritt 16 umgesetzt** (2026-10-31). Rückfragen aus Schritt 16/17 vom Nutzer beantwortet (2026-10-31):
  - Anker-ids **deutsch** (sichtbar in der Adresszeile) → umgesetzt in Schritt 18: `#ueber-mich`, `#werkschau`, `#lebenslauf`, `#kontakt` (seit Schritt 45 nur noch `#werkschau`, `#kontakt`).
  - Externe Links mit **„↗"** statt „(öffnet neuen Tab)", Hinweis für Screenreader als visuell versteckter Text → umgesetzt in Schritt 18.
  - Umschalter-Label bleibt **„Dunkel"**; Mail-Kontakt im Hero (`.hero__contact`) **bleibt**.
  - Motion: `CLAUDE.md` „Animation & Motion" bleibt („ausdrucksstark"); stattdessen `PRODUCT.md` angeglichen (Bewegung ausdrucksstark, lenkt nie von den Arbeiten ab).
  Ursprünglicher Eintrag:
  Nutzer wollte das UI-System komplett erneuern (modern, minimalistisch, hohe Kontraste,
  edel, ein Akzent). Dabei neu bestätigt: Die Seite ist eine **Bewerbungsmappe für eine
  Ausbildungsstelle**, Zielgruppe sind Ausbildende statt Auftraggeber. Bestätigte
  Arbeiten: ein Reisevlog und ein Autotreffen-Video (ohne Details). Siehe `PRODUCT.md`.
  Gewählte Richtung (impeccable): Kamera-Sucher/Field-Monitor. Kreideweiß/Monitor-Schwarz,
  ein Aufnahme-Rot, Radius 0, Hanken Grotesk 200/800 + Martian Mono für Messwerte.
  Entwurf: `src/styles/tokens.next.css` (historisch; die Datei existiert nicht mehr, die Werte stehen seit Schritt 16 in `tokens.css`); Richtungsvertrag:
  `.impeccable/surfaces/src-pages-index-astro.md`. **Freigegeben** 2026-10-31 → als
  Schritt 16 in `docs/TASKS.md` angelegt (Header: Schritt 17);
  **Nachgeschärft 2026-10-31** nach Abgleich mit dem Audit (fehlende Befunde, 36 fehlende
  Tokens im Entwurf, kein Fließtextgewicht, kein light-dark()-Rückfall). Entscheidungen
  dazu: Auftraggeber-Zitat in CLAUDE.md wird für Sucher neu gefasst (Hanken Grotesk
  bleibt); gebrochenes Raster bleibt, aber ruhiger; Header sticky mit
  aria-current="location"; Fortschrittsbalken bleibt im Aufnahme-Rot. Selbst festgelegt
  (in TASKS.md begründet): kein Hamburger-Menü, kein weiches Scrollen bei Ankern. dabei `CLAUDE.md` (Zielgruppe,
  Design-System: Fonts, „Arbeitsindigo") anpassen, Fonts holen, Sektionen migrieren.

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
- ~~**Hoster**~~ — entschieden am 2026-10-20: **Cloudflare**. Kostenvergleich: Cloudflare
  Pages, Netlify Free und GitHub Pages kosten 0 €. Netlify Free hat eine harte Grenze von
  300 Credits pro Monat, danach geht die Seite offline. GitHub Pages ist bei gewerblicher
  Nutzung eine Grauzone. Vercel Hobby ist nicht für gewerbliche Nutzung erlaubt, Pro kostet
  20 $/Monat. Ausschlaggebend: Der Nutzer hat bereits einen Cloudflare-Account.
  **Variante: Cloudflare Pages** (Nutzerentscheidung 2026-10-20, „Dann lass das mit pages
  machen“). Cloudflare empfiehlt für neue Projekte inzwischen Workers mit Static Assets.
  Pages wird aber weiter voll unterstützt, ist für einen rein statischen Build einfacher
  (Git-Anbindung ohne `wrangler`-Konfiguration) und lässt sich später migrieren.
  Entschieden: keine gekaufte Domain, `https://bastiwebsite.pages.dev` (2026-11-14). Cloudflare als Hoster steht im Datenschutz-Entwurf (Schritt 41). Vor dem Go-live die offiziellen Cloudflare-Limits und -Bedingungen prüfen.
- Offene Inhalte stehen im Platzhalter-Register in `CLAUDE.md`; welche davon im Code noch
  fehlen, meldet `npm run verify:release` (keine Ist-Liste hier, siehe „SOFORT LESEN“
  Punkt 2). Entfallen sind Biografie, Profilbild und Timeline (Schritt 45). Sie blockieren
  nur Schritt 44.

## Autonome Entscheidungen

- **2026-10-14 03:15, Schritt 12:** Wie mit Platzhalter-Domain/-Name/-OG-Bild umgehen? **Entscheidung (Entscheidungs-Agent, opus):** (a) `@astrojs/sitemap` (nur Build-Zeit); `site` kommt aus `site.domain` per Validator in `site.ts` (https, parsebar, kein TODO); sonst reservierte Ersatz-Domain `https://example.invalid` (als TODO(content) markiert) — canonical/og:url/og:image/Sitemap leiten sich aus `Astro.site` ab. (b) Person-JSON-LD immer aus den Daten (`name` = `site.name` inkl. sichtbarem TODO-String, `sameAs` nur validierte Profil-Links, keine erfundenen Felder). (c) `public/og-image.png` 1200×630 als eindeutig generische Platzhaltergrafik, `og:image` absolut + width/height/alt (Alt = TODO-Platzhalter); Register bleibt offen. (d) Neues Feld `site.description` (TODO), neue Register-Zeile „Meta-Description"; `<title>`/`og:title` aus `site.name`, festes „Basti" in SiteShell entfällt. Begründung: nichts erfunden, keine 404s/Konsolenfehler, warnungsfreier Build, Gate prüfbar, echte Daten nur per Datenänderung. **Für Schritt 13:** `dist/` auf `example.invalid` und `TODO(content)` prüfen und im Audit-Bericht ausweisen; Favicon-404 (`/favicon.ico`) im Browser prüfen.

- **2026-10-14 03:50, Schritt 13:** `/favicon.ico` liefert 404 (Browser fragt es automatisch an) — verletzt „keine Fehler in der Browser-Konsole" der Definition „fertig". **Entscheidung (Hauptsitzung, nach Präzedenz Schritt 06/12 — kein Entscheidungs-Agent nötig, da keine neue Gestaltungsfrage):** generisches Platzhalter-Favicon als `public/favicon.svg` (flächig Arbeitsindigo, keine Initialen/kein Logo, nichts Erfundenes) plus `<link rel="icon" type="image/svg+xml">` in `SiteShell`; Register-Eintrag „Favicon" bleibt offen. Reversibel: eine Datei ersetzen. 

- **2026-10-12 00:10, Schritt 07:** Wie soll das Video-Embed mit fehlender echter URL
  und zwei möglichen Plattformen umgehen? **Entscheidung (zwei Teile):** (1) `videoUrl`
  wird als bereits fertige, datenschutzfreundliche Embed-URL behandelt — **keine**
  eigene Plattform-Erkennung/URL-Umwandlung, stattdessen Prüfung gegen eine
  Host-Allowlist (`player.vimeo.com`, `www.youtube-nocookie.com`). Begründung: welche
  Plattform Basti nutzt, ist eine Inhalts-, keine Designangabe — raten verbietet die
  harte Regel; eine still falsch gebaute Normalisierung (z. B. Fallback auf
  `youtube.com` statt `youtube-nocookie.com`) würde unentdeckt die härteste Regel des
  Projekts verletzen, weil es keine echte URL zum Gegenprüfen gibt. (2) Liegt keine
  Allowlist-konforme URL vor, rendert der Klick **kein** `<iframe>`, sondern eine
  sichtbare Zwischenmeldung — ein `<iframe src="TODO(content): …">` wäre eine
  404-Anfrage an die eigene Domain und würde Konsolenfehler erzeugen (verstößt gegen
  „Definition fertig"). Format ist jetzt in `projects.ts`, `CLAUDE.md`
  „Video-Konzept" (Punkt 6) und im Platzhalter-Register dokumentiert.

- **2026-10-12 00:00, Schritt 06:** `astro:assets` verlangt echte Bilddateien, aber
  jedes `projects[].poster` ist nur ein `TODO(content)`-String. **Entscheidung:** eine
  einzige, unmissverständlich generische Platzhaltergrafik (`src/assets/
  poster-placeholder.png`, damals flächig in Arbeitsindigo-Tönen — seit Schritt 16 neu erzeugt in Monitor-Schwarz mit Eckwinkeln, ohne Streifen —, „PLATZHALTER"-Beschriftung,
  diagonales Streifenmuster — kein Mock-Still) wird echt über `astro:assets`
  (`<Image>`) eingebunden, solange `poster` mit `TODO(content)` beginnt; die
  Projektdaten selbst bleiben unverändert Platzhalter. Begründung: Der Gate-Satz
  verlangt wörtlich eine funktionierende `astro:assets`-Pipeline, keine nur simulierte;
  eine erkennbar generische technische Platzhaltergrafik ist kein „erfundener Inhalt"
  im Sinne der harten Regel (die sich auf Personen-/Projekt-/Rechtsdaten bezieht).
  Reversibel: eine Datei + ein Import, sobald echte Poster vorliegen.

- **2026-10-11 23:25, Schritt 03:** Gilt das Gate „jeder Platzhalter aus dem Register
  hat eine `TODO(content):`-Markierung in `src/data/`" auch für die zwei
  „Meta"-Einträge (OG-Bild, Favicon), obwohl deren Dateien laut Schritt 12 erst später
  entstehen? **Entscheidung: Ja** — nur als Datenfeld (`site.meta.ogImage`/`favicon`)
  anlegen, keine Meta-Tags/Dateien vorziehen. Begründung: harte Regel in `CLAUDE.md`
  verlangt für jeden Register-Eintrag eine Code-Markierung; die Umfang-Liste von
  Schritt 03 nennt zwar „Domain" auch nicht explizit, aber die laufende Session hatte
  `domain` bereits konsistent aufgenommen — dieselbe Logik muss für OG-Bild/Favicon
  gelten. `docs/progress.md` hatte diese Lesart ohnehin schon vorweggenommen
  („… OG-Bild, Favicon … werden dort als TODO(content): eingesetzt").

## Nachtlauf-Protokoll

- 2026-10-11 23:10 — Nachtlauf gestartet. Arbeitsablauf-Erweiterung („Autonomer
  Nachtlauf" in `CLAUDE.md`, neue `progress.md`-Abschnitte) committet. Nächster Schritt:
  03 — Inhaltsmodell & Platzhalterdaten.
- 2026-10-11 23:25 — Schritt 03 implementiert: `src/data/{site,about,projects,timeline,
  contact,legal}.ts`. Entscheidungs-Agent zum Register-Scope befragt (siehe „Autonome
  Entscheidungen"), Ergebnis umgesetzt. `npx astro check` + Build + Prettier sauber.
- 2026-10-11 23:31 — Schritt 03: Abnahmeprüfung bestanden (1. Runde, keine Befunde,
  Entscheidung des Entscheidungs-Agenten fachlich bestätigt). Committet als `5452202`.
  Weiter mit Schritt 04 — Layout-Hülle + typografischer Hero.
- 2026-10-11 23:35 — Schritt 04 implementiert: `src/sections/Hero.astro` (asymmetrisches
  Grid, Name 800/Claim 200, kein Bild), `index.astro` neu zusammengesetzt
  (header/main/footer, ThemeToggle in den Header verschoben), `base.css` um
  Flex-Spalten-Layout ergänzt (Footer klebt nicht am kurzen Hero). Neue Tokens
  `--line-height-tight`, `--measure-page` proaktiv ergänzt, bevor geprüft wurde. Per
  Headless-Chromium visuell bestätigt: Desktop hell/dunkel deutlich asymmetrisch, Mobile
  360px bricht sauber um, keine externen Requests, keine Konsolenfehler. `astro check` +
  Build + Prettier sauber. Unabhängige Abnahmeprüfung wird beauftragt.
- 2026-10-11 23:40 — 1. Prüfrunde: NICHT BESTANDEN. Echter Fund: horizontaler Overflow
  bei 360px (`scrollWidth` 423px statt 360px) — `body { display:flex }` macht `main` zum
  Flex-Item mit `min-width:auto`, das nicht unter die intrinsische Breite eines langen
  Worts in der Hero-Headline schrumpft; derselbe Effekt auch bei `grid-template-columns:
  1fr` im Mobile-Breakpoint. Behoben mit `min-width: 0` auf `main` (base.css) und
  `minmax(0, 1fr)` statt `1fr` im Mobile-Grid (Hero.astro), plus `overflow-wrap:
  break-word` als Absicherung gegen künftige lange Einzelwörter. Selbst nachgemessen:
  `scrollWidth` jetzt exakt 360px. Zwei Nebenpunkte des Prüfberichts waren explizit kein
  Blocker: `docs/progress.md`-Prettier-Warnung ist vorbestehend/CRLF-bedingt (siehe
  frühere Runden), Grid-fr-Werte/`100dvh` wurden als strukturell eingestuft (Präzedenz
  aus Schritt 02). 2. Prüfrunde wird jetzt beauftragt.
- 2026-10-11 23:50 — Schritt 04: 2. Prüfrunde BESTANDEN (eigenständig an 320/360/768/
  1280px in beiden Themes nachgemessen, kein Overflow mehr). Ein nicht-blockierender
  Hinweis bestätigt: Grid-fr-Verhältnis (7:5) in Hero.astro bleibt strukturell/
  ungetokent, mit Vorbehalt geteilt, aber nicht als neue Regelverletzung gewertet.
  Committet als `618add7`. Weiter mit Schritt 05 — Sektion „Über mich".
- 2026-10-11 23:52 — Schritt 05 implementiert: `src/sections/UeberMich.astro`, bewusst
  anderes Raster als der Hero (schmale Überschrift links, Lesetext rechts in
  `--measure-md`-Breite statt vollbreitem Gewichtskontrast-Grid), `minmax(0, …)`-Lehre
  aus Schritt 04 direkt mit eingebaut. In `index.astro` eingebunden. Selbst geprüft:
  kein Overflow bei 320/360/768/1280px, `astro check`/Build/Prettier sauber.
  Unabhängige Abnahmeprüfung wird beauftragt.
- 2026-10-11 23:56 — Schritt 05: Abnahme BESTANDEN (1. Runde, keine Regelverletzung).
  Nicht-blockierender Design-Hinweis: Das Raster (Label links/Text rechts) ist
  konventioneller als der Hero, keine Überlappung/Versatz — zulässig, aber für die
  nächsten Sektionen (Werkschau, Timeline) bewusst mehr Variation anstreben, damit die
  Seite nach mehreren Schritten nicht gleichförmig wirkt. Committet als `553876f`.
  Weiter mit Schritt 06 — Werkschau.
- 2026-10-12 00:00 — Schritt 06 implementiert: `src/assets/poster-placeholder.png`
  (generiert via Scratch-Playwright-Screenshot einer HTML-Fläche, keine echte
  Projektgrafik), `src/sections/Werkschau.astro` (gestaffeltes 12-Spalten-Raster,
  bewusst nicht drei gleiche Karten in einer Reihe), `CLAUDE.md`-Projektstruktur um
  `src/assets/` ergänzt. `astro:assets` läuft nachweislich echt (Build optimiert PNG
  55kB zu WebP 8kB). Selbst geprüft: kein Overflow bei 320/360/1280px, keine externen
  Requests, beide Themes. `astro check`/Build/Prettier sauber. Unabhängige
  Abnahmeprüfung wird beauftragt.
- 2026-10-12 00:07 — Schritt 06: Abnahme BESTANDEN (1. Runde, keine Regelverletzung,
  Entscheidung zum Platzhalter-Poster fachlich bestätigt). Nicht-blockierend notiert:
  der `else`-Zweig in Werkschau.astro, der `project.poster` als rohen String direkt an
  `<Image>` übergibt, ist aktuell toter Code — wird relevant, sobald ein echter
  Poster-Pfad eingetragen wird (dann ggf. auf echten Asset-Import umstellen statt
  rohem String). Committet als `c2d8902`. Weiter mit Schritt 07 — Zwei-Klick-Video-
  Embed.
- 2026-10-12 06:30 — Schritt 07 implementiert: `src/components/VideoEmbed.astro`
  (Poster + Play-Button + Hinweistext, Klick lädt Player nach, Host-Allowlist,
  Zwischenmeldung statt kaputtem iframe). `Werkschau.astro` nutzt die Komponente
  statt des bisherigen reinen `<Image>`. Dabei den in der Schritt-06-Abnahme
  notierten toten Code-Zweig aufgelöst: `project.poster` als roher String kann von
  `astro:assets` grundsätzlich nicht optimiert werden (dafür braucht es immer einen
  statischen Import), deshalb jetzt ehrlich immer das Platzhalterbild plus Kommentar,
  wie der Austausch später aussehen muss — statt einer scheinbar funktionierenden,
  nie getesteten Verzweigung.
  **Gate selbst belegt** (Playwright): vor dem Klick 0 externe Requests; mit einer
  temporär eingesetzten, nicht committeten echten Test-URL nach dem Klick genau ein
  externer Host — `www.youtube-nocookie.com` — iframe-`allow` ohne `autoplay`. Danach
  Test-URL entfernt und per `diff` gegen Backup verifiziert, dass `projects.ts` wieder
  exakt dem Platzhalterstand entspricht. Unabhängige Abnahmeprüfung wird beauftragt.
- 2026-10-12 06:43 — Schritt 07, 1. Prüfrunde: NICHT BESTANDEN, zwei berechtigte
  Befunde. (1) `margin-left: 3px` am Play-Dreieck — rohes px-Literal, zurecht als
  bewusste optische Korrektur (= Design-Wert) eingestuft, nicht als struktureller
  Wert; behoben mit neuem Token `--optical-nudge`. (2) **Echter Funktionsfehler, den
  meine eigene Prüfung übersehen hatte:** Astro scoped Komponenten-CSS per
  `data-astro-cid-*`; per `document.createElement()` erzeugte Elemente bekommen dieses
  Attribut nicht, deshalb griffen `.video-embed__frame` und `.video-embed__fallback`
  **nie** — iframe rendete als gestauchte 653×154-Leiste mit UA-Rahmen, die
  Zwischenmeldung als 24px hohe Zeile statt als 16:9-Kasten. Behoben mit
  `.video-embed :global(…)` (global nur für die dynamisch erzeugten Kinder, verankert
  am gescopeten Container). Selbst nachgemessen: Fallback jetzt 653×367 mit
  gestricheltem Rahmen, iframe 653×367 mit `border-width: 0` und Radius.
  Zusätzlich aus den nicht-blockierenden Hinweisen übernommen: toter `.work__poster`-
  Block entfernt, Play-Kreis bekommt einen Ring in der Kontrastfarbe (war auf dem
  indigo Platzhalter-Poster im Hell-Theme praktisch unsichtbar — betrifft auch echte
  Poster mit beliebigen Motiven), und die Zwischenmeldung unterscheidet jetzt
  „Link fehlt noch" von „eingetragener Link ist keine zulässige Embed-URL".
  2. Prüfrunde wird beauftragt.
- 2026-10-12 07:05 — Schritt 07: 2. Prüfrunde BESTANDEN, keine Befunde. Geometrie
  eigenständig nachgemessen (Fallback und iframe exakt 16:9 bei 1280/360/320px, kein
  UA-Rahmen, kein Layout-Sprung beim Klick), Autoplay zusätzlich im Cross-Origin-Frame
  widerlegt (`paused=true`, `currentTime=0`), Allowlist auch gegen Vimeo-Watch-Link
  wirksam, `:global()` nachweislich am gescopeten Container verankert. Committet als
  `1dae854`. Weiter mit Schritt 08 — Timeline/Lebenslauf.
- 2026-10-12 07:05 — Schritt 08 implementiert: `src/sections/Lebenslauf.astro`,
  semantische `<ol role="list">` (role explizit, weil `list-style: none` in Safari/
  VoiceOver die Listensemantik sonst entfernen kann). Viertes Layoutmuster: volle
  Zeilenbreite mit Haarlinien, großes dünnes Jahr (200) über kleinem fettem Titel
  (800), Treppenversatz 0/24/48px, auf Mobil flach. Keine interaktiven Elemente,
  daher nichts in der Tab-Reihenfolge. `<time datetime>` bewusst noch nicht benutzt:
  mit dem TODO(content)-Text wäre das Attribut ungültig — Kommentar im Code vermerkt,
  wann es umgestellt werden muss. Selbst geprüft: Semantik, Gewichte, Einzüge,
  kein Overflow bei 320/360/1280, keine externen Requests, keine Konsolenfehler.
  Unabhängige Abnahmeprüfung wird beauftragt.
- 2026-10-12 07:12 — Schritt 08: 1. Prüfrunde BESTANDEN (Listensemantik im AX-Baum
  verifiziert, keine fokussierbaren Elemente in der Sektion, Treppenversatz real
  wirksam und mobil zurückgesetzt, beide Themes, kein Overflow). Ein
  nicht-blockierender Hinweis war aber eine echte latente Macke: der Versatz
  adressierte nur `nth-child(2)`/`(3)`, ab Eintrag 4 wäre das Muster still
  abgebrochen — dieselbe Konstruktion auch in der bereits abgenommenen Werkschau
  (3–6 Projekte sind dort ausdrücklich vorgesehen). **Beide auf zyklische Regeln
  umgestellt** (`3n+1`/`3n+2`/`3n`) und per DOM-Klon auf sechs Einträge nachgemessen:
  Muster läuft sauber weiter (0/24/48/0/24/48 bzw. 1-8/8-13/2-9), kein Overflow.
  Da nach der Abnahme noch Code geändert wurde, folgt eine Delta-Prüfrunde.
- 2026-10-12 07:25 — Delta-Prüfung: NICHT BESTANDEN — **und zwar wegen einer
  Regression, die ich mit genau diesem „Fix" eingebaut hatte.** Der auf `.work` bzw.
  `.cv__item` vereinfachte Mobil-Reset ist (0,1,0) und verliert gegen die
  Versatz-Regeln `:nth-child(3n+…)` (0,2,0) — eine Pseudoklasse zählt wie eine Klasse;
  Media Queries erhöhen die Spezifität nicht. Vorher hatten die aufgezählten `nth-child(1),(2),(3)`-Resets zufällig
  dieselbe Spezifität und gewannen über die Quellreihenfolge. Folge: Werkschau wäre
  auf dem Handy im versetzten Mehrspalten-Raster stehen geblieben (Karten 111/161px
  statt 296px). Behoben mit `:nth-child(n)` im Reset, das die Spezifität angleicht.
  Nachgemessen bei 360px mit sechs geklonten Einträgen: alle Karten 296px einspaltig,
  alle Treppen-Einzüge 0px; bei 1280px Staffelung unverändert zyklisch.
  **Lehre:** Beim „Vereinfachen" von Selektoren die Spezifität mitprüfen — und einen
  Mobil-Reset immer am echten Breakpoint messen, nicht nur die Desktop-Variante.
- 2026-10-12 07:36 — Schritt 08: 3. Prüfrunde BESTANDEN. 32 Messpunkte
  (8 Breiten × 4 Einträgszahlen, beide Themes): Reset greift bei 320/360/500/639/640px
  durchgängig, Staffelung ab 641px zyklisch, keine Überlappung, kein Overflow, keine
  Lücke am Breakpoint. Ein sachlich richtiger Nebenhinweis: meine Spezifitätszahlen im
  Kommentar waren um eins zu hoch (ich hatte Astros `[data-astro-cid-…]` mitgezählt,
  ohne das zu sagen) — korrigiert, da der Kommentar sonst die falsche Rechenregel
  weitergibt. Reine Textänderung ohne Verhaltensänderung, daher keine weitere
  Prüfrunde. Committet als `72df505`. Weiter mit Schritt 09 — Kontakt.
- 2026-10-12 07:41 — Schritt 09 implementiert: `src/sections/Kontakt.astro`. Fünftes
  Layoutmuster: große typografische E-Mail-Zeile, darunter eine versetzte Zeile aus
  Profil-Links. Platzhalter werden bewusst **nicht** als Link gerendert (dieselbe
  Linie wie beim Video-Embed): `href="TODO(content): …"` wäre eine relative URL und
  würde beim Klick auf einen 404 der eigenen Domain führen, `mailto:TODO(content): …`
  wäre ein kaputter mailto. Stattdessen reiner Text, bis echte Daten vorliegen.
  Selbst geprüft: im Build 0 `<form>` und als einziger `href` das Stylesheet; mit
  temporär eingesetzten Echtdaten erscheinen korrekt `mailto:` sowie ein externer Link
  mit `target="_blank" rel="noopener noreferrer"`, danach zurückgesetzt (`git diff`
  leer). Kein Overflow bei 320/360/1280, Versatz mobil zurückgesetzt, keine externen
  Requests, keine Konsolenfehler. Unabhängige Abnahmeprüfung wird beauftragt.
- 2026-10-12 08:00 — **Nachtlauf beendet.** Der Prüf-Agent für Schritt 09 wurde
  mitten im Lauf durch ein API-Session-Limit abgebrochen (zurückgesetzt 11:00
  Europe/Berlin), zuletzt war er bei Touch-Targets/Kontrast und hatte **keinen Befund**
  gemeldet. Schritt 09 ist deshalb als `läuft` markiert und committet (`94bb7a1`),
  **nicht** als fertig — das harte Abnahme-Gate bleibt damit intakt.
  Beim Aufräumen entdeckt: der abgebrochene Prüfer hatte seine Echtdaten-Testwerte in
  `src/data/contact.ts` stehen lassen (`test.basti@example.com`,
  `vimeo.com/testbasti`) und konnte sie nicht mehr zurücksetzen. Per
  `git checkout` bereinigt und verifiziert. **Lehre:** nach einem abgebrochenen
  Prüf-Agenten immer `git status`/`git diff` prüfen — eine Suche nach den eigenen
  bekannten Teststrings greift ins Leere, weil der Agent eigene Werte verwendet.
  Abschließender Verifikationslauf auf dem bereinigten Stand: `astro check` 0/0/0,
  Prettier sauber, Build grün, im Build 0 `<form>` und als einziger `href` das
  Stylesheet.

- 2026-10-14 01:43 — Nachtlauf gestartet. Schritt-09-Abnahme nachgeholt.
- 2026-10-14 01:55 — Schritt 09, Runde 1: NICHT BESTANDEN — Touch-Ziele (Mail-/Profil-Links, ThemeToggle) unter 44px. Behoben mit Token `--touch-target-min`.
- 2026-10-14 02:02 — Runde 2: NICHT BESTANDEN — mein Wechsel auf `display:flex` an `.contact__email` brach den Umbruch langer Adressen (Overflow 89px bei 28 Zeichen/320px). Behoben: wieder `display:block` + `min-height`, `overflow-wrap: anywhere`. **Lehre:** `overflow-wrap: break-word` wirkt nicht in Flex-Items (min-width:auto) — `anywhere` oder `min-width:0` nötig; Overflow immer mit langen Realdaten messen.
- 2026-10-14 02:12 — Runde 3: BESTANDEN (24 Läufe: 4 Datenvarianten × 2 Themes × 3 Breiten). Weiter mit Schritt 10.

- 2026-10-14 02:25 — Schritt 10 implementiert (`SiteShell.astro` als gemeinsame Hülle in `components/`, `impressum.astro`, `datenschutz.astro`, Footer-Nav „Rechtliches"), Abnahme BESTANDEN in Runde 1 (36 Browser-Kombinationen inkl. 200-Zeichen-Einzelwörtern, Startseiten-Regression gegen HEAD verglichen). Weiter mit Schritt 11.

- 2026-10-14 03:10 — Schritt 11 (Motion-Schicht: `src/styles/motion.css`, `src/scripts/motion.ts`, `data-reveal`/`data-scrub`-Attribute in den Sektionen, nur Startseite). Runde 1 NICHT BESTANDEN: per Tab fokussierte Karten blieben im nativen Pfad bei opacity ~0.83 stehen (scroll-gebundener Fortschritt <70 %). Fix: `:focus-within` => `animation:none` (nativ), Fokus-Handler + Scroll-Handler im IO-Pfad. Runde 2: rohes `0s` => Token `--duration-none`. Runde 3 BESTANDEN (20 Konfigurationen, beide Themes, beide Pfade). Weiter mit Schritt 12.

- 2026-10-14 03:45 — Schritt 12 (SEO) nach Entscheidung des Entscheidungs-Agenten umgesetzt (siehe „Autonome Entscheidungen"). Runde 1 NICHT BESTANDEN: `resolveSite` ließ Pfad/Query/Userinfo durch (inkonsistente URLs bei `https://example.org/sub/`), `sameAs` nicht dedupliziert. Fix: nur Origin, Userinfo => Fallback, `Set`-Dedup. Runde 2 BESTANDEN (10 Domain-Varianten, Sonderzeichen-Test, 3 Seiten × 3 Breiten). Weiter mit Schritt 13.

- 2026-10-14 04:10 — Schritt 13 (Audit, Bericht `docs/audit.md`): Netzwerk/Mobil/Kontrast hart bestanden, Lighthouse mobil 98–99 / desktop 100, A11y/BP/SEO je 100, CLS 0. Behoben: Favicon-404 (Platzhalter-SVG), `--color-muted` hell auf 5.07:1, Toggle-`aria-label` (WCAG 2.5.3), Font-Preload. Abnahme BESTANDEN in Runde 1. Weiter mit Schritt 14.

- 2026-10-14 04:25 — Schritt 14 (`docs/deploy.md`, bewusst keine Hoster-Konfigurationsdatei, da Hoster unbekannt): Abnahme BESTANDEN in Runde 1. **Nachtlauf beendet: alle Schritte 01–14 fertig und abgenommen.** Offen ist nur Inhalt von Basti (Platzhalter-Register in `CLAUDE.md`) und die Hoster-Wahl.

## Erkenntnisse für spätere Sitzungen

- **Hero-Claim (Inhalt 2026-11-15, `07b4ff6`):** Das Alter entsteht beim Build in `ageAtBuild()` (`src/data/site.ts`), Kalendertag fest in `Europe/Berlin` (unabhängig von der Zeitzone der Build-Maschine). Das Geburtsdatum ist dort eingetragen und darf nie in `dist/`, in Doku oder Commit-Texte gelangen — das Repo ist privat, die Seite nicht. Ein Build zeigt das Alter vom Build-Tag; nach dem Geburtstag braucht es einen neuen Deploy (Schritt 47).
- **Doku ohne feste Befundzahlen (2026-11-15):** Mehrere Abnahmen scheiterten, weil `progress.md`/`deploy.md` Befundzahlen und Ist-Listen offener Felder enthielten, die mit jedem Inhalt veralteten. Seitdem gilt: maßgeblich ist `npm run verify:release`; Momentaufnahmen nur mit Datum und Commit („Stand nach `<commit>`: …“).
- **Schritt 45 (2026-11-15):** Mit nur zwei Nav-Labels passt die mobile Glasleiste bei 320 px mit vollem Seitenabstand (Werkschau 86×44, Kontakt 65×44); die frühere `@media (max-width: 22rem)`-Verdichtung in `Header.astro` ist deshalb entfernt — bei mehr Labels neu messen. Keyframes `motion-rise`, `motion-fade`, `motion-draw` entfernt (nur von Über mich/Lebenslauf genutzt); einziges verbliebenes `data-reveal` ist `slide` in `Kontakt.astro`, die Stagger-Logik in `motion.ts` bleibt als generische Infrastruktur. Keine Tokens verwaist.
- **Schritt 42 (2026-11-15):** `scripts/verify-release.mjs` (nur `node:`-Module; `--no-build` prüft vorhandenes `dist/`). Video-Allowlist an EINER Stelle: `src/data/videoHosts.json` (VideoEmbed, CSP `frame-src`, Skript); neuer Player-Host zusätzlich in die Permissions-Policy in `public/_headers`. Client-Skripte dürfen kein `"TODO(content)"`-Literal enthalten (sonst schlägt der Wächter dauerhaft an) — Platzhalter-Erkennung gehört in die Frontmatter. Der Wächter erkennt die generischen `public/og-image.png`/`favicon.svg` am SHA-256 (Textdateien mit LF gehasht, wegen autocrlf); neuer Platzhalter → Hash im Skript anpassen. `npm audit`: 0 Befunde (2026-11-15).
- Exit-Code nie über eine Pipe (`… | tail`) lesen — das ist der von `tail`.
- Doku-Update, Gates und Commit nie mit `;` verketten: Schlägt das Doku-Skript fehl, laufen Commit und Push trotzdem (Schritt 42: `progress.md` musste nachgereicht werden). Commit/Push nur mit `&&` hinter erfolgreichen Gates.

- **Schritt 41 — Rechtstexte-Entwurf (2026-11-14), Quellen** (Kopfkommentar `src/data/legal.ts` verweist hierher; keine Rechtsberatung, Freigabe durch Basti):
  - § 5 DDG: https://www.gesetze-im-internet.de/ddg/__5.html — DDG seit 14.05.2024, TMG aufgehoben: https://www.gesetze-im-internet.de/ddg/BJNR0950B0024.html, https://ihk-bonn.de/recht-und-steuern/recht/aktuelles/das-digitale-dienste-gesetz-ersetzt-das-telemediengesetz
  - § 25 TDDDG: https://www.gesetze-im-internet.de/ttdsg/__25.html — § 18 Abs. 2 MStV: https://www.gesetze-bayern.de/Content/Document/MStV-18
  - Cloudflare: https://www.cloudflare.com/privacypolicy/, https://www.cloudflare.com/trust-hub/gdpr/, https://www.cloudflare.com/dpa — NEL: https://developers.cloudflare.com/network-error-logging/ — Pages-Header: https://developers.cloudflare.com/pages/configuration/headers/
  - DPF-Beschluss bestätigt (EuG T-553/23, 03.09.2025): https://www.wsgr.com/en/insights/eu-court-upholds-the-validity-of-the-eu-us-data-privacy-framework.html — DPF-Liste (Cloudflare, Google) noch selbst prüfen: https://www.dataprivacyframework.gov/list
  - YouTube erweiterter Datenschutzmodus: https://support.google.com/youtube/answer/171780 (setzt trotzdem Speicher, daher „kann … speichern“).
- **Überholt durch „Zweiter Kontaktweg im Impressum“ (Offene Entscheidungen), Kommentar in `legal.ts` ist korrigiert — nur noch zur Nachvollziehbarkeit:** Telefon im Impressum (2026-11-15): Nutzerentscheidung „bewusst so lassen“: keine Telefonnummer. Hinweis aus Abnahme Schritt 43: Nach EuGH C-298/07 reicht die E-Mail allein grundsätzlich nicht, nötig ist ein zweiter schneller Kontaktweg (muss kein Telefon sein); die Seite hat kein Formular. Der Kommentar in `src/data/legal.ts` („Telefon ist nicht Pflicht (EuGH C-298/07)“) gibt das Urteil verkürzt wieder — bei nächster Bearbeitung der Datei sachlich korrigieren (stammt aus der parallelen Sitzung, daher hier nicht angefasst).
- Offen für Basti aus Schritt 41: Entwurf freigeben; (Wohnanschrift ist entschieden und eingebaut, 2026-11-15); § 18 MStV evtl. entbehrlich (Bewerbungsmappe nicht journalistisch-redaktionell); DPF-Liste prüfen; DPA fürs Cloudflare-Konto; NEL-Entscheidung des Nutzers (behalten, § 25 Abs. 2 Nr. 2 TDDDG) mittragen — Alternative wäre `! Nel`/`! Report-To` in `_headers` (ungetestet); Stand-Datum vor Go-live. (Video-Poster-Hinweis ist erledigt: `src/data/videoNotice.ts`, nennt YouTube/Google, USA, Speicherung, Link `/datenschutz/#videos-youtube`.)
- Branch-Wechsel mit `core.autocrlf=true` checkt Dateien mit CRLF aus → `prettier --check` rot. Vor dem Gate `sed -i 's/\r$//'` auf betroffene Dateien (Inhalt in Git unverändert).

- **Schritt 40 (2026-11-14):** Astro 7 `security.csp` schreibt SHA-256-Hashes aller Inline-Skripte/-Styles als `<meta http-equiv>`; `frame-ancestors` geht nur als Header (`public/_headers`). (Historisch, Stand Schritt 40: „Neuer Player-Host muss an drei Stellen stehen …“ — seit Schritt 42 nur noch zwei: `src/data/videoHosts.json` und Permissions-Policy in `_headers`, siehe Eintrag „Schritt 42“.) Permissions-Policy nur mit Namen aus `document.featurePolicy.features()` (sonst Chromium-Warnung).
- Header wirken nur auf Cloudflare: Prüfung über Vorschau-Branch (`https://<branch>.bastiwebsite.pages.dev`); Vorschauen tragen `x-robots-tag: noindex` (nur Vorschau). Warte-Checks auf einen eigenen Header (`x-frame-options`) stützen, nicht auf 404 — Cloudflare liefert für noch nicht existierende Vorschauen selbst 404. Lokal: `serve.cjs` im Scratchpad wendet `_headers` an.
- Abnahme-Lehre: Prüfer-Aufträge mit „deploy.md vollständig sachlich“ decken auch Altlasten aus früheren Schritten auf (3 Runden nur Doku). Vor der Abnahme die ganze berührte Doku gegen Build/Repo abgleichen.

- **Schritt 39 (2026-11-14):** WebKit führt Modul-Skripte aus, bevor die Stylesheets geladen sind → `getComputedStyle` liefert leere Tokens. Jedes Skript, das beim Start Tokens liest, braucht `await styled()` (`src/scripts/styled.ts`) oder liest erst bei Bedarf. Chromium/Firefox verdecken das.
- Firefox warnt bei unbekannten Namen im iframe-`allow` (autoplay, encrypted-media) → `playerPermissions()` in `VideoEmbed.astro`. Gestapelte Telefon-Layouts zusätzlich an `orientation: portrait` binden (quer bricht sonst).
- Playwright: WebKit/Firefox in `C:/Users/theom/AppData/Local/ms-playwright`; Playwright 1.65.1 in einem `scratchpad/pw`-Ordner. Unter Windows bildet Alt+Tab Safaris Wahltaste+Tab nicht nach. Die 1-µs-Transitions des Reduce-Kollaps in `base.css` erscheinen in `getAnimations()` — kein Fehler.
- (Historisch, Stand Schritt 39) „Offen bis echter Name feststeht: Hero ragt bei Höhen < ~385 px (Handy quer) über den ersten Bildschirm.“ — Name und Claim sind inzwischen gesetzt, neu gemessen und vom Nutzer zur Korrektur freigegeben: siehe „Offene Entscheidungen“ (Hero im Querformat) und Schritt 46. Echte Geräte: Checkliste in `docs/audit.md` (Nutzer).

- **Schritt 38 (2026-11-14):** In Chromium nie einen nur vorübergehend gebrauchten Inline-Style setzen und wieder entfernen: nach `setProperty`/`removeProperty` schreibt Chromium `style=""` verzögert ins Attribut zurück, sogar nach `removeAttribute`. Stattdessen `data-`Attribut + CSS-Regel oder eigenes Stylesheet über `document.adoptedStyleSheets` (so jetzt in `film.ts`). Prüfskripte dürfen `style`/`style.length` während des Ablaufs nicht lesen — das lässt den Effekt verschwinden und meldet fälschlich „behoben“.
- Während einer View Transition gehen Klicks an `<html>` und setzen den Fokus auf `body`: Fokus im `finished`-Handler nachziehen. `history.replaceState` in `pagehide` überlebt in Chromium kein Neuladen, in `beforeunload` schon; nicht bei jedem Bildwechsel aufrufen (Browser drosselt).
- `<wbr>` direkt in einem `inline-flex`-Link wird ein eigenes Flex-Element → in ein `<span>` packen. Testdaten per Kopie sichern und zurückkopieren, nicht `git checkout` (schreibt hier CRLF).
- Bekannt, nicht behoben (kein Verstoß): leeres `style` an `IMG.monitor__photo` bei reduzierter Bewegung (`objectPosition = ""`, besteht seit vor 38); bei reduzierter Bewegung blättert der zweite Klick eines Doppelklicks im Monitor ein Bild weiter; sehr lange lokale E-Mail-Teile brechen bei 360 px im Wort um (ohne Überlauf).

- (Schritt 37) Filmstreifen: `.film` reicht jetzt links und rechts eine `--space-gutter` über die 12 Spalten (`--film-content` = 100cqi − 2 Gutter, Streifen-Padding links Gutter + Steg). Pro Bild und Schnitt `--film-col-*`, `--film-head-*` (Streifen nach dem ersten beginnt: Einlauf links ohne Kante), `--film-tail-*`, `--film-last-*` (Bild im letzten Streifen: Lochphase vom Ende her, `--film-span`), dazu `--film-end` (letztes Bild: Filmkante einen Steg nach den Spalten) und am `.film` `--film-solo-*` (nur ein Streifen: Löcher mittig per `mod()`). Lochlage prüfen per Rechnung aus `getComputedStyle(cell, '::before')` (left/right/backgroundPositionX), nicht per Pixel-Farbe. Fallstrick: Windows-Junction auf `node_modules` in einem Test-Worktree nie mit `Remove-Item` löschen (hängt an einer Rückfrage, Risiko für das Ziel) — `cmd /c rmdir <junction>` entfernt nur den Link.
- (Schritt 34) Monitor-Bühne: `.monitor__stage` ist jetzt ein Grid `prev | screen | next`, der Size-Container ist `.monitor__screen` (nicht mehr die Bühne) — braucht `grid-template-rows: minmax(0, 1fr)`, sonst kollabiert die Zeile (Size-Containment = Inhaltshöhe 0). Unter 40 rem bekommt der Screen `aspect-ratio` 3:2, damit die Knöpfe direkt unter dem Foto sitzen. `package.json`/`package-lock.json` hatten am 2026-11-14 eine fremde, nicht committete Änderung (astro ^7.4.12, sitemap ^3.7.5) — nicht mit Schritt 34, aber auf Nutzerfreigabe mit Schritt 35 committet.
- (Schritt 35; historisch, durch Schritt 36 und 45 überholt — der Filmstreifen steht in der Werkschau, „Über mich“ gibt es nicht mehr) Der Filmstreifen ist Grid-Element der Über-mich-Sektion (`.film` mit `grid-column: 1 / -1`, Abstand `--film-gap-bio` = `--space-7`); `.about` hat keinen `row-gap`. Gemessen mit Bewegung 36 statt 48 px, weil die Biografie per `data-reveal="rise"` noch verschoben ist (Transform, kein Layout). `Project.id`/`.work[id]` bleiben als allgemeiner Anker, derzeit ungenutzt. Am 2026-11-14 arbeitete parallel eine zweite Sitzung im Repo (Schritt 34, YouTube-Videos) — vor Start immer `git status`/`git log` prüfen.
- (Schritt 36) Nutzer hat den Platz nach Schritt 35 revidiert: Filmstreifen ist letztes Grid-Kind von `.works__list` (Wurzel `div`, stört `.work:nth-of-type` nicht), kein eigener Abstand mehr, `--film-gap-bio` gestrichen. Parallele Sitzungen committen hier mit (z. B. `1bab7b3` Autoplay nach Klick, inkl. CLAUDE.md-Regel) — fremde Änderungen nie mitcommitten, Diff von CLAUDE.md vor dem Commit prüfen.
- (Inhalt 2026-11-14) Reisefotos: 12 Fotos per WhatsApp geliefert, ohne EXIF/GPS (WhatsApp entfernt Metadaten). 10 ausgewählt nach Nutzerfreigabe: Doppelung (Polaroid-Version des Baum-Motivs) raus; das Mate-Foto (Personen von vorn erkennbar) ersetzt auf Nutzerentscheidung den Veranda-Ausblick als Foto 05; Polaroid-Rand bei Foto 09 per sharp abgeschnitten. Dateien in `src/assets/gallery/` (Originale: `~/Downloads/Basti_Amerika/`). Orte nur für die zwei sicher erkennbaren Rio-Motive (Zuckerhut, Blick vom Corcovado); vermutet und auf Nutzerwunsch eingetragen (Kommentar im Code): Palmenallee = Rio de Janeiro (Jardim Botânico), Promenade mit WOM-Bannern = Viña del Mar (Chile). Alt-Texte beschreiben das Sichtbare. `gallery-placeholder.png` ist jetzt ungenutzt. Geprüft: Build/check/prettier sauber, Playwright 1440/360: kein horizontaler Scroll, Messwert-Zeile bricht mit „Rio de Janeiro“ nicht um, Konsole leer, nur eigene Domain.
- (Schritt 33) Audit nach `improve-animations`, Umsetzung nach `animate`. Monitor-Schritte: `step(index, animate, dir, speed)` in `film.ts` — `dir` ±1 = Filmtransport, 0 = Blur-Überblendung (Mini-Film-Sprung > 1); Richtung kommt bei Hälften/Wisch vom Aufrufer (bei 2 Bildern wäre sie aus dem Index nicht ableitbar). Kopf/Fuß des Monitors heißen nur während `html[data-film-transition]` `monitor-head`/`monitor-foot` (CSS, nicht JS). Leuchttisch-Hold (`--film-dim-hold`) steht bewusst außerhalb des Motion-Gates: eine Verzögerung ohne Bewegung, die globale Reduced-Motion-Regel in `base.css` überschreibt nur Dauern, nicht Delays. Poster rendern keinen `.viewfinder__frame` mehr (`focus` ≠ `frame`). Playwright frisch in `C:/Users/theom/AppData/Local/Temp/claude/d4c27b578839d255/d6a727a3-cab0-43f1-9b90-747c811db219/scratchpad/pw` (die ältere Installation im Scratchpad von Schritt 25 ist unvollständig); bei CSS-View-Transition-Animationen steht die Kurve in `getKeyframes()[0].easing`, nicht in `getTiming().easing`.
- (Schritt 32) View Transition `film-photo`: Chromiums Standard-Keyframes der Gruppe animieren `width`/`height` (und `backdrop-filter`, an old/new `mix-blend-mode`) — verstößt gegen „nur transform/opacity/filter“. Lösung in `film.ts` `onlyTransform()`: nach `ready` UA-Animationen abbrechen, Gruppe auf feste Größe (`--film-morph-width/-height`, `transform-origin: 0 0`) und eine reine transform-WAAPI-Animation; `mix-blend-mode: plus-lighter` statisch in CSS; Aufräumen in `finished` immer (sonst hängt `fill: both`). Tastatur (Enter/Esc) öffnet/schließt bewusst ohne VT. Film liegt pro Bild (`.film__cell::before`), damit der Teilstreifen samt Perforation als ein Stück einläuft; gehoverte/fokussierte Zelle braucht `z-index`. `@starting-style` muss nach gleich spezifischen Offen-Regeln stehen. `git checkout` schreibt hier wegen `autocrlf` CRLF — LF-Dateien danach mit `sed -i "s/
$//"` zurücksetzen, sonst schlägt `prettier --check` fehl. Tests: `document.getAnimations()` auf `.film`/`.monitor`/VT-Pseudos filtern.
- (Schritt 31) `film.ts`: großes `<img class="monitor__photo">` wird per Skript als erstes Kind von `[data-monitor-stage]` angelegt (ohne JS gibt es kein Lazy Loading; ein verstecktes `<img src>` lädt sofort). Aufräumen am `close`-Ereignis des Dialogs, nicht in `popstate` (Chromium schließt modale Dialoge beim Zurück teils selbst). `scrollRestoration = "manual"` solange offen. Natives modales `<dialog>` hält Tab nicht — eigene Schleife. `film.ts` endet mit `export {}`. Dynamisch erzeugte Elemente brauchen `:global()`. Playwright: `page.screenshot` setzt einen CDP-Viewport zurück → `Page.captureScreenshot` nutzen. `THUMB_SIZES = "5rem"` in PhotoMonitor muss `--monitor-thumb-width` entsprechen.
- (Schritt 30, Nachprüfung) Fokus-Eckwinkel stehen `--viewfinder-offset` außerhalb des Frames; alles, was an einen fokussierbaren Frame grenzt (Bildnummer, Nachbarframe), braucht mindestens `--film-mark-clear` Abstand. `sizes`-Breakpoints müssen wörtlich dieselbe Grenze und Inklusivität wie das CSS haben (`max-width: 40rem` ist inklusiv). Martian Mono nur für echte Messwerte — auch wenn TASKS/Spezifikation einen Text in die „Messwert-Zeile“ legen (gilt für Schritt 31: Ort in Hanken, nur die Nummer in Mono).
- (Schritt 29) Abstand Foto → Messwert-Zeile nur über `--gallery-readout-gap` ändern; `--gallery-ride-stage-height` rechnet damit. Bedingung: `--gallery-readout-gap` ≥ `--viewfinder-offset` + `--gallery-hunt-open` + 4 px. Suchen der Wisch-Reihe wird nach Tastatur-Scrollen nicht ausgelöst (`lastInput` wie in Schritt 27).
- (Schritt 28) Chromium rastet auf die *transformierte* Box ein: nie das Snap-Element (`.gallery__item`) skalieren/verschieben, sondern ein Kind (`.gallery__figure`); `gallery.ts` misst das `li`. Atmen per `animation-timeline: view(inline)` mit `animation-range: cover calc(50% ± var(--gallery-ride-shift))`; Verkleinerung zur Rahmenmitte verankert, sonst verschwinden die Nachbarstreifen bei 320–360 px. Eckhub `--gallery-hunt-open` muss < `--viewfinder-offset` bleiben (Lücke 16 px). Schließkurve als `linear()` mit `calc(var())`-Stopps (übersteht Lightning CSS; Safari < 17.2 fällt auf `ease` ohne Überschwingen zurück).
- (Schritt 28) `scrollend` im Test entfernen: Prototypenkette von `window` durchlaufen und dort löschen (`delete Window.prototype.onscrollend` reicht nicht).
- (Schritt 27) Nachscrollen beim Stillstand (`settleRide` in `gallery.ts`): Auslöser `scrollend` **plus** 200 ms Ruhe, weil Chromium `scrollend` nach jeder Mausrad-Rastung meldet. Nur in Richtung der letzten eigenen Scrollbewegung, nach Tastatur-Scrollen nie (Nutzerentscheidung nach 1. Prüfrunde: sonst Magnet-Effekt, langsames Mausrad/Pfeiltasten hingen bei Foto 1 fest). Ein-/Ausschalten über `--gallery-settle` im Fahrmodus-Scope. Ping-Pong-Schutz über gemerkte Eigenposition `ownY` — beim Abbruch nicht löschen. Kurve wird aus `--ease-out` (cubic-bezier) gelesen.
- (Schritt 27) Läuft bereits ein `astro preview` (z. B. ein verwaister auf Port 4327), startet kein zweiter, auch nicht auf anderem Port. Ausweg: `python -m http.server <port> --bind 127.0.0.1 --directory dist`. Headless-Chromium scrollt das Mausrad nicht weich; `--enable-smooth-scrolling` wirkt dort nicht.
- (Schritt 26) Seitwärts-Fahrt: `--gallery-ride-top` ist zugleich `top` der Sticky-Bühne und `view-timeline-inset` — immer gemeinsam ändern, sonst stimmen Foto 1/N nicht mehr mit dem Andocken überein. Strecke = (N−1) × `--gallery-ride-step` (Tempo 1:1 zum Scrollen). `animation-range: contain <length>` und `cqi` in Keyframes funktionieren in Chromium.
- (Schritt 26) Lock-Parameter liest `gallery.ts` am `[data-gallery]`-Wrapper; der Fahrmodus-Block in `motion.css` überschreibt sie (`--gallery-ride-lock-tolerance` 0.35, Hysterese 0.04). Neue Modi per CSS-Scope versorgen, nicht in JS erkennen. 1. Prüfrunde fiel durch, weil die enge Wisch-Toleranz (0.02) ohne Einrasten in der Fahrt fast nie griff (Rahmen offen, alles gedimmt) — Nutzer entschied „breites Fenster“.
- (Schritt 26) Rückfall ohne `animation-timeline` echt testen: `animation-timeline:view()` im ausgelieferten CSS per `page.route` umschreiben; der `CSS.supports`-Override allein testet nur den IO-Pfad. Mausrad-Abtasttests über die ganze Fahrt dauern Minuten → im Hintergrund starten.
- (Schritt 25) Reise-Galerie: Fotobreite hängt am Container `.gallery` (`container-type: inline-size`, Tokens in `cqi`, aufgelöst am Verwendungsort). Höhe begrenzt über `--gallery-photo-height-max` (62svh desktop / 55svh mobil) — hier drehen, falls die Galerie neben den Postern zu dominant wirkt (Prüfer: Foto ~15 % höher als Poster bei 1440 px).
- (Schritt 25) Visuell versteckte, absolut positionierte `figcaption`s brauchen ein positioniertes `<li>` (`position: relative`), sonst verbreitern sie die Seite um tausende px (horizontaler Scroll).
- (Schritt 25) `src/scripts/*.ts` ohne `import`/`export` teilen einen globalen Scope — doppelte Top-Level-Namen (z. B. `root`) lassen `astro check` scheitern.
- (Schritt 25) Playwright: `waitUntil: "networkidle"` hängt auf der Startseite (lazy Bilder) → `"load"`. Mit `javaScriptEnabled: false` laufen Timer in `page.evaluate` nicht. Synthetische CDP-Touch-Gesten scrollen im Headless-Chromium nicht → Einrasten per `scrollIntoView`/Mausrad/Pfeiltasten prüfen. Playwright-Installation: `C:/Users/theom/AppData/Local/Temp/claude/D--Projects-BastiWebsite/45adca1c-6d1b-4d79-a43c-452717d61122/scratchpad/pw/node_modules` (aus `.mjs` per `file:///`-URL importieren).
- (Schritt 25) `npx prettier --check .` meldet ~87 vorbestehende Abweichungen (`.agents/`, `docs/*.md`, `CLAUDE.md`, `.impeccable/questions`); für Schritt-Gates `npx prettier --check src` plus geänderte Doku-Dateien prüfen.
- (Schritt 20) Windows mit ausgeschalteten „Animationseffekten" meldet `prefers-reduced-motion: reduce` → die Seite zeigt dann bewusst keine Bewegung. Beim Sichten DevTools → Rendering → `prefers-reduced-motion: no-preference` emulieren; in Playwright `reducedMotion: 'no-preference'` explizit setzen.
- (Schritt 20) Hero-Sucher ist ein Größen-Container (`container-type: size` in motion.css), damit der Einschalt-Startabstand in `cqw`/`cqh` skaliert. Er muss absolut mit `inset: 0` positioniert bleiben, sonst verändert die Größeneinschränkung sein Layout.
- (Schritt 20) Viewfinder hat vier eigene Ecken (`.viewfinder__corner--tl/tr/bl/br`, Richtung über `--vf-x`/`--vf-y`); Hover und Einschalt-Suche verschieben Ecken einzeln, der Fokus-Moment skaliert weiter den Träger `.viewfinder__corners`. Nie den ganzen `.viewfinder` skalieren (Rahmen rutscht ins Bild).
- (Schritt 20) Einschalt-Animationen per `currentTime` ansteuern nur nach Filter `a.timeline === document.timeline` (Scroll-Timeline-Animationen werfen sonst).

- (Schritt 19) Der Build-Minifier schreibt Zeit-Tokens um (`200ms` → `.2s`). Dauern im Script nie mit bloßem `parseFloat` lesen, sondern einheitenbewusst.
- (Schritt 19) Sprünge (Anker-Klick/Enter, Hash beim Laden, `hashchange`, `popstate`) setzen `data-instant` auf `<html>` (motion.ts); motion.css schaltet damit im IO-Fallback alle Reveal-Übergänge ab, die nächste Eingabe nimmt es zurück. Analog `nav.dataset.instant` in Header.astro für den Gleitrahmen.
- (Schritt 19) Verschluss-Balken sind Geschwister des Theme-Buttons, nicht Kinder: dessen `:active`-Transform würde sonst `position: fixed` einfangen.
- (Schritt 19; historisch — die Breakpoints 26rem/38rem gibt es in `Header.astro` nicht mehr, seit Schritt 45 zwei Labels) Timecode-Breakpoints 26rem/38rem sind für die damaligen Nav-Beschriftungen gemessen; bei geänderten Abschnittsnamen neu messen (sonst wird der Header eine Zeile höher).
- (Schritt 19) Prüfung des IO-Pfads in Chromium: per Init-Skript `CSS.supports` für `animation-timeline` auf false setzen.
- (Historisch, Stand Schritt 17–23; seit Schritt 24 ist der Header überall einzeilig, `--header-offset` = 61 px, siehe „Mobile Leiste (Schritt 24)“) Bekannt, seit Schritt 17: `--header-offset` (105 px) passt nicht exakt zur Header-Höhe zwischen ~434 und 640 px (61 px, zu großzügig) und unter ~338 px (149 px, unter der 360-px-Mindestbreite).

- (Schritt 18) `astro build --outDir` in den Temp-Ordner scheitert mit EXDEV (Temp auf C:, Repo auf D:). Testvarianten in das git-ignorierte `dist/` bauen und danach sauber neu bauen. Testdaten-Änderungen danach per `git diff` auf leer prüfen.
- (Schritt 18) Sektions-ids und `${id}-heading` kommen ausschließlich aus `src/data/sections.ts`; Header und Scroll-Spy lesen sie daraus — ids nie in Sektionen ausschreiben.

- **Schritt 17 (Header):** `--header-offset` ist an die Header-Struktur gekoppelt (Stand Schritt 17: 1 bzw. 2 Zeilen à 44 px + Polster + Haarlinie, Umschaltung bei 40rem; seit Schritt 24 einzeilig) — neue Header-Elemente oder längere Labels bei 360 px nachmessen. `scroll-margin-top` steht global in `base.css` (Sektionen und fokussierbare Elemente, inkl. Fokusring-Zuschlag). Sektions-ids und Navigationsbeschriftungen kommen aus `src/data/sections.ts`. Fortschrittslinie wird jetzt in `Header.astro` gerendert, Styling bleibt in `motion.css`. `.control-marks` (base.css) dupliziert das Eckwinkel-Muster aus `Viewfinder.astro`. IO-Fallback testen: per `addInitScript` `CSS.supports` für `animation-timeline` auf false. Ungetestet: Safari/Firefox, echtes Touch, Screenreader-Ausgabe von `aria-pressed`.

- **Schritt 16 (Sucher):** Fonts aus `@fontsource-variable/hanken-grotesk` 5.3.0 und `@fontsource-variable/martian-mono` 5.3.0 (`files/*-latin-wght-normal.woff2`, OFL 1.1), nur im Scratch-Ordner installiert, keine Projektabhängigkeit. `light-dark()`-Rückfall lässt sich in Chromium testen, indem man alle HTML/CSS-Antworten per `page.route` von `light-dark(` auf `light-dark-x(` umschreibt. Testwerte (z. B. Video-URL) nur per `page.route` ins HTML, nie in `src/data`. `setContent` lädt keine `file://`-Fonts — Grafiken (OG-Bild, Poster-Platzhalter) über eine HTML-Datei per `goto` erzeugen. Astro verschluckt den Zeilenumbruch zwischen zwei JSX-Ausdrücken (Footer zeigte „© 2026TODO…") — beide in einen Template-String. Lange Shell-Heredocs mit JS/Markdown brechen im Bash-Tool mit „unexpected EOF" ab — Dateien mit dem Write-Tool schreiben. Skills liegen in `.agents/skills/` (impeccable, emilkowalski), seit Schritt 16 versioniert.

- Touch-Ziele: Token `--touch-target-min` (2.75rem) für alle Links/Buttons verwenden. Ein Prüf-Agent hat einmal `taskkill /IM node.exe` ausgeführt — Prüfern ausdrücklich verbieten, fremde Prozesse zu beenden.
- `SiteShell.astro` (src/components) ist die gemeinsame Seitenhülle (Anti-FOUC-Script, Header, Footer mit Rechtslinks, `title`-Prop). (Historisch, Stand Schritt 10: „Titel der Seiten enthalten fest „Basti"“ — seit Schritt 12 kommen alle Seitentitel aus `site.name`, das seit `b83eef6` gesetzt ist.) Footer-Links sind absolut (`/impressum/`), setzen Hosting an der Domain-Wurzel voraus.
- Motion: `html[data-motion="io"]` schaltet vom nativen `animation-timeline: view()`-Pfad auf den IntersectionObserver-Fallback (nur wenn `CSS.supports` false und kein reduced-motion). Alles in `@media (prefers-reduced-motion: no-preference)`. Scroll-gebundene Animationen mit Endzustand-Range <100 % lassen fokussierte/teilsichtbare Elemente halb eingeblendet — deshalb `:focus-within`-Ausnahme. Prüf-Server nie auf Port 4399 (fremder Prozess dort). Prüfer müssen dist frisch bauen (ein Prüfer testete einmal eine veraltete dist-Kopie).
- SEO: Domain/Validator/Ersatzwert nur in `src/data/site.ts` (`isHttpsUrl`, `resolveSite`, `FALLBACK_SITE = https://example.invalid`); `astro.config.mjs` importiert direkt aus `.ts`. Nur der Origin der Domain zählt (Hosting an der Wurzel). `@astrojs/sitemap` 3.7.4 in dependencies, nur Build-Zeit. `robots.txt` ist ein Endpoint (`src/pages/robots.txt.ts`). Was vor dem Go-live in `site.ts` und `public/` noch fehlt, meldet `npm run verify:release` (`domain` und `name` sind gesetzt). (Historisch, Stand Schritt 12: „Favicon fehlt noch (`/favicon.ico` => 404)“ — seit Schritt 13 gibt es das Platzhalter-`public/favicon.svg` samt `<link rel="icon">`; das echte Favicon steht noch aus, siehe Register.)
- Windows-Python schreibt im Textmodus CRLF; nach Skript-Edits `prettier --write` auf geänderte Dateien. Scratch-Kopien mit node_modules-Junction nur per `rmdir` löschen.
- Audit-Werkzeuge: Lighthouse läuft per `npx lighthouse` im Scratch-Ordner mit `CHROME_PATH` auf das Playwright-Chromium. Offen für später: Play-Button-Kreis dunkel nur 2.63:1 gegen das Platzhalter-Poster (Dreieck selbst 5.35:1) — bei echten Poster-Frames neu prüfen (echte YouTube-Poster seit 2026-11-14 eingebaut, Kontrast noch nicht neu gemessen: offener Prüfpunkt für Schritt 44, siehe „SOFORT LESEN“ Punkt 2); Zwischenmeldung nach Play-Klick ohne `role`/Live-Region.
- Stack: Astro `7.4.12` (engines: Node `>=22.23.4`), Prettier `3.9.10` mit `prettier-plugin-astro` `1.1.1`.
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
- (Historisch, Stand Schritt 01–03) `src/pages/index.astro` war nur eine technische
  Platzhalterseite ohne Hero/Sektionen; seit Schritt 04 setzt sie die Seite zusammen
  (heute Hero → Werkschau → Kontakt, Schritt 45).
- (Historisch, Stand Schritt 02 — seit Schritt 16 überholt: heute Hanken Grotesk und
  Martian Mono, Bezug siehe Eintrag „Schritt 16 (Sucher)“ oben; die folgenden Pakete und
  Dateinamen gelten nicht mehr.) **Schriftdateien besorgt über npm-Pakete `@fontsource-variable/bricolage-grotesque`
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
- **`npx astro check`** braucht `@astrojs/check` + `typescript` (seit Schritt 03 als
  `devDependencies` installiert) — der interaktive Erst-Installations-Prompt von Astro
  hängt in einer nicht-interaktiven Shell; stattdessen direkt
  `npm install --save-dev @astrojs/check typescript --save-exact`.
- (Historisch, Stand Schritt 03) Das Datenmodell in `src/data/` war noch nirgends
  importiert, `projects.ts`/`timeline.ts` hatten je 3 Platzhalter-Einträge. Heute rendern
  die Sektionen aus `src/data/`; `projects.ts` enthält Bastis drei YouTube-Videos
  (2026-11-14), `timeline.ts` und `about.ts` sind mit Schritt 45 gelöscht. Weitere
  Projekte nach demselben Muster ergänzen (3–6 vorgesehen, Versatz läuft zyklisch).
- **Flex-/Grid-Kinder schrumpfen per Default nicht unter ihre Inhaltsbreite**
  (`min-width: auto`). `body` ist seit Schritt 04 `display:flex; flex-direction:column`
  (für den Sticky-Footer-Effekt) — jedes direkte Flex-Kind (aktuell nur `main`, via
  `base.css`) und jede Grid-Spur mit bloßem `1fr` (statt `minmax(0, 1fr)`) braucht
  `min-width: 0`, sobald darin ein langes Wort/ein langer `TODO(content)`-Platzhalter
  bei kleiner Viewport-Breite stehen kann — sonst 360px-Overflow (so in Schritt 04
  passiert, in Runde 1 der Abnahme gefunden). Bei neuen Sektionen mit eigenen
  Grid-/Flex-Containern immer direkt mitdenken, nicht erst in der Prüfung finden lassen.

- **Typo-Rollen (Schritt 21):** Claim hat eigenen Token `--font-size-claim` (≈0,8× h2); Display-Untergrenze ist `--ratio-display-heading` (1.4) × h2 — h2 nicht verkleinern, ohne das Display mitzudenken. Überschriften `hyphens: auto` + `overflow-wrap: break-word` (Trennung hängt vom Browser-Wörterbuch ab). `--space-entry` (Werkschau-Eintragsabstand) muss immer ≤ `--space-section` bleiben.
- **Veraltetes Prüfskript:** `scratchpad/pw/s19gate.mjs` meldet seit Schritt 20 zwölf FAIL („boot corners=none“, „poster hover viewfinder none“), weil es den ganzen Viewfinder statt der vier Ecken prüft — kein Rückschritt, Skript nicht mehr verwenden.

- **Glass (Schritt 22):** `.glass-light/-medium/-dark` = Seitenfarbe zu 95/88/80 % + Blur 6/10/16 px. Gedämpfter Text (`--color-muted`) braucht mindestens `glass-medium` (80 % dunkel: 4,41:1). Niemals `backdrop-filter` direkt auf `.site-header` — macht ihn zum Containing Block des fixierten Shutters; deshalb eigene Ebene `.site-header__glass`.
- **Build-Ziele (Schritt 22):** Astro setzt `build.target: esnext`, dadurch streicht Lightning CSS Vendor-Präfixe. `astro.config.mjs` setzt `vite.build.cssTarget` explizit (Vite-8-Standardliste inkl. safari16.4) und `lightningcss.exclude: Features.LightDark`, sonst wird `light-dark()` umgeschrieben. Bei Astro-/Vite-Update prüfen. Präfixe immer im `dist/`-CSS nachweisen, nicht im Quelltext.
- **Scratchpad:** `scratchpad/headbuild/node_modules` ist eine Junction auf das Repo-`node_modules` — nur mit `rmdir` (nicht rekursiv) entfernen.

- **Glas-Licht (Schritt 23):** Lichtverlauf liegt als `::before` der `.glass-*`-Klassen (`isolation: isolate`, `z-index: -1`) — Glas-Elemente müssen positioniert sein. Header-Verlauf: Grundwert opacity 0, `scroll(root)`-Animation hebt an (inaktive Timeline auf nicht scrollbaren Seiten ⇒ flach); Rückfall ohne Timeline: rAF-Scroll-Handler im Header-Script setzt `data-lit`. Akzentrot als *Text* auf Glas käme dunkel nur auf 3,99:1 — nie Akzenttext auf Glas.
- **Nutzergeschmack Glas (2026-11-01):** keine zusätzlichen Linien/Leisten (Glanzlinie oben und Hinweis-Glasleiste wurden nach Sichtung wieder entfernt). Zurückhaltend bleiben.

- **Mobile Leiste (Schritt 24):** unter 40rem wird dieselbe `<nav>` `position: fixed` unten (Glas als eigene `span.site-nav__glass`). Header überall einzeilig, `--header-offset` = 61 px; `--nav-bar-offset` = Leistenhöhe. `viewport-fit=cover` ist gesetzt, `body` hält Safe-Areas frei. `html[data-nav-bar]` nur auf der Startseite (Bodenabstand, `scroll-margin-bottom`). Einzeiligkeit der Leiste hängt an den Labels in `sections.ts` — bei Label-Änderung neu messen. (Die 22rem-Schwelle für engeres Link-Padding ist seit Schritt 45 entfernt, siehe dort.)
- **Scratchpad-Junctions:** auch `scratchpad/rv24head/node_modules` zeigt auf das Repo-`node_modules` — nur mit `rmdir` entfernen.

- **Filmstreifen (30):** ein einziges `<ol>` als Grid, Teilstreifen, Perforation und leerer Film entstehen als wiederholte Hintergrund-Ebenen (`conic-gradient`-Löcher, `cqi` in `background-size`); Spaltenzahlen (`--film-cols-wide`/`--film-cols-mid`) rechnet der Build. Nur in Chromium gemessen, Safari/Firefox offen. Werke-Versatz läuft jetzt über `.work:nth-of-type`, damit der Streifen (`<div>`) nicht mitzählt.
- **`getImage` vergrößert nicht:** `width: 1920` bei 1500-px-Quelle liefert 1500 px.
- **Port 4321** kann von einem fremden Prozess belegt sein; Ausweichen: `python -m http.server <Port> --bind 127.0.0.1 --directory dist`.
- **`CLAUDE.md` hat gemischte Zeilenenden** — per Skript zeilenweise mit `splitlines(keepends=True)` ersetzen.

## Letzte Abnahmeprüfung

2026-11-15 — Release-Wächter-Erweiterung (Quelldaten-Prüfung) + Doku-Bereinigung (progress.md ohne feste Befundzahlen, deploy.md, Fragebogen, TASKS 46/47): Runden 1–5 nicht bestanden, jeweils nur Doku (Code/Tests 5× ohne Befund); nach Nutzerentscheidung Befunde behoben und gezielte Nachprüfungen (Runde 6: Gate 47 unvollständig — Hook-URL nur im Workflow geprüft, fremde Dienste nicht geprüft — behoben; Runde 7: Hook-Muster `deploy_hooks` traf die Gate-Zeile selbst → Muster `deploy_hooks/[0-9a-f-]{20,}`; Runde 8: **BESTANDEN**, keine Befunde).

2026-11-15 — Inhalte der parallelen Sitzung (eigene Abnahmen dort): `b83eef6` Name/Impressum/E-Mail **BESTANDEN** (4. Runde); `ff84c99` „Telefonnummer auf Anfrage per E-Mail“ **BESTANDEN**; `07b4ff6` Hero-Claim mit Alter **BESTANDEN** (Hinweis: Hero im Querformat zu hoch → Schritt 46).

2026-11-15 — Entfernung zweiter Kontaktweg (Zwischenstand, später durch „Telefon auf Anfrage“ ersetzt): Runden 1–3 nicht bestanden (nur Doku); überholt durch `ff84c99`.

2026-11-15 — Schritt 43: **BESTANDEN** (2. Prüfrunde). Runde 1: Alt-Texte nicht wörtlich, „Speziell für Kinder“ als Pflicht mit unbelegter Fehlermeldungs-Begründung, Telefon fälschlich „nicht vorgeschrieben“ (EuGH C-298/07), Impressumspflicht zu pauschal, DPF als „Abkommen“. Runde 2 ohne Befund: 10/10 Alt-Texte zeichengenau, alle offenen Register-Einträge mit Frage, Rechtsaussagen vorsichtig, URLs erreichbar. Geprüft gegen HEAD (parallele Inhaltsänderungen ausgeklammert).

2026-11-15 — Schritt 45: **BESTANDEN** (1. Prüfrunde, ohne Befund). Build/astro check sauber, Grep-Gate 0 Treffer, `dist/index.html` mit 1 h1, h2 nur Werkschau/Kontakt, 2 Nav-Links; Playwright 320/360/768/1024/1440 × hell/dunkel: kein horizontaler Scroll, keine Konsolenmeldungen, Header 61 px einzeilig, nur Requests an localhost.

2026-11-15 — Schritt 42: **BESTANDEN** (1. Prüfrunde). Prüfer: Ist-Lauf Exit 1 (72 Befunde, Momentaufnahme Stand Schritt 42 — heute maßgeblich `npm run verify:release`), eigene fiktive Testwerte Exit 0, Negativtests (tote Links/Anker, fremde Script/Stylesheet/Bild/url(), mailto-Platzhalter, OG-Größe, fehlendes og:image/icon, Watch-Link) alle gemeldet; frischer Klon `npm ci`/Build/Wächter ok; CSP gegenüber HEAD bis auf einen erwarteten Script-Hash identisch; Zwei-Klick-Embed und Fallback-Meldungen unverändert. Hinweis: veralteter Kommentar in `videoNotice.ts` danach korrigiert.

2026-11-15 — Schritt 41: **BESTANDEN** (4. Prüfrunde, nach Abbruch am Nutzungslimit fortgesetzt). Runde 4 ohne Befund: Satz-für-Satz-Abgleich mit Live-Headern (HSTS, Cache-Control, NEL), W3C NEL/Reporting, Code; Playwright 3 Engines × 360/1440 × hell/dunkel; Speicherprüfung (nur `theme` nach Klick, Verlaufseintrag nach Foto-Öffnen, keine Cookies). Verlauf: Runde 1 nicht bestanden: NEL-Speicherung ohne § 25-Grundlage, Berichtsfelder unvollständig → Nutzerentscheidung (NEL behalten und begründen, Video-Hinweis präzisieren). Runde 2: User-Agent fehlte in NEL-Feldern, „nur zwei Empfänger“ widersprach E-Mail-Anbieter, veraltete Notiz. Runde 3: „ohne Klick nur zweierlei abgelegt“ ließ HSTS (eigener Header, 1 Jahr) und Browser-Cache aus; NEL-Auslöser zu eng („Netzwerk- oder Serverfehler“ statt auch 4xx/5xx-Antworten, `failure_fraction` Standard 1.0); `progress.md` veraltet. Technisch in allen Runden ohne Befund (3 Engines, 0 externe Requests vor Klick).

2026-11-14 — Schritt 40: **BESTANDEN** (4. Prüfrunde). Runde 1: `style-src-attr 'unsafe-inline'` gegen Wortlaut „ohne unsafe-inline“ → Nutzerentscheidung „so lassen“; plus Doku-Lücken. Runden 2–3: veraltete Aussagen in `docs/deploy.md` (Domain, Platzhalterliste, Node/Astro-Version, `_astro`-Inhalt). Runde 4 ohne Befund: Vorschau in Chromium/WebKit/Firefox, 0 CSP-Verstöße, echtes YouTube-iframe nach Klick, 404 mit Status 404, HTML byte-gleich mit Build.

2026-11-14 — Schritt 39: **BESTANDEN** (1. Prüfrunde), keine Befunde. Eigene Playwright-Skripte: 3 Engines × 360/1440 × hell/dunkel × beide Motion-Modi, mit/ohne View Transitions, Chromium 1024, Telefon quer (568×320, iPhone/Pixel), Tastaturpfad Chromium/Firefox. Konsole leer (Firefox-Layout-Warnung nur aus der YouTube-Ersatzseite des Prüfers), nur eigene Domain, Touch-Ziele ≥ 44 px.

2026-11-14 — Schritt 38: **BESTANDEN** (2. Prüfrunde). Runde 1 nicht bestanden: `style=""` blieb an `<html>` (Chromium schreibt Inline-Style verzögert zurück) → Inline-Styles durch `adoptedStyleSheets`/`data-film-name` ersetzt. Runde 2 ohne Befund: Playwright 360/640/1024/1440 × hell/dunkel × beide Motion-Modi, Worst-Case-Daten (danach md5-genau zurück), Konsole leer, nur eigene Domain. Hinweise siehe „Erkenntnisse“.

2026-11-14 — Schritt 37: **BESTANDEN** (2. Prüfrunde). 1. Runde nicht bestanden (Prüfung lief gegen einen Zwischenstand): neue Endkante schnitt je nach Breite ein Perforationsloch an (641 px) bzw. Loch bündig an der Kante (1300 px) → Lochphase im letzten Streifen vom Ende her, Ein-Streifen-Film mittig per `mod()`. 2. Runde: Hinweis `@supports (width: mod(3px, 2px))` als px-Literal → auf `rem` geändert. Hinweise: ohne `mod()` fällt nur der Ein-Streifen-Film auf die Anfangsphase zurück; Rundung ±0,03 px gegenüber HEAD. Geprüft bei 360–1920 px und mit 1–7 Fotos (Worktree).

2026-11-14 — Schritt 36: **BESTANDEN** (1. Prüfrunde), keine Befunde. Playwright 1440/1024/360 px, hell/dunkel, reduzierte Bewegung: Streifen direkt nach dem 3. Video, Abstand 128/96/64 px = `--space-entry`, „Über mich“ ohne Streifen, Abwechslung intakt, kein horizontaler Scroll, Monitor/View Transition, Konsole leer, nur eigene Domain.

2026-11-14 — Schritt 35: **BESTANDEN** (1. Prüfrunde), keine Befunde. Playwright bei 1440/1024/360 px, hell/dunkel und reduzierte Bewegung: Streifen in `#ueber-mich` nach der Biografie, Werkschau 3 Artikel mit intakter Abwechslung, kein horizontaler Scroll, Monitor/View Transition, `aria-current`, Konsole leer, nur eigene Domain. Zusätzlich eine unabhängige Prüfung von Schritt 34 (bestanden, keine Befunde).

2026-11-14 — Schritt 34: **BESTANDEN** (1. Prüfrunde), keine Befunde. Geprüft per Playwright bei 1440/1024/360 px, hell/dunkel, beide Motion-Modi (Lage, 44×44, Wrap, Enter/Leertaste sofort, Tab-Schleife, Fokusring, VT-Namen `monitor-prev`/`-next`). Hinweis: mit reduzierter Bewegung läuft `header-glass-lit` (scroll-gebunden, Schritt 22/23, bestehend). Nutzerentscheidung: Knöpfe seitlich am Foto, unter 40 rem direkt darunter.

2026-11-14 — Schritt 33: **BESTANDEN** (1. Prüfrunde), keine Befunde. Hinweis: erneuter Klick während eines laufenden Transports (≤ 250 ms) lässt das hinauslaufende Teilbild sofort verschwinden statt weiterzufahren — Zustand hängt nicht. Geprüft per Playwright (1440 px beide Motion-Modi, 360 px Touch über CDP). Ungetestet: echtes Touch-Gerät, Safari/Firefox (View Transitions), Gefühl der Kurven/Längen und des 20vh-Scroll-Tempos mit echten Inhalten.

2026-11-05 — Schritt 32: **BESTANDEN** (2. Prüfrunde), review-animations: Approve. 1. Runde nicht bestanden: (1) VT-Gruppe animierte `width`/`height` (UA-Standard) → auf reine transform-Animation umgestellt; (2) `src/data/gallery.ts` mit CRLF (Rest der Hauptsitzung beim Zurücksetzen) → `prettier --check` rot, behoben. Hinweise: Doppelklick während der 300/200-ms-Transition setzt den Fokus auf `body` statt „Schließen“ (Bedienung bleibt intakt; Behebung: Fokus nach `finished` erneut setzen); nach dem Aufräumen bleibt `style=""` an `<html>`; Rückfall ohne View Transitions nur im Code geprüft; Touch während der Überblendung bricht sie hart ab (≤ 160 ms). Ungetestet: Safari/Firefox, echtes Touch, iOS.

2026-11-04 — Schritt 31: **BESTANDEN** (1. Prüfrunde), keine blockierenden Befunde. Hinweise: (1) mit echten Orten ab ~15 Zeichen bricht bei 360 px der Hinweis in der Messwert-Zeile um (22 → 53 px), Fokus auf ein Bild verschiebt dann den Inhalt darunter um ~30 px — vor dem Einpflegen der Orte beheben; (2) Randfall Verlauf: nach Schließen per Zurück und dann Vorwärts (bzw. Neuladen mit offenem Monitor) liegt ein veralteter Monitor-Eintrag, ein Zurück bleibt auf derselben Seite; (3) `.control-marks` am Schließen-Knopf bringt die bestehenden 160-ms-Bedienübergänge mit (als Bestandsvokabular gewertet); (4) `THUMB_SIZES` dupliziert `--monitor-thumb-width`. Ungetestet: echtes iOS-Safari (Scroll-Sperre per `overflow: hidden`), echtes Touch.

2026-11-04 — Schritt 30, vertiefte Nachprüfung (auf Wunsch des Nutzers, mit Screenshots 320–1920 px hell/dunkel): 1. Runde **NICHT BESTANDEN** — (1) Fokus-Eckwinkel/Fokusring berührten Bildnummern (Breit/Tablet eigene Nummer, Telefon Nummer des Vorgängers), (2) Bedienhinweis in Martian Mono verletzt „Mono ausschließlich für Messwerte“ (CLAUDE.md schlägt TASKS), (3) `sizes` an genau 640 px falscher Zweig. Behoben: `--film-mark-clear` (16 px) vor der Nummer, `--film-print-band` 32 px, Telefon-`row-gap`; nur „07 BILDER“ in Mono, Hinweis in Hanken 400, „· dieselbe Reise“ gestrichen; `sizes` mit `(max-width: 40rem)` zuerst. 2. Runde **BESTANDEN**, keine Befunde. Hinweise: `sizes` sind Näherungen (≤ 8 % Abweichung, nie zu kleiner Kandidat); Fokusring auf Film hell nur 3,28:1 (≥ 3:1).

2026-11-03 — Schritt 30: **BESTANDEN** (1. Prüfrunde), keine Befunde. Hinweis: einziger grep-Treffer ist der Dateiname `gallery-placeholder.png` (registriertes Asset). Offen/ungetestet: Safari/Firefox (Hintergrund-Ebenen mit `cqi`), echtes Touch; bei 360 px reicht die Fokus-Ecke knapp an die Bildnummer; dunkler Platzhalter fast im Ton des Films (mit echten Fotos ansehen).

2026-11-02 — Schritt 29: **BESTANDEN** (1. Prüfrunde), keine Befunde. Nicht einzeln geprüft: Bild auf/ab, Leertaste, Pos1/Ende (gleicher keydown-Pfad); echtes Touch.

2026-11-02 — Schritt 28: **BESTANDEN** (1. Prüfrunde), keine blockierenden Befunde. Hinweise: (1) Suchen reagiert auch auf Tastatur-Scrollen der Reihe (mit TASKS vereinbar, Spannung zu emil „keine Animation auf Tastaturaktionen“) — Nutzerentscheidung offen; (2) beim Suchen schließt die untere linke Ecke bündig an die Messwert-Zeile an (0 px). Lesarten des Umsetzers (Rahmen schließt erst in Ruhe, Verkleinerung zur Mitte verankert) als vereinbar beurteilt. Ungetestet: echtes Touch, Safari/Firefox.

2026-11-02 — Schritt 27: **BESTANDEN** (2. Prüfrunde). 1. Runde nicht bestanden: Magnet-Effekt (langsames Mausrad ab ~250 ms/Rastung und einzelne Pfeiltasten wurden zurückgezogen, Netto 0). Nutzerentscheidung „nur vorwärts nachziehen, nach Tastatur nie“ (TASKS 27, Umfang 6). Hinweise: bei langsamem Mausrad wird ein Vorwärts-Gleiten gelegentlich von der nächsten Rastung abgeschnitten (netto 10–25 % mehr Weg, nie rückwärts) — mit echter Maus beurteilen; programmatische Scrolls zählen als eigene Bewegung (Nav/Anker/Wiederherstellung sind ausgenommen). Ungetestet: echtes weiches Mausrad, Trackpad, Safari/Firefox.

2026-11-02 — Schritt 26: **BESTANDEN** (2. Prüfrunde). 1. Runde nicht bestanden: Rahmen schloss in der Fahrt fast nie (Toleranz 0.02 ohne Einrasten); Nutzerentscheidung „breites Fenster“ (TASKS 26, Umfang 5), danach jedes Foto beim Durchfahren sichtbar geschlossen, keine Wechsel beim Wackeln an der Grenze. Hinweise: Messwert wechselt genau in der Mitte zwischen zwei Fotos bei kleinem Hin-und-her zwischen n und n+1 (Rahmen bleibt offen, wie in der Wisch-Reihe); im Fahrmodus treibt Pfeil-runter/Bild-ab die Fahrt, Pfeil-rechts nicht. Ungetestet: echtes Firefox/Safari, Trackpad, Touch-Tablet.

2026-11-01 — Schritt 25: **BESTANDEN** (1. Prüfrunde), keine blockierenden Befunde. Hinweise: (1) Prettier-Befunde nur vorbestehend; (2) Galerie-Foto bei 1440 px etwas höher als das Video-Poster (Anti-Ziel „nicht lauter als die Videos“ beobachten, Token `--gallery-photo-height-max`); (3) echtes Touch-Wischen, Safari/Firefox und Screenreader ungetestet; (4) beim Sprung zum Vlog sitzen die Eckwinkel direkt an der Header-Unterkante (regelkonform). Mit echten Fotos ansehen: Abdunkelung 0.35 im dunklen Theme, Wahrnehmung der Bewegung.

2026-11-01 — Schritt 24: **BESTANDEN** (1. Prüfrunde), keine Befunde; Desktop pixelgleich zu HEAD (40 Vergleiche). Hinweise ohne Regelverstoß: (1) veralteter Kommentar zum Timecode in `Header.astro` ~Z. 36–39 (verweist auf entfernte Media-Queries); (2) nach Sprung zu „Über mich“ markiert `aria-current` bei 320–390 px „Werkschau“, weil die Platzhalter-Sektion nur 202 px hoch ist — mit echter Biografie neu prüfen; (3) älter als 24: Tap auf den Theme-Umschalter scrollt 59 px (scroll-margin-top am sticky Button), am Seitenende rutscht der Impressum-Link danach unter die Leiste; (4) unter 320 px brechen die Leistenlinks zweizeilig um. Ungetestet: echte iOS/Android-Geräte, Safe-Area-Werte, Landscape mit Notch.

2026-11-01 — Schritt 23: **BESTANDEN** (2. Prüfrunde). Während der Umsetzung vom Nutzer gestrichen: Zwei-Klick-Hinweis als Glasleiste (bleibt grauer Text unter dem Poster) und Glanzlinie oben (nur Lichtverlauf bleibt). 1. Prüfrunde: nicht bestanden — auf Seiten ohne Scrollbereich blieb der Header-Lichtverlauf an (inaktive Scroll-Timeline → Basis-opacity 1); behoben über Grundwert 0. Hinweis: Auf Unterseiten ist der Header bei 360 px 61 px hoch, `--header-offset` aber 105 px (vermutlich älter als Schritt 23) — in Schritt 24 mitprüfen.

2026-11-01 — Schritt 22: **BESTANDEN** (2. Prüfrunde). Vorher: 1. Umsetzung mit 0.05–0.2 Tönung fiel im Kontrast-Gate durch (Header ≈1:1, OSD ≤2,5:1), Nutzer entschied Umkehrung (Fläche 95/88/80 % Seitenfarbe). 1. Prüfrunde: nicht bestanden — Minifier strich `-webkit-backdrop-filter` im Build; behoben über `vite.build.cssTarget` in `astro.config.mjs`. Ungetestet: echtes Safari 16.4–17, Firefox.

2026-10-31 — Schritt 21: **BESTANDEN** (1. Prüfrunde), keine Befunde. Hinweis ohne Regelverstoß: bei 360/768 px brechen die langen `TODO(content)`-Profil-Links auf zwei Zeilen um und stehen ohne Lücke untereinander, die Grenze zwischen zwei Links ist dann nicht erkennbar; mit echten kurzen Linknamen voraussichtlich kein Thema, nach Inhaltslieferung ansehen.

2026-10-31 — Schritt 20: **BESTANDEN** (2. Prüfrunde). 1. Runde: nicht bestanden — Hero-Eckwinkel starteten auf Desktop kaum weiter offen als in Schritt 19; Vorgabe präzisiert (≥ 2× Startabstand, Suche darf von innen beginnen), behoben über `cqw`/`cqh` (×2,5 an jeder Breite, Header-Linie nie näher als in Ruhe). Randnotiz: Die Schärfe des Namens beginnt 100 ms vor dem Einrasten (bei Einrasten noch 98,6 % unscharf); bei wörtlicher Lesart Verzögerung auf 700 ms.

2026-10-31 — Schritt 19: **BESTANDEN** (2. Prüfrunde). 1. Runde: nicht bestanden — im IO-Fallback blieben Überschriften nach einem Ankersprung ~400 ms unscharf; behoben über `data-instant`. `--ease-hover` für reine Hover-Zustände in TASKS.md ausdrücklich erlaubt. Hinweise ohne Regelverstoß: Enter während der 200-ms-Schließphase eines Mausklicks kehrt den Verschluss animiert um; Poster-Hover-Zeile zeigt bis zu echten Projektdaten nur „REC“. Ungetestet: Safari/Firefox, echte Touch-Geräte, Blur-Leistung auf schwachen Geräten.

2026-10-31 — Schritt 18: **BESTANDEN** (1. Prüfrunde), keine Befunde. Hinweis (erledigt): progress.md nannte `#arbeiten` als Beispiel statt `#werkschau`. Offen zur Ansicht: der „↗" bekommt evtl. eine eigene kurze Unterstreichung.

### Schritt 17 (2026-10-31, eine Runde, frischer Agent)

- Runde 1: bestanden, keine blockierenden Befunde. Playwright gegen `dist/`: Anker mit/ohne JS bei 360/390/1440, Direktaufrufe, `aria-current` hoch/runter, Unterseiten, Fortschrittslinie, Tastaturpfad vor/zurück, Umschalter (Reload, Systemwechsel), Touch-Emulation ohne Hover, Kontrast, Netzwerk, Konsole, reduced motion, Regression Schritt 16; review-animations: Approve.
- Hinweise: `--header-offset` rechnet unter 40rem mit zwei Zeilen — bei 320 px dreizeilig (149 px vs. 105 px Offset, unter der 360-px-Grenze), zwischen 480 und 640 px nur etwas mehr Luft; jede Taste (auch Tab/Bild-ab) schaltet den Rahmen wieder auf animiert, Sprung per Enter bleibt sofort.

### Schritt 16 (2026-10-31, eine Runde, frischer Agent)

- Runde 1: bestanden, keine blockierenden Befunde. Geprüft u. a. per Playwright: 3 Seiten × 360/390/1440 px × 4 Theme-Zustände × mit/ohne emulierten `light-dark()`-Rückfall; 0 Kontrastfehler in 112 Kombinationen, 0 externe Requests, 0 Konsolenfehler, reduced motion ohne Animation, IO-Fallback ohne Hänger.
- Hinweise ohne Regelverstoß: (1) Sektionsabstände zwischen den Sektionen sind gleich (`--space-section`), die Dichte variiert nur innerhalb (Werkschau `--space-10`, Lebenslauf `--space-5`) — streng gelesen nur teilweise „nicht jede Sektion bekommt denselben Abstand"; (2) ThemeToggle-Hover gehört zu Schritt 17; (3) langer TODO-Name bricht bei 360 px im Wort um (nur Platzhalter).

### Schritt 15 (2026-10-20, zwei Runden, jeweils frischer Agent)

- Runde 1: nicht bestanden. Schritt 15 ging schon von Pages aus, `progress.md` führte die Frage „Pages oder Workers“ aber noch als offen. Außerdem fehlte `_headers` in der Liste „Inhalt von `dist/`“ in `deploy.md`. Beides behoben.
- Runde 2: bestanden, keine offenen Befunde.

### Schritt 02 (2026-10-11, vier Runden, jeweils frischer Agent)

Alle vier Runden prüften dieselbe harte Regel „jeder Design-Wert ist ein Token" —
jede Runde fand eine weitere, bis dahin übersehene Kategorie roher Literale:
- Runde 1: `px`/`ms` (`border: 1px`, `outline: 2px`/`2px`, `0.001ms` ×2) → behoben mit
  `--border-width`, `--focus-ring-width`, `--focus-ring-offset`, `--duration-reduced`.
- Runde 2: `rem` (`0.6rem` Dot-Größe, `40rem` max-width — Runde 1 hatte die Suche auf
  `px`/`ms` verengt) → behoben mit `--size-indicator`, `--measure-md`.
- Runde 3: unitless `line-height: 1.5` (bewusste typografische Entscheidung, kein
  UA-Default) → behoben mit `--line-height-base`.
- Runde 4 (zeilenweise Prüfung jeder Datei, expliziter Auftrag zur Vollständigkeit):
  **BESTANDEN**, keine weiteren Funde. Strukturelle Werte (`margin:0`,
  `max-width:100%` auf `img`, `border-radius:50%`, Font-Fähigkeitsbereiche) wurden
  einzeln geprüft und zurecht nicht moniert. Zusätzlich verifiziert: Build sauber, keine
  externen Requests, Fonts byte-identisch self-hosted, beide Themes vollständig,
  Umschalter funktioniert inkl. Persistenz, Akzentfarb-Werte korrekt. Ein Hinweis ohne
  Blocker-Charakter: `--color-muted` unterschreitet AA auf hellem Grund, wird aber noch
  nirgends verwendet (siehe „Aktueller Stand").
- Committet als `a5d0708`.

### Schritt 01 (2026-10-11, zwei Runden)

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
