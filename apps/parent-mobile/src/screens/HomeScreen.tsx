import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Typography, m3FontFamily } from '../theme/tokens';
import { MaterialTopBar } from '../components/MaterialTopBar';
import { LinkedChild, ParentNotice } from '../mock/parent-mock-data';
import type { DockTab } from '../../App';

interface HomeScreenProps {
  child: LinkedChild;
  notices: ParentNotice[];
  onOpenChildSwitcher: () => void;
  onOpenProfile: () => void;
  onNavigateTab: (tab: DockTab) => void;
}

function getSafetyStatus(status: LinkedChild['todayStatus']) {
  switch (status) {
    case 'PRESENT':
      return {
        headline: 'Arrived Safely',
        pill: 'Biometric Scan Verified',
        icon: 'verified-user' as const,
        fg: colors.success,
        bg: colors.successSurface,
      };
    case 'LATE':
      return {
        headline: 'Late Check-In',
        pill: 'Gate Arrival Logged',
        icon: 'schedule' as const,
        fg: colors.warning,
        bg: colors.warningSurface,
      };
    case 'ABSENT':
      return {
        headline: 'Not Checked In',
        pill: 'No Morning Gate Scan',
        icon: 'error-outline' as const,
        fg: colors.danger,
        bg: colors.dangerSurface,
      };
    case 'EXCUSED':
    default:
      return {
        headline: 'Excused Leave',
        pill: 'Approved by Office',
        icon: 'event-note' as const,
        fg: colors.primary,
        bg: colors.secondaryContainer,
      };
  }
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  child,
  notices,
  onOpenChildSwitcher,
  onOpenProfile,
  onNavigateTab,
}) => {
  const emergencyNotice = notices.find((n) => n.priority === 'EMERGENCY');
  const latestNotice = notices[1] || notices[0];
  const unreadCount = notices.filter((n) => !n.isRead).length;
  const safety = getSafetyStatus(child.todayStatus);
  const studentInitials = child.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Google Material Top App Bar with Account Avatar */}
      <MaterialTopBar
        title="Student Care"
        onOpenProfile={onOpenProfile}
      />

      {/* Student Profile Card (Top Hero Identity Section) */}
      <TouchableOpacity
        style={styles.studentProfileCard}
        onPress={onOpenChildSwitcher}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`Student profile for ${child.name}. Tap to switch student.`}
      >
        <View style={styles.studentAvatarWrap}>
          <View style={styles.studentAvatar}>
            <Text style={styles.studentAvatarText}>{studentInitials}</Text>
          </View>
          <View
            style={[
              styles.studentStatusDot,
              { backgroundColor: safety.fg },
            ]}
          />
        </View>

        <View style={styles.studentDetailsCol}>
          <Text style={styles.studentName} numberOfLines={1}>
            {child.name}
          </Text>
          <Text style={styles.studentGrade} numberOfLines={1}>
            {child.section} • Roll #{child.rollNo}
          </Text>
          <View style={styles.studentSchoolRow}>
            <MaterialIcons name="account-balance" size={13} color={colors.primary} />
            <Text style={styles.studentSchool} numberOfLines={1}>
              {child.schoolName}
            </Text>
          </View>
        </View>

        <View style={styles.switchPill}>
          <MaterialIcons name="keyboard-arrow-down" size={20} color={colors.onPrimaryContainer} />
        </View>
      </TouchableOpacity>

      {/* Google Safety + Fit + Clock Hero Card */}
      <View style={styles.heroCard}>
        <View style={styles.heroHeaderRow}>
          <View style={styles.heroStatusLeft}>
            <View style={[styles.safetyShieldCircle, { backgroundColor: safety.bg }]}>
              <MaterialIcons name={safety.icon} size={24} color={safety.fg} />
            </View>
            <View style={styles.heroTitleGroup}>
              <Text style={styles.heroHeadline}>{safety.headline}</Text>
              <Text style={[styles.heroStatusSub, { color: safety.fg }]}>
                {safety.pill}
              </Text>
            </View>
          </View>

          {/* Google Fit-style Circular Attendance Ring */}
          <View style={styles.fitRingOuter}>
            <View style={styles.fitRingInner}>
              <Text style={styles.fitRingValue}>{child.attendanceRate}%</Text>
              <Text style={styles.fitRingLabel}>Term</Text>
            </View>
          </View>
        </View>

        {/* Google Clock-inspired Display Time + School Details Strip */}
        <View style={styles.clockStrip}>
          <View style={styles.clockTimeBlock}>
            <Text style={styles.clockOverline}>GATE SCAN TIME</Text>
            <Text style={styles.clockDisplayTime}>{child.todayTime}</Text>
          </View>
          <View style={styles.clockDivider} />
          <View style={styles.clockSchoolBlock}>
            <Text style={styles.clockSchoolName} numberOfLines={1}>
              {child.schoolName}
            </Text>
            <Text style={styles.clockTeacher} numberOfLines={1}>
              Class Teacher: {child.teacherName}
            </Text>
          </View>
        </View>
      </View>

      {/* Google Safety-inspired 2x2 Tonal Feature Tiles */}
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionHeading}>Care & Actions</Text>
        <View style={styles.tileGrid}>
          {[
            {
              title: 'Report Absence',
              subtitle: 'Send leave note',
              icon: 'event-busy' as const,
              iconColor: colors.primary,
              iconBg: colors.primaryContainer,
              tileBg: colors.surface,
              onPress: () => onNavigateTab('ATTENDANCE'),
            },
            {
              title: 'Term Results',
              subtitle: `Avg ${child.termAverage}% • Rank ${child.classRank}`,
              icon: 'insights' as const,
              iconColor: colors.success,
              iconBg: colors.successSurface,
              tileBg: colors.surface,
              onPress: () => onNavigateTab('RESULTS'),
            },
            {
              title: 'Circulars',
              subtitle: unreadCount > 0 ? `${unreadCount} unread alert` : 'All caught up',
              icon: 'campaign' as const,
              iconColor: colors.warning,
              iconBg: colors.warningSurface,
              tileBg: colors.surface,
              onPress: () => onNavigateTab('NOTICES'),
            },
            {
              title: 'School Office',
              subtitle: 'Emergency & desk',
              icon: 'call' as const,
              iconColor: colors.onPrimaryContainer,
              iconBg: colors.surfaceContainer,
              tileBg: colors.surface,
              onPress: () =>
                Alert.alert(
                  'School Administrative Contact',
                  `${child.schoolName}\nPhone: +94 11 269 5503\nEmergency Desk: Ext. 104`
                ),
            },
          ].map((tile) => (
            <TouchableOpacity
              key={tile.title}
              style={[styles.featureTile, { backgroundColor: tile.tileBg }]}
              onPress={tile.onPress}
              activeOpacity={0.8}
            >
              <View style={[styles.tileIconCircle, { backgroundColor: tile.iconBg }]}>
                <MaterialIcons name={tile.icon} size={22} color={tile.iconColor} />
              </View>
              <View style={styles.tileTextBlock}>
                <Text style={styles.tileTitle} numberOfLines={1}>
                  {tile.title}
                </Text>
                <Text style={styles.tileSubtitle} numberOfLines={1}>
                  {tile.subtitle}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Google Fit-inspired Term Summary Snapshot */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <View style={styles.cardHeaderLeft}>
            <MaterialIcons name="auto-graph" size={20} color={colors.primary} />
            <Text style={styles.cardTitle}>Academic Snapshot</Text>
          </View>
          <TouchableOpacity
            style={styles.tonalPillBtn}
            onPress={() => onNavigateTab('RESULTS')}
            activeOpacity={0.75}
          >
            <Text style={styles.tonalPillText}>View Report</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.kpiRow}>
          <View style={styles.kpiItem}>
            <Text style={styles.kpiValue}>{child.termAverage}%</Text>
            <Text style={styles.kpiLabel}>Term Average</Text>
          </View>
          <View style={styles.kpiDivider} />
          <View style={styles.kpiItem}>
            <Text style={styles.kpiValue}>{child.classRank}</Text>
            <Text style={styles.kpiLabel}>Class Rank</Text>
          </View>
          <View style={styles.kpiDivider} />
          <View style={styles.kpiItem}>
            <Text style={[styles.kpiValue, { color: colors.success }]}>A Grade</Text>
            <Text style={styles.kpiLabel}>Distinction</Text>
          </View>
        </View>
      </View>

      {/* Google Safety-inspired Emergency Advisory Banner (moved below) */}
      {emergencyNotice ? (
        <TouchableOpacity
          style={styles.emergencyCard}
          onPress={() => onNavigateTab('NOTICES')}
          activeOpacity={0.85}
        >
          <View style={styles.emergencyRow}>
            <View style={styles.emergencyIconCircle}>
              <MaterialIcons name="warning" size={20} color="#ffffff" />
            </View>
            <View style={styles.emergencyBody}>
              <View style={styles.emergencyTop}>
                <Text style={styles.emergencyTag}>URGENT ADVISORY</Text>
                <Text style={styles.emergencyDate}>{emergencyNotice.date}</Text>
              </View>
              <Text style={styles.emergencyTitle}>{emergencyNotice.title}</Text>
              <Text style={styles.emergencyDesc} numberOfLines={2}>
                {emergencyNotice.content}
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={colors.danger} />
          </View>
        </TouchableOpacity>
      ) : null}

      {/* Latest Circular Preview */}
      {latestNotice ? (
        <TouchableOpacity
          style={styles.card}
          onPress={() => onNavigateTab('NOTICES')}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardHeaderLeft}>
              <MaterialIcons name="article" size={18} color={colors.onSurfaceVariant} />
              <Text style={styles.cardOverline}>LATEST CIRCULAR</Text>
            </View>
            <Text style={styles.noticeDate}>{latestNotice.date}</Text>
          </View>
          <Text style={styles.noticeTitle}>{latestNotice.title}</Text>
          <Text style={styles.noticeSnippet} numberOfLines={2}>
            {latestNotice.content}
          </Text>
        </TouchableOpacity>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 28,
    gap: 16,
  },
  studentProfileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 16,
    gap: 14,
  },
  studentAvatarWrap: {
    position: 'relative',
  },
  studentAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studentAvatarText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 20,
    color: colors.onPrimaryContainer,
  },
  studentStatusDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
    borderColor: colors.surface,
  },
  studentDetailsCol: {
    flex: 1,
    gap: 3,
  },
  studentName: {
    ...m3Typography.titleMedium,
    fontSize: 17,
    color: colors.onSurface,
  },
  studentGrade: {
    ...m3Typography.bodyMedium,
    fontFamily: m3FontFamily.medium,
    color: colors.onSurfaceVariant,
  },
  studentSchoolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 1,
  },
  studentSchool: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.semiBold,
    color: colors.primary,
    flex: 1,
  },
  switchPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyCard: {
    backgroundColor: colors.dangerSurface,
    borderRadius: m3Shape.extraLarge,
    padding: 16,
  },
  emergencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emergencyIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyBody: {
    flex: 1,
    gap: 3,
  },
  emergencyTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  emergencyTag: {
    ...m3Typography.labelSmall,
    color: colors.danger,
    letterSpacing: 0.6,
  },
  emergencyDate: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.danger,
  },
  emergencyTitle: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  emergencyDesc: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 20,
    gap: 16,
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroStatusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  safetyShieldCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitleGroup: {
    flex: 1,
    gap: 2,
  },
  heroHeadline: {
    ...m3Typography.titleLarge,
    color: colors.onSurface,
  },
  heroStatusSub: {
    ...m3Typography.labelLarge,
    fontSize: 12,
  },
  fitRingOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    borderColor: colors.success,
    backgroundColor: colors.successSurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fitRingInner: {
    alignItems: 'center',
  },
  fitRingValue: {
    fontFamily: m3FontFamily.bold,
    fontSize: 13,
    color: colors.success,
    fontVariant: ['tabular-nums'],
  },
  fitRingLabel: {
    fontFamily: m3FontFamily.semiBold,
    fontSize: 9,
    color: colors.success,
  },
  clockStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    padding: 14,
    gap: 14,
  },
  clockTimeBlock: {
    gap: 2,
  },
  clockOverline: {
    ...m3Typography.labelSmall,
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  clockDisplayTime: {
    ...m3Typography.titleLarge,
    fontSize: 22,
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  clockDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.outlineVariant,
  },
  clockSchoolBlock: {
    flex: 1,
    gap: 3,
  },
  clockSchoolName: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  clockTeacher: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  sectionBlock: {
    gap: 10,
  },
  sectionHeading: {
    ...m3Typography.titleSmall,
    color: colors.onSurfaceVariant,
    paddingHorizontal: 2,
  },
  tileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  featureTile: {
    width: '48.3%',
    borderRadius: m3Shape.large,
    padding: 16,
    gap: 12,
  },
  tileIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTextBlock: {
    gap: 2,
  },
  tileTitle: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  tileSubtitle: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 18,
    gap: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  cardOverline: {
    ...m3Typography.labelSmall,
    color: colors.onSurfaceVariant,
  },
  tonalPillBtn: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: m3Shape.full,
  },
  tonalPillText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onPrimaryContainer,
  },
  kpiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  kpiItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  kpiValue: {
    ...m3Typography.titleMedium,
    fontSize: 17,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  kpiLabel: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  kpiDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.outlineVariant,
  },
  noticeDate: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  noticeTitle: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  noticeSnippet: {
    ...m3Typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
});
