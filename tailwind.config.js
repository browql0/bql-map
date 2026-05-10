/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FDFBF7',
          100: '#F9F6F0',
          200: '#EBE5D9',
          300: '#DCD1C0',
          800: '#4A4238',
          900: '#2A251E',
        },
        terracotta: {
          DEFAULT: '#C05E44',
          light: '#D97A62',
          dark: '#A3462E',
        },
        majorelle: {
          DEFAULT: '#2143D1',
          light: '#4261E3',
        },
        olive: '#6B705C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(42, 37, 30, 0.08)',
        'float': '0 20px 50px -15px rgba(42, 37, 30, 0.12)',
      },
      borderRadius: {
        'arch': '120px 120px 16px 16px',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
