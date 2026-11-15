// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Identität".
// Nichts hier wurde erfunden: gesetzt sind nur gelieferte bzw. entschiedene
// Werte (Name, Claim, Domain); alles Übrige ist ein markierter Platzhalter, bis der
// echte Inhalt feststeht.

export interface SiteMeta {
  /**
   * Pfad zum Open-Graph-Bild in public/ (absolute URL entsteht aus Astro.site).
   * Aktuell liegt dort eine generische Platzhaltergrafik.
   */
  ogImage: string;
  /** Alternativtext des Open-Graph-Bildes (og:image:alt). */
  ogImageAlt: string;
  /** Pfad zum Favicon. Echtes Favicon ersetzt das generische Platzhalter-`public/favicon.svg` (in SiteShell verlinkt). */
  favicon: string;
}

export interface SiteIdentity {
  /** Vollständiger Name / Künstlername, z. B. für Hero, Person-Metadaten, Footer. */
  name: string;
  /** Kurzer Einzeiler für den Hero (Claim). */
  claim: string;
  /** Meta-Description für <meta>, og:description und twitter:description. */
  description: string;
  /** Domain inkl. Protokoll, für Meta-Tags, Open-Graph-URLs, Sitemap-Basis. */
  domain: string;
  meta: SiteMeta;
}

/**
 * Geburtsdatum (von Basti geliefert 2026-11-15). Wird NICHT veröffentlicht,
 * nur das daraus berechnete Alter (Nutzerentscheidung 2026-11-15).
 */
const birthDate = { year: 2006, month: 4, day: 16 };

/**
 * Alter in vollen Jahren am Tag des Builds (Datum in Europe/Berlin). Die
 * Seite ist statisch: nach dem Geburtstag stimmt das Alter erst mit dem
 * nächsten Build/Deploy wieder.
 */
function ageAtBuild(): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const part = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  const [year, month, day] = [part("year"), part("month"), part("day")];
  const hadBirthday =
    month > birthDate.month ||
    (month === birthDate.month && day >= birthDate.day);
  return year - birthDate.year - (hadBirthday ? 0 : 1);
}

export const site: SiteIdentity = {
  name: "Sebastian Roth",
  // Nutzerentscheidung 2026-11-15: kurz über Basti, Alter statt Geburtsdatum.
  claim: `${ageAtBuild()}, aus Bad Tölz. Auf der Suche nach einer Ausbildung im Video- und Medienbereich.`,
  description: "TODO(content): Meta-Description (ca. 150 Zeichen)",
  domain: "https://bastiwebsite.pages.dev",
  meta: {
    // TODO(content): echtes Open-Graph-Bild (1200×630); bis dahin generische Platzhaltergrafik.
    ogImage: "/og-image.png",
    ogImageAlt: "TODO(content): Alternativtext des Open-Graph-Bildes",
    favicon:
      "TODO(content): echtes Favicon; bis dahin generisches Platzhalter-Favicon public/favicon.svg",
  },
};

/** Prüft, ob ein Wert ein nutzbarer https-Link ist (kein Platzhalter, parsebar). */
export function isHttpsUrl(value: string): boolean {
  if (value.startsWith("TODO(content)")) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Reservierte Ersatz-Domain (RFC 6761: .invalid löst nie auf), solange
 * site.domain noch ein Platzhalter ist. Canonical/og:url/Sitemap zeigen dann
 * absichtlich ins Leere statt auf eine erfundene echte Domain.
 * Greift seit 2026-11-14 nicht mehr (site.domain ist gesetzt); bleibt als Schutz.
 */
export const FALLBACK_SITE = "https://example.invalid";

/**
 * Gültige Domain => deren Origin (https + Host + Port), sonst die reservierte
 * Ersatz-Domain. Die Seite liegt an der Domain-Wurzel; deshalb werden Pfad,
 * Query und Hash verworfen, damit Astro.site, Sitemap, robots.txt, canonical,
 * og:url, og:image und JSON-LD aus demselben Wert entstehen. Userinfo
 * (user:pw@) wird nicht durchgereicht (keine Zugangsdaten in Meta-URLs):
 * pessimistisch => Ersatz-Domain.
 */
export function resolveSite(domain: string): string {
  if (!isHttpsUrl(domain)) return FALLBACK_SITE;
  const url = new URL(domain);
  if (url.username !== "" || url.password !== "") return FALLBACK_SITE;
  return url.origin;
}
