import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Typography, m3FontFamily } from '../theme/tokens';
import { MaterialTopBar } from '../components/MaterialTopBar';
import { LinkedChild } from '../mock/parent-mock-data';

interface AttendanceScreenProps {
  child: LinkedChild;
  onOpenChildSwitcher: () => void;
  onOpenProfile: () => void;
}

export const AttendanceScreen: React.FC<AttendanceScreenProps> = ({
  child,
  onOpenChildSwitcher,
  onOpenProfile,
}) => {
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveReason, setLeaveReason] = useState<'Medical' | 'Sickness' | 'Family'>('Medical');
  const [leaveNotes, setLeaveNotes] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(6);

  const daysInMonth = Array.from({ length: 20 }, (_, i) => {
    const day = i + 1;
    let status: 'PRESENT' | 'ABSENT' | 'LATE' = 'PRESENT';
    let scanTime = `07:${14 + ((day * 3) % 15)} AM`;
    if (day === 6) {
      status = 'LATE';
      scanTime = '07:44 AM';
    }
    if (day === 14) {
      status = 'ABSENT';
      scanTime = 'No gate scan';
    }
    return { day, status, scanTime };
  });

  const activeDayRecord = daysInMonth.find((d) => d.day === selectedDay) || daysInMonth[0];

  const handleSubmitLeave = () => {
    if (!leaveNotes.trim()) {
      Alert.alert('Note Required', 'Please enter a brief note for the classroom teacher.');
      return;
    }
    setShowLeaveForm(false);
    setLeaveNotes('');
    setToastMessage(`Leave notice submitted to ${child.teacherName}.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <MaterialTopBar
        title="Attendance"
        subtitle="Biometric roll call & leave notes"
        child={child}
        onOpenChildSwitcher={onOpenChildSwitcher}
        onOpenProfile={onOpenProfile}
        rightAction={
          <TouchableOpacity
            style={[styles.fabBtn, showLeaveForm && styles.fabBtnActive]}
            onPress={() => setShowLeaveForm(!showLeaveForm)}
            activeOpacity={0.8}
          >
            <MaterialIcons
              name={showLeaveForm ? 'close' : 'edit-calendar'}
              size={17}
              color={colors.onPrimaryContainer}
            />
            <Text style={styles.fabBtnText}>
              {showLeaveForm ? 'Close' : 'Leave'}
            </Text>
          </TouchableOpacity>
        }
      />

      {toastMessage ? (
        <View style={styles.toast}>
          <MaterialIcons name="check-circle" size={18} color={colors.success} />
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      ) : null}

      {/* Expandable Material 3 Leave Request Card */}
      {showLeaveForm ? (
        <View style={styles.card}>
          <View style={styles.formHeaderRow}>
            <View style={styles.formIconBadge}>
              <MaterialIcons name="edit-note" size={20} color={colors.primary} />
            </View>
            <View style={styles.formHeaderText}>
              <Text style={styles.formTitle}>Submit Absence Note</Text>
              <Text style={styles.formDesc}>
                Direct alert to {child.teacherName}
              </Text>
            </View>
          </View>

          <Text style={styles.inputLabel}>Reason Category</Text>
          <View style={styles.reasonsRow}>
            {(['Medical', 'Sickness', 'Family'] as const).map((r) => {
              const isSelected = leaveReason === r;
              return (
                <TouchableOpacity
                  key={r}
                  style={[styles.reasonChip, isSelected && styles.reasonChipActive]}
                  onPress={() => setLeaveReason(r)}
                  activeOpacity={0.75}
                >
                  {isSelected ? (
                    <MaterialIcons name="check" size={14} color={colors.onPrimaryContainer} />
                  ) : null}
                  <Text style={[styles.reasonChipText, isSelected && styles.reasonChipTextActive]}>
                    {r}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.inputLabel}>Teacher Note</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="e.g., Medical appointment scheduled for tomorrow morning..."
            placeholderTextColor={colors.textMuted}
            value={leaveNotes}
            onChangeText={setLeaveNotes}
          />

          <TouchableOpacity
            style={styles.submitLeaveBtn}
            onPress={handleSubmitLeave}
            activeOpacity={0.85}
          >
            <MaterialIcons name="send" size={16} color={colors.onPrimary} />
            <Text style={styles.submitLeaveBtnText}>Send Leave Notification</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* Google Fit-style Tonal Metrics Row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNum}>{child.attendanceRate}%</Text>
          <Text style={styles.statBoxLabel}>Term Rate</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: colors.success }]}>18</Text>
          <Text style={styles.statBoxLabel}>Present</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: colors.warning }]}>1</Text>
          <Text style={styles.statBoxLabel}>Late</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: colors.danger }]}>1</Text>
          <Text style={styles.statBoxLabel}>Absent</Text>
        </View>
      </View>

      {/* Monthly Roll Call Calendar Card */}
      <View style={styles.card}>
        <View style={styles.calendarHeader}>
          <View>
            <Text style={styles.monthTitle}>February 2026</Text>
            <Text style={styles.monthSubtitle}>Tap any school day for gate scan time</Text>
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
              <Text style={styles.legendText}>P</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.legendText}>L</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
              <Text style={styles.legendText}>A</Text>
            </View>
          </View>
        </View>

        <View style={styles.grid}>
          {daysInMonth.map((d) => {
            const isSelected = d.day === selectedDay;
            const palette =
              d.status === 'PRESENT'
                ? { bg: colors.successSurface, text: colors.success }
                : d.status === 'LATE'
                ? { bg: colors.warningSurface, text: colors.warning }
                : { bg: colors.dangerSurface, text: colors.danger };

            return (
              <TouchableOpacity
                key={d.day}
                onPress={() => setSelectedDay(d.day)}
                activeOpacity={0.75}
                style={[
                  styles.dayCell,
                  { backgroundColor: palette.bg },
                  isSelected && styles.dayCellSelected,
                ]}
              >
                <Text style={[styles.dayNum, { color: palette.text }]}>{d.day}</Text>
                <Text style={[styles.dayStatus, { color: palette.text }]}>{d.status[0]}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Google Clock-style Selected Day Readout */}
        <View style={styles.dayDetailStrip}>
          <View style={styles.dayDetailLeft}>
            <View style={styles.dayDetailIcon}>
              <MaterialIcons name="fingerprint" size={20} color={colors.primary} />
            </View>
            <View>
              <Text style={styles.dayDetailTitle}>
                Feb {activeDayRecord.day}, 2026 • {activeDayRecord.status}
              </Text>
              <Text style={styles.dayDetailSub}>
                Biometric Gate Scan
              </Text>
            </View>
          </View>
          <Text style={styles.dayDetailTime}>{activeDayRecord.scanTime}</Text>
        </View>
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
  fabBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: m3Shape.full,
  },
  fabBtnActive: {
    backgroundColor: colors.surfaceContainer,
  },
  fabBtnText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onPrimaryContainer,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.successSurface,
    padding: 14,
    borderRadius: m3Shape.large,
  },
  toastText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.success,
    flex: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 18,
    gap: 14,
  },
  formHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  formIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formHeaderText: {
    flex: 1,
    gap: 1,
  },
  formTitle: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  formDesc: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  inputLabel: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  reasonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  reasonChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: m3Shape.small,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outline,
  },
  reasonChipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  reasonChipText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  reasonChipTextActive: {
    color: colors.onPrimaryContainer,
  },
  textArea: {
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: m3Shape.medium,
    padding: 12,
    ...m3Typography.bodyMedium,
    color: colors.onSurface,
    minHeight: 78,
    textAlignVertical: 'top',
  },
  submitLeaveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 13,
    borderRadius: m3Shape.full,
  },
  submitLeaveBtnText: {
    ...m3Typography.labelLarge,
    color: colors.onPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: m3Shape.large,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 2,
  },
  statBoxNum: {
    ...m3Typography.titleLarge,
    fontSize: 18,
    color: colors.onSurface,
    fontVariant: ['tabular-nums'],
  },
  statBoxLabel: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  monthTitle: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  monthSubtitle: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surfaceContainerLow,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: m3Shape.full,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  legendText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayCell: {
    width: '17.6%',
    aspectRatio: 1,
    borderRadius: m3Shape.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCellSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  dayNum: {
    fontFamily: m3FontFamily.bold,
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  dayStatus: {
    fontFamily: m3FontFamily.bold,
    fontSize: 9,
    marginTop: 1,
  },
  dayDetailStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    padding: 14,
    gap: 10,
  },
  dayDetailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  dayDetailIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDetailTitle: {
    ...m3Typography.titleSmall,
    fontSize: 13,
    color: colors.onSurface,
  },
  dayDetailSub: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  dayDetailTime: {
    ...m3Typography.titleSmall,
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
});
