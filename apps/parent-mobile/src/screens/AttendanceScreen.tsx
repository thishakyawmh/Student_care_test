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
import { colors } from '../theme/colors';
import { LinkedChild } from '../mock/parent-mock-data';

interface AttendanceScreenProps {
  child: LinkedChild;
  onOpenChildSwitcher: () => void;
}

export const AttendanceScreen: React.FC<AttendanceScreenProps> = ({
  child,
  onOpenChildSwitcher,
}) => {
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveReason, setLeaveReason] = useState('Medical / Doctor Appointment');
  const [leaveNotes, setLeaveNotes] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const daysInMonth = Array.from({ length: 20 }, (_, i) => {
    const day = i + 1;
    // Mock realistic attendance for February
    let status: 'PRESENT' | 'ABSENT' | 'LATE' = 'PRESENT';
    if (day === 6) status = 'LATE';
    if (day === 14) status = 'ABSENT';
    return { day, status };
  });

  const handleSubmitLeave = () => {
    if (!leaveNotes.trim()) {
      alert('Please enter a brief note for the classroom teacher.');
      return;
    }
    setShowLeaveForm(false);
    setLeaveNotes('');
    setToastMessage(`Leave notice submitted to ${child.teacherName}.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Monthly Attendance</Text>
          <TouchableOpacity
            style={styles.childPill}
            onPress={onOpenChildSwitcher}
            activeOpacity={0.7}
          >
            <Text style={styles.childPillText}>{child.name} ({child.section}) ▾</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.leaveBtn}
          onPress={() => setShowLeaveForm(!showLeaveForm)}
        >
          <Text style={styles.leaveBtnText}>
            {showLeaveForm ? '✕ Close Form' : '+ Leave Note'}
          </Text>
        </TouchableOpacity>
      </View>

      {toastMessage && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      )}

      {/* Leave Form Modal / Expandable Card */}
      {showLeaveForm && (
        <View style={styles.leaveFormCard}>
          <Text style={styles.leaveFormTitle}>Submit Absence Note to School</Text>
          <Text style={styles.leaveFormDesc}>
            Direct notification to {child.teacherName} ({child.schoolName}).
          </Text>

          <Text style={styles.inputLabel}>Absence Reason</Text>
          <View style={styles.reasonsRow}>
            {['Medical', 'Sickness', 'Family'].map((r) => (
              <TouchableOpacity
                key={r}
                style={[styles.reasonChip, leaveReason.includes(r) && styles.reasonChipActive]}
                onPress={() => setLeaveReason(r)}
              >
                <Text
                  style={[styles.reasonChipText, leaveReason.includes(r) && styles.reasonChipTextActive]}
                >
                  {r}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.inputLabel}>Teacher Note</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="e.g., Liam has a physician appointment scheduled for tomorrow morning..."
            placeholderTextColor="#79747e"
            value={leaveNotes}
            onChangeText={setLeaveNotes}
          />

          <TouchableOpacity style={styles.submitLeaveBtn} onPress={handleSubmitLeave}>
            <Text style={styles.submitLeaveBtnText}>Submit Leave Notification</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Statistics Strip */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statBoxNum}>{child.attendanceRate}%</Text>
          <Text style={styles.statBoxLabel}>Term Rate</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: '#146c43' }]}>19</Text>
          <Text style={styles.statBoxLabel}>Present</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: '#8a5300' }]}>1</Text>
          <Text style={styles.statBoxLabel}>Late</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statBoxNum, { color: '#b3261e' }]}>0</Text>
          <Text style={styles.statBoxLabel}>Unexcused</Text>
        </View>
      </View>

      {/* Calendar View */}
      <View style={styles.calendarCard}>
        <View style={styles.calendarHeader}>
          <Text style={styles.monthTitle}>February 2026</Text>
          <View style={styles.legend}>
            <View style={[styles.legendDot, { backgroundColor: '#146c43' }]} />
            <Text style={styles.legendText}>Present</Text>
            <View style={[styles.legendDot, { backgroundColor: '#8a5300', marginLeft: 8 }]} />
            <Text style={styles.legendText}>Late</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {daysInMonth.map((d) => (
            <View
              key={d.day}
              style={[
                styles.dayCell,
                d.status === 'PRESENT'
                  ? styles.dayPresent
                  : d.status === 'LATE'
                  ? styles.dayLate
                  : styles.dayAbsent,
              ]}
            >
              <Text
                style={[
                  styles.dayNum,
                  d.status === 'PRESENT'
                    ? { color: '#146c43' }
                    : d.status === 'LATE'
                    ? { color: '#8a5300' }
                    : { color: '#b3261e' },
                ]}
              >
                {d.day}
              </Text>
              <Text
                style={[
                  styles.dayStatus,
                  d.status === 'PRESENT'
                    ? { color: '#146c43' }
                    : d.status === 'LATE'
                    ? { color: '#8a5300' }
                    : { color: '#b3261e' },
                ]}
              >
                {d.status[0]}
              </Text>
            </View>
          ))}
        </View>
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
  leaveBtn: {
    backgroundColor: '#6750a4',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  leaveBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  toast: {
    backgroundColor: '#eaddff',
    padding: 12,
    borderRadius: 12,
  },
  toastText: {
    color: '#21005d',
    fontSize: 12,
    fontWeight: 'bold',
  },
  leaveFormCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 16,
    gap: 10,
  },
  leaveFormTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  leaveFormDesc: {
    fontSize: 11,
    color: '#79747e',
    marginBottom: 4,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#49454f',
  },
  reasonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  reasonChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
  },
  reasonChipActive: {
    backgroundColor: '#6750a4',
    borderColor: '#6750a4',
  },
  reasonChipText: {
    fontSize: 11,
    color: '#49454f',
  },
  reasonChipTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  textArea: {
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 12,
    padding: 10,
    fontSize: 12,
    color: '#1d1b20',
    textAlignVertical: 'top',
  },
  submitLeaveBtn: {
    backgroundColor: '#6750a4',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  submitLeaveBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statBoxNum: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 2,
  },
  statBoxLabel: {
    fontSize: 10,
    color: '#79747e',
  },
  calendarCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  legendText: {
    fontSize: 10,
    color: '#79747e',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayCell: {
    width: '17.5%',
    aspectRatio: 1,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayPresent: {
    backgroundColor: '#e7f5ea',
    borderColor: '#146c43',
  },
  dayLate: {
    backgroundColor: '#fff4d6',
    borderColor: '#8a5300',
  },
  dayAbsent: {
    backgroundColor: '#f9dedc',
    borderColor: '#b3261e',
  },
  dayNum: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  dayStatus: {
    fontSize: 9,
    fontWeight: 'bold',
  },
});

