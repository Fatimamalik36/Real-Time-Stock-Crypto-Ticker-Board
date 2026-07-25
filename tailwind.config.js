/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          950: '#07070d',
          900: '#0a0a14',
          850: '#0d0d1a',
          800: '#12121f',
          700: '#191929',
          600: '#232338',
        },
        neon: {
          blue: '#4f7dff',
          cyan: '#38e6ff',
          purple: '#a855f7',
          violet: '#7c5cff',
          pink: '#ff5cc8',
        },
        up: {
          DEFAULT: '#22e08a',
          soft: 'rgba(34,224,138,0.14)',
        },
        down: {
          DEFAULT: '#ff4d6a',
          soft: 'rgba(255,77,106,0.14)',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,92,255,0.15), 0 0 24px -4px rgba(124,92,255,0.35)',
        'glow-cyan': '0 0 0 1px rgba(56,230,255,0.15), 0 0 24px -4px rgba(56,230,255,0.35)',
        card: '0 4px 24px -8px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'aurora': 'radial-gradient(60% 50% at 20% 20%, rgba(124,92,255,0.25) 0%, rgba(124,92,255,0) 60%), radial-gradient(50% 40% at 85% 15%, rgba(56,230,255,0.18) 0%, rgba(56,230,255,0) 60%), radial-gradient(60% 50% at 50% 100%, rgba(168,85,247,0.18) 0%, rgba(168,85,247,0) 60%)',
        'grid': 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'flash-green': 'flash-green 0.7s ease-out',
        'flash-red': 'flash-red 0.7s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 32s linear infinite',
        'shimmer': 'shimmer 1.8s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'flash-green': {
          '0%': { backgroundColor: 'rgba(34,224,138,0.35)' },
          '100%': { backgroundColor: 'transparent' },
        },
        'flash-red': {
          '0%': { backgroundColor: 'rgba(255,77,106,0.35)' },
          '100%': { backgroundColor: 'transparent' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
