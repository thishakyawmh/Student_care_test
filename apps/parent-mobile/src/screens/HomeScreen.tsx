import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import { LinkedChild, ParentNotice } from '../mock/parent-mock-data';

interface HomeScreenProps {
  child: LinkedChild;
  notices: ParentNotice[];
  onOpenChildSwitcher: () => void;
  onNavigateTab: (tab: 'HOME' | 'ATTENDANCE' | 'RESULTS' | 'NOTICES' | 'PROFILE') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  child,
  notices,
  onOpenChildSwitcher,
  onNavigateTab,
}) => {
  const emergencyNotice = notices.find((n) => n.priority === 'EMERGENCY');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Top Header with Child Selector Pill */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome, Sunil</Text>
          <TouchableOpacity
            style={styles.childPill}
            onPress={onOpenChildSwitcher}
            activeOpacity={0.7}
          >
            <View style={styles.childDot} />
            <Text style={styles.childPillText}>{child.name}</Text>
            <Text style={styles.childPillGrade}>({child.section}) ▾</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.bellBtn}
          onPress={() => onNavigateTab('NOTICES')}
        >
          <Text style={styles.bellIcon}>🔔</Text>
          {notices.some((n) => !n.isRead) && <View style={styles.bellDot} />}
        </TouchableOpacity>
      </View>

      {/* Emergency Notice Card */}
      {emergencyNotice && (
        <TouchableOpacity
          style={styles.emergencyCard}
          onPress={() => onNavigateTab('NOTICES')}
          activeOpacity={0.8}
        >
          <View style={styles.emergencyTag}>
            <Text style={styles.emergencyTagText}>URGENT ADVISORY</Text>
          </View>
          <Text style={styles.emergencyTitle}>{emergencyNotice.title}</Text>
          <Text style={styles.emergencyDesc} numberOfLines={2}>
            {emergencyNotice.content}
          </Text>
        </TouchableOpacity>
      )}

      {/* Attendance Status Today Hero Card */}
      <View style={styles.attendanceHeroCard}>
        <View style={styles.attendanceHeroHeader}>
          <Text style={styles.cardHeaderLabel}>MORNING ROLL CALL TODAY</Text>
          <Text style={styles.cardTime}>{child.todayTime}</Text>
        </View>

        <View style={styles.statusRow}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeCheck}>✓</Text>
            <Text style={styles.statusBadgeText}>{child.todayStatus}</Text>
          </View>
          <Text style={styles.statusSchool}>{child.schoolName}</Text>
        </View>

        <View style={styles.attendanceHeroFooter}>
          <Text style={styles.teacherText}>
            Teacher: <Text style={{ fontWeight: 'bold' }}>{child.teacherName}</Text>
          </Text>
          <Text style={styles.attendanceRateText}>
            Term Rate: <Text style={{ fontWeight: 'bold', color: '#146c43' }}>{child.attendanceRate}%</Text>
          </Text>
        </View>
      </View>

      {/* Quick Action Grid */}
      <View style={styles.actionGrid}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onNavigateTab('ATTENDANCE')}
        >
          <Text style={styles.actionIcon}>📅</Text>
          <Text style={styles.actionText}>Report Absence</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onNavigateTab('RESULTS')}
        >
          <Text style={styles.actionIcon}>📊</Text>
          <Text style={styles.actionText}>Term Results</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onNavigateTab('NOTICES')}
        >
          <Text style={styles.actionIcon}>📢</Text>
          <Text style={styles.actionText}>Circulars</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => alert(`School Administrative Contact:\n${child.schoolName}\nPhone: +94 11 269 5503\nEmergency Desk: Ext. 104`)}
        >
          <Text style={styles.actionIcon}>📞</Text>
          <Text style={styles.actionText}>Call School</Text>
        </TouchableOpacity>
      </View>

      {/* Academic Term Progress Banner */}
      <View style={styles.academicCard}>
        <View style={styles.academicHeader}>
          <Text style={styles.academicTitle}>Term 1 Examination Snapshot</Text>
          <TouchableOpacity onPress={() => onNavigateTab('RESULTS')}>
            <Text style={styles.viewReportText}>View Report →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.academicStatsRow}>
          <View style={styles.academicStat}>
            <Text style={styles.academicStatNum}>{child.termAverage}%</Text>
            <Text style={styles.academicStatLabel}>Average Mark</Text>
          </View>
          <View style={styles.academicStatDivider} />
          <View style={styles.academicStat}>
            <Text style={styles.academicStatNum}>{child.classRank}</Text>
            <Text style={styles.academicStatLabel}>Class Rank</Text>
          </View>
          <View style={styles.academicStatDivider} />
          <View style={styles.academicStat}>
            <Text style={styles.academicStatNum}>Distinction</Text>
            <Text style={styles.academicStatLabel}>Division</Text>
          </View>
        </View>
      </View>

      {/* Recent Notice Preview */}
      <View style={styles.recentNoticeCard}>
        <Text style={styles.cardHeaderLabel}>LATEST SCHOOL CIRCULAR</Text>
        <Text style={styles.noticeTitle}>{notices[1]?.title || notices[0]?.title}</Text>
        <Text style={styles.noticeDate}>{notices[1]?.date || notices[0]?.date}</Text>
        <Text style={styles.noticeSnippet} numberOfLines={2}>
          {notices[1]?.content || notices[0]?.content}
        </Text>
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
    marginBottom: 4,
  },
  welcomeText: {
    fontSize: 12,
    color: '#79747e',
    marginBottom: 4,
  },
  childPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eaddff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  childDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6750a4',
  },
  childPillText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#21005d',
  },
  childPillGrade: {
    fontSize: 12,
    color: '#6750a4',
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellIcon: {
    fontSize: 16,
  },
  bellDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#b3261e',
    position: 'absolute',
    top: 8,
    right: 8,
  },
  emergencyCard: {
    backgroundColor: '#f9dedc',
    borderWidth: 1,
    borderColor: '#f2b8b5',
    borderRadius: 16,
    padding: 14,
  },
  emergencyTag: {
    backgroundColor: '#b3261e',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  emergencyTagText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  emergencyTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#b3261e',
    marginBottom: 4,
  },
  emergencyDesc: {
    fontSize: 11,
    color: '#49454f',
    lineHeight: 16,
  },
  attendanceHeroCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  attendanceHeroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardHeaderLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#79747e',
    letterSpacing: 0.8,
  },
  cardTime: {
    fontSize: 11,
    color: '#79747e',
    fontFamily: 'monospace',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e7f5ea',
    borderColor: '#146c43',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  statusBadgeCheck: {
    color: '#146c43',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statusBadgeText: {
    color: '#146c43',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statusSchool: {
    fontSize: 12,
    color: '#6750a4',
    fontWeight: '600',
  },
  attendanceHeroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    paddingTop: 12,
  },
  teacherText: {
    fontSize: 11,
    color: '#49454f',
  },
  attendanceRateText: {
    fontSize: 11,
    color: '#49454f',
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1d1b20',
    textAlign: 'center',
  },
  academicCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
  },
  academicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  academicTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  viewReportText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#6750a4',
  },
  academicStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  academicStat: {
    alignItems: 'center',
  },
  academicStatNum: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 2,
  },
  academicStatLabel: {
    fontSize: 10,
    color: '#79747e',
  },
  academicStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#cac4d0',
  },
  recentNoticeCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginTop: 6,
    marginBottom: 2,
  },
  noticeDate: {
    fontSize: 10,
    color: '#79747e',
    marginBottom: 6,
  },
  noticeSnippet: {
    fontSize: 11,
    color: '#49454f',
    lineHeight: 16,
  },
});

