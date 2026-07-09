import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ProfileTab({ theme, isDarkMode, userProfile, dob, handleLogout }) {
  return (
    <View style={styles.darkTabContent}>
      
      {/* Card containing user information details */}
      <View style={[styles.darkProfileDetailsCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        <View style={styles.darkProfileMainAvatarWrapper}>
          <Image
            source={require('../assets/student_tennis.jpg')}
            style={styles.darkProfileAvatarImage}
          />
          <Text style={[styles.darkProfileMainName, { color: theme.textPrimary }]}>{userProfile.name}</Text>
          <Text style={[styles.darkProfileMainSubtitle, { color: theme.textSecondary }]}>Sports Academy Student</Text>
        </View>

        <View style={styles.darkProfileInfoList}>
          
          {/* School */}
          <View style={styles.darkProfileInfoItem}>
            <Feather name="book-open" size={18} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
            <View style={styles.darkProfileInfoTextWrapper}>
              <Text style={[styles.darkInfoLabel, { color: theme.textSecondary }]}>SCHOOL</Text>
              <Text style={[styles.darkInfoValue, { color: theme.textPrimary }]}>{userProfile.school}</Text>
            </View>
          </View>

          {/* MQ ID */}
          <View style={styles.darkProfileInfoItem}>
            <Feather name="credit-card" size={18} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
            <View style={styles.darkProfileInfoTextWrapper}>
              <Text style={[styles.darkInfoLabel, { color: theme.textSecondary }]}>MQ-ID NUMBER</Text>
              <Text style={[styles.darkInfoValue, { color: theme.textPrimary }]}>{userProfile.mqId}</Text>
            </View>
          </View>

          {/* Phone Number */}
          <View style={styles.darkProfileInfoItem}>
            <Feather name="phone" size={18} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
            <View style={styles.darkProfileInfoTextWrapper}>
              <Text style={[styles.darkInfoLabel, { color: theme.textSecondary }]}>PHONE NUMBER</Text>
              <Text style={[styles.darkInfoValue, { color: theme.textPrimary }]}>+91 {userProfile.mobile}</Text>
            </View>
          </View>

          {/* DOB */}
          <View style={styles.darkProfileInfoItem}>
            <Feather name="calendar" size={18} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
            <View style={styles.darkProfileInfoTextWrapper}>
              <Text style={[styles.darkInfoLabel, { color: theme.textSecondary }]}>DATE OF BIRTH</Text>
              <Text style={[styles.darkInfoValue, { color: theme.textPrimary }]}>{dob || '15/08/2012'}</Text>
            </View>
          </View>

        </View>
      </View>

      {/* Sign Out Button */}
      <TouchableOpacity
        style={styles.darkSignOutBtn}
        activeOpacity={0.85}
        onPress={handleLogout}
      >
        <Text style={styles.darkSignOutBtnText}>Log Out Profile</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  darkTabContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  darkProfileDetailsCard: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    marginBottom: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  darkProfileMainAvatarWrapper: {
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1.5,
    borderBottomColor: '#2D2F36',
    paddingBottom: 20,
  },
  darkProfileAvatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#FFCC00', // Yellow profile ring
  },
  darkProfileMainName: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 14,
  },
  darkProfileMainSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  darkProfileInfoList: {
    width: '100%',
  },
  darkProfileInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  darkProfileInfoTextWrapper: {
    marginLeft: 14,
  },
  darkInfoLabel: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
  darkInfoValue: {
    fontSize: 15,
    marginTop: 2,
  },
  darkSignOutBtn: {
    width: '100%',
    height: 56,
    backgroundColor: '#D8232A',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  darkSignOutBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
