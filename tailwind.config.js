/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#0B0A10',
          card: '#13111C',
          surface: '#1A1625',
          border: 'rgba(217, 183, 126, 0.15)',
          glow: 'rgba(217, 183, 126, 0.08)',
        },
        burgundy: {
          DEFAULT: '#50152B',
          dark: '#340C1A',
          light: '#6E203E',
          glow: 'rgba(80, 21, 43, 0.4)',
        },
        champagne: {
          DEFAULT: '#D9B77E',
          light: '#EBD6B0',
          dark: '#B89252',
          glow: 'rgba(217, 183, 126, 0.25)',
        },
        ivory: {
          DEFAULT: '#F8F0E8',
          muted: '#CFC3B8',
          paper: '#FBF5EE',
        },
        rose: {
          DEFAULT: '#C98291',
          soft: '#DF9FB0',
          dark: '#9E5B6A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-subtle': 'pulseGlow 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.85' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'radial-vignette': 'radial-gradient(circle at center, transparent 40%, #0B0A10 100%)',
        'burgundy-gradient': 'linear-gradient(135deg, #50152B 0%, #1A0710 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F0DFB8 0%, #D9B77E 50%, #B89252 100%)',
      },
    },
  },
  plugins: [],
}
