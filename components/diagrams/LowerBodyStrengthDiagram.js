import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, Text as SvgText, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function LowerBodyStrengthDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Defs>
          <LinearGradient id="squatGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#22C55E" />
            <Stop offset="100%" stopColor="#10B981" />
          </LinearGradient>
          <LinearGradient id="jumpGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#FF7E40" />
            <Stop offset="100%" stopColor="#FF4B2B" />
          </LinearGradient>
        </Defs>

        {/* Horizontal grid lines */}
        <Line x1="40" y1="20" x2="300" y2="20" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="60" x2="300" y2="60" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="100" x2="300" y2="100" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="130" x2="300" y2="130" stroke={gridColor} strokeWidth="1" />

        {/* Milestone 1 (M1) */}
        <Rect x="55" y="70" width="14" height="60" rx="3" fill="url(#squatGrad)" />
        <Rect x="71" y="90" width="14" height="40" rx="3" fill="url(#jumpGrad)" />
        <SvgText x="62" y="66" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>60</SvgText>
        <SvgText x="78" y="86" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>40</SvgText>

        {/* Milestone 2 (M2) */}
        <Rect x="115" y="55" width="14" height="75" rx="3" fill="url(#squatGrad)" />
        <Rect x="131" y="80" width="14" height="50" rx="3" fill="url(#jumpGrad)" />
        <SvgText x="122" y="51" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>75</SvgText>
        <SvgText x="138" y="76" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>50</SvgText>

        {/* Milestone 3 (M3) */}
        <Rect x="175" y="40" width="14" height="90" rx="3" fill="url(#squatGrad)" />
        <Rect x="191" y="72" width="14" height="58" rx="3" fill="url(#jumpGrad)" />
        <SvgText x="182" y="36" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>90</SvgText>
        <SvgText x="198" y="68" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>58</SvgText>

        {/* Milestone 4 (M4) */}
        <Rect x="235" y="25" width="14" height="105" rx="3" fill="url(#squatGrad)" />
        <Rect x="251" y="65" width="14" height="65" rx="3" fill="url(#jumpGrad)" />
        <SvgText x="242" y="21" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>105</SvgText>
        <SvgText x="258" y="61" fontSize="7" fontWeight="800" textAnchor="middle" fill={labelColor}>65</SvgText>

        {/* Axis labels */}
        <SvgText x="15" y="23" fontSize="8" fontWeight="800" fill={labelColor}>100</SvgText>
        <SvgText x="15" y="63" fontSize="8" fontWeight="800" fill={labelColor}>60</SvgText>
        <SvgText x="15" y="103" fontSize="8" fontWeight="800" fill={labelColor}>30</SvgText>

        <SvgText x="70" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>M1</SvgText>
        <SvgText x="130" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>M2</SvgText>
        <SvgText x="190" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>M3</SvgText>
        <SvgText x="250" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>M4</SvgText>
      </Svg>
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#22C55E' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Squat 1RM (kg)</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FF7E40' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Vertical Jump (cm)</Text>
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
