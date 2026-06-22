/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          dark: '#E85A28',
        },
        secondary: {
          DEFAULT: '#F7931E',
        },
        accent: {
          DEFAULT: '#2A9D8F',
        },
        background: '#FFF8F0',
        surface: '#FFEFD5',
        text: {
          DEFAULT: '#2D3142',
          muted: '#6B7280',
        },
        border: '#FFE4C4',
        success: '#10B981',
      },
      fontFamily: {
        sans: ['Noto Sans KR', 'sans-serif'],
        display: ['Noto Serif KR', 'serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
      },
      boxShadow: {
        'warm': '0 8px 30px rgba(255, 107, 53, 0.12)',
        'warm-lg': '0 8px 30px rgba(255, 107, 53, 0.25)',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
