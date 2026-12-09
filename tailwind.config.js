/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#070709',
        'obsidian-soft': '#0B0B0F',
        surface: '#121216',
        'surface-elevated': '#17171D',
        brand: {
          DEFAULT: '#FF6B00',
          light: '#FF8A00',
          dark: '#E05500',
          glow: 'rgba(255, 107, 0, 0.14)',
        },
        muted: '#9CA3AF',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', '"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'orange-glow': '0 0 28px rgba(255, 107, 0, 0.45), 0 4px 16px rgba(255, 107, 0, 0.3)',
        'orange-soft': '0 0 60px rgba(255, 107, 0, 0.16)',
        card: '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #FF7A18 0%, #FF6B00 50%, #F55B00 100%)',
        'amber-radial': 'radial-gradient(circle, rgba(255, 107, 0, 0.16) 0%, rgba(255, 107, 0, 0) 70%)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'pulse-soft': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
