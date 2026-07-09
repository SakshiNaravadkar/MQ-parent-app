import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useVideoPlayer } from 'expo-video';

// Screens & Tabs
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import OtpVerifyScreen from './components/OtpVerifyScreen';
import DashboardTab from './components/DashboardTab';
import ChallengeTab from './components/ChallengeTab';
import ShoppingTab from './components/ShoppingTab';
import StatsTab from './components/StatsTab';
import HistoryTab from './components/HistoryTab';
import ProfileTab from './components/ProfileTab';
import ReelsTab from './components/ReelsTab';

// Animated Tab Button for premium micro-animations
function TabButton({ isActive, iconName, onPress, isDarkMode }) {
  const scaleAnim = useRef(new Animated.Value(isActive ? 1.15 : 1)).current;
  const opacityAnim = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: isActive ? 1.15 : 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: isActive ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isActive]);

  return (
    <TouchableOpacity
      style={styles.floatingTabButton}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }], alignItems: 'center', justifyContent: 'center' }}>
        {isActive ? (
          <Animated.View style={[styles.floatingActiveGlowCircle, { opacity: opacityAnim }]}>
            <Feather name={iconName} size={22} color="#FFCC00" />
          </Animated.View>
        ) : (
          <Feather name={iconName} size={20} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function App() {
  // Video Background Player Setup
  const videoSource = require('./assets/video.mp4');
  const player = useVideoPlayer(videoSource, (playerInstance) => {
    playerInstance.loop = true;
    playerInstance.muted = true;
    playerInstance.play();
  });

  // Navigation State: 'WELCOME' | 'LOGIN' | 'SIGNUP' | 'OTP_VERIFY' | 'HOME'
  const [screen, setScreen] = useState('WELCOME');

  // Home Screen Navigation Tabs: 'DASHBOARD' | 'SCHEDULE' | 'PROFILE' | 'STATS' | 'HISTORY'
  const [homeTab, setHomeTab] = useState('DASHBOARD');

  const MainContainerComponent = homeTab === 'REELS' ? View : SafeAreaView;

  // Dark / Light Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Selected Sport for tactical diagrams on Dashboard
  const [selectedSport, setSelectedSport] = useState('Speed');

  // Logged-in User Profile Details
  const [userProfile, setUserProfile] = useState({
    name: 'Player',
    school: 'Candor International School',
    mqId: 'MQ-98745',
    mobile: '9876543210',
  });

  // Input states (Login)
  const [loginMqId, setLoginMqId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Input states (Signup)
  const [schoolName, setSchoolName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  // Login Slideshow Carousel State & Animations
  const [loginSlide, setLoginSlide] = useState(0);
  const loginFadeAnim = useRef(new Animated.Value(1)).current;

  // Animation Refs for Smooth Transition
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Login background slides loop
  useEffect(() => {
    let interval;
    if (screen === 'LOGIN') {
      interval = setInterval(() => {
        Animated.timing(loginFadeAnim, {
          toValue: 0.15,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          setLoginSlide((prev) => (prev + 1) % 3);
          Animated.timing(loginFadeAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }).start();
        });
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [screen]);

  // Function to navigate with smooth fade transition
  const navigateTo = (targetScreen) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      setScreen(targetScreen);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleLoginSubmit = () => {
    setUserProfile({
      name: loginMqId.trim() ? loginMqId.trim() : 'Player',
      school: 'Candor International School',
      mqId: loginMqId.trim() ? loginMqId.toUpperCase() : 'MQ-98745',
      mobile: '9876543210',
    });
    navigateTo('HOME');
  };

  const handleDobChange = (text) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    let formatted = cleaned;
    
    if (cleaned.length > 2) {
      formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    }
    if (cleaned.length > 4) {
      formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4, 8)}`;
    }
    setDob(formatted);
  };

  const handleSignupVerify = () => {
    if (
      !schoolName.trim() ||
      !firstName.trim() ||
      !lastName.trim() ||
      dob.length !== 10 ||
      mobileNumber.length !== 10
    ) {
      Alert.alert('Error', 'Please fill in all required fields correctly');
      return;
    }
    navigateTo('OTP_VERIFY');
  };

  const handleVerifyOtpSubmit = (enteredOtp) => {
    if (enteredOtp.length !== 4) {
      Alert.alert('Error', 'Please enter a valid 4-digit OTP code');
      return;
    }
    
    setUserProfile({
      name: `${firstName} ${lastName}`,
      school: schoolName,
      mqId: 'MQ-' + Math.floor(10000 + Math.random() * 90000),
      mobile: mobileNumber,
    });

    Alert.alert(
      'Success',
      'Registration Successful! Welcome to Marcos Quay.',
      [{ text: 'Get Started', onPress: () => navigateTo('HOME') }]
    );
  };

  const handleLogout = () => {
    setLoginMqId('');
    setLoginPassword('');
    setSchoolName('');
    setFirstName('');
    setMiddleName('');
    setLastName('');
    setDob('');
    setMobileNumber('');
    setHomeTab('DASHBOARD');
    navigateTo('WELCOME');
  };

  const theme = {
    background: isDarkMode ? '#121316' : '#F8FAFC',
    cardBackground: isDarkMode ? '#1E1F24' : '#FFFFFF',
    borderColor: isDarkMode ? '#2D2F36' : '#E5E7EB',
    textPrimary: isDarkMode ? '#FFFFFF' : '#111827',
    textSecondary: isDarkMode ? '#9CA3AF' : '#6B7280',
    tabBarBackground: isDarkMode ? 'rgba(30, 31, 36, 0.82)' : 'rgba(255, 255, 255, 0.85)',
    tabBarBorder: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle={screen === 'WELCOME' ? 'light-content' : (isDarkMode ? 'light-content' : 'dark-content')} 
        translucent 
        backgroundColor="transparent" 
      />

      <Animated.View style={[styles.animatedView, { opacity: fadeAnim }]}>
        
        {screen === 'WELCOME' && (
          <WelcomeScreen player={player} navigateTo={navigateTo} />
        )}

        {screen === 'LOGIN' && (
          <LoginScreen
            loginMqId={loginMqId}
            setLoginMqId={setLoginMqId}
            loginPassword={loginPassword}
            setLoginPassword={setLoginPassword}
            showLoginPassword={showLoginPassword}
            setShowLoginPassword={setShowLoginPassword}
            loginSlide={loginSlide}
            loginFadeAnim={loginFadeAnim}
            navigateTo={navigateTo}
            handleLoginSubmit={handleLoginSubmit}
          />
        )}

        {screen === 'SIGNUP' && (
          <SignupScreen
            schoolName={schoolName}
            setSchoolName={setSchoolName}
            firstName={firstName}
            setFirstName={setFirstName}
            middleName={middleName}
            setMiddleName={setMiddleName}
            lastName={lastName}
            setLastName={setLastName}
            dob={dob}
            setDob={setDob}
            mobileNumber={mobileNumber}
            setMobileNumber={setMobileNumber}
            navigateTo={navigateTo}
            handleSignupVerify={handleSignupVerify}
            handleDobChange={handleDobChange}
          />
        )}

        {screen === 'OTP_VERIFY' && (
          <OtpVerifyScreen
            mobileNumber={mobileNumber}
            onBack={() => navigateTo('SIGNUP')}
            onSubmit={handleVerifyOtpSubmit}
          />
        )}

        {screen === 'HOME' && (
          <MainContainerComponent style={[styles.homeContainer, { backgroundColor: homeTab === 'REELS' ? '#000000' : theme.background }]}>
            
            {/* Top Dashboard Header */}
            {homeTab !== 'REELS' && (
              <View style={[styles.homeHeader, { backgroundColor: theme.background }]}>
                <View style={styles.homeHeaderLeft}>
                  <View style={styles.avatarWrapper}>
                    <Image
                      source={require('./assets/student_tennis.jpg')}
                      style={styles.headerAvatar}
                    />
                    <View style={styles.activeDot} />
                  </View>
                  <View style={styles.userInfoText}>
                    <Text style={[styles.welcomeUserText, { color: theme.textPrimary }]}>Hello, {userProfile.name || 'Player'}</Text>
                    <Text style={[styles.userSchoolText, { color: theme.textSecondary }]}>35 trainings done, 12 hrs online</Text>
                  </View>
                </View>
                <View style={styles.homeHeaderRight}>
                  {/* Theme Switcher Button */}
                  <TouchableOpacity
                    style={[styles.bellButton, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor, marginRight: 8 }]}
                    activeOpacity={0.7}
                    onPress={() => setIsDarkMode(!isDarkMode)}
                  >
                    <Feather name={isDarkMode ? 'sun' : 'moon'} size={18} color={isDarkMode ? '#FFCC00' : '#4B5563'} />
                  </TouchableOpacity>

                  {/* Bell Icon */}
                  <TouchableOpacity
                    style={[styles.bellButton, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
                    activeOpacity={0.7}
                  >
                    <Feather name="bell" size={18} color={isDarkMode ? '#FFFFFF' : '#111827'} />
                    <View style={styles.bellDot} />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Main scrollable body */}
            {homeTab === 'REELS' ? (
              <ReelsTab theme={theme} isDarkMode={isDarkMode} />
            ) : (
              <ScrollView
                style={[styles.homeScroll, { backgroundColor: theme.background }]}
                contentContainerStyle={styles.homeScrollContent}
                showsVerticalScrollIndicator={false}
              >
                
                {homeTab === 'DASHBOARD' && (
                  <DashboardTab
                    theme={theme}
                    isDarkMode={isDarkMode}
                    selectedSport={selectedSport}
                    setSelectedSport={setSelectedSport}
                    setHomeTab={setHomeTab}
                  />
                )}

                {homeTab === 'CHALLENGE' && (
                  <ChallengeTab theme={theme} isDarkMode={isDarkMode} />
                )}

                {homeTab === 'SHOPPING' && (
                  <ShoppingTab theme={theme} isDarkMode={isDarkMode} />
                )}

                {homeTab === 'STATS' && (
                  <StatsTab
                    theme={theme}
                    isDarkMode={isDarkMode}
                    selectedSport={selectedSport}
                    setSelectedSport={setSelectedSport}
                    setHomeTab={setHomeTab}
                  />
                )}

                {homeTab === 'HISTORY' && (
                  <HistoryTab
                    theme={theme}
                    selectedSport={selectedSport}
                    setHomeTab={setHomeTab}
                  />
                )}

                {homeTab === 'PROFILE' && (
                  <ProfileTab
                    theme={theme}
                    isDarkMode={isDarkMode}
                    userProfile={userProfile}
                    dob={dob}
                    handleLogout={handleLogout}
                  />
                )}

              </ScrollView>
            )}

            {/* Bottom Tab Bar Navigation (Floating Glassmorphism style matching mockup) */}
            <View style={[styles.floatingTabBarContainer, { backgroundColor: theme.tabBarBackground, borderColor: theme.tabBarBorder }]}>
              <View style={styles.floatingTabBarContent}>
                
                {/* Tab: Home / Dashboard */}
                <TabButton
                  isActive={homeTab === 'DASHBOARD'}
                  iconName="home"
                  onPress={() => setHomeTab('DASHBOARD')}
                  isDarkMode={isDarkMode}
                />

                {/* Tab: Reels */}
                <TabButton
                  isActive={homeTab === 'REELS'}
                  iconName="film"
                  onPress={() => setHomeTab('REELS')}
                  isDarkMode={isDarkMode}
                />

                {/* Tab: Challenge */}
                <TabButton
                  isActive={homeTab === 'CHALLENGE'}
                  iconName="award"
                  onPress={() => setHomeTab('CHALLENGE')}
                  isDarkMode={isDarkMode}
                />

                {/* Tab: Shopping */}
                <TabButton
                  isActive={homeTab === 'SHOPPING'}
                  iconName="shopping-bag"
                  onPress={() => setHomeTab('SHOPPING')}
                  isDarkMode={isDarkMode}
                />

                {/* Tab: Profile */}
                <TabButton
                  isActive={homeTab === 'PROFILE'}
                  iconName="user"
                  onPress={() => setHomeTab('PROFILE')}
                  isDarkMode={isDarkMode}
                />

              </View>
            </View>

          </MainContainerComponent>
        )}

      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  animatedView: {
    flex: 1,
  },
  homeContainer: {
    flex: 1,
    backgroundColor: '#121316',
  },
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ? StatusBar.currentHeight + 12 : 36) : 16,
    paddingBottom: 16,
    backgroundColor: '#121316',
  },
  homeHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    width: 46,
    height: 46,
  },
  headerAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1.5,
    borderColor: '#FFCC00',
  },
  activeDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#121316',
  },
  userInfoText: {
    marginLeft: 12,
  },
  welcomeUserText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  userSchoolText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
    marginTop: 2,
  },
  homeHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E1F24',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2D2F36',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFCC00',
  },
  homeScroll: {
    flex: 1,
  },
  homeScrollContent: {
    paddingBottom: 110,
  },
  floatingTabBarContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(30, 31, 36, 0.88)', // Frosted glass transparency
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)', // Thin glass edge sheen
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  floatingTabBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: 10,
  },
  floatingTabButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingActiveGlowCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 204, 0, 0.12)', // Glowing glass active tint
    borderColor: 'rgba(255, 204, 0, 0.45)', // Active gold border
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFCC00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  floatingTabActiveWrapper: {
    borderBottomWidth: 2,
    borderBottomColor: '#FFCC00',
    paddingBottom: 4,
    alignItems: 'center',
  },
});
