import React, { useState } from 'react';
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
import { LinkedChild, ChildSubjectMark, TermResult } from '../mock/parent-mock-data';

interface ResultsScreenProps {
  child: LinkedChild;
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
  onOpenProfile,
}) => {
  const [expandedTerms, setExpandedTerms] = useState<Record<string, boolean>>({});

  const terms: TermResult[] = (
    child.terms && child.terms.length > 0
      ? [...child.terms]
      : [
          {
            id: '2026-t1',
            label: 'TERM 1 • 2026',
            year: 2026,
            termNumber: 1,
            average: child.termAverage,
            classRank: child.classRank,
            marks: child.marks,
          },
        ]
  ).sort((a, b) => b.year - a.year || b.termNumber - a.termNumber);

  const toggleTerm = (termKey: string) => {
    setExpandedTerms((prev) => ({
      ...prev,
      [termKey]: !prev[termKey],
    }));
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <MaterialTopBar
        title="Results"
        onOpenProfile={onOpenProfile}
      />

      {terms.map((term) => {
        const termKey = `${child.id}-${term.id}`;
        const isExpanded = !!expandedTerms[termKey];

        return (
          <View key={term.id} style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <Text style={styles.termLabel}>{term.label}</Text>
              <TouchableOpacity
                style={styles.downloadBtn}
                onPress={() =>
                  Alert.alert(
                    'Report Downloaded',
                    `Official ${term.label} Report Card for ${child.name} saved as PDF.`
                  )
                }
                activeOpacity={0.8}
              >
                <MaterialIcons name="download" size={14} color={colors.onPrimaryContainer} />
                <Text style={styles.downloadBtnText} numberOfLines={1}>
                  Download Report
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.overallStats}>
              <View style={styles.overallStat}>
                <Text style={styles.overallDisplayNum}>{term.average}%</Text>
                <Text style={styles.overallStatLabel}>Overall Average</Text>
              </View>
              <View style={styles.overallDivider} />
              <View style={styles.overallStat}>
                <Text style={styles.overallRankNum}>{term.classRank}</Text>
                <Text style={styles.overallStatLabel}>Class Rank</Text>
              </View>
            </View>

            {/* Expandable Subject Breakdown inside Term Card */}
            <TouchableOpacity
              style={styles.expandToggle}
              onPress={() => toggleTerm(termKey)}
              activeOpacity={0.75}
            >
              <View style={styles.expandLeft}>
                <MaterialIcons name="menu-book" size={16} color={colors.primary} />
                <Text style={styles.expandTitle}>Subjects ({term.marks.length})</Text>
              </View>
              <View style={styles.expandRight}>
                <Text style={styles.expandHint}>{isExpanded ? 'Hide' : 'View marks'}</Text>
                <MaterialIcons
                  name={isExpanded ? 'expand-less' : 'expand-more'}
                  size={20}
                  color={colors.onSurfaceVariant}
                />
              </View>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.subjectsList}>
                {term.marks.map((m) => {
                  const badge = getGradeBadgeStyle(m.grade);
                  return (
                    <View key={m.subject} style={styles.subjectRow}>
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
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        );
      })}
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
    justifyContent: 'center',
    gap: 5,
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: m3Shape.full,
  },
  downloadBtnText: {
    ...m3Typography.labelSmall,
    fontSize: 11.5,
    color: colors.onPrimaryContainer,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 20,
    gap: 14,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  termLabel: {
    ...m3Typography.labelSmall,
    color: colors.onSurfaceVariant,
    letterSpacing: 0.8,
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
  expandToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  expandLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  expandTitle: {
    ...m3Typography.titleSmall,
    fontSize: 13.5,
    color: colors.onSurface,
  },
  expandRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  expandHint: {
    ...m3Typography.labelSmall,
    color: colors.onSurfaceVariant,
  },
  subjectsList: {
    gap: 10,
  },
  subjectRow: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.medium,
    padding: 12,
    gap: 8,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  subjectName: {
    ...m3Typography.titleSmall,
    fontSize: 14,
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
    fontSize: 13.5,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  gradeBadge: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: m3Shape.full,
  },
  gradeText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 11.5,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});
