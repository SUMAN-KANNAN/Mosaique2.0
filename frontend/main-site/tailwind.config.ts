import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // ── Primary brand red (CTAs, logo dot)
          red:            '#C8102E',
          'red-dark':     '#A00C24',
          'red-light':    '#FEF0F2',

          // ── Logo palette — 4 mosaic colors
          coral:          '#CF5038',   // logo warm-red / terracotta
          'coral-light':  '#FDF0ED',
          blue:           '#4A9FD4',   // logo sky-blue
          'blue-light':   '#EBF5FC',
          green:          '#5BAF6C',   // logo leaf-green
          'green-light':  '#EBF6EE',
          gold:           '#F0A525',   // logo amber-gold
          'gold-light':   '#FEF6E7',

          // ── Light theme neutrals
          bg:             '#F7F7F5',
          surface:        '#FFFFFF',
          border:         '#E5E7EB',
          'border-strong':'#D1D5DB',
          text:           '#111827',
          muted:          '#6B7280',
          subtle:         '#9CA3AF',
          dark:           '#111827',
          'dark-surface': '#1F2937',

          // ── Legacy
          black:          '#0A0A0A',
          white:          '#FAFAFA',
          gray:           '#6B7280',
          'gray-light':   '#F3F4F6',
          'gray-dark':    '#1F2937',
        },
        japan: {
          red: '#BC002D',
          white: '#FFFFFF',
          indigo: '#1a237e',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fade-in':        'fadeIn 0.6s ease-out forwards',
        'slide-up':       'slideUp 0.6s ease-out forwards',
        'slide-in-left':  'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'float':          'float 3s ease-in-out infinite',
        'pulse-slow':     'pulse 3s ease-in-out infinite',
        marquee:          'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn:       { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:      { '0%': { opacity: '0', transform: 'translateY(24px)' },    '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInLeft:  { '0%': { opacity: '0', transform: 'translateX(-24px)' },   '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(24px)' },    '100%': { opacity: '1', transform: 'translateX(0)' } },
        float:        { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee:      { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      backgroundImage: {
        'gradient-radial':     'radial-gradient(var(--tw-gradient-stops))',
        'mosaic-gradient':     'linear-gradient(135deg, #CF5038 0%, #4A9FD4 50%, #5BAF6C 100%)',
        'japan-flag-gradient': 'linear-gradient(135deg, #BC002D 0%, #0A0A0A 100%)',
      },
      boxShadow: {
        'card':       '0 4px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.12)',
        'red-glow':   '0 0 32px rgba(200,16,46,0.25)',
        'blue-glow':  '0 0 32px rgba(74,159,212,0.25)',
        'green-glow': '0 0 32px rgba(91,175,108,0.20)',
        'gold-glow':  '0 0 32px rgba(240,165,37,0.25)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
};

export default config;
