import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ScheduleTab({ theme }) {
  return (
    <View style={styles.darkTabContent}>
      <Text style={[styles.darkSectionHeading, { color: theme.textPrimary }]}>Weekly Training Schedule</Text>
      
      {/* Schedule 1 */}
      <View style={styles.darkTimelineItem}>
        <View style={[styles.darkTimeLabelContainer, { borderRightColor: theme.borderColor }]}>
          <Text style={[styles.darkTimeDay, { color: theme.textPrimary }]}>MON</Text>
          <Text style={[styles.darkTimeHour, { color: theme.textSecondary }]}>08:30 AM</Text>
        </View>
        <View style={[styles.darkTimelineCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Text style={[styles.darkTimelineTitle, { color: theme.textPrimary }]}>Physical Conditioning</Text>
          <Text style={[styles.darkTimelineSub, { color: theme.textSecondary }]}>Coach Sarah Jones • Fitness Center</Text>
        </View>
      </View>

      {/* Schedule 2 */}
      <View style={styles.darkTimelineItem}>
        <View style={[styles.darkTimeLabelContainer, { borderRightColor: theme.borderColor }]}>
          <Text style={[styles.darkTimeDay, { color: theme.textPrimary }]}>WED</Text>
          <Text style={[styles.darkTimeHour, { color: theme.textSecondary }]}>04:00 PM</Text>
        </View>
        <View style={[styles.darkTimelineCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Text style={[styles.darkTimelineTitle, { color: theme.textPrimary }]}>Football Tactics & Passing</Text>
          <Text style={[styles.darkTimelineSub, { color: theme.textSecondary }]}>Coach Amit Kumar • Practice Field A</Text>
        </View>
      </View>

      {/* Schedule 3 */}
      <View style={styles.darkTimelineItem}>
        <View style={[styles.darkTimeLabelContainer, { borderRightColor: theme.borderColor }]}>
          <Text style={[styles.darkTimeDay, { color: theme.textPrimary }]}>FRI</Text>
          <Text style={[styles.darkTimeHour, { color: theme.textSecondary }]}>03:30 PM</Text>
        </View>
        <View style={[styles.darkTimelineCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Text style={[styles.darkTimelineTitle, { color: theme.textPrimary }]}>Skill Tactics & Match Play</Text>
          <Text style={[styles.darkTimelineSub, { color: theme.textSecondary }]}>Coach Amit Kumar • Main Field</Text>
        </View>
      </View>

      {/* Schedule 4 */}
      <View style={styles.darkTimelineItem}>
        <View style={[styles.darkTimeLabelContainer, { borderRightColor: theme.borderColor }]}>
          <Text style={[styles.darkTimeDay, { color: theme.textPrimary }]}>SAT</Text>
          <Text style={[styles.darkTimeHour, { color: theme.textSecondary }]}>09:00 AM</Text>
        </View>
        <View style={[styles.darkTimelineCard, { borderLeftColor: '#FFCC00', backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Text style={[styles.darkTimelineTitle, { color: theme.textPrimary }]}>Inter-School Friendly Match</Text>
          <Text style={[styles.darkTimelineSub, { color: theme.textSecondary }]}>Academy Team • Home Stadium</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  darkTabContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  darkSectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 20,
  },
  darkTimelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  darkTimeLabelContainer: {
    width: 75,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 2,
    paddingRight: 12,
  },
  darkTimeDay: {
    fontSize: 14,
    fontWeight: '900',
  },
  darkTimeHour: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  darkTimelineCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginLeft: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#FFCC00', // Yellow accent border
    borderWidth: 1,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  darkTimelineTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  darkTimelineSub: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});
