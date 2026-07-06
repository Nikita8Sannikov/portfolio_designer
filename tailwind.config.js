/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'Inter', 'DM Sans', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
      colors: {
        'portfolio': {
          black: '#181818',
          'black-text': '#000000e0',
          'black-text-secondary': '#3c3c43',
          'white-text': '#fafafa',
          'grey-01': '#f2f2f2',
          'grey-02': '#f9f9f9',
          'grey-03': '#e6e6e6',
          'grey-06': '#414141',
          'light-grey': '#8f8f8f',
        },
      },
      screens: {},
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
}
