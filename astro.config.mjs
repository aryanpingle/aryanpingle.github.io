import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aryanpingle.com",
  integrations: [sitemap()],
  markdown: {
    // Keep punctuation exactly as written, and code blocks plain
    processor: satteri({ features: { smartPunctuation: false } }),
    syntaxHighlight: false,
  },
});
