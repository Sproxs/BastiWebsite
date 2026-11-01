import { createRequire } from "node:module";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site, resolveSite } from "./src/data/site.ts";

// Lightning CSS ships with Vite (Vite's own CSS minifier); resolve it from
// there instead of adding a second copy as a direct dependency.
const { Features } = createRequire(import.meta.resolve("vite"))("lightningcss");

export default defineConfig({
  output: "static",
  site: resolveSite(site.domain),
  integrations: [sitemap()],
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
