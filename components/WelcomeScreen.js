import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { VideoView } from 'expo-video';
import Logo from './Logo';

export default function WelcomeScreen({ player, navigateTo }) {
  return (
    <View style={styles.backgroundImage}>
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        showsPlaybackControls={false}
        contentFit="cover"
        nativeResizeMode="cover"
      />
      {/* Top dark overlay and bottom vignette overlay */}
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.65)', 'rgba(0, 0, 0, 0.92)']}
        style={styles.gradientOverlay}
      >
        <SafeAreaView style={styles.welcomeSafeContainer}>
          
          {/* Logo and Brand */}
          <View style={styles.welcomeLogoContainer}>
            <Logo width={220} />
          </View>

          {/* Content area */}
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>
              <Text style={styles.orangeText}>Helping India Move</Text>{'\n'}
              <Text style={styles.whiteText}>From Watching</Text> <Text style={styles.greenText}>To Playing</Text>
            </Text>
            
            <Text style={styles.welcomeSubtitle}>
              Partnering with schools to provide structured sports education and build the next generation of active athletes.
            </Text>
          </View>

          {/* Footer and Button */}
          <View style={styles.welcomeFooterContainer}>
            <TouchableOpacity
              style={styles.limeButton}
              activeOpacity={0.85}
              onPress={() => navigateTo('LOGIN')}
            >
              <Text style={styles.limeButtonText}>Get Started</Text>
            </TouchableOpacity>

            <Text style={styles.termsText}>
              By tapping "Get Started", you agree to our{' '}
              <Text style={styles.limeLink}>Terms of Service</Text> and{' '}
              <Text style={styles.limeLink}>Privacy Policy</Text>. Let's play fair and have fun.
            </Text>
          </View>

        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  welcomeSafeContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingTop: Platform.OS === 'ios' ? 20 : (StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 40),
    paddingBottom: Platform.OS === 'ios' ? 20 : 30,
  },
  welcomeLogoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  welcomeTextContainer: {
    marginBottom: 110,
  },
  welcomeTitle: {
    width: '100%',
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: '900',
    lineHeight: 44,
    letterSpacing: -0.2,
    marginBottom: 12,
    textAlign: 'center',
  },
  orangeText: {
    color: '#FF9933', // Saffron
  },
  whiteText: {
    color: '#FFFFFF',
  },
  greenText: {
    color: '#138808', // Green
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#D1D5DB',
    lineHeight: 22,
    fontWeight: '500',
    textAlign: 'center',
  },
  welcomeFooterContainer: {
    width: '100%',
    marginBottom: 10,
  },
  limeButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#D8232A', // Marcos Quay Red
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
  termsText: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 10,
  },
  limeLink: {
    color: '#D8232A',
    fontWeight: '700',
  },
});
