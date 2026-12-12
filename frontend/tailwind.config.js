const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

/** CampusFlow design system: every colour, radius and shadow is defined here or in index.css. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#101D32', soft: '#172B45' },
        brand: { DEFAULT: '#2878E5', dark: '#1D63C4' },
        cyan: { DEFAULT: '#35C7E8' },
        success: '#20A779',
        warning: '#E8A33A',
        danger: '#DC525C',
        ink: '#172033',
        muted: { DEFAULT: '#F1F4F9', foreground: '#5F6C83' },
        background: token('background'),
        foreground: token('foreground'),
        card: token('card'),
        border: token('border'),
        input: token('input'),
        ring: token('ring'),
      },
      fontFamily: { sans: ['"Inter Variable"', 'system-ui', 'sans-serif'] },
      borderRadius: { lg: '0.625rem', md: '0.5rem', sm: '0.375rem' },
      boxShadow: {
        card: '0 1px 2px rgb(16 29 50 / 0.06), 0 1px 3px rgb(16 29 50 / 0.04)',
        pop: '0 12px 32px -8px rgb(16 29 50 / 0.18)',
      },
    },
  },
  plugins: [],
};
