import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Circle, Line, Text as SvgText, Defs, RadialGradient, Stop } from 'react-native-svg';

export default function HandEyeCoordinationDiagram({ isDarkMode }) {
  const lineColor = isDarkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.08)';
  const labelColor = isDarkMode ? '#E2E8F0' : '#334155';
  
  return (
    <View style={styles.diagramContainer}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Defs>
          <RadialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#22C55E" stopOpacity={isDarkMode ? 0.18 : 0.08} />
            <Stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Radar Backdrop Glow */}
        <Circle cx="160" cy="80" r="75" fill="url(#radarGlow)" />

        {/* Target Concentric Rings */}
        <Circle cx="160" cy="80" r="60" stroke={lineColor} strokeWidth="1" strokeDasharray="4,4" fill="none" />
        <Circle cx="160" cy="80" r="40" stroke={lineColor} strokeWidth="1" fill="none" />
        <Circle cx="160" cy="80" r="20" stroke={lineColor} strokeWidth="1.2" fill="none" />
        
        {/* Glowing Center Bullseye */}
        <Circle cx="160" cy="80" r="8" fill="#E11D48" opacity="0.3" />
        <Circle cx="160" cy="80" r="4" fill="#E11D48" />

        {/* Diagonal Crosshairs */}
        <Line x1="75" y1="35" x2="245" y2="125" stroke={lineColor} strokeWidth="0.8" strokeDasharray="3,3" />
        <Line x1="75" y1="125" x2="245" y2="35" stroke={lineColor} strokeWidth="0.8" strokeDasharray="3,3" />

        {/* Axis grid */}
        <Line x1="40" y1="80" x2="280" y2="80" stroke={lineColor} strokeWidth="1.2" />
        <Line x1="160" y1="10" x2="160" y2="150" stroke={lineColor} strokeWidth="1.2" />

        {/* Far Scatter (S1-S2: Orange/Red) */}
        <Circle cx="105" cy="45" r="11" fill="#FF4B2B" opacity="0.2" />
        <Circle cx="105" cy="45" r="5" fill="#FF4B2B" />
        <Line x1="160" y1="80" x2="105" y2="45" stroke="#FF4B2B" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />
        
        <Circle cx="230" cy="125" r="11" fill="#FF4B2B" opacity="0.2" />
        <Circle cx="230" cy="125" r="5" fill="#FF4B2B" />
        <Line x1="160" y1="80" x2="230" y2="125" stroke="#FF4B2B" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />

        {/* Medium Scatter (S3-S4: Yellow/Orange) */}
        <Circle cx="205" cy="55" r="11" fill="#FFCC00" opacity="0.2" />
        <Circle cx="205" cy="55" r="5.5" fill="#FFCC00" />
        <Line x1="160" y1="80" x2="205" y2="55" stroke="#FFCC00" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />

        <Circle cx="125" cy="105" r="11" fill="#FFCC00" opacity="0.2" />
        <Circle cx="125" cy="105" r="5.5" fill="#FFCC00" />
        <Line x1="160" y1="80" x2="125" y2="105" stroke="#FFCC00" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />

        {/* Tight Target Hits (S5-S6: Green, very close to center bullseye!) */}
        <Circle cx="152" cy="74" r="8" fill="#22C55E" opacity="0.35" />
        <Circle cx="152" cy="74" r="4.5" fill="#22C55E" />
        
        <Circle cx="167" cy="84" r="8" fill="#22C55E" opacity="0.35" />
        <Circle cx="167" cy="84" r="4.5" fill="#22C55E" />

        <Circle cx="157" cy="87" r="8" fill="#22C55E" opacity="0.35" />
        <Circle cx="157" cy="87" r="4.5" fill="#22C55E" />

        {/* Svg labels */}
        <SvgText x="160" y="145" fontSize="8" fontWeight="800" textAnchor="middle" fill={labelColor}>Tracking Latency Convergence (180ms)</SvgText>
      </Svg>
      <View style={styles.diagramLabelsRow}>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FF4B2B' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>S1-S2 Error</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#FFCC00' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>S3-S4 Progress</Text>
        </View>
        <View style={styles.diagramLabelItem}>
          <View style={[styles.diagramIndicatorDot, { backgroundColor: '#22C55E' }]} />
          <Text style={[styles.diagramLabelText, { color: labelColor }]}>S5-S6 Hits</Text>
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
