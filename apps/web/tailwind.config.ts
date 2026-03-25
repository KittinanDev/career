import type { Config } from 'tailwindcss';

export default {
  content: [
    './app.vue',
    './pages/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './composables/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        heading: ['Sora', 'sans-serif'],
      },
      colors: {
        ink: '#0f172a',
        ocean: '#0ea5e9',
        mint: '#34d399',
        peach: '#fb7185',
        sand: '#f8fafc',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(15, 23, 42, 0.04), 0 20px 50px rgba(14, 165, 233, 0.18)',
      },
    },
  },
  plugins: [],
} satisfies Config;
