/** All colours, radii, shadows and fonts come from src/tokens.css (CSS variables). */
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'), surface: v('surface'), muted: v('muted'), line: v('line'), ink: v('ink'), subtle: v('subtle'),
        primary: v('primary'), 'primary-soft': v('primary-soft'), 'primary-strong': v('primary-strong'),
        peach: v('peach'), nav: v('nav'), 'nav-2': v('nav-2'), 'nav-ink': v('nav-ink'), 'nav-subtle': v('nav-subtle'), gold: v('gold'), dark: v('dark'), 'dark-2': v('dark-2'), sage: v('sage'), 'sage-ink': v('sage-ink'), panel: v('panel'), ok: v('ok'), warn: v('warn'), bad: v('bad'), info: v('info'), scrim: v('scrim'),
      },
      borderRadius: { card: 'var(--radius-card)', ctl: 'var(--radius-ctl)', pill: '999px' },
      boxShadow: { card: 'var(--shadow-card)', pop: 'var(--shadow-pop)', glow: 'var(--shadow-glow)' },
      fontFamily: { sans: 'var(--font-sans)', display: 'var(--font-display)', logo: 'var(--font-logo)' },
      fontSize: { xxs: ['11px', '15px'] },
    },
  },
  plugins: [],
}
