// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Projekte".
// Werkschau soll laut docs/TASKS.md (Schritt 06) 3–6 Projekte zeigen; hier stehen
// drei Platzhalter-Einträge als Minimum der vereinbarten Spanne. Weitere Einträge
// (bis zu sechs) können ergänzt werden, sobald echte Projekte feststehen.

export interface Project {
  /**
   * Optionaler Anker auf dem <article> der Werkschau (z. B. für den
   * Reisevlog, auf den die Reise-Galerie verweist: gallery.relatedProjectId
   * in src/data/gallery.ts). Platzhalter-Projekte haben keine id.
   */
  id?: string;
  title: string;
  /** Als String, nicht Zahl — der Wert ist bis auf Weiteres ein Platzhalter. */
  year: string;
  role: string;
  /** Pfad zum Poster-Bild (wird in Schritt 06 über astro:assets eingebunden). */
  poster: string;
  /**
   * Fertige, datenschutzfreundliche Embed-URL (kein "Watch"-Link!) —
   * https://player.vimeo.com/video/{id} oder
   * https://www.youtube-nocookie.com/embed/{id}. VideoEmbed.astro prüft
   * das gegen eine Host-Allowlist; alles andere zeigt eine Zwischen-
   * meldung statt eines iframes (siehe docs/progress.md "Autonome
   * Entscheidungen", Schritt 07).
   */
  videoUrl: string;
}

export const projects: Project[] = [
  {
    title: "TODO(content): Projekttitel 1",
    year: "TODO(content): Jahr",
    role: "TODO(content): Rolle (z. B. Regie, Schnitt, Kamera)",
    poster: "TODO(content): Pfad zum Poster-Bild",
    videoUrl:
      "TODO(content): Embed-URL — https://player.vimeo.com/video/{id} oder https://www.youtube-nocookie.com/embed/{id}, kein Watch-Link",
  },
  {
    title: "TODO(content): Projekttitel 2",
    year: "TODO(content): Jahr",
    role: "TODO(content): Rolle (z. B. Regie, Schnitt, Kamera)",
    poster: "TODO(content): Pfad zum Poster-Bild",
    videoUrl:
      "TODO(content): Embed-URL — https://player.vimeo.com/video/{id} oder https://www.youtube-nocookie.com/embed/{id}, kein Watch-Link",
  },
  {
    title: "TODO(content): Projekttitel 3",
    year: "TODO(content): Jahr",
    role: "TODO(content): Rolle (z. B. Regie, Schnitt, Kamera)",
    poster: "TODO(content): Pfad zum Poster-Bild",
    videoUrl:
      "TODO(content): Embed-URL — https://player.vimeo.com/video/{id} oder https://www.youtube-nocookie.com/embed/{id}, kein Watch-Link",
  },
];
