import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Path, Line, Defs, LinearGradient, Stop, Circle, Text as SvgText } from 'react-native-svg';

export default function BalanceDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Defs>
          <LinearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#8E2DE2" stopOpacity="0.45" />
            <Stop offset="100%" stopColor="#4A00E0" stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {/* Center Target Axis Line (0mm) */}
        <Line x1="40" y1="80" x2="300" y2="80" stroke="#8E2DE2" strokeWidth="1.5" />
        <SvgText x="305" y="83" fontSize="8" fontWeight="800" fill="#8E2DE2">0mm</SvgText>

        {/* Grid offset lines */}
        <Line x1="40" y1="40" x2="300" y2="40" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="120" x2="300" y2="120" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />

        {/* Vertical tracker line */}
        <Line x1="290" y1="40" x2="290" y2="130" stroke="#8E2DE2" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.6" />

        {/* Sway Wave Area */}
        <Path 
          d="M 40 80 Q 65 30 90 120 T 140 60 T 190 95 T 240 70 T 290 80 L 290 130 L 40 130 Z" 
          fill="url(#balanceGrad)" 
        />

        {/* Sway Wave Path */}
        <Path 
          d="M 40 80 Q 65 30 90 120 T 140 60 T 190 95 T 240 70 T 290 80" 
          stroke="#8E2DE2" 
          strokeWidth="3.5" 
          fill="none" 
        />

        {/* Data Markers */}
        <Circle cx="65" cy="30" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#8E2DE2" strokeWidth="2.5" />
        <Circle cx="115" cy="110" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#8E2DE2" strokeWidth="2.5" />
        <Circle cx="165" cy="65" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#8E2DE2" strokeWidth="2.5" />
        <Circle cx="215" cy="90" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#8E2DE2" strokeWidth="2.5" />
        <Circle cx="265" cy="74" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#8E2DE2" strokeWidth="2.5" />
        
        {/* Glow pulse on latest point */}
        <Circle cx="290" cy="80" r="10" fill="#8E2DE2" opacity="0.25" />
        <Circle cx="290" cy="80" r="6" fill="#8E2DE2" stroke="#FFFFFF" strokeWidth="2" />

        {/* Tooltip bubble for final value */}
        <Rect x="267" y="52" width="46" height="18" rx="6" fill="#8E2DE2" />
        <SvgText x="290" y="64" fontSize="9" fontWeight="900" fill="#FFFFFF" textAnchor="middle">Stable</SvgText>

        {/* Labels */}
        <SvgText x="15" y="33" fontSize="8" fontWeight="800" fill={labelColor}>3.2mm</SvgText>
        <SvgText x="15" y="133" fontSize="8" fontWeight="800" fill={labelColor}>-3.2mm</SvgText>

        <SvgText x="65" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S1</SvgText>
        <SvgText x="115" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S2</SvgText>
        <SvgText x="165" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S3</SvgText>
        <SvgText x="215" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S4</SvgText>
        <SvgText x="265" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S5</SvgText>
        <SvgText x="290" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S6</SvgText>
      </Svg>
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#8E2DE2' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Sway Deviation Dampening (Stability Growth)</Text>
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
