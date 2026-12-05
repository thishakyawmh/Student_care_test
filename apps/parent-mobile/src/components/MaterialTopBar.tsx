import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Typography, m3FontFamily } from '../theme/tokens';
import { LinkedChild } from '../mock/parent-mock-data';

interface MaterialTopBarProps {
  title: string;
  subtitle?: string;
  child?: LinkedChild;
  onOpenChildSwitcher?: () => void;
  onOpenProfile?: () => void;
  rightAction?: React.ReactNode;
}

/**
 * Google Material 3 Top App Bar
 * Modeled after Google Safety, Google Fit & Google Files headers:
 * - Clean display/title typography
 * - Interactive student context pill
 * - Top-right Google Account avatar button (replaces a 5th bottom dock tab)
 */
export const MaterialTopBar: React.FC<MaterialTopBarProps> = ({
  title,
  subtitle,
  child,
  onOpenChildSwitcher,
  onOpenProfile,
  rightAction,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <View style={styles.actionsRow}>
          {rightAction}
          {onOpenProfile ? (
            <TouchableOpacity
              style={styles.accountBtn}
              onPress={onOpenProfile}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Open caregiver profile and settings"
            >
              <Text style={styles.accountInitials}>SS</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {child && onOpenChildSwitcher ? (
        <TouchableOpacity
          style={styles.childChip}
          onPress={onOpenChildSwitcher}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel={`Switch child, currently ${child.name}`}
        >
          <View style={styles.chipAvatar}>
            <Text style={styles.chipAvatarText}>
              {child.name
                .split(' ')
                .slice(0, 2)
                .map((p) => p[0])
                .join('')
                .toUpperCase()}
            </Text>
          </View>
          <Text style={styles.chipName} numberOfLines={1}>
            {child.name}
          </Text>
          <View style={styles.chipDot} />
          <Text style={styles.chipGrade}>{child.section}</Text>
          <MaterialIcons name="keyboard-arrow-down" size={18} color={colors.primary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
    paddingBottom: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 1,
  },
  subtitle: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.onSurfaceVariant,
  },
  title: {
    ...m3Typography.headlineSmall,
    color: colors.onSurface,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accountBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primaryContainer,
  },
  accountInitials: {
    fontFamily: m3FontFamily.bold,
    color: colors.onPrimary,
    fontSize: 13,
    letterSpacing: 0.3,
  },
  childChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: m3Shape.full,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 10,
    gap: 7,
  },
  chipAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipAvatarText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 10,
    color: colors.onPrimaryContainer,
  },
  chipName: {
    ...m3Typography.titleSmall,
    fontSize: 13,
    color: colors.onSurface,
    maxWidth: 165,
  },
  chipDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.borderStrong,
  },
  chipGrade: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.onSurfaceVariant,
  },
});
