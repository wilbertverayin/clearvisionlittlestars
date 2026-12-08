import type { Config } from 'tailwindcss';

// Every colour points at a token in src/app/globals.css; no raw values here.
const token = (name: string) => `var(--${name})`;

export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '2rem' },
      screens: { '2xl': '1240px' },
    },
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        letters: ['var(--font-letters)', 'Impact', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      colors: {
        paper: { DEFAULT: token('color-paper'), 2: token('color-paper-2'), 3: token('color-paper-3') },
        ink: { DEFAULT: token('color-ink'), 2: token('color-ink-2') },
        rule: token('color-rule'),
        white: token('color-white'),
        navy: { DEFAULT: token('color-navy'), 2: token('color-navy-2') },
        leaf: token('color-leaf'),
        sky: token('color-sky'),
        lime: token('color-lime'),
        sun: { DEFAULT: token('color-sun'), 2: token('color-sun-2') },
        cloud: token('color-cloud'),
        blush: token('color-blush'),
        ls: {
          red: token('ls-red'),
          yellow: token('ls-yellow'),
          pink: token('ls-pink'),
          teal: token('ls-teal'),
          periwinkle: token('ls-periwinkle'),
          green: token('ls-green'),
          black: token('ls-black'),
          blue: token('ls-blue'),
          orange: token('ls-orange'),
        },
        border: 'hsl(var(--border))',
      },
      borderRadius: {
        card: token('radius-card'),
      },
      transitionTimingFunction: {
        out: token('ease-out'),
      },
    },
  },
} satisfies Config;
