/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sala: '#0E2B2D',
        fundo: '#143A3C',
        painel: '#1B4A4C',
        gema: '#F2B33D',
        coral: '#FF7A6B',
        papel: '#F4ECDC',
      },
      fontFamily: {
        titulo: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        corpo: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
