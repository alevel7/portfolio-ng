/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#b6b8bd',
        secondary: '#ffc86b',
        surface: {
          base: '#13151a',
          raised: '#1a1d24',
          card: '#21252e',
          border: '#2e3340',
        },
        ink: {
          primary: '#f3f4f6',
          secondary: '#c2c6d0',
          muted: '#8e95a5',
        },
        accent: {
          DEFAULT: '#ffc86b',
          hover: '#ffd68a',
          muted: 'rgba(255, 200, 107, 0.14)',
        },
      },
      backgroundColor: {
        primary: '#13151a',
        secondary: '#ffc86b',
      },
      fontFamily: {
        primary: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        secondary: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
