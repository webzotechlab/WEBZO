/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: {
          main: 'var(--bg-main)',
          secondary: 'var(--bg-secondary)',
          card: 'var(--bg-card)',
          elevated: 'var(--bg-elevated)',
        },
        brand: {
          primary: 'var(--brand-primary)',
          bright: 'var(--brand-bright)',
          soft: 'var(--brand-soft)',
          dark: 'var(--brand-dark)',
          accessible: 'var(--brand-accessible)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          cyan: 'var(--border-cyan)',
        },
        status: {
          success: 'var(--status-success)',
          error: 'var(--status-error)',
          warning: 'var(--status-warning)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.25rem, 4.5vw + 1rem, 4.25rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(1.875rem, 3vw + 0.75rem, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.5rem, 2vw + 0.5rem, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        'cyan-glow': '0 0 24px -4px rgba(9, 202, 219, 0.35)',
        'cyan-focus': '0 0 0 3px rgba(9, 202, 219, 0.35)',
        'card-elevated': '0 12px 32px -8px rgba(0, 0, 0, 0.28)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(9, 202, 219, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(9, 202, 219, 0)' },
        },
        'wave-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(-2%, 8px, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-reverse': 'marquee-reverse 42s linear infinite',
        'pulse-soft': 'pulse-soft 2.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave-drift': 'wave-drift 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
