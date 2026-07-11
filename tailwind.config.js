/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDF6E8',
        lemon: {
          DEFAULT: '#FFD93D',
          dark: '#F5C518',
        },
        tropical: {
          blue: '#2B9FE8',
          green: '#2D6A4F',
          leaf: '#52B788',
          pink: '#E84393',
          purple: '#6C5CE7',
        },
      },
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backgroundImage: {
        'paper-texture':
          'radial-gradient(circle at 20% 50%, rgba(255,217,61,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(43,159,232,0.06) 0%, transparent 40%), radial-gradient(circle at 60% 80%, rgba(82,183,136,0.08) 0%, transparent 45%)',
      },
    },
  },
  plugins: [],
}
