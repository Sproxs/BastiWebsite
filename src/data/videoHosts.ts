// Host-Allowlist der Video-Embeds (CLAUDE.md "Video-Konzept" Punkt 6): nur
// diese Hosts gelten als datenschutzfreundliche Embed-Ziele (bei YouTube die
// nocookie-Domain). Die Liste selbst steht in videoHosts.json, damit
// VideoEmbed.astro, die CSP in astro.config.mjs (frame-src) und
// scripts/verify-release.mjs dieselbe Quelle lesen; das Node-Skript kann
// diese .ts-Datei nicht importieren, die JSON-Datei aber lesen.
import hosts from "./videoHosts.json";

export const VIDEO_HOSTS: readonly string[] = hosts;

/** https-URL auf einem Host der Allowlist? Alles andere wird nicht eingebettet. */
export function isEmbeddable(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" && VIDEO_HOSTS.includes(parsed.hostname)
    );
  } catch {
    return false;
  }
}
