/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          bg: '#FFFDFD',
          surface: '#FFFFFF',
          border: '#F2E6EA',
          tint: '#FFF1F2',
          soft: '#FCE7F3',
          rose: '#E11D48',
          berry: '#BE185D',
          charcoal: '#18181B',
          slate: '#52525B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'rose-sm': '0 4px 20px -2px rgba(225, 29, 72, 0.06)',
        'rose-lift': '0 16px 36px -6px rgba(225, 29, 72, 0.08), 0 4px 12px -2px rgba(24, 24, 27, 0.03)',
        'rose-glow': '0 0 36px -10px rgba(225, 29, 72, 0.22)',
      },
    },
  },
  plugins: [],
};
