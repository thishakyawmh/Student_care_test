import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { m3Shape, m3Typography, m3FontFamily } from '../theme/tokens';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [phone, setPhone] = useState('+94 77 345 6789');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [otp, setOtp] = useState('123456');
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<'PHONE' | 'OTP' | null>(null);

  const handleSendOtp = () => {
    if (!phone.trim()) {
      setError('Please enter your registered mobile phone number.');
      return;
    }
    setError('');
    setStep('OTP');
  };

  const handleVerifyOtp = () => {
    if (otp.trim().length < 4) {
      setError('Please enter a valid 6-digit OTP verification code.');
      return;
    }
    setError('');
    onLoginSuccess();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          {/* Google Safety-inspired Shield Emblem */}
          <View style={styles.logoRing}>
            <View style={styles.logoBadge}>
              <MaterialIcons name="shield" size={28} color={colors.primary} />
            </View>
          </View>

          <Text style={styles.eyebrow}>STUDENT CARE</Text>
          <Text style={styles.title}>Sign in to Parent Portal</Text>
          <Text style={styles.subtitle}>
            Real-time gate attendance alerts, term results, and official school circulars.
          </Text>

          {error ? (
            <View style={styles.errorBanner}>
              <MaterialIcons name="error-outline" size={16} color={colors.danger} />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {step === 'PHONE' ? (
            <View style={styles.form}>
              <Text style={styles.label}>Mobile Phone Number</Text>
              <View
                style={[
                  styles.inputWrap,
                  focusedField === 'PHONE' && styles.inputWrapFocused,
                ]}
              >
                <MaterialIcons
                  name="phone-android"
                  size={18}
                  color={focusedField === 'PHONE' ? colors.primary : colors.onSurfaceVariant}
                />
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setFocusedField('PHONE')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="+94 7X XXX XXXX"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="phone-pad"
                />
              </View>
              <Text style={styles.helperText}>
                Use the number registered with your child&apos;s school office.
              </Text>

              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={handleSendOtp}
                activeOpacity={0.85}
              >
                <Text style={styles.btnText}>Send Verification Code</Text>
                <MaterialIcons name="arrow-forward" size={18} color={colors.onPrimary} />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.otpInfoCard}>
                <View style={styles.otpInfoLeft}>
                  <MaterialIcons name="sms" size={16} color={colors.primary} />
                  <Text style={styles.otpNoticeText} numberOfLines={1}>
                    Code sent to <Text style={styles.otpPhoneBold}>{phone}</Text>
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setStep('PHONE')}>
                  <Text style={styles.changePhoneText}>Change</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>6-Digit SMS Code</Text>
              <View
                style={[
                  styles.inputWrap,
                  focusedField === 'OTP' && styles.inputWrapFocused,
                ]}
              >
                <TextInput
                  style={[styles.input, styles.otpInput]}
                  value={otp}
                  onChangeText={setOtp}
                  onFocus={() => setFocusedField('OTP')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="123456"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="number-pad"
                  maxLength={6}
                />
              </View>
              <Text style={styles.helperText}>
                Demo code: <Text style={styles.helperBold}>123456</Text>
              </Text>

              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={handleVerifyOtp}
                activeOpacity={0.85}
              >
                <MaterialIcons name="verified-user" size={18} color={colors.onPrimary} />
                <Text style={styles.btnText}>Verify & Continue</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.footer}>
            <MaterialIcons name="verified" size={14} color={colors.success} />
            <Text style={styles.footerText}>Ministry of Education • Sri Lanka</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: m3Shape.extraLarge,
    padding: 26,
    alignItems: 'center',
  },
  logoRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  logoBadge: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: {
    ...m3Typography.labelSmall,
    color: colors.primary,
    letterSpacing: 1.1,
    marginBottom: 6,
  },
  title: {
    ...m3Typography.headlineSmall,
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    ...m3Typography.bodyMedium,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 22,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.dangerSurface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: m3Shape.medium,
    width: '100%',
    marginBottom: 16,
  },
  errorText: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.danger,
    flex: 1,
  },
  form: {
    width: '100%',
  },
  label: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 52,
    backgroundColor: colors.surfaceContainerLow,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: m3Shape.medium,
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  inputWrapFocused: {
    borderColor: colors.primary,
    borderWidth: 1.5,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    ...m3Typography.bodyLarge,
    color: colors.onSurface,
    paddingVertical: 0,
  },
  otpInput: {
    fontFamily: m3FontFamily.bold,
    textAlign: 'center',
    fontSize: 22,
    letterSpacing: 8,
    fontVariant: ['tabular-nums'],
  },
  helperText: {
    ...m3Typography.bodySmall,
    color: colors.onSurfaceVariant,
    marginBottom: 18,
  },
  helperBold: {
    fontFamily: m3FontFamily.bold,
    color: colors.onSurface,
  },
  otpInfoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.secondaryContainer,
    borderRadius: m3Shape.medium,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  otpInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  otpNoticeText: {
    ...m3Typography.bodySmall,
    color: colors.onSurface,
    flex: 1,
  },
  otpPhoneBold: {
    fontFamily: m3FontFamily.bold,
  },
  changePhoneText: {
    ...m3Typography.labelLarge,
    fontSize: 12,
    color: colors.primary,
    marginLeft: 8,
  },
  btnPrimary: {
    width: '100%',
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: m3Shape.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnText: {
    ...m3Typography.labelLarge,
    fontSize: 14,
    color: colors.onPrimary,
  },
  footer: {
    marginTop: 22,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: 14,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  footerText: {
    ...m3Typography.bodySmall,
    fontFamily: m3FontFamily.medium,
    color: colors.onSurfaceVariant,
  },
});
