import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        academy: {
          // Logo-matched palette
          blue:        '#4B9FE0',   // primary – logo blue
          'blue-dark': '#2D7DD2',
          'blue-light':'#7BBEE8',
          green:       '#52B86C',   // logo green
          amber:       '#F0A835',   // logo amber/orange
          coral:       '#E86848',   // logo coral/red

          // Light-theme surfaces
          bg:          '#FFFFFF',
          section:     '#F3F7FF',   // subtle blue-tinted section
          card:        '#FFFFFF',
          'card-hover':'#EEF4FF',
          border:      '#E2E8F2',

          // Text
          text:        '#111827',
          muted:       '#6B7280',

          // Legacy aliases kept so existing className refs still compile
          teal:        '#4B9FE0',
          'teal-dark': '#2D7DD2',
          'teal-light':'#7BBEE8',
          yellow:      '#F0A835',
          red:         '#E86848',
          purple:      '#A855F7',
          orange:      '#F97316',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
      },
      animation: {
        // Entrance
        'fade-in':     'fadeIn 0.6s ease-out forwards',
        'slide-up':    'slideUp 0.6s ease-out forwards',
        'slide-down':  'slideDown 0.5s ease-out forwards',

        // Continuous
        float:         'float 5s ease-in-out infinite',
        'float-slow':  'float 8s ease-in-out infinite',
        marquee:       'marquee 28s linear infinite',
        'spin-slow':   'spin 18s linear infinite',
        'spin-reverse':'spinReverse 22s linear infinite',
        shimmer:       'shimmer 2.4s linear infinite',
        'ping-slow':   'pingSlow 3s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'wave':        'wave 3s ease-in-out infinite',

        // Logo-color pulse
        'pulse-blue':  'pulseBlue 2.5s ease-in-out infinite',
        'glow-blue':   'glowBlue 3s ease-in-out infinite',

        // Background morphing blobs
        'blob':        'blob 10s ease-in-out infinite',
        'blob-delay':  'blob 12s ease-in-out infinite 3s',
      },
      keyframes: {
        fadeIn:    { '0%': { opacity: '0' },              '100%': { opacity: '1' } },
        slideUp:   { '0%': { opacity: '0', transform: 'translateY(28px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' },'100%': { opacity: '1', transform: 'translateY(0)' } },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        spinReverse: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pingSlow: {
          '0%, 100%': { transform: 'scale(1)',   opacity: '0.6' },
          '50%':       { transform: 'scale(1.15)', opacity: '0.2' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':       { transform: 'translateY(-6px)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%':       { transform: 'rotate(6deg)' },
        },
        pulseBlue: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(75,159,224,0.4)' },
          '50%':       { boxShadow: '0 0 0 14px rgba(75,159,224,0)' },
        },
        glowBlue: {
          '0%, 100%': { filter: 'drop-shadow(0 0 6px rgba(75,159,224,0.4))' },
          '50%':       { filter: 'drop-shadow(0 0 18px rgba(75,159,224,0.8))' },
        },
        blob: {
          '0%':   { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '33%':  { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '66%':  { borderRadius: '70% 30% 50% 50% / 30% 50% 70% 50%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
      },
      boxShadow: {
        blue:      '0 0 24px rgba(75,159,224,0.18)',
        'blue-lg': '0 0 48px rgba(75,159,224,0.28)',
        card:      '0 2px 16px rgba(75,100,159,0.08)',
        'card-lg': '0 8px 40px rgba(75,100,159,0.14)',
        green:     '0 0 24px rgba(82,184,108,0.2)',
        amber:     '0 0 24px rgba(240,168,53,0.2)',
        coral:     '0 0 24px rgba(232,104,72,0.2)',
      },
    },
  },
  plugins: [],
};

export default config;
