import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

// Attribute Logs History Data for Hourglass screen
const ATTRIBUTE_HISTORY = {
  'Speed': [
    { date: 'Jun 18, 2026', activity: 'Sprint Acceleration Drill', score: '95%', duration: '25 mins', status: 'Excellent' },
    { date: 'Jun 15, 2026', activity: 'Shuttle Run Agility Test', score: '94%', duration: '30 mins', status: 'Optimal' },
    { date: 'Jun 10, 2026', activity: '100m Dash Sprint Trial', score: '92%', duration: '15 mins', status: 'PR: 11.4s' },
  ],
  'Hand-eye Coordination': [
    { date: 'Jun 17, 2026', activity: 'Tennis Wall Volley Test', score: '88%', duration: '20 mins', status: 'Stable' },
    { date: 'Jun 14, 2026', activity: 'Reaction Board Test', score: '86%', duration: '15 mins', status: 'Good' },
    { date: 'Jun 08, 2026', activity: 'Visual Tracking Drills', score: '85%', duration: '25 mins', status: 'Optimal' },
  ],
  'Balance': [
    { date: 'Jun 16, 2026', activity: 'Single-Leg Stance Balance', score: '82%', duration: '15 mins', status: 'Good' },
    { date: 'Jun 12, 2026', activity: 'Core Pivot Board Drill', score: '80%', duration: '20 mins', status: 'Stable' },
    { date: 'Jun 05, 2026', activity: 'Y-Balance Test Trial', score: '82%', duration: '10 mins', status: 'Good' },
  ],
  'Lower Body Strength': [
    { date: 'Jun 18, 2026', activity: 'Squat Jump Force Test', score: '78%', duration: '30 mins', status: 'Completed' },
    { date: 'Jun 13, 2026', activity: 'Leg Press 1RM Evaluation', score: '75%', duration: '20 mins', status: 'Stable' },
    { date: 'Jun 04, 2026', activity: 'Single-Leg Box Jump Drill', score: '72%', duration: '25 mins', status: 'Good' },
  ],
  'BMI (BODY MASS INDEX)': [
    { date: 'Jun 18, 2026', activity: 'Weight check: 68.5kg', score: '22.4', duration: '5 mins', status: 'Normal Range' },
    { date: 'Jun 01, 2026', activity: 'Weight check: 68.9kg', score: '22.5', duration: '5 mins', status: 'Normal Range' },
    { date: 'May 15, 2026', activity: 'Weight check: 69.2kg', score: '22.6', duration: '5 mins', status: 'Normal Range' },
  ],
  'Upper Body Strength': [
    { date: 'Jun 17, 2026', activity: 'Push-Up Max reps test', score: '84%', duration: '15 mins', status: '32 reps (PR)' },
    { date: 'Jun 11, 2026', activity: 'Rotator Cuff Stability Test', score: '80%', duration: '20 mins', status: 'Stable' },
    { date: 'Jun 03, 2026', activity: 'Dumbbell Chest Press 10 reps', score: '78%', duration: '20 mins', status: 'Good' },
  ],
  'Lower Body Flexibility': [
    { date: 'Jun 18, 2026', activity: 'Hamstring Sit & Reach Test', score: '90%', duration: '15 mins', status: '115° Stretch' },
    { date: 'Jun 14, 2026', activity: 'Hip Flexion Range Stretch', score: '85%', duration: '10 mins', status: '110° Stretch' },
    { date: 'Jun 07, 2026', activity: 'Quadriceps Flex Range Test', score: '84%', duration: '15 mins', status: 'Optimal' },
  ],
};

const ATTRIBUTE_STATS = {
  'Speed': { grade: 'Grade A+', score: '95% Average' },
  'Hand-eye Coordination': { grade: 'Grade A-', score: '88% Average' },
  'Balance': { grade: 'Grade B+', score: '82% Average' },
  'Lower Body Strength': { grade: 'Grade B', score: '78% Average' },
  'BMI (BODY MASS INDEX)': { grade: 'Normal Range', score: '22.4 BMI' },
  'Upper Body Strength': { grade: 'Grade B+', score: '84% Average' },
  'Lower Body Flexibility': { grade: 'Grade A', score: '90% Average' },
};

