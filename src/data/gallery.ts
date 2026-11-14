// Reisefotos (CLAUDE.md "Platzhalter-Register", Bereich "Reisefotos
// (Werkschau)"; Konzept:
// docs/superpowers/specs/2026-11-03-reise-galerie-filmstreifen-design.md). Sie
// belegen, dass Basti wirklich dort war, und stehen als Filmstreifen in der
// Werkschau unter den Videos, nach dem letzten Werk (FilmStrip.astro).
// Geliefert am 2026-11-14 per WhatsApp (12 Fotos, ohne Metadaten), davon 10
// ausgewählt (Polaroid-Doppelung und Veranda-Ausblick raus; das Mate-Foto mit
// erkennbaren Personen ist auf Nutzerentscheidung 2026-11-14 drin; Polaroid-
// Rand bei Foto 09 abgeschnitten). Format im Streifen 3:2: andere Formate
// werden per `object-fit: cover` beschnitten, `focus` wählt den Ausschnitt.
// Orte, wo sie erkennbar oder (auf Nutzerwunsch) vermutet sind; sonst
// TODO(content): Ort. Alt-Texte beschreiben, was auf dem Bild zu sehen ist.
import type { ImageMetadata } from "astro";
import zuckerhut from "../assets/gallery/01-zuckerhut.jpg";
import corcovadoBlick from "../assets/gallery/02-corcovado-blick.jpg";
import palmenallee from "../assets/gallery/03-palmenallee.jpg";
import promenade from "../assets/gallery/04-promenade-palmen.jpg";
import mate from "../assets/gallery/05-mate.jpg";
import strandBaum from "../assets/gallery/06-strand-baum.jpg";
import kuesteWolken from "../assets/gallery/07-kueste-wolken.jpg";
import buchtDaemmerung from "../assets/gallery/08-bucht-daemmerung.jpg";
import sonnenuntergangInsel from "../assets/gallery/09-sonnenuntergang-insel.jpg";
import sonnenuntergangStrand from "../assets/gallery/10-sonnenuntergang-strand.jpg";

export interface GalleryPhoto {
  /** Statischer Import aus src/assets/gallery/. */
  image: ImageMetadata;
  /** Ortsname, sonst "TODO(content): Ort". */
  place: string;
  /** Alt-Text, sonst "TODO(content): Alt-Text". */
  alt: string;
  /** Optional, wird zu object-position (z. B. "50% 30%"). */
  focus?: string;
}

export interface Gallery {
  photos: GalleryPhoto[];
}

const unknownPlace = "TODO(content): Ort";

export const gallery: Gallery = {
  photos: [
    {
      image: zuckerhut,
      place: "Rio de Janeiro",
      alt: "Blick über Hochhäuser und grüne Hänge auf den Zuckerhut im Abendlicht",
      focus: "50% 52%",
    },
    {
      image: corcovadoBlick,
      place: "Rio de Janeiro",
      alt: "Blick von oben über die Stadt, die Bucht mit dem Zuckerhut und das Meer",
      focus: "50% 58%",
    },
    {
      image: palmenallee,
      // Vermutet (Nutzerfreigabe 2026-11-14), von Basti zu bestätigen.
      place: "Rio de Janeiro",
      alt: "Allee aus hohen Königspalmen, von unten in den blauen Himmel fotografiert",
      focus: "50% 35%",
    },
    {
      image: promenade,
      // Vermutet (Nutzerfreigabe 2026-11-14), von Basti zu bestätigen.
      place: "Viña del Mar",
      alt: "Palmen und helle Gebäude hinter einer mit Graffiti bemalten Ufermauer an einem Fluss",
    },
    {
      image: mate,
      place: unknownPlace,
      alt: "Zwei junge Männer unter einem Glasdach: einer gießt aus einer Thermoskanne Wasser nach, der andere trinkt Mate mit einem Metallstrohhalm",
      focus: "50% 45%",
    },
    {
      image: strandBaum,
      place: unknownPlace,
      alt: "Drei junge Männer von hinten, im Schatten eines Baumes am Sandstrand mit Blick aufs Meer",
      focus: "50% 58%",
    },
    {
      image: kuesteWolken,
      place: unknownPlace,
      alt: "Breiter Sandstrand vor bewaldeten Bergen unter großen Wolken",
      focus: "50% 70%",
    },
    {
      image: buchtDaemmerung,
      place: unknownPlace,
      alt: "Ruhige Bucht in der Dämmerung mit bewaldeten Inseln und Bergen im Dunst",
    },
    {
      image: sonnenuntergangInsel,
      place: unknownPlace,
      alt: "Menschen als Silhouetten am Strand vor einer Insel im orangen Abendhimmel",
    },
    {
      image: sonnenuntergangStrand,
      place: unknownPlace,
      alt: "Viele Menschen und Strandstühle am Meer im Gegenlicht der untergehenden Sonne",
      focus: "50% 60%",
    },
  ],
};
