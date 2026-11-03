// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Filmstreifen
// am Reisevlog". Fotos derselben Reise wie der Reisevlog in der Werkschau
// (6–10 Stück, Konzept:
// docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md). Sie
// stehen als Filmstreifen direkt nach dem Vlog (FilmStrip.astro). Bis zur
// Lieferung zeigen alle Einträge dasselbe, klar generische Platzhalterbild. Ein
// echtes Foto wird hier statisch importiert und als `image` gesetzt; Format 3:2
// (alle Bilder im Streifen sind gleich groß, andere Formate werden per
// `object-fit: cover` beschnitten, `focus` wählt dabei den Ausschnitt).
import type { ImageMetadata } from "astro";
import placeholder from "../assets/gallery-placeholder.png";

export interface GalleryPhoto {
  /** Statischer Import, bis zur Lieferung das Platzhalterbild. */
  image: ImageMetadata;
  /** Ortsname, sonst "TODO(content): Ort". */
  place: string;
  /** Alt-Text, sonst "TODO(content): Alt-Text". */
  alt: string;
  /** Optional, wird zu object-position (z. B. "50% 30%"). */
  focus?: string;
}

export interface Gallery {
  /**
   * id des Vlog-Projekts in src/data/projects.ts (Project.id). Bestimmt nur
   * den Platz des Filmstreifens: direkt nach diesem Werk. Ohne Treffer (bis
   * zur Zuordnung) steht er nach dem letzten Werk der Werkschau.
   */
  relatedProjectId?: string;
  photos: GalleryPhoto[];
}

const placeholderPhoto = (): GalleryPhoto => ({
  image: placeholder,
  place: "TODO(content): Ort",
  alt: "TODO(content): Alt-Text",
});

export const gallery: Gallery = {
  photos: Array.from({ length: 7 }, placeholderPhoto),
};
