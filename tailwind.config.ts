import type { Config } from 'tailwindcss';

// Home of Mercy design tokens: "Open Door". See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        porcelain: { DEFAULT: '#F5F6F2', 2: '#ECEEE7' }, // cool, clean welcome: page background
        cobalt: { DEFAULT: '#2D4FA0', soft: '#5876C4', pale: '#DDE5F6' }, // the open door: brand, buttons with white text
        ink: { DEFAULT: '#161C2C', 2: '#232B40' }, // deep text and dark sections
        marigold: { DEFAULT: '#E9A23B', pale: '#FBEACB' }, // lamplight in the doorway: accents, ink text on it
        slate: '#4B5468', // body text on porcelain
        hairline: '#D9DEE6',
      },
      fontFamily: {
        serif: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
} satisfies Config;
