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
import { mockParentUser, LinkedChild } from '../mock/parent-mock-data';

interface ProfileScreenProps {
  childrenList: LinkedChild[];
  activeChildId: string;
  onSelectChild: (id: string) => void;
  onBack: () => void;
  onLogout: () => void;
  onLinkStudentSuccess: (newChild: LinkedChild) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  childrenList,
  activeChildId,
  onSelectChild,
  onBack,
  onLogout,
  onLinkStudentSuccess,
}) => {
  const [showLinkForm, setShowLinkForm] = useState(false);
  const [admissionNo, setAdmissionNo] = useState('');
  const [dob, setDob] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<'English' | 'Sinhala' | 'Tamil'>('English');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLinkStudent = () => {
    if (!admissionNo.trim()) {
      Alert.alert('Admission Number Required', 'Please enter student admission number.');
      return;
    }

    const newChild: LinkedChild = {
      id: `child-${Date.now()}`,
      name: 'Kusal Mendis Gunaratne',
      admissionNo: admissionNo.trim().toUpperCase(),
      schoolName: 'Ananda College, Colombo 10',
      grade: 'Grade 4',
      section: 'Grade 4B',
      rollNo: 15,
      teacherName: 'Mrs. Sujatha Perera',
      attendanceRate: 91.2,
      todayStatus: 'PRESENT',
      todayTime: '08:05 AM',
      termAverage: 82.5,
      classRank: '12 / 42',
      marks: [
        { subject: 'Mathematics', marks: 74, grade: 'B' },
        { subject: 'Science', marks: 80, grade: 'A' },
        { subject: 'English', marks: 85, grade: 'A' },
      ],
    };

    onLinkStudentSuccess(newChild);
    setShowLinkForm(false);
    setAdmissionNo('');
    setDob('');
    setToastMessage(`Student profile for ${newChild.name} linked successfully.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleLogoutConfirm = () => {
    Alert.alert(
      'Sign Out',
      'Sign out of the Student Care caregiver portal?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: onLogout },
      ]
    );
  };

  return (
    <View style={styles.root}>
      {/* Google Account Modal Top App Bar */}
      <View style={styles.topAppBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel="Back to portal"
        >
          <MaterialIcons name="arrow-back" size={22} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={styles.topAppBarTitle}>Caregiver Account</Text>
        <View style={styles.topBarSpacer} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {toastMessage ? (
          <View style={styles.toast}>
            <MaterialIcons name="check-circle" size={18} color={colors.success} />
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        ) : null}

        {/* Google Account Identity Card */}
        <View style={styles.card}>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SS</Text>
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.name}>{mockParentUser.name}</Text>
              <Text style={styles.metaLine}>{mockParentUser.email}</Text>
              <Text style={styles.metaLine}>
                {mockParentUser.phone} • NIC: {mockParentUser.nic}
              </Text>
            </View>
          </View>

          <View style={styles.verifiedRow}>
            <View style={styles.verifiedBadgePill}>
              <MaterialIcons name="verified-user" size={14} color={colors.success} />
              <Text style={styles.verifiedBadge}>Verified Caregiver</Text>
            </View>
            <Text style={styles.govTag}>MoE Sri Lanka</Text>
          </View>
        </View>

        {/* Linked Students Grouped Card */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Linked Students ({childrenList.length})
            </Text>
            <TouchableOpacity
              style={styles.linkToggleBtn}
              onPress={() => setShowLinkForm(!showLinkForm)}
              activeOpacity={0.75}
            >
              <MaterialIcons
                name={showLinkForm ? 'close' : 'person-add-alt-1'}
                size={15}
                color={colors.onPrimaryContainer}
              />
              <Text style={styles.linkText}>
                {showLinkForm ? 'Cancel' : 'Link Child'}
              </Text>
            </TouchableOpacity>
          </View>

          {showLinkForm ? (
            <View style={styles.linkForm}>
              <Text style={styles.formTitle}>Link Student Profile</Text>
              <Text style={styles.formDesc}>
                Enter the admission number issued by your child&apos;s school office.
              </Text>

              <Text style={styles.inputLabel}>Admission Number *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., AC-2021-4871"
                placeholderTextColor={colors.textMuted}
                value={admissionNo}
                onChangeText={setAdmissionNo}
              />

              <Text style={styles.inputLabel}>Date of Birth (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 2016-01-28"
                placeholderTextColor={colors.textMuted}
                value={dob}
                onChangeText={setDob}
              />

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleLinkStudent}
                activeOpacity={0.85}
              >
                <Text style={styles.submitBtnText}>Verify & Link Student</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={styles.childrenList}>
            {childrenList.map((c) => {
              const isActive = c.id === activeChildId;
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.childItem, isActive && styles.childItemActive]}
                  onPress={() => onSelectChild(c.id)}
                  activeOpacity={0.75}
                >
                  <View style={styles.childInfo}>
                    <Text style={styles.childItemName}>{c.name}</Text>
                    <Text style={styles.childItemSchool}>{c.schoolName}</Text>
                    <Text style={styles.childItemMeta}>
                      {c.section} • Adm: {c.admissionNo}
                    </Text>
                  </View>
                  <View style={[styles.verifiedChip, isActive && styles.verifiedChipActive]}>
                    <Text style={[styles.verifiedChipText, isActive && styles.verifiedChipTextActive]}>
                      {isActive ? 'Active' : 'Linked'}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* M3 Segmented Language Preference */}
        <View style={styles.card}>
          <View>
            <Text style={styles.sectionTitle}>App Language</Text>
            <Text style={styles.formDesc}>Select preferred display language</Text>
          </View>

          <View style={styles.segmentedBar}>
            {(
              [
                { key: 'English', label: 'English' },
                { key: 'Sinhala', label: 'සිංහල' },
                { key: 'Tamil', label: 'தமிழ்' },
              ] as const
            ).map((l, idx) => {
              const isSelected = selectedLanguage === l.key;
              return (
                <TouchableOpacity
                  key={l.key}
                  style={[
                    styles.segmentBtn,
                    idx > 0 && styles.segmentBorderLeft,
                    isSelected && styles.segmentBtnActive,
                  ]}
                  onPress={() => setSelectedLanguage(l.key)}
                  activeOpacity={0.8}
                >
                  {isSelected ? (
                    <MaterialIcons name="check" size={14} color={colors.onPrimaryContainer} />
                  ) : null}
                  <Text style={[styles.segmentText, isSelected && styles.segmentTextActive]}>
                    {l.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogoutConfirm}
          activeOpacity={0.8}
        >
          <MaterialIcons name="logout" size={18} color={colors.danger} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.appVersion}>
          Student Care • v0.1.0
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topAppBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.background,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topAppBarTitle: {
    ...m3Typography.titleLarge,
    fontSize: 18,
    color: colors.onSurface,
  },
  topBarSpacer: {
    width: 40,
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 14,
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: m3FontFamily.bold,
    color: colors.onPrimary,
    fontSize: 18,
  },
  profileDetails: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  metaLine: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
  },
  verifiedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: 12,
  },
  verifiedBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.successSurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: m3Shape.full,
  },
  verifiedBadge: {
    ...m3Typography.labelSmall,
    color: colors.success,
  },
  govTag: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...m3Typography.titleMedium,
    fontSize: 15,
    color: colors.onSurface,
  },
  linkToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: m3Shape.full,
  },
  linkText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onPrimaryContainer,
  },
  linkForm: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    padding: 14,
    gap: 8,
  },
  formTitle: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  formDesc: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  inputLabel: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: m3Shape.medium,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...m3Typography.bodyMedium,
    color: colors.onSurface,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: m3Shape.full,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    ...m3Typography.labelLarge,
    color: colors.onPrimary,
  },
  childrenList: {
    gap: 8,
  },
  childItem: {
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: m3Shape.large,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  childItemActive: {
    backgroundColor: colors.secondaryContainer,
  },
  childInfo: {
    flex: 1,
    gap: 2,
  },
  childItemName: {
    ...m3Typography.titleSmall,
    color: colors.onSurface,
  },
  childItemSchool: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.primary,
  },
  childItemMeta: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
  },
  verifiedChip: {
    backgroundColor: colors.successSurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: m3Shape.full,
  },
  verifiedChipActive: {
    backgroundColor: colors.primary,
  },
  verifiedChipText: {
    ...m3Typography.labelSmall,
    color: colors.success,
  },
  verifiedChipTextActive: {
    color: colors.onPrimary,
  },
  segmentedBar: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: m3Shape.full,
    overflow: 'hidden',
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 10,
    backgroundColor: colors.surface,
  },
  segmentBorderLeft: {
    borderLeftWidth: 1,
    borderLeftColor: colors.outline,
  },
  segmentBtnActive: {
    backgroundColor: colors.primaryContainer,
  },
  segmentText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },
  segmentTextActive: {
    color: colors.onPrimaryContainer,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.dangerSurface,
    borderRadius: m3Shape.full,
    paddingVertical: 14,
  },
  logoutText: {
    ...m3Typography.labelLarge,
    color: colors.danger,
  },
  appVersion: {
    ...m3Typography.bodySmall,
    fontSize: 11,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 2,
  },
});
