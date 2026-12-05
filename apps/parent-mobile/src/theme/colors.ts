import { colors as designColors } from '@student-care/design-tokens';

/**
 * Google Material Design 3 Color Palette
 * Inspired by Google Safety, Google Fit, Google Files & Google Clock
 * Anchored to @student-care/design-tokens
 */
export const colors = {
  // Primary (Google Material 3 Blue)
  primary: '#0b57d0',
  primaryBrand: designColors.brand.royalBlue, // #1a73e8
  primaryDark: '#0842a0',
  onPrimary: '#ffffff',

  // Primary Tonal Containers (M3 Pill Indicators, Extended FABs, Active Chips)
  primaryContainer: '#c2e7ff',
  primaryLight: '#d3e3fd',
  onPrimaryContainer: '#041e49',

  // Secondary Tonal Containers
  secondaryContainer: '#e8f0fe',
  onSecondaryContainer: '#174ea6',

  // Google M3 Neutral Surfaces (Tonal Layering instead of heavy shadows)
  background: '#f0f4f9', // Signature Google app canvas
  surface: '#ffffff',
  card: '#ffffff',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f8fafd',
  surfaceContainer: '#e9eef6',
  surfaceContainerHigh: '#dde3ea',
  surfaceVariant: '#f1f3f4',
  surfaceSubtle: '#f1f3f4',
  navBarSurface: '#f3f6fc',

  // Ink / Text Roles
  text: '#1f1f1f', // M3 onSurface
  textSecondary: '#444746', // M3 onSurfaceVariant
  textMuted: '#747775',
  onSurface: '#1f1f1f',
  onSurfaceVariant: '#444746',

  // Outlines & Dividers
  border: '#c4c7c5',
  borderSubtle: '#e0e2e0',
  borderStrong: '#747775',
  divider: '#e7eaf0',
  outline: '#c4c7c5',
  outlineVariant: '#e1e3e1',

  // Semantic Status (Google 4-Color System)
  success: designColors.status.successText, // #137333
  successSurface: designColors.status.successSurface, // #e6f4ea
  successBorder: '#c4eed0',

  warning: designColors.status.warningText, // #b06000
  warningSurface: designColors.status.warningSurface, // #fef7e0
  warningBorder: '#fde293',

  danger: '#b3261e',
  dangerSurface: '#fce8e6',
  dangerBorder: '#f6aea9',

  info: designColors.status.infoText, // #1a73e8
  infoSurface: '#e8f0fe',
  infoBorder: '#c2e7ff',
} as const;
