/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        cream: '#f5f0eb',
        gold: {
          DEFAULT: '#c9a96e',
          light: '#d4c5a9',
          dark: '#a08545',
          muted: '#b8a07a',
        },
        rose: {
          muted: '#b8a09a',
          light: '#d4c0b8',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        logo: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
