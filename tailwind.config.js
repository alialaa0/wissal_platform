/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Cairo', 'system-ui', 'sans-serif'],
        display: ['Cairo', '"IBM Plex Sans Arabic"', 'sans-serif'],
        heading: ['"WissalDisplay"', 'Cairo', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      colors: {
        paper: '#FAF6F2',
        cream: '#FDF8F4',
        apricot: '#FDF6F0',
        peach: '#F6DFCE',
        pill: '#FDF2EA',
        warm: '#EADFD5',
        charcoal: '#141414',
        brand: { DEFAULT: '#E86A17', hover: '#D15A0E', deep: '#C8560C' },
        ink: { DEFAULT: '#1E1B18', body: '#5A534D', muted: '#7D756E' },
      },
      maxWidth: {
        page: '1240px',
      },
      boxShadow: {
        pill: '0 8px 30px -12px rgba(90, 60, 40, 0.25), 0 1px 2px rgba(90, 60, 40, 0.06)',
        card: '0 8px 30px rgb(30, 27, 24, 0.04)',
        'card-hover': '0 18px 40px -14px rgba(30, 27, 24, 0.09)',
        cta: '0 14px 28px -12px rgba(232, 106, 23, 0.65)',
      },
    },
  },
  plugins: [],
};
