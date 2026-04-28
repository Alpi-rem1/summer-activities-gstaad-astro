/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F1E8',
        'ivory-warm': '#EEE8DA',
        forest: '#1F2A24',
        'forest-mid': '#2D3F2F',
        brass: '#B08D57',
        'brass-light': '#D4B886',
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tight-serif': '-0.02em',
        widest: '0.32em',
      },
    },
  },
  plugins: [],
};
