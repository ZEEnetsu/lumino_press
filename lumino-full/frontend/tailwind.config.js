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
        accent:  '#4F8EF7',
        violet:  '#7B5CF0',
        teal:    '#3ECFA0',
        orange:  '#F07B3F',
        muted:   '#6B7280',
        dim:     '#3D4255',
      },
      boxShadow: {
        glow:  '0 0 24px rgba(79,142,247,0.25)',
        glow2: '0 0 40px rgba(79,142,247,0.18)',
        card:  '0 4px 32px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'grad-btn':     'linear-gradient(135deg,#4F8EF7,#7B5CF0)',
        'grad-radial-l':'radial-gradient(ellipse at 20% 40%, rgba(79,142,247,0.12) 0%, transparent 60%)',
        'grad-radial-r':'radial-gradient(ellipse at 80% 60%, rgba(123,92,240,0.10) 0%, transparent 60%)',
      },
      keyframes: {
        pulseGlow: {
          '0%,100%': { boxShadow: '0 0 6px #4F8EF7' },
          '50%':     { boxShadow: '0 0 18px #4F8EF7, 0 0 36px rgba(79,142,247,0.35)' },
        },
        orbitSpin: { to: { transform: 'translate(-50%,-50%) rotate(360deg)' } },
        floatY:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee:   { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer:   { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.8s ease-in-out infinite',
        'orbit-slow': 'orbitSpin 28s linear infinite',
        'orbit-med':  'orbitSpin 18s linear infinite reverse',
        'orbit-fast': 'orbitSpin 12s linear infinite',
        'float':      'floatY 5s ease-in-out infinite',
        'marquee':    'marquee 30s linear infinite',
        'shimmer':    'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
