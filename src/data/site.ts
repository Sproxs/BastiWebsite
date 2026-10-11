// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Identität".
// Nichts hier wurde erfunden — jeder Wert ist ein markierter Platzhalter, bis
// der echte Inhalt feststeht.

export interface SiteMeta {
  /**
   * Pfad zum Open-Graph-Bild. Nur das Datenfeld entsteht hier (Schritt 03);
   * die eigentliche Datei in public/ und die Meta-Tags kommen erst in
   * Schritt 12 (SEO) — siehe docs/TASKS.md.
   */
  ogImage: string;
  /** Pfad zum Favicon. Datei in public/ folgt ebenfalls erst in Schritt 12. */
  favicon: string;
}

export interface SiteIdentity {
  /** Vollständiger Name / Künstlername, z. B. für Hero, Person-Metadaten, Footer. */
  name: string;
  /** Kurzer Einzeiler für den Hero (Claim). */
  claim: string;
  /** Domain inkl. Protokoll, für Meta-Tags, Open-Graph-URLs, Sitemap-Basis. */
  domain: string;
  meta: SiteMeta;
}

export const site: SiteIdentity = {
  name: "TODO(content): Vollständiger Name / Künstlername",
  claim: "TODO(content): Claim/Einzeiler für den Hero",
  domain: "TODO(content): Domain, z. B. https://example.de",
  meta: {
    ogImage: "TODO(content): Pfad zum Open-Graph-Bild (folgt in Schritt 12)",
    favicon: "TODO(content): Pfad zum Favicon (folgt in Schritt 12)",
  },
};
