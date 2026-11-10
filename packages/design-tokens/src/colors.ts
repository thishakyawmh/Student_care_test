/**
 * Canonical Google Material Design 3 / Google Cloud / Google Store Tokens
 * Adapted for Student Care Platform
 */
export const colors = {
  // Brand tokens (Google signature primary blue & accents)
  brand: {
    royalBlue: '#1a73e8', // Google Blue (primary)
    futurewaveEnd: '#8ab4f8', // Google Light Blue
    midnightSurge: '#202124', // Google Dark Grey
    azureBlue: '#4285f4', // Google Blue secondary
    googleRed: '#ea4335',
    googleYellow: '#fbbc04',
    googleGreen: '#34a853',
  },
  // Surfaces & backgrounds
  surface: {
    canvas: '#f8f9fa', // Google canvas neutral
    default: '#ffffff',
    sidebar: '#ffffff', // Clean Google white sidebar
    raised: '#ffffff',
    subtle: '#f1f3f4', // Google Grey 100
    lavender: '#e8f0fe', // Google Blue 50 / pill container
  },
  // Borders & outlines
  border: {
    subtle: '#dadce0', // Google Grey 300
    strong: '#bdc1c6', // Google Grey 400
    divider: '#f1f3f4',
  },
  // Typography
  text: {
    primary: '#202124', // Google Grey 900
    secondary: '#5f6368', // Google Grey 700
    onEmphasis: '#ffffff',
    link: '#1a73e8', // Google Blue 600
  },
  // Status tokens (Google 4-color semantic states)
  status: {
    successSurface: '#e6f4ea',
    successText: '#137333',
    warningSurface: '#fef7e0',
    warningText: '#b06000',
    errorSurface: '#fce8e6',
    errorText: '#c5221f',
    infoSurface: '#e8f0fe',
    infoText: '#1a73e8',
  },
  // Log & terminal
  log: {
    background: '#202124',
    foreground: '#e8f0fe',
  },
} as const;

export type ColorTokens = typeof colors;
