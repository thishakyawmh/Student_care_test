import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { StatusCard } from '../components/StatusCard';

interface WelcomeScreenProps {
  onNavigateToOverview: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigateToOverview }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.heroSection}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>MVP Development Mode</Text>
        </View>
        <Text style={styles.title}>Student Care</Text>
        <Text style={styles.subtitle}>
          Mobile companion for caregivers and educators. Attendance, health updates, and emergency communication.
        </Text>
      </View>

      <View style={styles.cardSection}>
        <Text style={styles.sectionHeader}>Today's Snapshot</Text>
        <StatusCard
          title="Student Check-in"
          value="Present"
          subtitle="Arrived at Oakridge Academy 8:15 AM"
          badge="Verified"
        />
        <StatusCard
          title="Caregiver Alerts"
          value="0 Pending"
          subtitle="All notifications acknowledged"
          badge="Up to date"
        />
      </View>

      <View style={styles.actionSection}>
        <TouchableOpacity style={styles.primaryButton} onPress={onNavigateToOverview} activeOpacity={0.8}>
          <Text style={styles.buttonText}>View Care Details &rarr;</Text>
        </TouchableOpacity>
        <Text style={styles.footnote}>
          Independent experimental mobile build &bull; Expo SDK 52
        </Text>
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
  heroSection: {
    paddingTop: 32,
    paddingBottom: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  cardSection: {
    marginVertical: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  actionSection: {
    marginTop: 16,
    paddingBottom: 40,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  footnote: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 16,
  },
});

