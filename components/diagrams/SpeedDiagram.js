import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Path, Circle, Line, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

export default function SpeedDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  const gridColor = isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Defs>
          <LinearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#FF7E40" stopOpacity="0.45" />
            <Stop offset="100%" stopColor="#FF7E40" stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {/* Grid lines */}
        <Line x1="40" y1="20" x2="300" y2="20" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="60" x2="300" y2="60" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="100" x2="300" y2="100" stroke={gridColor} strokeWidth="1" strokeDasharray="4,4" />
        <Line x1="40" y1="130" x2="300" y2="130" stroke={gridColor} strokeWidth="1" />

        {/* Vertical tracker line */}
        <Line x1="290" y1="30" x2="290" y2="130" stroke="#FF7E40" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.6" />

        {/* Area under curve */}
        <Path 
          d="M 40 130 L 40 100 C 65 98, 65 92, 90 90 C 115 88, 115 78, 140 75 C 165 72, 165 67, 190 65 C 215 63, 215 53, 240 50 C 265 47, 265 30, 290 30 L 290 130 Z" 
          fill="url(#speedGrad)" 
        />

        {/* Line path */}
        <Path 
          d="M 40 100 C 65 98, 65 92, 90 90 C 115 88, 115 78, 140 75 C 165 72, 165 67, 190 65 C 215 63, 215 53, 240 50 C 265 47, 265 30, 290 30" 
          stroke="#FF7E40" 
          strokeWidth="3.5" 
          fill="none" 
        />

        {/* Data points */}
        <Circle cx="40" cy="100" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FF7E40" strokeWidth="2.5" />
        <Circle cx="90" cy="90" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FF7E40" strokeWidth="2.5" />
        <Circle cx="140" cy="75" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FF7E40" strokeWidth="2.5" />
        <Circle cx="190" cy="65" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FF7E40" strokeWidth="2.5" />
        <Circle cx="240" cy="50" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FF7E40" strokeWidth="2.5" />
        
        {/* Glow pulse on latest point */}
        <Circle cx="290" cy="30" r="10" fill="#FF7E40" opacity="0.25" />
        <Circle cx="290" cy="30" r="6" fill="#FF7E40" stroke="#FFFFFF" strokeWidth="2" />

        {/* Tooltip bubble for final value */}
        <Rect x="267" y="2" width="46" height="18" rx="6" fill="#FF7E40" />
        <SvgText x="290" y="14" fontSize="9" fontWeight="900" fill="#FFFFFF" textAnchor="middle">95%</SvgText>

        {/* Y Axis Labels */}
        <SvgText x="15" y="103" fontSize="8" fontWeight="800" fill={labelColor}>80%</SvgText>
        <SvgText x="15" y="63" fontSize="8" fontWeight="800" fill={labelColor}>90%</SvgText>
        <SvgText x="15" y="23" fontSize="8" fontWeight="800" fill={labelColor}>100%</SvgText>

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
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FF7E40' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Sprint Velocity Growth Trend (+2.8%)</Text>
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