export default function HistoryTab({ theme, selectedSport, setHomeTab }) {
  return (
    <View style={styles.historyTabContent}>
      {/* Back to Home Button Header */}
      <TouchableOpacity
        style={[styles.backToHomeBtn, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
        onPress={() => setHomeTab('DASHBOARD')}
        activeOpacity={0.7}
      >
        <Feather name="arrow-left" size={16} color={theme.textPrimary} style={{ marginRight: 8 }} />
        <Text style={[styles.backToHomeText, { color: theme.textPrimary }]}>Back to Dashboard</Text>
      </TouchableOpacity>

      {/* Title Section */}
      <Text style={[styles.historyTitle, { color: theme.textPrimary }]}>
        {selectedSport} History Log
      </Text>
      <Text style={[styles.historySubtitle, { color: theme.textSecondary }]}>
        Track your performance progress and workouts over time.
      </Text>

      {/* Current Standing Card */}
      <View style={[styles.historyStatCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        <View style={styles.historyStatHeader}>
          <Text style={[styles.historyStatLabel, { color: theme.textSecondary }]}>Current Standing</Text>
          <Text style={styles.historyStatValText}>
            {ATTRIBUTE_STATS[selectedSport]?.grade || 'Grade A'}
          </Text>
        </View>
        <Text style={[styles.historyStatScore, { color: theme.textPrimary }]}>
          {ATTRIBUTE_STATS[selectedSport]?.score || '92% Average'}
        </Text>
      </View>

      {/* Timeline Logs List */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary }]}>
        Recent Drills & Tests
      </Text>

      {ATTRIBUTE_HISTORY[selectedSport] ? (
        ATTRIBUTE_HISTORY[selectedSport].map((log, index) => (
          <View 
            key={index} 
            style={[
              styles.historyLogItem, 
              { 
                backgroundColor: theme.cardBackground, 
                borderColor: theme.borderColor 
              }
            ]}
          >
            <View style={styles.historyLogLeft}>
              <View style={[styles.historyLogIconBg, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                <Feather name="check-circle" size={16} color="#3B82F6" />
              </View>
              <View style={styles.historyLogTextContainer}>
                <Text style={[styles.historyLogActivity, { color: theme.textPrimary }]}>
                  {log.activity}
                </Text>
                <Text style={[styles.historyLogMeta, { color: theme.textSecondary }]}>
                  {log.date} • {log.duration}
                </Text>
              </View>
            </View>
            <View style={styles.historyLogRight}>
              <Text style={[styles.historyLogScore, { color: '#22C55E' }]}>
                {log.score}
              </Text>
              <Text style={[styles.historyLogStatus, { color: theme.textSecondary }]}>
                {log.status}
              </Text>
            </View>
          </View>
        ))
      ) : (
        <Text style={{ color: theme.textSecondary }}>No logs found for this attribute.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  historyTabContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    width: '100%',
  },
  backToHomeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  backToHomeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  historyTitle: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 6,
  },
  historySubtitle: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 20,
  },
  historyStatCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  historyStatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  historyStatLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  historyStatValText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFCC00',
  },
  historyStatScore: {
    fontSize: 32,
    fontWeight: '900',
  },
  statsSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  historyLogItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  historyLogLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  historyLogIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyLogTextContainer: {
    flex: 1,
  },
  historyLogActivity: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  historyLogMeta: {
    fontSize: 11,
    fontWeight: '600',
  },
  historyLogRight: {
    alignItems: 'flex-end',
  },
  historyLogScore: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 2,
  },
  historyLogStatus: {
    fontSize: 10,
    fontWeight: '700',
  },
});
