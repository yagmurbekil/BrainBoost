/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f6ff',
          100: '#e0edfe',
          500: '#2563eb', // Calm, focused cobalt blue
          600: '#1d4ed8',
          700: '#1e40af',
        },
        surface: {
          light: '#ffffff',
          'light-subtle': '#f8f9fa',
          dark: '#14171d',
          'dark-subtle': '#0c0e12',
          'dark-elevated': '#1a1e26',
          'dark-border': '#222630',
        }
      },
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ]
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'fade-slide': 'fadeSlide 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeSlide: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
