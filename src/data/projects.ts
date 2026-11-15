// Projekte der Werkschau: Bastis drei YouTube-Videos (Kanal 4Basti). Titel
// wörtlich von YouTube übernommen (oEmbed, 2026-11-14). Die Poster sind die
// YouTube-Vorschaubilder, einmalig heruntergeladen und als eigene Dateien in
// src/assets/ abgelegt, damit vor einem Klick keine Anfrage an YouTube geht
// (CLAUDE.md "Harte Regeln"). Eine Rolle wird nicht genannt: Basti hat bei
// allen drei Projekten alles selbst gemacht (Nutzerentscheidung 2026-11-14).
// Ein Jahr wird ebenfalls nicht genannt (Nutzerentscheidung 2026-11-15,
// Schritt 48; das Upload-Datum wäre nicht das Projektjahr).
import type { ImageMetadata } from "astro";
import posterTce from "../assets/poster-tce-saison-abschluss-2026.jpg";
import posterBikepacking from "../assets/poster-bikepacking-bad-toelz-gardasee.jpg";
import posterBier from "../assets/poster-bier-werbung.jpg";

export interface Project {
  /** Optionaler Anker (HTML-id) auf dem <article> der Werkschau. */
  id?: string;
  title: string;
  /** Statisch importiertes Poster (astro:assets). */
  poster: ImageMetadata;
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
    title: "TCE Saison Abschluss 2026",
    poster: posterTce,
    videoUrl: "https://www.youtube-nocookie.com/embed/GL3zLi-ONDY",
  },
  {
    title: "Bike-packing // Bad Tölz - Gradasee // 320 Km - 3067 Hm",
    poster: posterBikepacking,
    videoUrl: "https://www.youtube-nocookie.com/embed/M9wTy4oT4EM",
  },
  {
    title: "Bier Werbung (arbeitsprobe)",
    poster: posterBier,
    videoUrl: "https://www.youtube-nocookie.com/embed/NtF1cPAX4WY",
  },
];
