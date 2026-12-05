import { Platform, TextStyle, ViewStyle } from 'react-native';

/**
 * Plus Jakarta Sans font families loaded via @expo-google-fonts/plus-jakarta-sans
 * (Open-source Google Sans geometric match).
 * Using distinct fontFamily names per weight ensures crisp rendering across Android & iOS.
 */
export const m3FontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

/**
 * Google Material Design 3 Typography Scale
 */
export const m3Typography: Record<string, TextStyle> = {
  displayMedium: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -0.6,
    fontVariant: ['tabular-nums'],
  },
  headlineSmall: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  titleLarge: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  titleMedium: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  titleSmall: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  bodyLarge: {
    fontFamily: m3FontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: m3FontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  bodySmall: {
    fontFamily: m3FontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  labelLarge: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  labelSmall: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.5,
  },
};

export const m3Shape = {
  extraSmall: 8,
  small: 12,
  medium: 16,
  large: 22,
  extraLarge: 28,
  full: 999,
} as const;

export const m3Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const m3Elevation: Record<'level0' | 'level1' | 'level2', ViewStyle> = {
  level0: {},
  level1: Platform.select({
    ios: {
      shadowColor: '#041e49',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
    },
    android: {
      elevation: 1,
    },
    default: {},
  }) as ViewStyle,
  level2: Platform.select({
    ios: {
      shadowColor: '#041e49',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }) as ViewStyle,
};
