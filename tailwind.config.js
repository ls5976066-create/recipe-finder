/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        char: {
          950: '#151110',
          900: '#1E1815',
          800: '#2B231F',
          700: '#3A302A',
          600: '#4C4038',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FAF5EC',
          200: '#F3EADA',
        },
        saffron: {
          400: '#F0B860',
          500: '#E8A33D',
          600: '#CC8A28',
        },
        tomato: {
          400: '#D6603F',
          500: '#C1442C',
          600: '#A33622',
        },
        herb: {
          400: '#8B9C68',
          500: '#6E7F4F',
          600: '#57633E',
        },
        butter: '#F4D793',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        plate: '0 1px 2px rgba(21,17,16,0.06), 0 8px 24px -8px rgba(21,17,16,0.25), inset 0 0 0 1px rgba(255,255,255,0.08)',
        glass: '0 8px 32px rgba(21,17,16,0.18)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'steam': 'steam 4s ease-in-out infinite',
        'ripple': 'ripple 0.6s linear',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        steam: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: 0.5 },
          '50%': { transform: 'translateY(-10px) scaleX(1.1)', opacity: 0.9 },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.5 },
          '100%': { transform: 'scale(3)', opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
