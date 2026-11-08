import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

interface CareOverviewScreenProps {
  onBack: () => void;
}

export const CareOverviewScreen: React.FC<CareOverviewScreenProps> = ({ onBack }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>&larr; Back to Welcome</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Care Details</Text>
      <Text style={styles.subtitle}>Oakridge Demonstration Academy</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Student Profile</Text>
        <View style={styles.infoBox}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Liam Chen (Grade 4B)</Text>
          <Text style={styles.label}>Homeroom Teacher:</Text>
          <Text style={styles.value}>Mr. John Keating</Text>
          <Text style={styles.label}>Emergency Contact:</Text>
          <Text style={styles.value}>Sarah Chen (+1 555-0144)</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Health Notes</Text>
        <View style={styles.infoBox}>
          <Text style={styles.notice}>Mild peanut allergy noted. Inhaler stored in Nurse Office.</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: colors.background,
    minHeight: '100%',
  },
  backButton: {
    paddingVertical: 8,
    marginBottom: 16,
  },
  backButtonText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  infoBox: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 6,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  notice: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },
});

