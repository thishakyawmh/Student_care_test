import { colors } from './colors';
import { typography } from './typography';
import { radii } from './spacing';

export const studentCareTailwindPreset = {
  theme: {
    extend: {
      colors: {
        scBrand: {
          primary: colors.brand.royalBlue,
          highlight: colors.brand.futurewaveEnd,
          dark: colors.brand.midnightSurge,
          azure: colors.brand.azureBlue,
          red: colors.brand.googleRed,
          yellow: colors.brand.googleYellow,
          green: colors.brand.googleGreen,
        },
        scSurface: {
          canvas: colors.surface.canvas,
          sidebar: colors.surface.sidebar,
          raised: colors.surface.raised,
          subtle: colors.surface.subtle,
          lavender: colors.surface.lavender,
        },
        scBorder: {
          subtle: colors.border.subtle,
          strong: colors.border.strong,
        },
        scText: {
          primary: colors.text.primary,
          secondary: colors.text.secondary,
          link: colors.text.link,
          onEmphasis: colors.text.onEmphasis,
        },
        scStatus: {
          successBg: colors.status.successSurface,
          successText: colors.status.successText,
          warningBg: colors.status.warningSurface,
          warningText: colors.status.warningText,
          errorBg: colors.status.errorSurface,
          errorText: colors.status.errorText,
          infoBg: colors.status.infoSurface,
          infoText: colors.status.infoText,
        },
      },
      borderRadius: {
        'sc-control': radii.control,
        'sc-card': radii.card,
        'sc-dialog': radii.dialog,
      },
      fontFamily: {
        sans: typography.fontFamily.sans,
        mono: typography.fontFamily.mono,
      },
      boxShadow: {
        'google-card': '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        'google-hover': '0 1px 3px 0 rgba(60,64,67,0.3), 0 4px 8px 3px rgba(60,64,67,0.15)',
        'google-modal': '0 12px 24px 0 rgba(60,64,67,0.25)',
      },
    },
  },
};
