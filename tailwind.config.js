/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F4F1EA',
        cream: '#E9E4DA',
        'cream-dark': '#DFD9CD',
        charcoal: '#252522',
        'charcoal-soft': '#353531',
        'charcoal-dark': '#1C1C19',
        'warm-grey': '#77746D',
        'warm-grey-light': '#B3B0A6',
        bronze: '#A58B64',
        'bronze-dark': '#8E7551',
        'border-editorial': '#DDD8CD',
        'border-dark': '#383834',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-.03em',
        subtle: '.01em',
        editorial: '.08em',
      }
    },
  },
  plugins: [],
}
