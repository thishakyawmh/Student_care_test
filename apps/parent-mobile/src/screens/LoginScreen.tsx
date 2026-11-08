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
import { colors } from '../theme/colors';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [phone, setPhone] = useState('+94 77 345 6789');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [otp, setOtp] = useState('123456');
  const [error, setError] = useState('');

  const handleSendOtp = () => {
    if (!phone.trim()) {
      setError('Please enter your mobile phone number.');
      return;
    }
    setError('');
    setStep('OTP');
  };

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      setError('Please enter a valid 6-digit OTP code.');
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
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          {/* Logo Badge */}
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>SC</Text>
          </View>

          <Text style={styles.title}>Student Care Parent Portal</Text>
          <Text style={styles.subtitle}>
            Monitor your child’s morning roll call attendance, term marks, and emergency school alerts.
          </Text>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {step === 'PHONE' ? (
            <View style={styles.form}>
              <Text style={styles.label}>Mobile Phone Number (Sri Lanka)</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="+94 7X XXX XXXX"
                placeholderTextColor="#79747e"
                keyboardType="phone-pad"
              />
              <Text style={styles.helperText}>
                Use the phone number registered with your child’s school office.
              </Text>

              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={handleSendOtp}
                activeOpacity={0.8}
              >
                <Text style={styles.btnText}>Send Verification SMS →</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.otpNotice}>
                <Text style={styles.otpNoticeText}>
                  SMS sent to <Text style={{ fontWeight: 'bold' }}>{phone}</Text>.
                </Text>
                <TouchableOpacity onPress={() => setStep('PHONE')}>
                  <Text style={styles.changePhoneText}>Change</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Enter 6-Digit SMS Code</Text>
              <TextInput
                style={[styles.input, styles.otpInput]}
                value={otp}
                onChangeText={setOtp}
                placeholder="123456"
                keyboardType="number-pad"
                maxLength={6}
              />
              <Text style={styles.helperText}>
                Demo verification code: <Text style={{ fontWeight: 'bold' }}>123456</Text>
              </Text>

              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={handleVerifyOtp}
                activeOpacity={0.8}
              >
                <Text style={styles.btnText}>Verify & Access Portal</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Ministry of Education • Democratic Socialist Republic of Sri Lanka
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffbfe',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#cac4d0',
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'center',
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#6750a4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#6750a4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1d1b20',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12,
    color: '#49454f',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  errorText: {
    color: '#b3261e',
    backgroundColor: '#f9dedc',
    padding: 10,
    borderRadius: 10,
    fontSize: 12,
    width: '100%',
    textAlign: 'center',
    marginBottom: 14,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#49454f',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    height: 48,
    backgroundColor: '#f7f2fa',
    borderWidth: 1,
    borderColor: '#cac4d0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1d1b20',
    marginBottom: 6,
  },
  otpInput: {
    textAlign: 'center',
    fontSize: 20,
    letterSpacing: 8,
    fontWeight: 'bold',
  },
  helperText: {
    fontSize: 11,
    color: '#79747e',
    marginBottom: 18,
  },
  otpNotice: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  otpNoticeText: {
    fontSize: 12,
    color: '#49454f',
  },
  changePhoneText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6750a4',
  },
  btnPrimary: {
    width: '100%',
    height: 48,
    backgroundColor: '#6750a4',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#cac4d0',
    paddingTop: 16,
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#79747e',
    textAlign: 'center',
  },
});

