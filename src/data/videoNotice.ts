// Hinweis unter jedem Video-Poster (VideoEmbed.astro, CLAUDE.md
// "Video-Konzept" Punkt 2): sagt vor dem Klick, was der Klick auslöst, und
// verlinkt auf den passenden Abschnitt der Datenschutzerklärung. Der
// Anbieter ergibt sich aus dem Host der Embed-URL (dieselbe Allowlist wie im
// Skript von VideoEmbed.astro), nicht aus einer festen Nennung.
//
// Nur Anbieter mit eigenem Abschnitt in der Datenschutzerklärung haben einen
// eigenen Hinweis. Ein Host ohne Eintrag (z. B. player.vimeo.com, solange
// kein Vimeo-Video eingebunden ist, oder eine noch fehlende URL) bekommt den
// allgemeinen Hinweis; kommt ein Vimeo-Video dazu, braucht es einen Eintrag
// hier und einen Abschnitt in src/data/legal.ts.
import { youtubeSectionId } from "./legal";

export interface VideoNotice {
  /** Text vor dem Link. */
  text: string;
  /** Linktext zur Datenschutzerklärung. */
  linkLabel: string;
  /** Ziel auf der eigenen Domain (kein externer Request vor dem Klick). */
  href: string;
}

const youtube: VideoNotice = {
  text: "Ein Klick auf das Vorschaubild lädt den YouTube-Player von Google (Google Ireland Limited und Google LLC). Dabei werden Daten wie Ihre IP-Adresse an Google übermittelt, auch in die USA, und YouTube kann Informationen auf Ihrem Gerät speichern oder auslesen.",
  linkLabel: "Mehr dazu in der Datenschutzerklärung",
  href: `/datenschutz/#${youtubeSectionId}`,
};

const generic: VideoNotice = {
  text: "Ein Klick auf das Vorschaubild lädt den Player eines externen Anbieters und stellt dabei eine Verbindung zu dessen Server her.",
  linkLabel: "Mehr dazu in der Datenschutzerklärung",
  href: "/datenschutz/",
};

const byHost: Record<string, VideoNotice> = {
  "www.youtube-nocookie.com": youtube,
};

/** Hinweis passend zum Host der Embed-URL; ohne gültige URL der allgemeine. */
export function videoNotice(videoUrl: string): VideoNotice {
  try {
    const { protocol, hostname } = new URL(videoUrl);
    return (protocol === "https:" && byHost[hostname]) || generic;
  } catch {
    return generic;
  }
}
