import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Path, Line, Circle, Text as SvgText } from 'react-native-svg';

export default function BMIDiagram({ isDarkMode }) {
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        {/* Shaded Optimal Range Band */}
        <Rect x="40" y="50" width="250" height="70" fill={isDarkMode ? 'rgba(34, 197, 94, 0.12)' : 'rgba(34, 197, 94, 0.08)'} />
        <Line x1="40" y1="50" x2="290" y2="50" stroke="#22C55E" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
        <Line x1="40" y1="120" x2="290" y2="120" stroke="#22C55E" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />

        {/* Horizontal grid lines */}
        <Line x1="40" y1="20" x2="290" y2="20" stroke={gridColor} strokeWidth="0.8" strokeDasharray="4,4" />
        <Line x1="40" y1="140" x2="290" y2="140" stroke={gridColor} strokeWidth="0.8" />

        {/* Vertical tracker line */}
        <Line x1="290" y1="95" x2="290" y2="140" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.6" />

        {/* Student BMI Trend line */}
        <Path 
          d="M 40 68 C 65 71, 65 73, 90 75 C 115 77, 115 80, 140 82 C 165 84, 165 87, 190 89 C 215 90, 215 91, 240 92 C 265 93, 265 95, 290 95" 
          stroke="#FFCC00" 
          strokeWidth="3.5" 
          fill="none" 
        />

        {/* Points */}
        <Circle cx="40" cy="68" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FFCC00" strokeWidth="2.5" />
        <Circle cx="90" cy="75" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FFCC00" strokeWidth="2.5" />
        <Circle cx="140" cy="82" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FFCC00" strokeWidth="2.5" />
        <Circle cx="190" cy="89" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FFCC00" strokeWidth="2.5" />
        <Circle cx="240" cy="92" r="4.5" fill={isDarkMode ? '#1e293b' : '#FFFFFF'} stroke="#FFCC00" strokeWidth="2.5" />
        
        {/* Glow pulse on latest point */}
        <Circle cx="290" cy="95" r="10" fill="#FFCC00" opacity="0.25" />
        <Circle cx="290" cy="95" r="6" fill="#FFCC00" stroke="#FFFFFF" strokeWidth="2" />

        {/* Tooltip bubble for final value */}
        <Rect x="267" y="67" width="46" height="18" rx="6" fill="#FFCC00" />
        <SvgText x="290" y="79" fontSize="9" fontWeight="900" fill="#121316" textAnchor="middle">22.4</SvgText>

        {/* Y Axis Labels */}
        <SvgText x="15" y="23" fontSize="8" fontWeight="800" fill={labelColor}>27.0</SvgText>
        <SvgText x="15" y="53" fontSize="8" fontWeight="800" fill="#22C55E">25.0</SvgText>
        <SvgText x="15" y="123" fontSize="8" fontWeight="800" fill="#22C55E">18.5</SvgText>
        <SvgText x="15" y="143" fontSize="8" fontWeight="800" fill={labelColor}>16.0</SvgText>

        {/* X Axis Labels */}
        <SvgText x="40" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S1</SvgText>
        <SvgText x="90" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S2</SvgText>
        <SvgText x="140" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S3</SvgText>
        <SvgText x="190" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S4</SvgText>
        <SvgText x="240" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S5</SvgText>
        <SvgText x="290" y="153" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>S6</SvgText>
      </Svg>
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FFCC00' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Student BMI Trend (22.4)</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: 'rgba(34, 197, 94, 0.4)' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>Optimal Range (18.5 - 25)</Text>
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
