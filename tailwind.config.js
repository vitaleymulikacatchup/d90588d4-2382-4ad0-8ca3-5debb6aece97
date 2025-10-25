/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cloudflare-orange': '#f48120',
        'cloudflare-dark': '#1a1a2e',
        'cloudflare-navy': '#16213e',
        'cloudflare-blue': '#0051c3',
        'cloudflare-light-blue': '#4285f4',
        'cloudflare-gray': '#6b7280',
        'cloudflare-light-gray': '#f3f4f6',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}