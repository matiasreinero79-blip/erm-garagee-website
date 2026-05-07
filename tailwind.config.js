/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C97A',
          dark:    '#9A7830',
          subtle:  'rgba(201,168,76,0.12)',
        },
        dark: {
          DEFAULT: '#0a0a0a',
          card:    '#111111',
          border:  '#1e1e1e',
          muted:   '#1a1a1a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"Courier New"', 'monospace'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg,#C9A84C,#E8C97A,#C9A84C)',
        'dark-gradient': 'linear-gradient(180deg,#000 0%,#0a0a0a 100%)',
        'card-shine':    'linear-gradient(135deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0) 60%)',
      },
      boxShadow: {
        'gold':    '0 0 40px rgba(201,168,76,0.25), 0 0 80px rgba(201,168,76,0.08)',
        'gold-sm': '0 0 20px rgba(201,168,76,0.15)',
        'gold-lg': '0 0 80px rgba(201,168,76,0.4), 0 0 160px rgba(201,168,76,0.12)',
        'gold-inset': 'inset 0 0 40px rgba(201,168,76,0.06)',
        'dark-xl':    '0 25px 80px rgba(0,0,0,0.8)',
      },
      animation: {
        'fade-up':    'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-in':    'fadeIn 1s ease forwards',
        'shimmer':    'shimmer 2.5s linear infinite',
        'float':      'float 7s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'spin-slow':  'spin 20s linear infinite',
        'line-expand':'lineExpand 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
      },
      keyframes: {
        fadeUp:      { '0%': { opacity: 0, transform: 'translateY(40px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:      { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        shimmer:     { '0%': { backgroundPosition: '-250% center' }, '100%': { backgroundPosition: '250% center' } },
        float:       { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseGold:   { '0%,100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.5)' }, '50%': { boxShadow: '0 0 0 18px rgba(201,168,76,0)' } },
        lineExpand:  { '0%': { scaleX: 0, transformOrigin: 'left' }, '100%': { scaleX: 1 } },
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
