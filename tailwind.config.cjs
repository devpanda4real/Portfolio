module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx}', './public/ecosystem-theme.js'],
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            brand: {
              50: '#eef8ff',
              100: '#d8efff',
              200: '#b9e4ff',
              300: '#89d4ff',
              400: '#52bbff',
              500: '#2b9cff',
              600: '#157eff',
              700: '#0d65e9',
              800: '#1251bc',
              900: '#144694',
            },
            dark: {
              950: '#070b14',
              900: '#0b1120',
              850: '#0f172a',
              800: '#1e293b',
            }
          },
          animation: {
            'blob': 'blob 14s infinite cubic-bezier(0.4, 0, 0.2, 1)',
            'pulse-glow': 'pulseGlow 4s infinite ease-in-out',
            'float': 'float 5s infinite ease-in-out',
          },
          keyframes: {
            blob: {
              '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
              '33%': { transform: 'translate(40px, -50px) scale(1.12)' },
              '66%': { transform: 'translate(-30px, 35px) scale(0.92)' },
            },
            pulseGlow: {
              '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
              '50%': { opacity: '0.6', transform: 'scale(1.05)' },
            },
            float: {
              '0%, 100%': { transform: 'translateY(0)' },
              '50%': { transform: 'translateY(-6px)' },
            }
          }
        }
      }
    };
