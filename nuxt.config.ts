export default defineNuxtConfig({
  modules: ["@nuxtjs/i18n"],
  compatibilityDate: "2025-12-19",
  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", language: "en-US", file: "en.json" },
      { code: "fr", language: "fr-FR", file: "fr.json" },
    ],
  },
  // Without this rule the redirect works
  routeRules: { "/": { swr: 60 } },
})
