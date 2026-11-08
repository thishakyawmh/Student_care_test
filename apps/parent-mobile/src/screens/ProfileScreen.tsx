import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { colors } from '../theme/colors';
import { mockParentUser, LinkedChild } from '../mock/parent-mock-data';

interface ProfileScreenProps {
  childrenList: LinkedChild[];
  onLogout: () => void;
  onLinkStudentSuccess: (newChild: LinkedChild) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  childrenList,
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
      alert('Please enter student admission number.');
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

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Parent & Account Settings</Text>
        <Text style={styles.subtitle}>
          Manage your caregiver profile, linked students, and app preferences.
        </Text>
      </View>

      {toastMessage && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      )}

      {/* Parent Profile Card */}
      <View style={styles.card}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SS</Text>
          </View>
          <View>
            <Text style={styles.name}>{mockParentUser.name}</Text>
            <Text style={styles.nic}>NIC: {mockParentUser.nic}</Text>
            <Text style={styles.phone}>{mockParentUser.phone}</Text>
          </View>
        </View>

        <View style={styles.verifiedRow}>
          <Text style={styles.verifiedBadge}>✓ Verified Caregiver Account</Text>
          <Text style={styles.govTag}>MoE Sri Lanka</Text>
        </View>
      </View>

      {/* Linked Children Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Enrolled Children ({childrenList.length})</Text>
          <TouchableOpacity onPress={() => setShowLinkForm(!showLinkForm)}>
            <Text style={styles.linkText}>{showLinkForm ? 'Cancel' : '+ Link Child'}</Text>
          </TouchableOpacity>
        </View>

        {showLinkForm && (
          <View style={styles.linkForm}>
            <Text style={styles.formTitle}>Link New Student Record</Text>
            <Text style={styles.formDesc}>
              Enter the student admission number issued by the school.
            </Text>

            <Text style={styles.inputLabel}>Student Admission Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., AC-2021-4871"
              placeholderTextColor="#79747e"
              value={admissionNo}
              onChangeText={setAdmissionNo}
            />

            <Text style={styles.inputLabel}>Student Date of Birth (YYYY-MM-DD)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 2016-01-28"
              placeholderTextColor="#79747e"
              value={dob}
              onChangeText={setDob}
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleLinkStudent}>
              <Text style={styles.submitBtnText}>Verify & Link Student</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.childrenList}>
          {childrenList.map((c) => (
            <View key={c.id} style={styles.childItem}>
              <View>
                <Text style={styles.childItemName}>{c.name}</Text>
                <Text style={styles.childItemSchool}>{c.schoolName}</Text>
                <Text style={styles.childItemMeta}>{c.section} • Adm: {c.admissionNo}</Text>
              </View>
              <View style={styles.verifiedChip}>
                <Text style={styles.verifiedChipText}>Linked</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Language Selector */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Portal Language</Text>
        <Text style={styles.formDesc}>Select your preferred interface language:</Text>

        <View style={styles.langRow}>
          {[
            { key: 'English', label: 'English' },
            { key: 'Sinhala', label: 'සිංහල' },
            { key: 'Tamil', label: 'தமிழ்' },
          ].map((l) => (
            <TouchableOpacity
              key={l.key}
              style={[styles.langBtn, selectedLanguage === l.key && styles.langBtnActive]}
              onPress={() => setSelectedLanguage(l.key as any)}
            >
              <Text
                style={[styles.langBtnText, selectedLanguage === l.key && styles.langBtnTextActive]}
              >
                {l.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
        <Text style={styles.logoutText}>Log Out of Caregiver Portal</Text>
      </TouchableOpacity>

      <Text style={styles.appVersion}>
        Student Care Mobile App v0.1.0 • Build 2026.02
      </Text>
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
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d1b20',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#49454f',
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
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#6750a4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  nic: {
    fontSize: 11,
    color: '#79747e',
    fontFamily: 'monospace',
  },
  phone: {
    fontSize: 11,
    color: '#49454f',
  },
  verifiedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    paddingTop: 10,
  },
  verifiedBadge: {
    fontSize: 11,
    color: '#146c43',
    fontWeight: 'bold',
  },
  govTag: {
    fontSize: 10,
    color: '#79747e',
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  linkText: {
    fontSize: 12,
    color: '#6750a4',
    fontWeight: 'bold',
  },
  linkForm: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#6750a4',
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  formTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  formDesc: {
    fontSize: 11,
    color: '#79747e',
    marginBottom: 4,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#49454f',
  },
  input: {
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    color: '#1d1b20',
  },
  submitBtn: {
    backgroundColor: '#6750a4',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  childrenList: {
    gap: 8,
  },
  childItem: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  childItemName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d1b20',
  },
  childItemSchool: {
    fontSize: 11,
    color: '#6750a4',
    fontWeight: '600',
  },
  childItemMeta: {
    fontSize: 10,
    color: '#79747e',
  },
  verifiedChip: {
    backgroundColor: '#e7f5ea',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  verifiedChipText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#146c43',
  },
  langRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  langBtn: {
    flex: 1,
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  langBtnActive: {
    backgroundColor: '#6750a4',
    borderColor: '#6750a4',
  },
  langBtnText: {
    fontSize: 12,
    color: '#49454f',
  },
  langBtnTextActive: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: '#f9dedc',
    borderWidth: 1,
    borderColor: '#f2b8b5',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  logoutText: {
    color: '#b3261e',
    fontSize: 12,
    fontWeight: 'bold',
  },
  appVersion: {
    fontSize: 10,
    color: '#79747e',
    textAlign: 'center',
    marginTop: 8,
  },
});

