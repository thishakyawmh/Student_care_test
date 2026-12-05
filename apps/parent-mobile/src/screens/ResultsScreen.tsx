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
import { LinkedChild, ChildSubjectMark } from '../mock/parent-mock-data';

interface ResultsScreenProps {
  child: LinkedChild;
  onOpenChildSwitcher: () => void;
  onOpenProfile: () => void;
}

function getGradeBadgeStyle(grade: ChildSubjectMark['grade']) {
  switch (grade) {
    case 'A':
      return { bg: colors.successSurface, fg: colors.success, bar: colors.success };
    case 'B':
      return { bg: colors.secondaryContainer, fg: colors.primary, bar: colors.primary };
    case 'C':
    case 'S':
      return { bg: colors.warningSurface, fg: colors.warning, bar: colors.warning };
    case 'F':
    default:
      return { bg: colors.dangerSurface, fg: colors.danger, bar: colors.danger };
  }
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  child,
  onOpenChildSwitcher,
  onOpenProfile,
}) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <MaterialTopBar
        title="Results"
        subtitle="Term 1 examination report"
        child={child}
        onOpenChildSwitcher={onOpenChildSwitcher}
        onOpenProfile={onOpenProfile}
        rightAction={
          <TouchableOpacity
            style={styles.downloadBtn}
            onPress={() =>
              Alert.alert('Report Downloaded', `Official Report Card for ${child.name} saved as PDF.`)
            }
            activeOpacity={0.8}
          >
            <MaterialIcons name="download" size={16} color={colors.onPrimaryContainer} />
            <Text style={styles.downloadBtnText}>PDF</Text>
          </TouchableOpacity>
        }
      />

      {/* Google Fit-inspired Hero Score Card */}
      <View style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <Text style={styles.termLabel}>TERM 1 • 2026</Text>
          <View style={styles.verifiedBadge}>
            <MaterialIcons name="verified" size={13} color={colors.success} />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        </View>

        <View style={styles.overallStats}>
          <View style={styles.overallStat}>
            <Text style={styles.overallDisplayNum}>{child.termAverage}%</Text>
            <Text style={styles.overallStatLabel}>Overall Average</Text>
          </View>
          <View style={styles.overallDivider} />
          <View style={styles.overallStat}>
            <Text style={styles.overallRankNum}>{child.classRank}</Text>
            <Text style={styles.overallStatLabel}>Class Rank</Text>
          </View>
        </View>

        <View style={styles.remarkBox}>
          <MaterialIcons name="format-quote" size={18} color={colors.primary} />
          <Text style={styles.teacherNote}>
            {child.teacherName}: Consistently conscientious and participates enthusiastically in group science projects.
          </Text>
        </View>
      </View>

      {/* Subject Breakdown */}
      <View style={styles.subjectsContainer}>
        <Text style={styles.sectionTitle}>Subjects ({child.marks.length})</Text>

        {child.marks.map((m) => {
          const badge = getGradeBadgeStyle(m.grade);
          return (
            <View key={m.subject} style={styles.subjectCard}>
              <View style={styles.subjectHeader}>
                <Text style={styles.subjectName}>{m.subject}</Text>
                <View style={styles.scoreRow}>
                  <Text style={styles.scoreText}>{m.marks}/100</Text>
                  <View style={[styles.gradeBadge, { backgroundColor: badge.bg }]}>
                    <Text style={[styles.gradeText, { color: badge.fg }]}>{m.grade}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.progressBarBg}>
                <View
                  style={[
                    styles.progressBarFill,
                    { width: `${m.marks}%`, backgroundColor: badge.bar },
                  ]}
                />
              </View>

              {m.remarks ? <Text style={styles.subjectRemarks}>{m.remarks}</Text> : null}
            </View>
          );
        })}
      </View>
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
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: m3Shape.full,
  },
  downloadBtnText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onPrimaryContainer,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 20,
    gap: 16,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  termLabel: {
    ...m3Typography.labelSmall,
    color: colors.onSurfaceVariant,
    letterSpacing: 0.8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.successSurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: m3Shape.full,
  },
  verifiedText: {
    ...m3Typography.labelSmall,
    color: colors.success,
  },
  overallStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    paddingVertical: 16,
  },
  overallStat: {
    alignItems: 'center',
    gap: 2,
  },
  overallDisplayNum: {
    ...m3Typography.displayMedium,
    fontSize: 30,
    lineHeight: 36,
    color: colors.primary,
  },
  overallRankNum: {
    ...m3Typography.headlineSmall,
    fontSize: 22,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  overallStatLabel: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  overallDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.outlineVariant,
  },
  remarkBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.secondaryContainer,
    borderRadius: m3Shape.medium,
    padding: 14,
  },
  teacherNote: {
    ...m3Typography.bodySmall,
    fontSize: 12.5,
    flex: 1,
    color: colors.onSurface,
    lineHeight: 18,
  },
  subjectsContainer: {
    gap: 10,
  },
  sectionTitle: {
    ...m3Typography.titleSmall,
    color: colors.onSurfaceVariant,
    paddingHorizontal: 2,
  },
  subjectCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.large,
    padding: 16,
    gap: 10,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  subjectName: {
    ...m3Typography.titleSmall,
    fontSize: 14.5,
    color: colors.onSurface,
    flex: 1,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreText: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  gradeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: m3Shape.full,
  },
  gradeText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 12,
  },
  progressBarBg: {
    height: 7,
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  subjectRemarks: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
    lineHeight: 17,
  },
});
