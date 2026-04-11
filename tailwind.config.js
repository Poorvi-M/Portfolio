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
        cream: '#FFFFFF',
        ink: '#FFFFFF',
        accent: '#3B82F6',
        muted: '#D1D5DB',
        surface: '#1E3A5F',
      },
      letterSpacing: {
        widest2: '0.3em',
      }
    },
  },
  plugins: [],
}
