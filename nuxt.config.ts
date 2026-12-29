const GOOGLE_ANALYTICS_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-589VVMHYMQ');
`.trim();

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  content: {
    renderer: {
      anchorLinks: false,
    },
  },

  app: {
    head: {
      link: [
        {
          rel: "shortcut icon",
          type: "image/x-icon",
          href: "/favicon.ico",
        },
      ],
    },
  },

  // Analytics only on the built site, so local visits aren't counted
  $production: {
    app: {
      head: {
        script: [
          {
            src: "https://www.googletagmanager.com/gtag/js?id=G-589VVMHYMQ",
            async: true,
          },
          {
            innerHTML: GOOGLE_ANALYTICS_SCRIPT,
          },
        ],
      },
    },
  },

  modules: ["@nuxt/content"],
});
