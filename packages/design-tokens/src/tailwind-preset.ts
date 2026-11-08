import { colors } from './colors.js';
import { typography } from './typography.js';
import { radii } from './spacing.js';

export const studentCareTailwindPreset = {
  theme: {
    extend: {
      colors: {
        scBrand: {
          primary: colors.brand.royalBlue,
          highlight: colors.brand.futurewaveEnd,
          dark: colors.brand.midnightSurge,
          azure: colors.brand.azureBlue,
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
    },
  },
};

