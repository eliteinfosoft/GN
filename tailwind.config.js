/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
      },
      colors: {
        'neutral-bg': '#FAFAFA',
        'ink-base': '#303D43',
        'ink-contrast': '#0C1215',
        'ink-subtle': '#596E79',
        'ink-inverse': '#FFFFFF',
        'brand-orange': '#E56400',
        'brand-orange-dark': '#B14C03',
        'brand-orange-light': '#FFF7F2',
        'brand-orange-pale': '#FFEDE3',
        'interactive-link': '#0170AC',
        'interactive-input': '#81949E',
        'neutral-skeleton': '#EFF1F2',
        'neutral-border': '#DEE3E6',
        'green-active': '#41A05B',
      },
      boxShadow: {
        'nav': '0 2px 8px 0 rgba(17, 17, 17, 0.08)',
        'newspaper': '0 8px 16px 0 rgba(17, 17, 17, 0.08)',
        'btn': '0 2px 8px 0 rgba(17, 17, 17, 0.08)',
        'modal': '0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 4px 6px -4px rgba(0, 0, 0, 0.10)',
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
