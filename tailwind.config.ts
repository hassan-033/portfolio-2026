import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#04050b',
          900: '#090d1a',
          800: '#111936',
          700: '#1d2552',
        },
        nebula: {
          400: '#6f7cff',
          500: '#8967ff',
          600: '#5b47d9',
        },
      },
      boxShadow: {
        neon: '0 0 40px rgba(111, 124, 255, 0.25)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(137, 103, 255, 0.2) 0, transparent 55%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
