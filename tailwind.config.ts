import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core brand colors
        primary: {
          DEFAULT: 'hsl(240 80% 50%)',
          50: 'hsl(240 80% 95%)',
          100: 'hsl(240 80% 90%)',
          200: 'hsl(240 80% 80%)',
          300: 'hsl(240 80% 70%)',
          400: 'hsl(240 80% 60%)',
          500: 'hsl(240 80% 50%)',
          600: 'hsl(240 80% 45%)',
          700: 'hsl(240 80% 40%)',
          800: 'hsl(240 80% 35%)',
          900: 'hsl(240 80% 30%)',
          950: 'hsl(240 80% 20%)',
        },
        accent: {
          DEFAULT: 'hsl(170 70% 45%)',
          50: 'hsl(170 70% 95%)',
          100: 'hsl(170 70% 90%)',
          200: 'hsl(170 70% 80%)',
          300: 'hsl(170 70% 70%)',
          400: 'hsl(170 70% 60%)',
          500: 'hsl(170 70% 45%)',
          600: 'hsl(170 70% 40%)',
          700: 'hsl(170 70% 35%)',
          800: 'hsl(170 70% 30%)',
          900: 'hsl(170 70% 25%)',
          950: 'hsl(170 70% 15%)',
        },
        // Background colors
        bg: 'hsl(230 15% 10%)',
        surface: 'hsl(230 15% 15%)',
        'surface-hover': 'hsl(230 15% 18%)',
        // Text colors
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 70%)',
        'text-muted': 'hsl(0 0% 50%)',
        // Semantic colors
        success: 'hsl(142 76% 36%)',
        warning: 'hsl(38 92% 50%)',
        error: 'hsl(0 84% 60%)',
        info: 'hsl(199 89% 48%)',
        // Utility colors
        border: 'hsl(230 15% 25%)',
        'border-light': 'hsl(230 15% 30%)',
        input: 'hsl(230 15% 20%)',
        ring: 'hsl(240 80% 50%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'card-hover': '0 8px 24px hsla(0, 0%, 0%, 0.15)',
        'button': '0 2px 8px hsla(240, 80%, 50%, 0.2)',
        'button-hover': '0 4px 16px hsla(240, 80%, 50%, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slide-up 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-down': 'slide-down 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'shimmer': 'shimmer 2s infinite',
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-medium': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
};
export default config;
