/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Noto Sans JP', 'sans-serif'],
        'serif': ['Noto Serif', 'serif'],
        'noto-sans': ['Noto Sans JP', 'sans-serif'],
        'noto-serif': ['Noto Serif', 'serif'],
      },
      colors: {
        // Primary Colors
        'royal-blue': '#0055DD',
        'accent-blue': '#1997FF',
        'white': '#FFFFFF',
        'dark-grey': '#222222',
        'light-gray': '#757575',
        
        // Semantic Colors
        primary: {
          DEFAULT: '#0055DD',
          50: '#E6F0FF',
          100: '#CCE1FF',
          200: '#99C3FF',
          300: '#66A5FF',
          400: '#3387FF',
          500: '#0055DD', // Royal Blue
          600: '#0044B1',
          700: '#003385',
          800: '#002259',
          900: '#00112C',
        },
        secondary: {
          DEFAULT: '#1997FF',
          50: '#E6F4FF',
          100: '#CCE9FF',
          200: '#99D3FF',
          300: '#66BDFF',
          400: '#33A7FF',
          500: '#1997FF', // Accent Blue
          600: '#1479CC',
          700: '#0F5B99',
          800: '#0A3D66',
          900: '#051F33',
        },
        neutral: {
          DEFAULT: '#222222',
          50: '#F5F5F5',
          100: '#E5E5E5',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#757575', // Light Gray
          600: '#5C5C5C',
          700: '#444444',
          800: '#333333',
          900: '#222222', // Dark Grey
        },
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontSize: {
        // Display
        'display-2xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-xl': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-md': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        
        // Heading
        'heading-2xl': ['1.875rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-xl': ['1.5rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'heading-lg': ['1.25rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'heading-md': ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'heading-sm': ['1rem', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        
        // Body
        'body-xl': ['1.25rem', { lineHeight: '1.6' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body-md': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'body-xs': ['0.75rem', { lineHeight: '1.6' }],
        
        // Caption
        'caption-lg': ['0.875rem', { lineHeight: '1.5' }],
        'caption-md': ['0.75rem', { lineHeight: '1.5' }],
        'caption-sm': ['0.625rem', { lineHeight: '1.5' }],
      },
      fontWeight: {
        'thin': '100',
        'extralight': '200',
        'light': '300',
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
        'extrabold': '800',
        'black': '900',
      },
      spacing: {
        // Custom spacing scale
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'large': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
