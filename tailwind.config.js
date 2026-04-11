/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cream: '#FFD700',
        ink: '#0D0D0D',
        accent: '#FFD700',
        muted: '#B8860B',
        surface: '#FFF8DC',
      },
      letterSpacing: {
        widest2: '0.3em',
      }
    },
  },
  plugins: [],
}
