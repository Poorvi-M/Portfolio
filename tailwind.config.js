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
        accent: '#A78BFA',
        muted: '#FFFFFF',
        surface: '#2d1b4e',
      },
      letterSpacing: {
        widest2: '0.3em',
      }
    },
  },
  plugins: [],
}
