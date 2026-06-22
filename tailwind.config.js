/** @type {import('tailwindcss').Config} */

const plugin = require('tailwindcss/plugin')
const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1360px',
      },
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: ['1rem'],
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.75rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '4rem',
    },
    extend: {
       screens: {
        xs: '480px',        // Small phone
        sm: '576px',        // Big phone
        md: '768px',        // Universal Tablet
        ipadMini: '744px',  // iPad Mini
        ipadAir: '820px',   // iPad Air
        ipadPro: '834px',   // iPad Pro 11"
        ipadProLarge: '1024px', // iPad Pro 12.9"
        lg: '992px',        // Laptop small
        xl: '1200px',       // Desktop
        xl1280: '1250px',
        xl1300: '1300px',
        xl1440: '1440px',   // Mac
        '2xl': '1600px',    // Big desktop
        '3xl': '1920px'
      },
      fontFamily: {
        nunito: ['"Nunito Sans"', ...fontFamily.sans],
        poppins: ["Poppins", ...fontFamily.sans],
        kanit: ['Kanit', ...fontFamily.sans],
        acumin: ['"Acumin Pro Bold"', 'sans-serif'],
        bebas: ['Bebas', ...fontFamily.sans],
        calistoga: ['Calistoga', ...fontFamily.sans],
        avo: ['Avo', ...fontFamily.sans],
        oleoScript: ['OleoScript', ...fontFamily.sans],
        phudu: ['Phudu', ...fontFamily.sans],
        pollerOne: ['PollerOne', ...fontFamily.sans],
      },
      fontWeight: {
        bold: 700,
      },

      colors: {
        green: {
          69: '#9CEE69',
          '7f': '#0b887f',
          84: '#9CEE6984',
          b1: '#CBF4B1',
          'df': '#E9F9DF'
        },
        blue: {
          53: '#003453',
        },
        black: {
          69: '#475569',
          '2a': '#0F172A',
        },
        gray: {
          ed: '#EDEDED',
          f8: '#F8F8F8',
          '1a': '#21873A1A',
          'c6': '#C2C4C6',
          'cb': '#475569CB'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      flex: {
        'bet': 'flex items-center justify-between',
        'cen': 'flex items-center justify-center',
      },
      textShadow: {
        sm: '0 1px 2px var(--tw-shadow-color)',
        DEFAULT: '0 2px 4px var(--tw-shadow-color)',
        lg: '0 8px 16px var(--tw-shadow-color)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'shimmer': {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        'cta-shine': {
          '0%': { transform: 'translateX(-100%) skewX(-15deg)' },
          '100%': { transform: 'translateX(500%) skewX(-15deg)' },
        },
        'eggTilt': {
          "0%": { transform: "rotate(12deg)" },
          "50%": { transform: "rotate(0deg)" },  
          "100%": { transform: "rotate(12deg)" }
        },
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(40px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        }
      },
       backgroundImage: {
        'calendar-bg': "url('/materials/body/img_background_calendar@2x.jpg')",
        'nav-bg': "url('/images/nav-bg.png')",
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'shimmer': "shimmer 1.5s infinite linear",
        'cta-shine': 'cta-shine 5s ease-in-out infinite',
        "spin-slow": "spin 20s linear infinite",
        "egg-tilt": "eggTilt 2.5s ease-in-out infinite",
        "fade-up": "fadeUp 2.8s cubic-bezier(0.22,1,0.36,1) forwards"
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    plugin(function ({ matchUtilities, theme }) {
      matchUtilities(
        {
          'text-shadow': (value) => ({
            textShadow: value,
          }),
        },
        { values: theme('textShadow') }
      )
    }),
  ],
}
