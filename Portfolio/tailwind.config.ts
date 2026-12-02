import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Roboto', 'Arial', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      colors: {
        'bg-primary': 'rgb(var(--bg-primary) / <alpha-value>)',
        'bg-secondary': 'rgb(var(--bg-secondary) / <alpha-value>)',
        'surface': 'rgb(var(--surface) / <alpha-value>)',
        'border': 'rgba(var(--border), 0.13)',
        'accent-green': 'rgb(var(--accent-green) / <alpha-value>)',
        'accent-blue': 'rgb(var(--accent-blue) / <alpha-value>)',
        'accent-beige': 'rgb(var(--accent-beige) / <alpha-value>)',
        'text-dark': 'rgb(var(--text-primary) / <alpha-value>)',
        'text-light': 'rgb(var(--text-primary) / <alpha-value>)',
        'text-muted': 'rgb(var(--text-muted) / <alpha-value>)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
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
      },
    },
  },
  plugins: [],
}
export default config
