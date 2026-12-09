/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          950: '#05090f',
          900: '#0a121d',
          850: '#0e1826',
          800: '#13202f',
          700: '#1b2c3f',
        },
        leaf: {
          50: '#edfdf3',
          100: '#d3f8e0',
          200: '#a9efc5',
          300: '#6fe0a4',
          400: '#38ca85',
          500: '#1caf68',
          600: '#108d53',
          700: '#0e7044',
          800: '#0e5838',
          900: '#0b482f',
        },
        sky2: {
          300: '#7cc7f2',
          400: '#4aabE8',
          500: '#2b8fd4',
          600: '#1e72b3',
        },
        amber2: {
          400: '#f4c04e',
          500: '#e0a92e',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-slow': 'pulse-slow 2.6s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        ticker: 'ticker 40s linear infinite',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(56, 202, 133, 0.35)',
        card: '0 8px 30px -12px rgba(2, 8, 16, 0.55)',
      },
    },
  },
  plugins: [],
};
