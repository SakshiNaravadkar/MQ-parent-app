import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

export default function Logo({ width = 240, showTagline = true }) {
  // Marcos Quay full logo has an aspect ratio of approximately 1.78 (675x379)
  const fullImageHeight = width / 1.78;
  
  // Crop only the top 67% of the image to hide the built-in tagline
  const croppedContainerHeight = fullImageHeight * 0.67;

  return (
    <View style={styles.container}>
      {/* Cropped Logo Image Container */}
      <View style={[styles.imageContainer, { width, height: croppedContainerHeight }]}>
        <Image
          source={require('../assets/logo.png')}
          style={{ width, height: fullImageHeight, marginTop: 0 }}
          resizeMode="contain"
        />
      </View>

      {/* Spacing after logo, then tagline */}
      {showTagline && (
        <View style={styles.taglineSection}>
          {/* Saffron, White, Green strip */}
          <View style={styles.gradientStrip}>
            <View style={[styles.stripSegment, { backgroundColor: '#FF9933' }]} />
            <View style={[styles.stripSegment, { backgroundColor: '#FFFFFF' }]} />
            <View style={[styles.stripSegment, { backgroundColor: '#138808' }]} />
          </View>
          <View style={styles.taglineTextContainer}>
            <Text style={styles.taglineLine1}>AB SIRF DEKHEGA NAHI,</Text>
            <Text style={styles.taglineLine2}>KHELEGA INDIA.</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  imageContainer: {
    overflow: 'hidden', // Crops the bottom tagline out of the image
    justifyContent: 'flex-start',
  },
  taglineSection: {
    marginTop: 20, // Adds space between logo and tagline
    width: 280,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gradientStrip: {
    height: 4,
    flexDirection: 'row',
    width: '100%',
  },
  stripSegment: {
    flex: 1,
    height: '100%',
  },
  taglineTextContainer: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  taglineLine1: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F3D87', // Brand Blue
    letterSpacing: 0.5,
  },
  taglineLine2: {
    fontSize: 14,
    fontWeight: '900',
    color: '#D8232A', // Primary Red
    letterSpacing: 0.8,
    marginTop: 2,
  },
});
