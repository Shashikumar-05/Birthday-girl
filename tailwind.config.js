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
          DEFAULT: 'rgb(var(--color-midnight) / <alpha-value>)',
          card: 'rgb(var(--color-midnight-card) / <alpha-value>)',
          surface: 'rgb(var(--color-midnight-surface) / <alpha-value>)',
          border: 'var(--color-midnight-border)',
          glow: 'var(--color-midnight-glow)',
        },
        burgundy: {
          DEFAULT: 'rgb(var(--color-burgundy) / <alpha-value>)',
          dark: 'rgb(var(--color-burgundy-dark) / <alpha-value>)',
          light: 'rgb(var(--color-burgundy-light) / <alpha-value>)',
          glow: 'var(--color-burgundy-glow)',
        },
        champagne: {
          DEFAULT: 'rgb(var(--color-champagne) / <alpha-value>)',
          light: 'rgb(var(--color-champagne-light) / <alpha-value>)',
          dark: 'rgb(var(--color-champagne-dark) / <alpha-value>)',
          glow: 'var(--color-champagne-glow)',
        },
        ivory: {
          DEFAULT: 'rgb(var(--color-ivory) / <alpha-value>)',
          muted: 'rgb(var(--color-ivory-muted) / <alpha-value>)',
          paper: 'rgb(var(--color-ivory-paper) / <alpha-value>)',
        },
        rose: {
          DEFAULT: 'rgb(var(--color-rose) / <alpha-value>)',
          soft: 'rgb(var(--color-rose-soft) / <alpha-value>)',
          dark: 'rgb(var(--color-rose-dark) / <alpha-value>)',
        },
        sunflower: {
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
          700: '#A16207',
          800: '#854D0E',
          900: '#713F12',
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
        'radial-vignette': 'radial-gradient(circle at center, transparent 40%, rgb(var(--color-midnight)) 100%)',
        'burgundy-gradient': 'linear-gradient(135deg, rgb(var(--color-burgundy)) 0%, rgb(var(--color-burgundy-dark)) 100%)',
        'gold-gradient': 'linear-gradient(135deg, rgb(var(--color-champagne-light)) 0%, rgb(var(--color-champagne)) 50%, rgb(var(--color-champagne-dark)) 100%)',
      },
    },
  },
  plugins: [],
}
