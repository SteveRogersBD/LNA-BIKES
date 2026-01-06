/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': {
          'primary': '#05070B',
          'panel': '#0B1120',
          'panel-alt': '#111827',
        },
        'accent': {
          'primary': '#EF4444',
          'secondary': '#FBBF24',
        },
        'text': {
          'primary': '#F9FAFB',
          'muted': '#9CA3AF',
        },
      },
      fontFamily: {
        'heading': ['Orbitron', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(239, 68, 68, 0.2)',
        'glow-strong': '0 0 20px rgba(239, 68, 68, 0.3)',
      },
    },
  },
  plugins: [],
}
