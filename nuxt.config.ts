// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@pinia/nuxt", "pinia-plugin-persistedstate/nuxt", "@nuxtjs/i18n", "@element-plus/nuxt"],
  elementPlus: {
    /** Options */
  },
  i18n: {
    // Module Options
    defaultLocale: "en",
    locales: [
      { code: "en", name: "English", file: "en.json" },
      { code: "zh", name: "中文", file: "zh.json" },
      { code: "ja", name: "日本語", file: "ja.json" },
    ],
    langDir: "locales",
    // strategy: "no_prefix",
    strategy: "prefix_except_default",
  },
});
