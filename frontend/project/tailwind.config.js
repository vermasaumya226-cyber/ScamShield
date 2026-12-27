/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#030405',
          panel: '#090D10',
          panel2: '#0C1116',
          raised: '#111820',
        },
        line: {
          DEFAULT: '#1B242E',
          soft: '#141B23',
          bright: '#2A3644',
        },
        gold: {
          DEFAULT: '#E6BD35',
          dim: '#8A7326',
          soft: '#F4D877',
        },
        cyan: {
          tech: '#12BFC0',
          dim: '#0C7B7C',
          soft: '#6FE3E3',
        },
        threat: {
          DEFAULT: '#E5484D',
          dim: '#7A2628',
        },
        safe: {
          DEFAULT: '#2FBF71',
          dim: '#1B5E3C',
        },
        warn: {
          DEFAULT: '#E6A23C',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'sans-serif'],
        label: ['Rajdhani', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.25em',
        mega: '0.35em',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        scanbar: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { transform: 'translateY(110%)', opacity: '0' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        radar: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.75)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        scanline: 'scanline 7s linear infinite',
        scanbar: 'scanbar 1.6s ease-in-out infinite',
        blink: 'blink 1.4s step-start infinite',
        radar: 'radar 4s linear infinite',
        'pulse-dot': 'pulseDot 1.6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
