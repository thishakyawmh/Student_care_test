import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Elevation, m3Typography, m3FontFamily } from '../theme/tokens';
import { mockParentUser, LinkedChild } from '../mock/parent-mock-data';

interface ProfileScreenProps {
  childrenList: LinkedChild[];
  activeChildId: string;
  onSelectChild: (id: string) => void;
  onBack: () => void;
  onLogout: () => void;
  onLinkStudentSuccess: (newChild: LinkedChild) => void;
  initialOpenLinkModal?: boolean;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  childrenList,
  activeChildId,
  onSelectChild,
  onBack,
  onLogout,
  onLinkStudentSuccess,
  initialOpenLinkModal = false,
}) => {
  const [showLinkModal, setShowLinkModal] = useState(initialOpenLinkModal);
  const [schoolId, setSchoolId] = useState('');
  const [admissionNo, setAdmissionNo] = useState('');
  const [parentNic, setParentNic] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<'English' | 'Sinhala' | 'Tamil'>('English');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openLinkModal = () => {
    setLinkError(null);
    setShowLinkModal(true);
  };

  const closeLinkModal = () => {
    setShowLinkModal(false);
    setLinkError(null);
  };

  const handleLinkStudent = () => {
    if (!schoolId.trim()) {
      setLinkError('Please enter the School ID.');
      return;
    }
    if (!admissionNo.trim()) {
      setLinkError('Please enter the student Admission Number.');
      return;
    }
    if (!parentNic.trim()) {
      setLinkError('Please enter the Linked Parent NIC Number.');
      return;
    }

    const newChild: LinkedChild = {
      id: `child-${Date.now()}`,
      name: 'Kusal Mendis Gunaratne',
      admissionNo: admissionNo.trim().toUpperCase(),
      schoolName: `School (${schoolId.trim().toUpperCase()})`,
      grade: 'Grade 4',
      section: 'Grade 4B',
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
    setShowLinkModal(false);
    setSchoolId('');
    setAdmissionNo('');
    setParentNic('');
    setLinkError(null);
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
          {mockParentUser.emailVerified && mockParentUser.email ? (
            <View
              style={styles.verifiedCornerBadge}
              accessibilityLabel="Email verified account"
            >
              <MaterialIcons name="verified" size={18} color={colors.success} />
            </View>
          ) : null}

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
        </View>

        {/* Linked Students Grouped Card */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Linked Students ({childrenList.length})
            </Text>
            <TouchableOpacity
              style={styles.linkToggleBtn}
              onPress={openLinkModal}
              activeOpacity={0.75}
            >
              <MaterialIcons
                name="person-add-alt-1"
                size={15}
                color={colors.onPrimaryContainer}
              />
              <Text style={styles.linkText}>Link Child</Text>
            </TouchableOpacity>
          </View>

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

      {/* Link Child Popup Dialog */}
      <Modal
        visible={showLinkModal}
        transparent
        animationType="fade"
        onRequestClose={closeLinkModal}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Pressable style={styles.modalBackdropPress} onPress={closeLinkModal}>
            <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
              <View style={styles.modalHeader}>
                <View style={styles.modalHeaderText}>
                  <Text style={styles.modalTitle}>Link Child</Text>
                  <Text style={styles.formDesc}>
                    Enter your school and verification details to link a student.
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.modalCloseBtn}
                  onPress={closeLinkModal}
                  accessibilityRole="button"
                  accessibilityLabel="Close link child dialog"
                >
                  <MaterialIcons name="close" size={20} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
              </View>

              {linkError ? (
                <View style={styles.errorBanner}>
                  <MaterialIcons name="error-outline" size={16} color={colors.danger} />
                  <Text style={styles.errorBannerText}>{linkError}</Text>
                </View>
              ) : null}

              <View style={styles.modalFields}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.inputLabel}>School ID *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., SCH-COL-001"
                    placeholderTextColor={colors.textMuted}
                    value={schoolId}
                    onChangeText={(text) => {
                      setSchoolId(text);
                      if (linkError) setLinkError(null);
                    }}
                    autoCapitalize="characters"
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.inputLabel}>Admission Number *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., AC-2021-4871"
                    placeholderTextColor={colors.textMuted}
                    value={admissionNo}
                    onChangeText={(text) => {
                      setAdmissionNo(text);
                      if (linkError) setLinkError(null);
                    }}
                    autoCapitalize="characters"
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.inputLabel}>Linked Parent NIC Number *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., 198212401822"
                    placeholderTextColor={colors.textMuted}
                    value={parentNic}
                    onChangeText={(text) => {
                      setParentNic(text);
                      if (linkError) setLinkError(null);
                    }}
                    autoCapitalize="characters"
                  />
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelModalBtn}
                  onPress={closeLinkModal}
                  activeOpacity={0.75}
                >
                  <Text style={styles.cancelModalBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleLinkStudent}
                  activeOpacity={0.85}
                >
                  <Text style={styles.submitBtnText}>Verify & Link</Text>
                </TouchableOpacity>
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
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
    paddingRight: 32,
  },
  verifiedCornerBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.successSurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...m3Typography.titleMedium,
    color: colors.onSurface,
  },
  metaLine: {
    ...m3Typography.bodySmall,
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(31, 31, 31, 0.45)',
  },
  modalBackdropPress: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 20,
    gap: 14,
    ...m3Elevation.level2,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  modalHeaderText: {
    flex: 1,
  },
  modalTitle: {
    ...m3Typography.titleLarge,
    fontSize: 19,
    color: colors.onSurface,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceContainerLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.dangerSurface,
    borderRadius: m3Shape.medium,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  errorBannerText: {
    ...m3Typography.bodySmall,
    color: colors.danger,
    flex: 1,
  },
  modalFields: {
    gap: 12,
  },
  fieldGroup: {
    gap: 5,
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
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: m3Shape.medium,
    paddingHorizontal: 12,
    paddingVertical: 10,
    ...m3Typography.bodyMedium,
    color: colors.onSurface,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  cancelModalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: m3Shape.full,
    backgroundColor: colors.surfaceContainerLow,
  },
  cancelModalBtnText: {
    ...m3Typography.labelLarge,
    color: colors.onSurfaceVariant,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: m3Shape.full,
    alignItems: 'center',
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
