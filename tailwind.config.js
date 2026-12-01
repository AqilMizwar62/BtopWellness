/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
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
        emerald: {
          50: '#E6EFEA',
          100: '#E3EFEA',
          200: '#B8CCC3',
          400: '#7E9A90',
          800: '#16463A',
          900: '#11352C',
          950: '#0B241E',
        },
        danger: {
          700: '#9F1F1F',
        },
      },
    },
  },
  plugins: [],
};
