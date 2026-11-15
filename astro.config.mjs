import { createRequire } from "node:module";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site, resolveSite } from "./src/data/site.ts";
import videoHosts from "./src/data/videoHosts.json" with { type: "json" };

// Lightning CSS ships with Vite (Vite's own CSS minifier); resolve it from
// there instead of adding a second copy as a direct dependency.
const { Features } = createRequire(import.meta.resolve("vite"))("lightningcss");

export default defineConfig({
  output: "static",
  site: resolveSite(site.domain),
  // The 404 page has no address of its own (noindex). The integration skips
  // it already; the filter keeps that true independent of its defaults.
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
    }),
  ],
  // The site has no Markdown; Shiki's inline styles would conflict with the
  // CSP below (Astro warns about it on every build).
  markdown: { syntaxHighlight: false },
  // Content Security Policy as a <meta> element on every page (Astro's CSP
  // support, docs/deploy.md). script-src and style-src-elem get 'self' plus
  // build-time hashes of every inline script/style; no 'unsafe-inline' for
  // scripts. style attributes in the markup (focus points, film cells) need
  // style-src-attr 'unsafe-inline'; CSSOM writes from scripts are not
  // affected by CSP. frame-src = the video host allowlist
  // (src/data/videoHosts.json, shared with VideoEmbed.astro).
  // frame-ancestors cannot be set in <meta>: it is a header (public/_headers).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        `frame-src ${videoHosts.map((host) => `https://${host}`).join(" ")}`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      styleDirective: {
        resources: [
          { resource: "'self'", kind: "element" },
          { resource: "'unsafe-inline'", kind: "attribute" },
        ],
      },
    },
  },
  vite: {
    build: {
      // Astro builds with target "esnext", so the CSS minifier runs without
      // browser targets and drops vendor prefixes such as
      // -webkit-backdrop-filter (needed by Safari < 18). Name the targets
      // explicitly: Vite 8's "baseline-widely-available" set.
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox114",
        "safari16.4",
        "ios16.4",
      ],
    },
    css: {
      lightningcss: {
        // Keep light-dark() as written: tokens.css already carries its own
        // @supports fallback, and lowering would replace the native
        // color-scheme switch with --lightningcss-* toggles.
        exclude: Features.LightDark,
      },
    },
  },
});
