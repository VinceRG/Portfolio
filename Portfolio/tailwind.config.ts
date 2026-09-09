import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Archivo Black', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      colors: {
        // Custom palette
        'bg-primary': '#fafaf8',
        'bg-secondary': '#f0ede8',
        'bg-dark': '#08090b',
        'surface-dark': '#111318',
        'surface-light': '#f5f5f0',
        'accent-green': '#8b9a6e',
        'accent-blue': '#c5d3e8',
        'accent-beige': '#d6ddd0',
        'text-dark': '#1a1a1a',
        'text-light': '#f5f5f5',
        'text-muted': '#9298a5',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'fade-in-delay-1': 'fadeIn 0.6s ease-out 0.1s both',
        'fade-in-delay-2': 'fadeIn 0.6s ease-out 0.2s both',
        'fade-in-delay-3': 'fadeIn 0.6s ease-out 0.3s both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
