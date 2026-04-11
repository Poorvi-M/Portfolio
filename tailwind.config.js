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
        cream: '#E0E0E0',
        ink: '#F5F5F5',
        accent: '#FFD700',
        muted: '#B0B0B0',
        surface: '#1A1A2E',
      },
      letterSpacing: {
        widest2: '0.3em',
      }
    },
  },
  plugins: [],
}
