/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg:      '#0B0C0F',
        bg2:     '#0F1117',
        bg3:     '#141720',
        surface: '#181B24',
        s2:      '#1E2130',
        s3:      '#252838',
        accent:  '#4F8EF7',
        violet:  '#7B5CF0',
        teal:    '#3ECFA0',
        orange:  '#F07B3F',
        red:     '#F05C5C',
        muted:   '#6B7280',
        dim:     '#3D4255',
      },
      backgroundImage: {
        'grad-btn': 'linear-gradient(135deg,#4F8EF7,#7B5CF0)',
      },
      boxShadow: {
        glow: '0 0 24px rgba(79,142,247,0.25)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
      keyframes: {
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 6px #4F8EF7' },
          '50%':     { boxShadow: '0 0 18px #4F8EF7, 0 0 36px rgba(79,142,247,0.3)' },
        },
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(8px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.8s ease-in-out infinite',
        'fade-in':    'fadeIn 0.4s ease forwards',
      },
    },
  },
  plugins: [],
}
