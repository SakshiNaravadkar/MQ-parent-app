import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const IMAGES = {
  signup: require('../assets/student_soccer.png'),
};

export default function OtpVerifyScreen({ mobileNumber, onBack, onSubmit }) {
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(30);
  const otpInputs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // OTP Countdown timer
  useEffect(() => {
    let timer;
    if (otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpTimer]);

  const handleOtpChange = (text, index) => {
    const newOtp = [...otpCode];
    newOtp[index] = text;
    setOtpCode(newOtp);

    if (text.length > 0 && index < 3) {
      otpInputs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && otpCode[index] === '' && index > 0) {
      otpInputs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otpCode.join('');
    onSubmit(enteredOtp);
  };

  return (
    <View style={styles.screenContainer}>
      {/* Background top image */}
      <ImageBackground
        source={IMAGES.signup}
        style={styles.topImageBg}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.2)']}
          style={styles.topImageGradient}
        >
          {/* Floating Back Button */}
          <SafeAreaView style={styles.backButtonSafeArea}>
            <TouchableOpacity
              style={styles.backButtonCircle}
              activeOpacity={0.7}
              onPress={onBack}
            >
              <Feather name="chevron-left" size={24} color="#000000" />
            </TouchableOpacity>
          </SafeAreaView>
        </LinearGradient>
      </ImageBackground>

      {/* Bottom Rounded Form Container */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.sheetContainer}
      >
        {/* Tricolor decorative strip */}
        <View style={styles.tricolorStrip}>
          <View style={[styles.stripSegment, { backgroundColor: '#FF9933' }]} />
          <View style={[styles.stripSegment, { backgroundColor: '#E5E7EB' }]} />
          <View style={[styles.stripSegment, { backgroundColor: '#138808' }]} />
        </View>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Form Header */}
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>OTP Verification</Text>
            <Text style={styles.formSubtitle}>
              Enter the 4-digit code sent to <Text style={{ fontWeight: '800', color: '#0F3D87' }}>+91 {mobileNumber}</Text>
            </Text>
          </View>

          {/* OTP digit inputs */}
          <View style={styles.otpInputContainer}>
            {otpCode.map((digit, index) => (
              <TextInput
                key={index}
                ref={otpInputs[index]}
                style={[
                  styles.otpBox,
                  digit.length > 0 ? styles.otpBoxFilled : null,
                ]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
                onKeyPress={(e) => handleOtpKeyPress(e, index)}
                textAlign="center"
                selectTextOnFocus
              />
            ))}
          </View>

          {/* Resend OTP Block */}
          <View style={styles.resendContainer}>
            {otpTimer > 0 ? (
              <Text style={styles.resendText}>
                Resend code in <Text style={styles.timerHighlight}>{otpTimer}s</Text>
              </Text>
            ) : (
              <TouchableOpacity onPress={() => { setOtpTimer(30); }}>
                <Text style={styles.resendLink}>Resend OTP</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Verify & Start Playing Button */}
          <TouchableOpacity
            style={[styles.limeButton, { marginTop: 24 }]}
            activeOpacity={0.85}
            onPress={handleVerify}
          >
            <Text style={styles.limeButtonText}>Verify & Start Playing</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topImageBg: {
    height: SCREEN_HEIGHT * 0.28,
    width: '100%',
  },
  topImageGradient: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  backButtonSafeArea: {
    paddingTop: Platform.OS === 'ios' ? 10 : (StatusBar.currentHeight ? StatusBar.currentHeight + 12 : 36),
    paddingLeft: 20,
  },
  backButtonCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    marginTop: -32,
    overflow: 'hidden',
  },
  tricolorStrip: {
    height: 6,
    flexDirection: 'row',
    width: '100%',
  },
  stripSegment: {
    flex: 1,
    height: '100%',
  },
  scrollContainer: {
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 40,
  },
  formHeader: {
    marginBottom: 26,
  },
  formTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    fontWeight: '500',
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  otpBox: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    fontSize: 22,
    fontWeight: '800',
    color: '#1E293B',
  },
  otpBoxFilled: {
    borderColor: '#D8232A',
    backgroundColor: '#FFF5F5',
  },
  resendContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  resendText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  timerHighlight: {
    color: '#D8232A',
    fontWeight: '800',
  },
  resendLink: {
    fontSize: 13,
    color: '#D8232A',
    fontWeight: '800',
  },
  limeButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#D8232A',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D8232A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  limeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
