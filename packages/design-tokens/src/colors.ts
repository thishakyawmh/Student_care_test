/**
 * Canonical Google Material Design 3 / Google Cloud / Google Store Tokens
 * Adapted for Student Care Platform
 */
export const colors = {
  // Brand tokens (Google Material Design 3 signature blue & accents)
  brand: {
    royalBlue: '#0b57d0', // Google M3 Primary
    futurewaveEnd: '#a8c7fa', // Google M3 Primary Container tint
    midnightSurge: '#1f1f1f', // M3 On-Surface
    azureBlue: '#1a73e8', // Google Blue accent
    googleRed: '#ea4335',
    googleYellow: '#fbbc04',
    googleGreen: '#34a853',
  },
  // Surfaces & backgrounds (Material 3 tonal surface roles)
  surface: {
    canvas: '#f0f4f9', // M3 Surface Container
    default: '#ffffff', // M3 Surface
    sidebar: '#f0f4f9', // Seamless M3 Navigation Drawer surface
    raised: '#ffffff',
    subtle: '#f8fafd', // M3 Surface Container Low
    lavender: '#d3e3fd', // M3 Primary Container / Active indicator pill
  },
  // Borders & outlines
  border: {
    subtle: '#e2e7ee', // Soft M3 Outline Variant
    strong: '#c4c7c5', // M3 Outline
    divider: '#eff3f8',
  },
  // Typography
  text: {
    primary: '#1f1f1f', // M3 On-Surface
    secondary: '#444746', // M3 On-Surface Variant
    onEmphasis: '#ffffff',
    link: '#0b57d0', // M3 Primary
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
