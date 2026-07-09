import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Circle, Text as SvgText } from 'react-native-svg';

export default function UpperBodyStrengthDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        {/* Ring 1 background: Push Ups (Outer) */}
        <Circle cx="160" cy="75" r="50" stroke={isDarkMode ? '#3b0f0b' : '#ffebd6'} strokeWidth="8" fill="none" />
        {/* Ring 1 active: 84% (Orange-Red) */}
        <Circle 
          cx="160" cy="75" r="50" 
          stroke="#FF4B2B" strokeWidth="8" 
          strokeDasharray="314.15" strokeDashoffset="50.2"
          strokeLinecap="round"
          fill="none" 
          transform="rotate(-90 160 75)"
        />
        {/* Endpoint cap for Ring 1 */}
        <Circle cx="117.8" cy="101.8" r="6" fill="#FF4B2B" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Ring 2 background: Grip Strength (Middle) */}
        <Circle cx="160" cy="75" r="36" stroke={isDarkMode ? '#230b3b' : '#f5e6fa'} strokeWidth="8" fill="none" />
        {/* Ring 2 active: 70% (Purple) */}
        <Circle 
          cx="160" cy="75" r="36" 
          stroke="#8E2DE2" strokeWidth="8" 
          strokeDasharray="226.19" strokeDashoffset="67.8"
          strokeLinecap="round"
          fill="none" 
          transform="rotate(-90 160 75)"
        />
        {/* Endpoint cap for Ring 2 */}
        <Circle cx="125.8" cy="86.1" r="6" fill="#8E2DE2" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Ring 3 background: Pull Up Max (Inner) */}
        <Circle cx="160" cy="75" r="22" stroke={isDarkMode ? '#052b36' : '#e0f7fa'} strokeWidth="8" fill="none" />
        {/* Ring 3 active: 65% (Cyan) */}
        <Circle 
          cx="160" cy="75" r="22" 
          stroke="#00B4DB" strokeWidth="8" 
          strokeDasharray="138.23" strokeDashoffset="48.3"
          strokeLinecap="round"
          fill="none" 
          transform="rotate(-90 160 75)"
        />
        {/* Endpoint cap for Ring 3 */}
        <Circle cx="142.2" cy="87.9" r="6" fill="#00B4DB" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Center Container & Text */}
        <Circle cx="160" cy="75" r="14" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} />
        <SvgText x="160" y="79" fontSize="10" fontWeight="950" textAnchor="middle" fill={isDarkMode ? '#FFFFFF' : '#111827'}>84%</SvgText>
      </Svg>
      
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FF4B2B' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Push Ups: 84%</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#8E2DE2' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Grip: 70%</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#00B4DB' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Pull Ups: 65%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  diagramContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  diagramLabelsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 8,
    width: '100%',
  },
  diagramLabelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 4,
  },
  diagramIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  diagramLabelText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
