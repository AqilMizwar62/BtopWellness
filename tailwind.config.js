/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        mineral: {
          50: '#F7F6F2',
          100: '#EEECE5',
          200: '#DCD9CF',
          300: '#C4C0B4',
          500: '#7A7E78',
        },
        ink: {
          900: '#18201E',
          600: '#4A4E4D',
          500: '#636764',
        },
        brand: {
          50: '#FAF4F4',
          100: '#F7EDED',
          200: '#E8CACA',
          400: '#D8A6A6',
          800: '#6A2323',
          900: '#541B1B',
          950: '#6A2323',
        },
        danger: {
          700: '#9F1F1F',
        },
      },
    },
  },
  plugins: [],
};
