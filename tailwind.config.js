/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // COLOR SYSTEM: Premium Shuddho Palette
      colors: {
        // Canvas & Background
        'cream': '#F9F6F0',
        'snow': '#FFFFFF',
        'gray-light': '#F3F1ED',

        // Identity & Primary
        'forest': {
          DEFAULT: '#1E3F20',
          dark: '#152813',
          light: '#2D5A2E',
        },

        // Accent & Energy
        'terracotta': {
          DEFAULT: '#C07A45',
          light: '#D4906B',
          dark: '#A86535',
        },

        // Semantic
        'text': {
          primary: '#2C2C2C',
          secondary: '#6B7280',
          tertiary: '#9CA3AF',
        },

        // Functional
        'success': '#4CAF50',
        'warning': '#F59E0B',
        'error': '#D32F2F',
      },

      // TYPOGRAPHY: Hind Siliguri
      fontFamily: {
        'sans': ['Hind Siliguri', 'system-ui', '-apple-system', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
      },

      fontSize: {
        'h1': ['48px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '-0.02em' }],
        'h2': ['36px', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '-0.01em' }],
        'h3': ['28px', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '-0.005em' }],
        'h4': ['24px', { lineHeight: '1.5', fontWeight: '500' }],
        'body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'label': ['13px', { lineHeight: '1.5', fontWeight: '600', letterSpacing: '0.05em' }],
        'micro': ['12px', { lineHeight: '1.4', fontWeight: '400' }],
      },

      fontWeight: {
        thin: '100',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },

      // SPACING SYSTEM: 8px base unit
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '80px',
        '5xl': '96px',
      },

      // BORDER RADIUS SYSTEM
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '20px',
        'full': '9999px',
      },

      // SHADOWS: Premium Glassmorphism & Depth
      boxShadow: {
        'micro': '0px 2px 8px rgba(0, 0, 0, 0.04), 0px 1px 2px rgba(0, 0, 0, 0.06)',
        'soft': '0px 4px 12px rgba(0, 0, 0, 0.06), 0px 2px 4px rgba(0, 0, 0, 0.04)',
        'medium': '0px 8px 24px rgba(0, 0, 0, 0.08), 0px 4px 8px rgba(0, 0, 0, 0.06)',
        'premium': '0px 16px 48px rgba(0, 0, 0, 0.1), 0px 8px 16px rgba(0, 0, 0, 0.08)',
        'inset-glow': 'inset 0 0 4px rgba(30, 63, 32, 0.1)',
        'none': 'none',
      },

      // BACKDROP FILTER: Glassmorphism
      backdropBlur: {
        'sm': '10px',
        'md': '20px',
        'lg': '30px',
      },

      // TRANSITIONS & ANIMATIONS
      transitionDuration: {
        'fast': '200ms',
        'normal': '300ms',
        'slow': '400ms',
      },

      transitionTimingFunction: {
        'bounce-ease': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-out-back': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },

      animation: {
        // Pulse animation for skeleton loaders
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',

        // Fade in animations
        'fade-in': 'fadeIn 200ms ease-in-out forwards',
        'fade-in-slow': 'fadeIn 400ms ease-in-out forwards',

        // Slide animations
        'slide-up': 'slideUp 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'slide-in-left': 'slideInLeft 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'slide-in-right': 'slideInRight 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',

        // Scale animations
        'scale-up': 'scaleUp 250ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'scale-down': 'scaleDown 250ms cubic-bezier(0.4, 0, 0.2, 1) forwards',

        // Bounce animations
        'bounce-subtle': 'bounceSubtle 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
      },

      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          'from': { transform: 'translateX(-40px)', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          'from': { transform: 'translateX(40px)', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleUp: {
          'from': { transform: 'scale(0.95)', opacity: '0' },
          'to': { transform: 'scale(1)', opacity: '1' },
        },
        scaleDown: {
          'from': { transform: 'scale(1.05)', opacity: '1' },
          'to': { transform: 'scale(1)', opacity: '1' },
        },
        bounceSubtle: {
          'from': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
          'to': { transform: 'scale(1)' },
        },
      },

      // RESPONSIVE DESIGN BREAKPOINTS
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
        '3xl': '1600px',
      },

      // CUSTOM VARIANTS
      opacity: {
        0: '0',
        5: '0.05',
        10: '0.1',
        20: '0.2',
        25: '0.25',
        30: '0.3',
        40: '0.4',
        50: '0.5',
        60: '0.6',
        70: '0.7',
        75: '0.75',
        80: '0.8',
        90: '0.9',
        95: '0.95',
        100: '1',
      },

      // GRID COLUMNS
      gridTemplateColumns: {
        'auto-fit': 'repeat(auto-fit, minmax(280px, 1fr))',
        'auto-fill': 'repeat(auto-fill, minmax(280px, 1fr))',
        'mobile': 'repeat(2, 1fr)',
        'tablet': 'repeat(3, 1fr)',
        'desktop': 'repeat(4, 1fr)',
      },

      // CONTAINER QUERIES (if using)
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          'sm': '1rem',
          'md': '2rem',
          'lg': '2rem',
          'xl': '2rem',
          '2xl': '2rem',
        },
      },
    },
  },

  // PLUGIN EXTENSIONS
  plugins: [
    // Custom plugin for premium glassmorphism
    function ({ addComponents, theme }) {
      addComponents({
        // Glassmorphism card component
        '.glass': {
          '@apply backdrop-blur-md bg-white bg-opacity-70 border border-white border-opacity-80 rounded-lg': {},
        },

        // Micro shadows utility
        '.shadow-micro': {
          boxShadow: theme('boxShadow.micro'),
        },

        // Soft shadows utility
        '.shadow-soft': {
          boxShadow: theme('boxShadow.soft'),
        },

        // Medium shadows utility
        '.shadow-medium': {
          boxShadow: theme('boxShadow.medium'),
        },

        // Premium shadows utility
        '.shadow-premium': {
          boxShadow: theme('boxShadow.premium'),
        },

        // Inset glow utility
        '.glow-inset': {
          boxShadow: theme('boxShadow.inset-glow'),
        },

        // Primary button component
        '.btn-primary': {
          '@apply px-7 py-3.5 bg-forest text-white rounded-sm font-semibold text-label uppercase transition-all duration-normal hover:scale-102 hover:shadow-medium active:scale-98': {},
        },

        // Secondary button component
        '.btn-secondary': {
          '@apply px-7 py-3.5 border-2 border-forest bg-transparent text-forest rounded-sm font-semibold text-label uppercase transition-all duration-normal hover:bg-gray-light hover:scale-102': {},
        },

        // Product card component
        '.product-card': {
          '@apply w-full max-w-xs bg-white rounded-md shadow-soft hover:shadow-medium hover:scale-104 transition-all duration-normal': {},
        },

        // Form input component
        '.input-field': {
          '@apply w-full bg-gray-light border border-gray-200 rounded-sm px-4 py-3 text-body placeholder-gray-400 focus:border-forest focus:outline-none focus:shadow-inset-glow transition-all duration-fast': {},
        },
      });
    },
  ],
};
