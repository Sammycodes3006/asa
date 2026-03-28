/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#FF69B4',
        secondary: '#FFB6C1',
        accent: '#FFE066',
        background: '#FFF5F7',
        surface: '#FFFFFF',
        surfaceLight: '#FFF0F3',
        
        darkBg: '#1E1033',
        darkSurface: '#2D1F47',
        darkSurfaceLight: '#3D2A5F',
        
        forest: '#FF69B4',
        forestDark: '#FF1493',
        forestLight: '#FFB6C1',
        forestGreen: '#228B22',
        darkGreen: '#1B4332',
        leafGreen: '#90EE90',
        mintGreen: '#98D8AA',
        
        babyGreen: '#98FB98',
        leaf: '#FF69B4',
        
        sunnyYellow: '#FFE066',
        sunny: '#FCD34D',
        warmYellow: '#FBBF24',
        
        softPink: '#FFB6C1',
        babyPink: '#FFC0CB',
        pink: '#FF69B4',
        blossom: '#FF91A4',
        darkPink: '#C2185B',
        deepPink: '#AD1457',
        
        mint: '#98D8AA',
        sage: '#9DC183',
        emerald: '#10B981',
        
        balance: '#98FB98',
        flexibility: '#FF69B4',
        strength: '#FFB6C1',
        
        darkPinkAccent: '#FF1493',
        forestNight: '#2D5A3F',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 105, 180, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 105, 180, 0.6)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
    },
  },
  plugins: [],
}
