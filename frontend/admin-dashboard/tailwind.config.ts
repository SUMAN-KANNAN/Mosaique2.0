import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        admin: {
          // ── Layout (map to CSS variables) ─────────────────
          bg:          'var(--bg)',
          card:        'var(--card)',
          'card-hover':'#F6F9FD',
          border:      'var(--border)',

          // ── Text ──────────────────────────────────────────
          text:        'var(--text)',
          muted:       'var(--muted)',
          subtle:      'var(--subtle)',

          // ── Mosaique brand colours (from logo) ─────────────
          blue:        'var(--blue)',
          green:       'var(--green)',
          gold:        'var(--gold)',
          coral:       'var(--coral)',

          // ── Semantic aliases (used throughout codebase) ────
          teal:        'var(--blue)',      // primary accent → brand blue
          'teal-dark': 'var(--blue-dk)',
          yellow:      'var(--gold)',
          red:         'var(--coral)',
          purple:      'var(--purple)',
          orange:      '#F07030',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:  '0 2px 12px rgba(74,159,212,.08), 0 1px 3px rgba(26,45,66,.05)',
        blue:  '0 0 20px rgba(74,159,212,.2)',
      },
    },
  },
  plugins: [],
};

export default config;
