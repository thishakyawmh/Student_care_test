/**
 * Canonical Figma Color Tokens for Student Care Platform
 * Extracted from Figma variables on file eYEOj3H4rTKlNCXAuNMi6H
 */
export const colors = {
  // Brand tokens
  brand: {
    royalBlue: '#6750a4',
    futurewaveEnd: '#d0bcff',
    midnightSurge: '#141218',
    azureBlue: '#7d5260',
  },
  // Surfaces & backgrounds
  surface: {
    canvas: '#fffbfe',
    default: '#fffbfe',
    sidebar: '#f7f2fa',
    raised: '#f7f2fa',
    subtle: '#f3edf7',
    lavender: '#eaddff',
  },
  // Borders & outlines
  border: {
    subtle: '#cac4d0',
    strong: '#79747e',
  },
  // Typography
  text: {
    primary: '#1d1b20',
    secondary: '#49454f',
    onEmphasis: '#ffffff',
    link: '#6750a4',
  },
  // Status tokens
  status: {
    successSurface: '#e8f5e9',
    successText: '#146c43',
    warningSurface: '#fff4d6',
    warningText: '#8a5300',
    errorSurface: '#f9dedc',
    errorText: '#b3261e',
    infoSurface: '#eaddff',
    infoText: '#6750a4',
  },
  // Log & terminal
  log: {
    background: '#2b2930',
    foreground: '#eaddff',
  },
} as const;

export type ColorTokens = typeof colors;

