import React from 'react';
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

export default function SignupScreen({
  schoolName,
  setSchoolName,
  firstName,
  setFirstName,
  middleName,
  setMiddleName,
  lastName,
  setLastName,
  dob,
  setDob,
  mobileNumber,
  setMobileNumber,
  navigateTo,
  handleSignupVerify,
  handleDobChange,
}) {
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
              onPress={() => navigateTo('WELCOME')}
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
            <Text style={styles.formTitle}>Join Us</Text>
            <Text style={styles.formSubtitle}>Create an account to start playing and tracking your sports progress.</Text>
          </View>

          {/* Profile Form Inputs */}
          <View style={styles.inputsGroup}>

            {/* School Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>School Name</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter School Name"
                placeholderTextColor="#9CA3AF"
                value={schoolName}
                onChangeText={setSchoolName}
              />
            </View>

            {/* Student First Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Student First Name</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter First Name"
                placeholderTextColor="#9CA3AF"
                value={firstName}
                onChangeText={setFirstName}
              />
            </View>

            {/* Student Middle Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Student Middle Name (Optional)</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter Middle Name"
                placeholderTextColor="#9CA3AF"
                value={middleName}
                onChangeText={setMiddleName}
              />
            </View>

            {/* Student Last Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Student Last Name</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter Last Name"
                placeholderTextColor="#9CA3AF"
                value={lastName}
                onChangeText={setLastName}
              />
            </View>

            {/* Date of Birth */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Date of Birth</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                value={dob}
                onChangeText={handleDobChange}
              />
            </View>

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput
                style={styles.roundedInput}
                placeholder="Enter 10-digit Phone Number"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                value={mobileNumber}
                onChangeText={(text) => setMobileNumber(text.replace(/[^0-9]/g, ''))}
              />
            </View>

          </View>

          {/* Form Action Verify Button */}
          <TouchableOpacity
            style={styles.limeButton}
            activeOpacity={0.85}
            onPress={handleSignupVerify}
          >
            <Text style={styles.limeButtonText}>Verify Phone Number</Text>
          </TouchableOpacity>

          {/* Footer Switch Link */}
          <View style={styles.switchFlowFooter}>
            <Text style={styles.switchFlowText}>Already a member? </Text>
            <TouchableOpacity onPress={() => navigateTo('LOGIN')}>
              <Text style={styles.switchFlowLink}>Log in</Text>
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
