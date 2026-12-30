// The only source of colors and fonts. `scripts/write-token-css.mjs` turns it
// into CSS variables, so it imports nothing. Spacing, radius and sizing are in px.

export const colors = {
  background: '#030d10',
  surface: '#0a2227',
  surfaceRaised: '#0b2b30',
  surfaceWarm: '#1a1812',
  footer: '#020809',
  text: '#eaf4f1',
  textStrong: '#ffffff',
  textSoft: '#d5e6e2',
  textMuted: '#9dbab5',
  primary: '#f6cb45',
  primaryHover: '#ffe08a',
  onPrimary: '#061f24',
  // Decoration only: too faint to mark the edge of a control.
  border: '#14363b',
  borderStrong: '#4f8a86',
  borderControl: '#3f8f8a',
  // Drawings, list lines and the edges of pictures of a phone or a tag: no text
  // is drawn in or on these three.
  decoration: '#276665',
  borderWarm: '#8a7a4a',
  deviceEdge: '#59696b',
  // Company logos keep their tile: dark logos need a light one.
  logoTileLight: '#ffffff',
  imageOverlay: 'rgb(3 13 16 / 0.82)',
  controlBackdrop: 'rgb(3 13 16 / 0.8)',
  menuOverlay: 'rgb(2 8 9 / 0.75)',
  modalBackdrop: 'rgb(2 8 9 / 0.95)',
  shadow: 'rgb(2 8 9 / 0.5)',
  danger: '#991b1b',
  success: '#16a34a',
  warning: '#ca8a04',
} as const;

// The résumé PDF, on white paper. Not in `colors`: the site's styles never use
// them.
export const print = {
  soft: '#3b5257',
  link: '#0b5563',
  line: '#cfdcda',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

const FONT_FOLDER = '/assets/fonts/schibsted-grotesk';

export const typography = {
  fontName: 'Schibsted Grotesk',
  fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
  // One variable file for each character set covers every weight.
  fontWeights: '400 900',
  fontFiles: [
    {
      url: `${FONT_FOLDER}/schibsted-grotesk-latin-ext-wght-normal.woff2`,
      unicodeRange:
        'U+D, U+20, U+A0, U+100-130, U+132-151, U+154-17E, U+18F, U+192, U+19D, U+1CD-1CE, U+1E6-1E7, U+1EA-1EB, U+1FA-1FF, U+218-21B, U+232-233, U+237, U+259, U+272, U+2BC, U+2C7, U+2DD, U+300-301, U+303-304, U+308, U+323, U+1E80-1E85, U+1E9E, U+1EF2-1EF3, U+1EF8-1EF9, U+2020, U+20A9, U+20B9-20BA, U+20BD, U+20BF, U+2113',
    },
    {
      url: `${FONT_FOLDER}/schibsted-grotesk-latin-wght-normal.woff2`,
      unicodeRange:
        'U+D, U+20-7E, U+A0-AC, U+AE-FF, U+131, U+152-153, U+1FA-1FB, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+300-301, U+303-304, U+308, U+30A, U+323, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215',
    },
  ],
  weight: { regular: 400, medium: 500, bold: 700, heavy: 800, black: 900 },
  headingSpacing: '-0.02em',
  // [font size, line height]
  scale: {
    xs: [12, 16],
    sm: [14, 20],
    md: [16, 24],
    lg: [18, 28],
    xl: [20, 28],
    '2xl': [24, 32],
  },
} as const;

export const radius = {
  tag: 6,
  control: 8,
  surface: 16,
  sheet: 16,
  pill: 9999,
} as const;

export const sizing = {
  touchTarget: 48,
} as const;
