export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        spidey: {
          red: '#CC0000',
          blue: '#003DA5',
          web: '#8B7355',
          dark: '#0A0A0F',
          darker: '#050508',
          glow: '#FF2222'
        }
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['"DM Sans"', 'sans-serif']
      },
      animation: {
        'web-swing': 'webSwing 2s ease-in-out infinite',
        'pulse-red': 'pulseRed 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite'
      },
      keyframes: {
        webSwing: {
          '0%, 100%': { transform: 'rotate(-5deg) translateY(0)' },
          '50%': { transform: 'rotate(5deg) translateY(-10px)' }
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 10px #CC0000' },
          '50%': { boxShadow: '0 0 30px #CC0000, 0 0 60px #CC000066' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' }
        }
      }
    }
  },
  plugins: []
}
