import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-ivory': 'rgb(var(--color-warm-ivory) / <alpha-value>)',
        charcoal: 'rgb(var(--color-charcoal) / <alpha-value>)',
        terracotta: 'rgb(var(--color-terracotta) / <alpha-value>)',
        'muted-brass': 'rgb(var(--color-muted-brass) / <alpha-value>)',
        'natural-wood': 'rgb(var(--color-natural-wood) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-container-low':
          'rgb(var(--color-surface-container-low) / <alpha-value>)',
        'surface-container': 'rgb(var(--color-surface-container) / <alpha-value>)',
        'surface-container-high':
          'rgb(var(--color-surface-container-high) / <alpha-value>)',
        'on-surface': 'rgb(var(--color-on-surface) / <alpha-value>)',
        'on-surface-muted': 'rgb(var(--color-on-surface-muted) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'on-primary': 'rgb(var(--color-on-primary) / <alpha-value>)',
        'primary-hover': 'rgb(var(--color-primary-hover) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        'on-secondary': 'rgb(var(--color-on-secondary) / <alpha-value>)',
        tertiary: 'rgb(var(--color-tertiary) / <alpha-value>)',
        'on-tertiary': 'rgb(var(--color-on-tertiary) / <alpha-value>)',
        outline: 'rgb(var(--color-outline) / <alpha-value>)',
        'outline-variant': 'rgb(var(--color-outline-variant) / <alpha-value>)',
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '64px',
        'section-lg': '96px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        headline: ['var(--font-display)', 'serif'],
        title: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        label: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        'display-lg': [
          '56px',
          { lineHeight: '62px', letterSpacing: '-0.5px', fontWeight: '500' },
        ],
        'display-lg-mobile': [
          '32px',
          { lineHeight: '38px', letterSpacing: '-0.25px', fontWeight: '500' },
        ],
        'headline-lg': [
          '40px',
          { lineHeight: '48px', letterSpacing: '-0.25px', fontWeight: '500' },
        ],
        'headline-lg-mobile': [
          '28px',
          { lineHeight: '34px', letterSpacing: '0px', fontWeight: '500' },
        ],
        'headline-md': [
          '28px',
          { lineHeight: '36px', letterSpacing: '0px', fontWeight: '500' },
        ],
        'title-lg': [
          '22px',
          { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' },
        ],
        'title-md': [
          '16px',
          { lineHeight: '24px', letterSpacing: '0px', fontWeight: '500' },
        ],
        'body-lg': [
          '17px',
          { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-md': [
          '15px',
          { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'body-sm': [
          '13px',
          { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' },
        ],
        'label-lg': [
          '14px',
          { lineHeight: '20px', letterSpacing: '0.25px', fontWeight: '500' },
        ],
        'label-md': [
          '12px',
          { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' },
        ],
        'label-sm': [
          '11px',
          { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' },
        ],
      },
      transitionDuration: {
        'state-change': '200ms',
        'surface-enter': '300ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
