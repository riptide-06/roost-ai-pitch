/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-card': 'var(--bg-card)',
        'bg-elevated': 'var(--bg-elevated)',
        ink: 'var(--ink)',
        'ink-soft': 'var(--ink-soft)',
        'ink-mute': 'var(--ink-mute)',
        taupe: 'var(--taupe)',
        'taupe-deep': 'var(--taupe-deep)',
        'taupe-light': 'var(--taupe-light)',
        cream: 'var(--cream)',
        gold: 'var(--gold)',
        blush: 'var(--blush)',
        success: 'var(--success)',
        warn: 'var(--warn)',
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Bricolage Grotesque"', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
