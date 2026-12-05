import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Elevation, m3Typography, m3FontFamily } from '../theme/tokens';
import { LinkedChild } from '../mock/parent-mock-data';

interface StudentProfileModalProps {
  visible: boolean;
  child: LinkedChild;
  onClose: () => void;
  onSwitchStudent: () => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  visible,
  child,
  onClose,
  onSwitchStudent,
}) => {
  const initials = child.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const profileRows = [
    { label: 'Admission No', value: child.admissionNo },
    { label: 'School', value: child.schoolName },
    { label: 'Grade & Class', value: `${child.grade} (${child.section})` },
    { label: 'Class Teacher', value: child.teacherName },
    { label: 'Attendance Rate', value: `${child.attendanceRate}%` },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.identityRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.title} numberOfLines={1}>
                  {child.name}
                </Text>
                <Text style={styles.subtitle}>
                  {child.section} • {child.admissionNo}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel="Close student profile"
            >
              <MaterialIcons name="close" size={20} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>

          <View style={styles.detailsCard}>
            {profileRows.map((row, idx) => (
              <View
                key={row.label}
                style={[styles.detailRow, idx > 0 && styles.detailRowBorder]}
              >
                <Text style={styles.detailLabel}>{row.label}</Text>
                <Text style={styles.detailValue} numberOfLines={2}>
                  {row.value}
                </Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.switchBtn}
            onPress={() => {
              onClose();
              onSwitchStudent();
            }}
            activeOpacity={0.8}
          >
            <MaterialIcons name="swap-horiz" size={18} color={colors.onPrimaryContainer} />
            <Text style={styles.switchBtnText}>Switch Student</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 31, 31, 0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: m3Shape.extraLarge,
    borderTopRightRadius: m3Shape.extraLarge,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 16,
    ...m3Elevation.level2,
  },
  handle: {
    width: 32,
    height: 4,
    backgroundColor: colors.borderStrong,
    borderRadius: 2,
    alignSelf: 'center',
    opacity: 0.45,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: m3FontFamily.bold,
    fontSize: 17,
    color: colors.onPrimaryContainer,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...m3Typography.titleMedium,
    fontSize: 18,
    color: colors.onSurface,
  },
  subtitle: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsCard: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    gap: 12,
  },
  detailRowBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  detailLabel: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  detailValue: {
    ...m3Typography.titleSmall,
    fontSize: 13,
    color: colors.onSurface,
    textAlign: 'right',
    flex: 1,
  },
  switchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primaryContainer,
    borderRadius: m3Shape.full,
    paddingVertical: 13,
  },
  switchBtnText: {
    ...m3Typography.labelLarge,
    color: colors.onPrimaryContainer,
  },
});

