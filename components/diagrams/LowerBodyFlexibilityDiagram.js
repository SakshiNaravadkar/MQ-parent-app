import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Path, Line, Circle, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

export default function LowerBodyFlexibilityDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Defs>
          <LinearGradient id="flexGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#EC4899" stopOpacity="0.45" />
            <Stop offset="100%" stopColor="#EC4899" stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {/* Grid lines */}
        <Line x1="40" y1="20" x2="300" y2="20" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="60" x2="300" y2="60" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="100" x2="300" y2="100" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="130" x2="300" y2="130" stroke={gridColor} strokeWidth="1" />

        {/* Vertical tracker line */}
        <Line x1="290" y1="40" x2="290" y2="130" stroke="#EC4899" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.6" />

        {/* Area under curve */}
        <Path 
          d="M 40 130 L 40 110 C 65 108, 65 102, 90 100 C 115 98, 115 88, 140 85 C 165 82, 165 77, 190 75 C 215 73, 215 63, 240 60 C 265 57, 265 40, 290 40 L 290 130 Z" 
          fill="url(#flexGrad)" 
        />

        {/* Line path */}
        <Path 
          d="M 40 110 C 65 108, 65 102, 90 100 C 115 98, 115 88, 140 85 C 165 82, 165 77, 190 75 C 215 73, 215 63, 240 60 C 265 57, 265 40, 290 40" 
          stroke="#EC4899" 
          strokeWidth="3.5" 
          fill="none" 
        />

        {/* Points */}
        <Circle cx="40" cy="110" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#EC4899" strokeWidth="2.5" />
        <Circle cx="90" cy="100" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#EC4899" strokeWidth="2.5" />
        <Circle cx="140" cy="85" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#EC4899" strokeWidth="2.5" />
        <Circle cx="190" cy="75" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#EC4899" strokeWidth="2.5" />
        <Circle cx="240" cy="60" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#EC4899" strokeWidth="2.5" />
        
        {/* Glow pulse on latest point */}
        <Circle cx="290" cy="40" r="10" fill="#EC4899" opacity="0.25" />
        <Circle cx="290" cy="40" r="6" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />

        {/* Tooltip bubble for final value */}
        <Rect x="267" y="12" width="46" height="18" rx="6" fill="#EC4899" />
        <SvgText x="290" y="24" fontSize="9" fontWeight="900" fill="#FFFFFF" textAnchor="middle">115°</SvgText>

        {/* Y Axis Labels */}
        <SvgText x="15" y="113" fontSize="8" fontWeight="800" fill={labelColor}>90°</SvgText>
        <SvgText x="15" y="63" fontSize="8" fontWeight="800" fill={labelColor}>110°</SvgText>
        <SvgText x="15" y="23" fontSize="8" fontWeight="800" fill={labelColor}>120°</SvgText>

        {/* X Axis Labels */}
        <SvgText x="40" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S1</SvgText>
        <SvgText x="90" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S2</SvgText>
        <SvgText x="140" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S3</SvgText>
        <SvgText x="190" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S4</SvgText>
        <SvgText x="240" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S5</SvgText>
        <SvgText x="290" y="150" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S6</SvgText>
      </Svg>
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#EC4899' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Sit & Reach Flexibility Progression (+1.9%)</Text>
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
