import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colour: deep teal ("reading room" green-blue)
        brand: {
          50: '#EFF7F9',
          100: '#D6EAEF',
          200: '#ABD2DC',
          300: '#7AB5C4',
          400: '#4B95A9',
          500: '#2C7A92',
          600: '#1D627B',
          700: '#164E63',
          800: '#133F51',
          900: '#0E3040',
        },
        // Warm brass accent, used sparingly (stars, badges, active marker)
        brass: {
          50: '#FBF6EA',
          100: '#F5E8C8',
          400: '#D4A24C',
          500: '#B7791F',
          600: '#9A6416',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', ...defaultTheme.fontFamily.sans],
        serif: ['Newsreader', 'Georgia', ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
}
