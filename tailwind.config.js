/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#08090B',
        'background-secondary': '#0D0F12',
        foreground: '#F3F4F6',
        primary: {
          DEFAULT: '#F97316', // warm orange
          hover: '#ea580c',
          glow: 'rgba(249, 115, 22, 0.35)',
        },
        secondary: {
          DEFAULT: '#0D0F12',
          foreground: '#9CA3AF',
        },
        purple: {
          DEFAULT: '#A855F7',
          glow: 'rgba(168, 85, 247, 0.35)',
        },
        cyan: {
          DEFAULT: '#06B6D4',
          glow: 'rgba(6, 182, 212, 0.35)',
        },
        success: '#10B981', // emerald green
        warning: '#F59E0B',
        danger: '#EF4444',
        card: {
          DEFAULT: 'rgba(20, 20, 24, 0.65)',
          elevated: 'rgba(255, 255, 255, 0.06)',
          hover: 'rgba(28, 28, 34, 0.75)',
          border: 'rgba(255, 255, 255, 0.10)',
          highlight: 'rgba(255, 120, 40, 0.35)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 20px 60px rgba(0, 0, 0, 0.35)',
        'glass-highlight': '0 20px 60px rgba(249, 115, 22, 0.15), 0 0 20px rgba(249, 115, 22, 0.10)',
        'glass-purple': '0 20px 60px rgba(168, 85, 247, 0.15), 0 0 20px rgba(168, 85, 247, 0.10)',
        'glass-cyan': '0 20px 60px rgba(6, 182, 212, 0.15), 0 0 20px rgba(6, 182, 212, 0.10)',
      }
    },
  },
  plugins: [],
}
