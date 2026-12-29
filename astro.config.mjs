import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://aryanpingle.com",
  markdown: {
    // Keep punctuation exactly as written, and code blocks plain
    processor: satteri({ features: { smartPunctuation: false } }),
    syntaxHighlight: false,
  },
});
