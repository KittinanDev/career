export default defineNuxtConfig({
  compatibilityDate: '2026-03-25',
  css: ['~/assets/main.postcss'],
  modules: ['@nuxtjs/tailwindcss'],
  nitro: {
    preset: 'vercel-static',
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:4000',
    },
  },
  app: {
    head: {
      title: 'Studio Sales Suite',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Nuxt + NestJS website showcase for pitching clients',
        },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Sora:wght@500;700;800&display=swap',
        },
      ],
    },
  },
  devtools: { enabled: true },
});
