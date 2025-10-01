import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#e2f0ec',
          100: '#cfe9e3',
          200: '#bfe1d9',
          300: '#b0dacd',
        },
        teal: {
          700: '#0c7a70',
        },
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl: '12px',
      },
    },
  },
  plugins: [],
} satisfies Config;

