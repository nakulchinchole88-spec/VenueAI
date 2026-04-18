/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#000000',
        surface: 'rgba(255, 255, 255, 0.01)',
        neon: '#00F0FF',
        plasma: '#8F00FF',
        alert: '#FF003C',
        safe: '#00FFA3',
        warning: '#f59e0b',
      },
      boxShadow: {
        'glow-primary': '0 0 20px -5px rgba(0, 240, 255, 0.5)',
        'glow-secondary': '0 0 20px -5px rgba(143, 0, 255, 0.5)',
        'glow-critical': '0 0 25px -5px rgba(255, 0, 60, 0.7)',
        'core': '0 0 100px rgba(0, 240, 255, 0.1), inset 0 0 100px rgba(0, 240, 255, 0.1)',
        'core-pulse': '0 0 150px rgba(0, 240, 255, 0.2), inset 0 0 100px rgba(0, 240, 255, 0.15)',
      },
      animation: {
        'rotate-slow': 'rotateRing 20s linear infinite',
        'sweep': 'sweep 4s linear infinite',
        'pulse-core': 'pulseCore 4s infinite alternate ease-in-out',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'float': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        rotateRing: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        sweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseCore: {
          '0%': { boxShadow: '0 0 50px rgba(0, 240, 255, 0.05), inset 0 0 50px rgba(0, 240, 255, 0.05)' },
          '100%': { boxShadow: '0 0 150px rgba(0, 240, 255, 0.15), inset 0 0 100px rgba(0, 240, 255, 0.1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        }
      }
    },
  },
  plugins: [],
}
