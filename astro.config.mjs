import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

// Static output: works on Cloudflare Pages with no adapter.
export default defineConfig({
  site: "https://portfolio.abdallah-mohamed.me",
  trailingSlash: "always",
  integrations: [react(), sitemap(), mdx()],
});
