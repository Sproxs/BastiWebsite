import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { site, resolveSite } from "./src/data/site.ts";

export default defineConfig({
  output: "static",
  site: resolveSite(site.domain),
  integrations: [sitemap()],
});
