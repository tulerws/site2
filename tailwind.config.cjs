/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        void: '#0a0a0a',
        ivory: '#f0ece6',
        gold: {
          DEFAULT: '#c9a96e',
          light: '#d4c5a9',
          dark: '#a08545',
          muted: '#b8a07a',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
        },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'serif'],
        accent: ['"Italiana"', 'serif'],
        body: ['"Karla"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
