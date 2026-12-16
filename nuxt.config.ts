// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  // Pre-rendered to static HTML for GitHub Pages (npm run generate).
  ssr: true,

  css: ['~/assets/main.css'],

  app: {
    // GitHub Pages serves the site under /my-portfolio/ (set in the deploy workflow).
    baseURL: process.env.NUXT_APP_BASE_URL ?? '/',
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#fafaf7' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: (process.env.NUXT_APP_BASE_URL ?? '/') + 'favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;600&family=Source+Serif+4:opsz,wght@8..60,600&display=swap' },
      ],
    },
  },
})
