import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import { LinkedChild } from '../mock/parent-mock-data';

interface ResultsScreenProps {
  child: LinkedChild;
  onOpenChildSwitcher: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  child,
  onOpenChildSwitcher,
}) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Academic Results</Text>
          <TouchableOpacity
            style={styles.childPill}
            onPress={onOpenChildSwitcher}
            activeOpacity={0.7}
          >
            <Text style={styles.childPillText}>{child.name} ({child.section}) ▾</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={() => alert(`Official Report Card for ${child.name} downloaded as PDF.`)}
        >
          <Text style={styles.downloadBtnText}>PDF ↓</Text>
        </TouchableOpacity>
      </View>

      {/* Report Card Banner */}
      <View style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <Text style={styles.termLabel}>TERM 1 EXAMINATION 2026</Text>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        </View>

        <View style={styles.overallStats}>
          <View style={styles.overallStat}>
            <Text style={styles.overallStatNum}>{child.termAverage}%</Text>
            <Text style={styles.overallStatLabel}>Overall Average</Text>
          </View>
          <View style={styles.overallDivider} />
          <View style={styles.overallStat}>
            <Text style={styles.overallStatNum}>{child.classRank}</Text>
            <Text style={styles.overallStatLabel}>Class Rank</Text>
          </View>
        </View>

        <Text style={styles.teacherNote}>
          Class Master: &quot;{child.teacherName} — Consistently conscientious and participates enthusiastically in group science projects.&quot;
        </Text>
      </View>

      {/* Subject Marks Breakdown */}
      <View style={styles.subjectsContainer}>
        <Text style={styles.sectionTitle}>Subject Scores & Evaluations</Text>

        {child.marks.map((m) => (
          <View key={m.subject} style={styles.subjectCard}>
            <View style={styles.subjectHeader}>
              <Text style={styles.subjectName}>{m.subject}</Text>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreText}>{m.marks}/100</Text>
                <View style={styles.gradeBadge}>
                  <Text style={styles.gradeText}>{m.grade}</Text>
                </View>
              </View>
            </View>

            {/* Progress bar */}
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${m.marks}%` }]} />
            </View>

            {m.remarks && <Text style={styles.subjectRemarks}>{m.remarks}</Text>}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffbfe',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 4,
  },
  childPill: {
    backgroundColor: '#eaddff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  childPillText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#21005d',
  },
  downloadBtn: {
    backgroundColor: '#6750a4',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  downloadBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  heroCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  termLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#79747e',
    letterSpacing: 0.8,
  },
  verifiedBadge: {
    backgroundColor: '#e7f5ea',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#146c43',
  },
  overallStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
  },
  overallStat: {
    alignItems: 'center',
  },
  overallStatNum: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  overallStatLabel: {
    fontSize: 10,
    color: '#79747e',
  },
  overallDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#cac4d0',
  },
  teacherNote: {
    fontSize: 11,
    color: '#49454f',
    fontStyle: 'italic',
    lineHeight: 16,
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    paddingTop: 10,
  },
  subjectsContainer: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 4,
  },
  subjectCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  gradeBadge: {
    backgroundColor: '#eaddff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  gradeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#21005d',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#f3edf7',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6750a4',
    borderRadius: 3,
  },
  subjectRemarks: {
    fontSize: 11,
    color: '#79747e',
  },
});

