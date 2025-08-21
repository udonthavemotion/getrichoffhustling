/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'roh-black': '#000000',
        'roh-white': '#ffffff',
        'roh-red': '#DC143C',
        'roh-red-dark': '#B22222',
        'roh-gray': '#E5E5E5',
        'roh-gray-dark': '#1a1a1a',
        'roh-text': '#666666'
      },
      fontFamily: {
        'inter': ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'courier': ['Courier New', 'Consolas', 'monospace']
      },
      animation: {
        'levitate': 'levitate 3s ease-in-out infinite',
        'period-fall': 'periodFall 4s ease-in-out infinite',
        'torch-ignite': 'torchIgnite 0.6s ease-out'
      },
      keyframes: {
        levitate: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        periodFall: {
          '0%': { opacity: '0', transform: 'translateY(-20px) scale(0.8)' },
          '15%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '85%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0.7', transform: 'translateY(3px) scale(0.95)' }
        },
        torchIgnite: {
          '0%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.1)', filter: 'brightness(1.3) drop-shadow(0 0 10px rgba(255, 140, 0, 0.8))' },
          '100%': { transform: 'scale(1)', filter: 'brightness(1)' }
        }
      }
    },
  },
  plugins: [],
}
