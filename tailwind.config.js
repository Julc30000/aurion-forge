/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // AURION brand system
        ink: '#0B1B2E',
        midnight: '#081320',
        graphite: '#13283F',
        signal: '#14B8A6',
        electric: '#22D3EE',
        gold: '#C9A24B',
        aurion: {
          50: '#EEF6FF',
          100: '#D9EAFF',
          500: '#2F80ED',
          600: '#1F6FE0',
          700: '#1A5DBE',
          900: '#0B1B2E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 18px 48px rgba(8, 19, 32, 0.14)',
        brand: '0 24px 60px rgba(11, 27, 46, 0.45)',
      },
      backgroundImage: {
        'aurion-grid':
          'linear-gradient(rgba(34, 211, 238, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
