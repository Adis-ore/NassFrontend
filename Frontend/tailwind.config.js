/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#F2D109',
        'nass-black': '#1C1A10',
        olive: '#23661A',
        surface: '#F5F5D6',
        'surface-2': '#ECECC4',
        'off-white': '#FCFCEC',
        primary: '#7A5F00',
        secondary: '#23661A',
        bg: '#FCFCEC',
        card: '#ECECC4',
        border: '#D9D8B0',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      boxShadow: {
        'gold-sm': '0 0 10px rgba(242,209,9,0.35)',
        'gold-md': '0 0 20px rgba(242,209,9,0.45)',
        'gold-lg': '0 0 40px rgba(242,209,9,0.55)',
        'olive-sm': '0 0 10px rgba(35,102,26,0.2)',
        'olive-md': '0 0 20px rgba(35,102,26,0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'pulse-gold': 'pulseGold 2.5s ease-in-out infinite',
        'ticker': 'ticker 35s linear infinite',
        'bounce-gold': 'bounceGold 1.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 8px rgba(242,209,9,0.2)' },
          '50%': { boxShadow: '0 0 28px rgba(242,209,9,0.5)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        bounceGold: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
    },
  },
  plugins: [],
}
