/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50:  '#fff0f5',
          100: '#ffe0ec',
          200: '#ffc5d9',
          300: '#ff9db8',
          400: '#ff6b96',
          500: '#f9427a',
          600: '#e81f63',
          700: '#c4144f',
          800: '#a21446',
          900: '#88143f',
        },
        brand: {
          pink:    '#F9C5D1',
          rose:    '#F4A0B8',
          purple:  '#C9A8E8',
          violet:  '#B08BD4',
          lavender:'#E8DAFF',
          nude:    '#F5E6D3',
          cream:   '#FFF8F5',
          gold:    '#D4AF7A',
          goldDark:'#B8922B',
          dark:    '#3D2545',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"Poppins"', 'system-ui', 'sans-serif'],
        accent:  ['"Dancing Script"', 'cursive'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #F9C5D1 0%, #E8DAFF 50%, #C9A8E8 100%)',
        'gradient-hero':  'linear-gradient(160deg, #FFF8F5 0%, #FFE8F0 40%, #F0E0FF 100%)',
        'gradient-cta':   'linear-gradient(135deg, #C9A8E8 0%, #F9C5D1 100%)',
        'gradient-card':  'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(249,197,209,0.15) 100%)',
      },
      boxShadow: {
        'soft':    '0 4px 30px rgba(201,168,232,0.2)',
        'medium':  '0 8px 40px rgba(176,139,212,0.25)',
        'strong':  '0 12px 50px rgba(176,139,212,0.35)',
        'glow':    '0 0 30px rgba(201,168,232,0.5)',
        'goldGlow':'0 0 20px rgba(212,175,122,0.4)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'sparkle':   'sparkle 2s ease-in-out infinite',
        'pulse-soft':'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':       { opacity: '0.5', transform: 'scale(0.85)' },
        },
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,232,0.4)' },
          '50%':       { boxShadow: '0 0 0 12px rgba(201,168,232,0)' },
        },
      },
    },
  },
  plugins: [],
}
