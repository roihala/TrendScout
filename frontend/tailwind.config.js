/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#2C3E50',
        denim: '#3A6E8F',
        aqua: '#82C6D9',
        ivory: '#F5F5F0',
        'slate-dark': '#1A252F',
        'denim-dark': '#2A526B',
        'aqua-light': '#A8D8E8',
        cream: '#FAFAF8',
        danger: '#FF4D4F',
        success: '#52C41A',
        warning: '#FAAD14',
        info: '#1890FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'slide-up': 'slideUp 300ms ease',
        'skeleton': 'loading 1.5s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        slideUp: {
          from: { transform: 'translateY(100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' }
        },
        loading: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' }
        }
      },
      borderRadius: {
        'md': '6px',
        'lg': '8px',
        'xl': '12px',
      }
    },
  },
  plugins: [],
}