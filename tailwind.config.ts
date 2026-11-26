import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-main)',
        surface: 'var(--bg-surface)',
        'surface-subtle': 'var(--bg-surface-subtle)',
        border: {
          DEFAULT: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        foreground: {
          DEFAULT: 'var(--text-main)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          light: 'var(--accent-light)',
          tint: 'var(--accent-tint)',
        },
        paper: '#FAF8F5',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Newsreader', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-1': ['clamp(2.5rem, 5vw + 1rem, 4.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-2': ['clamp(2rem, 3.5vw + 0.75rem, 3.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h1': ['clamp(1.75rem, 2.5vw + 0.5rem, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'h2': ['clamp(1.35rem, 1.8vw + 0.4rem, 1.875rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'h3': ['clamp(1.15rem, 1.2vw + 0.3rem, 1.45rem)', { lineHeight: '1.3' }],
        'body-lg': ['1.1875rem', { lineHeight: '1.75' }], // 19px for optimal article reading
        'body-base': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.04em' }],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '18px',
        '2xl': '24px',
      },
      boxShadow: {
        'card': '0 2px 8px -2px rgba(28, 25, 23, 0.04), 0 8px 24px -4px rgba(28, 25, 23, 0.06)',
        'card-hover': '0 4px 12px -2px rgba(28, 25, 23, 0.06), 0 16px 32px -4px rgba(28, 25, 23, 0.08)',
        'dropdown': '0 10px 30px -5px rgba(28, 25, 23, 0.1), 0 0 1px 1px rgba(28, 25, 23, 0.05)',
        'toast': '0 12px 32px -4px rgba(28, 25, 23, 0.12), 0 2px 6px -1px rgba(28, 25, 23, 0.04)',
      },
      maxWidth: {
        'prose-article': '68ch',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '68ch',
            color: '#1C1917',
            fontFamily: 'var(--font-sans)',
            fontSize: '1.1875rem',
            lineHeight: '1.75',
            p: {
              marginBottom: '1.6em',
            },
            'h1, h2, h3, h4': {
              fontFamily: 'var(--font-serif)',
              color: '#1C1917',
              fontWeight: '600',
            },
            h2: {
              fontSize: '1.875rem',
              marginTop: '2.2em',
              marginBottom: '0.8em',
              lineHeight: '1.25',
            },
            h3: {
              fontSize: '1.45rem',
              marginTop: '1.8em',
              marginBottom: '0.6em',
              lineHeight: '1.3',
            },
            blockquote: {
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.3rem',
              borderLeftColor: '#C2410C',
              borderLeftWidth: '3px',
              paddingLeft: '1.5rem',
              color: '#44403C',
              backgroundColor: '#FAF8F5',
              paddingTop: '1rem',
              paddingBottom: '1rem',
              borderRadius: '0 8px 8px 0',
            },
            a: {
              color: '#C2410C',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              textDecorationColor: '#FDBA74',
              '&:hover': {
                color: '#9A3412',
                textDecorationColor: '#C2410C',
              },
            },
            code: {
              backgroundColor: '#F5F2EB',
              padding: '0.2em 0.4em',
              borderRadius: '4px',
              fontWeight: '500',
              fontSize: '0.9em',
              color: '#1C1917',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
