/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sihs: {
          navy: '#0a1628',
          deep: '#0f2744',
          ocean: '#0c4a6e',
          water: '#0891b2',
          sky: '#38bdf8',
          mist: '#e0f2fe',
          sand: '#f8fafc',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(10, 22, 40, 0.12)',
        'card-hover': '0 12px 40px -8px rgba(8, 145, 178, 0.25)',
        nav: '0 4px 30px rgba(10, 22, 40, 0.15)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, rgba(10,22,40,0.92) 0%, rgba(12,74,110,0.75) 50%, rgba(8,145,178,0.55) 100%)',
        'mesh-gradient':
          'radial-gradient(at 40% 20%, rgba(56,189,248,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(8,145,178,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(15,39,68,0.2) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
