// Impressum und Datenschutzerklärung.
//
// Entwurf (2026-11-14), von Basti zu prüfen und freizugeben — keine
// Rechtsberatung. Grundlage sind nur Verarbeitungen, die im Code und im
// Netzwerk-Panel nachgewiesen sind (Schritt 41, docs/TASKS.md); Quellen der
// Rechtsgrundlagen stehen in docs/progress.md.
//
// TODO(content): Freigabe der Datenschutzerklärung durch Basti steht aus —
// siehe CLAUDE.md "Platzhalter-Register", Zeile "Rechtliches |
// Datenschutzerklärung". Die Impressumsangaben sind gesetzt (2026-11-15); nichts
// hier wird geraten, auch keine "realistisch klingenden" Werte (siehe
// CLAUDE.md "Nicht tun").
import { contact } from "./contact";

/** Ein Abschnitt der Datenschutzerklärung: eine h2, Absätze, optional eine
    Aufzählung nach den Absätzen. */
export interface LegalSection {
  /** Optionaler stabiler Anker (HTML-id) des Abschnitts, für Verweise von
      anderen Seiten (z. B. der Hinweis am Video-Poster). */
  id?: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

/** Eine Angabe im Impressum; mehrzeilige Werte (Anschrift) als Zeilen. */
export interface ImpressumEntry {
  label: string;
  lines: string[];
}

/** Ein Abschnitt des Impressums: eine h2 und eine Liste von Angaben. */
export interface ImpressumSection {
  heading: string;
  entries: ImpressumEntry[];
}

export interface Legal {
  impressum: ImpressumSection[];
  datenschutz: LegalSection[];
  /** Stand der Datenschutzerklärung, als sichtbarer Text. */
  datenschutzStand: string;
}

// Personenangaben einmal, damit Impressum und Datenschutzerklärung nicht
// auseinanderlaufen. Bei einer c/o-Anschrift (Impressum-Service) steht diese
// hier statt der Wohnanschrift.
// Geliefert von Basti am 2026-11-15 (Wohnanschrift, Nutzerentscheidung).
const name = "Sebastian Roth";
const street = "Am Manfredhof 5½";
const city = "83646 Bad Tölz";
const email = contact.email;

/** Anker des YouTube-Abschnitts; der Hinweis am Video-Poster
    (src/data/videoNotice.ts) verlinkt darauf. */
export const youtubeSectionId = "videos-youtube";

export const legal: Legal = {
  impressum: [
    {
      heading: "Angaben gemäß § 5 DDG",
      entries: [
        { label: "Name", lines: [name] },
        { label: "Anschrift", lines: [street, city] },
      ],
    },
    {
      heading: "Kontakt",
      entries: [
        // § 5 Abs. 1 Nr. 2 DDG verlangt die E-Mail-Adresse. Nach EuGH
        // C-298/07 braucht es daneben einen zweiten schnellen, unmittelbaren
        // Kontaktweg, der kein Telefon sein muss; wer nach elektronischer
        // Kontaktaufnahme einen nicht-elektronischen Weg erbittet, muss ihn
        // bekommen. Lösung (Nutzerentscheidung 2026-11-15): keine Nummer
        // veröffentlichen, sondern die Telefonnummer auf Anfrage per E-Mail.
        { label: "E-Mail", lines: [email] },
        { label: "Telefon", lines: ["Telefonnummer auf Anfrage per E-Mail"] },
      ],
    },
    {
      heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      entries: [
        { label: "Name", lines: [name] },
        { label: "Anschrift", lines: [street, city] },
      ],
    },
  ],

  datenschutz: [
    {
      heading: "Verantwortlicher",
      paragraphs: [
        `Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist: ${name}, ${street}, ${city}. E-Mail: ${email}.`,
        "Dieselben Angaben stehen im Impressum.",
      ],
    },
    {
      heading: "Das Wichtigste vorab",
      paragraphs: [
        "Diese Website besteht aus statischen Seiten. Es gibt kein Benutzerkonto, kein Kontaktformular, keine Analyse- oder Werbedienste und keine Social-Media-Plugins, und die Website selbst setzt keine Cookies; was YouTube nach einem Klick auf ein Video speichern kann, steht unter „Videos von YouTube“. Die Schriften liegen auf demselben Server wie die Seite; es werden keine Schriften von Google oder anderen Anbietern geladen.",
        "Ohne Klick auf ein Video wird auf Ihrem Gerät nur gespeichert, was Ihr Browser braucht, um die aufgerufene Seite sicher und vollständig auszuliefern (siehe „Technisch notwendige Speicherung im Browser“ und „Fehlerberichte des Browsers“), und zusätzlich Ihre Farbwahl, wenn Sie das Farbschema wechseln (siehe „Speicherung der Farbwahl“).",
        "Beim Besuch der Website gehen Daten nur an: den Hoster beim Aufruf der Seiten (siehe „Hosting“ und „Fehlerberichte des Browsers“), YouTube, wenn Sie ein Video per Klick starten (siehe „Videos von YouTube“), und eine andere Plattform, wenn Sie einem Link dorthin folgen (siehe „Links zu anderen Plattformen“). Schreiben Sie eine E-Mail, erhält zusätzlich der E-Mail-Anbieter die Nachricht (siehe „Kontakt per E-Mail“).",
        "Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht statt.",
      ],
    },
    {
      heading: "Hosting",
      paragraphs: [
        "Die Website wird bei Cloudflare Pages gehostet. Anbieter ist Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA.",
        "Beim Aufruf der Seite überträgt Ihr Browser technisch notwendige Daten an die Server von Cloudflare, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Adresse sowie Angaben zu Browser und Betriebssystem. Cloudflare verarbeitet diese Daten, um die Seite auszuliefern und vor Angriffen und Missbrauch zu schützen, und nach eigener Angabe nur für einen begrenzten Zeitraum.",
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der Website. Cloudflare verarbeitet die Daten als Auftragsverarbeiter (Art. 28 DSGVO) auf Grundlage seiner Auftragsverarbeitungsbedingungen.",
      ],
    },
    // Speicherungen ohne Klick, am 2026-11-14 geprüft: HSTS aus
    // public/_headers (max-age=31536000, live auf jeder Antwort); Cache-Control
    // live: /_astro/* "public, max-age=31536000, immutable" (CSS, JS, webp,
    // woff2), Seiten und übrige Dateien "max-age=0, must-revalidate", 404
    // "no-store"; ETag je Datei gleich bei wiederholtem Abruf; history.state
    // aus src/scripts/film.ts (pushState/replaceState: Date.now()-Kennung und
    // Fotonummer). Kein Set-Cookie, kein sessionStorage, kein Service Worker.
    {
      heading: "Technisch notwendige Speicherung im Browser",
      paragraphs: [
        "Beim Aufruf der Seiten speichert Ihr Browser einige technische Angaben auf Ihrem Gerät. Keine davon enthält Angaben zu Ihrer Person, und die Website wertet keine davon aus.",
        "Sichere Verbindung: Mit dem Header „Strict-Transport-Security“ (HSTS) weist die Website Ihren Browser an, sie ein Jahr lang nur verschlüsselt (über HTTPS) aufzurufen. Der Browser merkt sich dazu den Namen der Website und die Frist; jeder weitere Aufruf beginnt die Frist neu.",
        "Zwischenspeicher (Browser-Cache): Ihr Browser legt die abgerufenen Dateien (Seiten, Schriften, Bilder, Stil- und Skriptdateien) in seinem Zwischenspeicher ab, damit er sie nicht jedes Mal neu laden muss. Dateien unter der Adresse „/_astro/“, deren Name sich mit jeder inhaltlichen Änderung ändert, darf er bis zu ein Jahr lang ohne Rückfrage wiederverwenden, die Seiten selbst und die übrigen Dateien nur nach Rückfrage beim Server. Bei dieser Rückfrage schickt der Browser gegebenenfalls eine Kennung der gespeicherten Fassung (ETag) mit; sie hängt nur von der Datei ab und ist für alle Besucher gleich.",
        "Verlauf des Tabs: Öffnen Sie ein Foto in der Großansicht, legt die Seite einen Eintrag im Verlauf dieses Browser-Tabs an. Er enthält eine Kennung (den Zeitpunkt des Öffnens) und die Nummer des angezeigten Fotos, damit die Zurück-Taste die Großansicht schließt und ein Neuladen dasselbe Foto zeigt. Dieser Eintrag wird nicht an einen Server übertragen.",
        "Diese Speicherungen sind unbedingt erforderlich, damit die von Ihnen aufgerufene Seite sicher und vollständig ausgeliefert wird und so funktioniert, wie Sie sie bedienen (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können den Zwischenspeicher und die übrigen Websitedaten jederzeit in Ihrem Browser löschen.",
      ],
    },
    // Network Error Logging: Berichtsfelder und Umgang mit der IP-Adresse
    // nach https://developers.cloudflare.com/network-error-logging/; Auslöser
    // (Netzwerkfehler und Antworten mit Status 4xx/5xx; failure_fraction
    // ohne Angabe = alle) nach W3C Network Error Logging §3.1/§4.1; Feld
    // user_agent nach W3C Reporting API §2.4; Browserunterstützung nach MDN
    // browser-compat-data (Chromium ab 71, Firefox und Safari nicht). Header
    // am 2026-11-14 auf bastiwebsite.pages.dev gemessen (Nel und Report-To,
    // max_age 604800 s = 7 Tage, success_fraction 0, auch auf 404-Antworten).
    // Die Einordnung unter
    // § 25 Abs. 2 Nr. 2 TDDDG ist Teil des Entwurfs (Nutzerentscheidung
    // 2026-11-14), von Basti freizugeben.
    {
      heading: "Fehlerberichte des Browsers",
      paragraphs: [
        "Cloudflare sendet mit den Antworten dieser Website Anweisungen für die Fehlerberichterstattung des Browsers (Network Error Logging, Header „Report-To“ und „NEL“). Browser, die das unterstützen (Chrome, Edge und andere Browser auf Chromium-Basis; Firefox und Safari derzeit nicht), speichern diese Anweisung bis zu sieben Tage nach dem letzten Aufruf. Scheitert in dieser Zeit ein Abruf dieser Website an einem Netzwerkfehler (zum Beispiel einer abgebrochenen Verbindung) oder antwortet der Server mit einem HTTP-Fehlerstatus (4xx oder 5xx, zum Beispiel beim Aufruf einer nicht vorhandenen Adresse), schickt der Browser einen Fehlerbericht an Cloudflare (a.nel.cloudflare.com). Erfolgreiche Abrufe werden nicht gemeldet.",
        "Der Bericht enthält nach der Dokumentation von Cloudflare und den zugrunde liegenden W3C-Standards (Network Error Logging, Reporting API) unter anderem die betroffene Adresse, die verweisende Seite (Referrer), die IP-Adresse des Servers, die Anfragemethode, das Protokoll, den HTTP-Statuscode, Art und Phase des Fehlers, die Dauer des Abrufs, das Alter des Berichts, den Stichprobenanteil sowie Angaben zu Ihrem Browser (User-Agent). Beim Senden erhält Cloudflare außerdem Ihre IP-Adresse. Nach Angabe von Cloudflare wird sie nur für die Dauer der Anfrage im Arbeitsspeicher gehalten, um daraus Land, Großraum und Netzbetreiber abzuleiten, und nicht gespeichert.",
        "Rechtsgrundlage für die Fehlerberichte ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt darin, Störungen bei der Zustellung der Website zu erkennen und zu beheben. Die Speicherung der Anweisung in Ihrem Browser stützt sich auf § 25 Abs. 2 Nr. 2 TDDDG: Cloudflare setzt sie als Hoster beim Ausliefern der Seite, und sie dient allein dazu, Zustellfehler genau der Website zu erkennen, die Sie aufgerufen haben.",
      ],
    },
    {
      id: youtubeSectionId,
      heading: "Videos von YouTube",
      paragraphs: [
        "Die Videos auf dieser Seite stammen von YouTube. Beim Laden der Seite steht an der Stelle jedes Videos nur ein Vorschaubild vom eigenen Server; eine Verbindung zu YouTube besteht dabei nicht. Unter jedem Vorschaubild steht ein Hinweis darauf, was ein Klick auslöst.",
        "Erst wenn Sie auf ein Vorschaubild klicken, wird der Player im erweiterten Datenschutzmodus von der Adresse www.youtube-nocookie.com geladen und das Video gestartet. Dabei erhält YouTube unter anderem Ihre IP-Adresse, die Adresse dieser Website sowie Angaben zu Browser und Gerät. YouTube kann dabei Informationen auf Ihrem Gerät speichern oder auslesen (zum Beispiel Cookies oder lokalen Speicher) und weitere Server von Google einbinden.",
        "Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Daten können dabei auch an Google LLC in den USA übermittelt werden (siehe „Übermittlung in die USA“). Näheres steht in der Datenschutzerklärung von Google: policies.google.com/privacy.",
        "Rechtsgrundlage ist Ihre Einwilligung, die Sie durch den Klick auf das Vorschaubild erteilen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie können sie jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie kein weiteres Video starten; bereits von YouTube gespeicherte Informationen können Sie in Ihrem Browser löschen.",
      ],
    },
    {
      heading: "Speicherung der Farbwahl",
      paragraphs: [
        "Wenn Sie mit dem Schalter „Dunkel“ das Farbschema wechseln, speichert die Seite Ihre Wahl (den Wert „light“ oder „dark“ unter dem Namen „theme“) im lokalen Speicher Ihres Browsers (localStorage), damit sie beim nächsten Besuch erhalten bleibt. Dieser Wert wird nicht an einen Server übertragen und enthält keine Angaben zu Ihrer Person.",
        "Die Speicherung ist unbedingt erforderlich, um die von Ihnen ausdrücklich gewünschte Einstellung bereitzustellen (§ 25 Abs. 2 Nr. 2 TDDDG). Der Wert bleibt gespeichert, bis Sie ihn in Ihrem Browser löschen.",
      ],
    },
    {
      heading: "Kontakt per E-Mail",
      paragraphs: [
        "Wenn Sie auf die E-Mail-Adresse klicken, öffnet Ihr Browser das bei Ihnen eingestellte E-Mail-Programm; die Website selbst überträgt dabei nichts. Schreiben Sie eine E-Mail, werden Ihre E-Mail-Adresse, Ihr Name, falls angegeben, und der Inhalt der Nachricht verarbeitet, um Ihre Anfrage zu beantworten.",
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn die Anfrage ein Ausbildungs- oder Vertragsverhältnis betrifft, sonst Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung). Die Nachricht wird gelöscht, sobald sie für die Bearbeitung nicht mehr erforderlich ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        "E-Mails werden über Gmail empfangen, einen Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.",
      ],
    },
    {
      heading: "Links zu anderen Plattformen",
      paragraphs: [
        "Links auf andere Plattformen (zum Beispiel auf Profile im Abschnitt „Kontakt“) sind gewöhnliche Links. Erst wenn Sie einem solchen Link folgen, verlassen Sie diese Website; ab dann gilt die Datenschutzerklärung der jeweiligen Plattform. Vor dem Klick werden keine Daten an diese Plattformen übertragen.",
      ],
    },
    {
      heading: "Übermittlung in die USA",
      paragraphs: [
        "Cloudflare, Inc. und Google LLC haben ihren Sitz in den USA. Für die USA besteht ein Angemessenheitsbeschluss der Europäischen Kommission vom 10. Juli 2023 (EU-US Data Privacy Framework). Beide Unternehmen sind nach eigener Angabe nach diesem Rahmen zertifiziert; die Übermittlung stützt sich auf Art. 45 DSGVO.",
      ],
    },
    {
      heading: "Ihre Rechte",
      paragraphs: [
        "Sie haben gegenüber dem Verantwortlichen folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:",
      ],
      list: [
        "Auskunft (Art. 15 DSGVO)",
        "Berichtigung (Art. 16 DSGVO)",
        "Löschung (Art. 17 DSGVO)",
        "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
        "Datenübertragbarkeit (Art. 20 DSGVO)",
        "Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO)",
        "Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)",
      ],
    },
    {
      heading: "Beschwerderecht",
      paragraphs: [
        "Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des mutmaßlichen Verstoßes.",
        "Für den Verantwortlichen zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.",
      ],
    },
  ],
  datenschutzStand: "Stand: 15. November 2026",
};
