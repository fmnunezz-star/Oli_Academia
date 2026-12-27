/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: [
          '"Fredoka"',
          'ui-rounded',
          '"SF Pro Rounded"',
          '"Nunito"',
          'system-ui',
          'sans-serif'
        ],
        sans: [
          '"Nunito"',
          'ui-rounded',
          '"SF Pro Rounded"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif'
        ]
      },
      colors: {
        brand: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87'
        },
        lila: {
          50: '#fdf8ff',
          100: '#f5ebff',
          200: '#ead5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#5b21b6',
          900: '#3b1d5e'
        }
      },
      boxShadow: {
        'tactile-lila': '0 6px 18px -4px rgba(168, 85, 247, 0.25)',
        'tactile-pink': '0 6px 18px -4px rgba(236, 72, 153, 0.25)',
        'tactile-card': '0 8px 24px -8px var(--surface-shadow, rgba(168, 85, 247, 0.14))'
      },
      animation: {
        'pulse-soft': 'pulseSoft 1.8s ease-in-out infinite',
        float: 'cat-float 3.2s ease-in-out infinite',
        pop: 'pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'pop-bounce': 'pop-bounce 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'cat-float': 'cat-float 3.2s ease-in-out infinite',
        'cat-jump': 'cat-jump 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) infinite',
        'star-pop': 'star-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both'
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.84', transform: 'scale(1.04)' }
        },
        pop: {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      }
    }
  },
  plugins: []
};
