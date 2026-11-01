// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Reise-Galerie".
// Fotos derselben Reise wie der Reisevlog in der Werkschau (6–10 Stück, Konzept:
// docs/superpowers/specs/2026-11-01-reise-galerie-design.md). Bis zur Lieferung
// zeigen alle Einträge dasselbe, klar generische Platzhalterbild. Ein echtes Foto
// wird hier statisch importiert und als `image` gesetzt; Format 3:2 (der feste
// Sucher verlangt feste Bildmaße, andere Formate werden per `object-fit: cover`
// beschnitten, `focus` wählt dabei den Ausschnitt).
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
  heading: string;
  /**
   * id des Vlog-Projekts in src/data/projects.ts (Project.id). Der Verweis
   * „Die Reise als Video“ erscheint nur, wenn ein Projekt mit dieser id
   * existiert. Bis zur Zuordnung weggelassen.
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
  heading: "TODO(content): Überschrift der Reise-Galerie",
  photos: Array.from({ length: 7 }, placeholderPhoto),
};
