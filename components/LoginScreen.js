import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const LOGIN_CAROUSEL = [
  require('../assets/student_soccer.png'),
  require('../assets/student_tennis.jpg'),
  require('../assets/student_parachute.png'),
];

// Custom Google SVG Icon
const GoogleIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <Path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <Path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <Path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </Svg>
);

// Custom Facebook SVG Icon
const FacebookIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
      fill="#1877F2"
    />
  </Svg>
);

// Custom Apple SVG Icon
const AppleIcon = ({ color }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2 0.67-2.92 1.51-.64.73-1.2 1.87-1.05 2.98 1.11.09 2.24-.59 2.98-1.43z"
      fill={color || "#000000"}
    />
  </Svg>
);

export default function LoginScreen({
  loginMqId,
  setLoginMqId,
  loginPassword,
  setLoginPassword,
  showLoginPassword,
  setShowLoginPassword,
  loginSlide,
  loginFadeAnim,
  navigateTo,
  handleLoginSubmit,
}) {
  return (
    <View style={styles.screenContainer}>
      {/* Background top image slideshow */}
      <Animated.View style={{ height: SCREEN_HEIGHT * 0.28, opacity: loginFadeAnim }}>
        <ImageBackground
          source={LOGIN_CAROUSEL[loginSlide]}
          style={StyleSheet.absoluteFill}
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
                onPress={() => navigateTo('WELCOME')}
              >
                <Feather name="chevron-left" size={24} color="#000000" />
              </TouchableOpacity>
            </SafeAreaView>
          </LinearGradient>
        </ImageBackground>
      </Animated.View>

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
            <Text style={styles.formTitle}>Welcome Back!</Text>
            <Text style={styles.formSubtitle}>Log in to access school sports portals, stats, and coaching schedules.</Text>
          </View>

          {/* Form Inputs */}
          <View style={styles.inputsGroup}>

            {/* MQ-ID */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>MQ-ID</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter MQ-ID"
                placeholderTextColor="#9CA3AF"
                value={loginMqId}
                onChangeText={setLoginMqId}
                autoCapitalize="characters"
                autoCorrect={false}
              />
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordInputWrapper}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#9CA3AF"
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                  secureTextEntry={!showLoginPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  style={styles.eyeIconWrapper}
                  onPress={() => setShowLoginPassword(!showLoginPassword)}
                >
                  <Feather
                    name={showLoginPassword ? 'eye-off' : 'eye'}
                    size={20}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password Link */}
            <TouchableOpacity style={styles.forgotPasswordAlign} activeOpacity={0.7}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

          </View>

          {/* Form Action Button */}
          <TouchableOpacity
            style={styles.limeButton}
            activeOpacity={0.85}
            onPress={handleLoginSubmit}
          >
            <Text style={styles.limeButtonText}>Log In</Text>
          </TouchableOpacity>

          {/* Social Login Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons Row */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <FacebookIcon />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <GoogleIcon />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <AppleIcon />
            </TouchableOpacity>
          </View>

          {/* Footer Switch Link */}
          <View style={styles.switchFlowFooter}>
            <Text style={styles.switchFlowText}>New to the club? </Text>
            <TouchableOpacity onPress={() => navigateTo('SIGNUP')}>
              <Text style={styles.switchFlowLink}>Join now</Text>
            </TouchableOpacity>
          </View>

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
  inputsGroup: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  roundedInput: {
    width: '100%',
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 20,
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  passwordInputWrapper: {
    width: '100%',
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 20,
    paddingRight: 10,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  eyeIconWrapper: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  forgotPasswordAlign: {
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  forgotPasswordText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '700',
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
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
    marginHorizontal: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  switchFlowFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  switchFlowText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  switchFlowLink: {
    fontSize: 14,
    color: '#D8232A',
    fontWeight: '800',
  },
});
