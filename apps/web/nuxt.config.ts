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
      title: "Kittinan's Portfolio — YoungDev",
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: "Kittinan S. — YoungDev. Full-stack developer portfolio showcasing projects, skills, and experience. We can do anything and everything.",
        },
        { property: 'og:title', content: "Kittinan's Portfolio — YoungDev" },
        { property: 'og:description', content: "Full-stack developer portfolio — We can do anything and everything." },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Sora:wght@500;700;800&display=swap',
        },
        { rel: 'icon', type: 'image/jpeg', href: '/YoungDev.jpg' },
      ],
    },
  },
  devtools: { enabled: true },
});
