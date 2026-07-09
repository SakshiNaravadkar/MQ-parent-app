import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ACTIVE_CHALLENGES = [
  {
    id: 1,
    title: 'Squat Mastery',
    category: 'Lower Body Strength',
    progress: 0.7,
    daysLeft: 3,
    target: '50 Squats/day',
    xp: '+350 XP',
    colors: ['#FF7E40', '#FF4B2B'],
  },
  {
    id: 2,
    title: 'Reaction Booster',
    category: 'Hand-eye Coordination',
    progress: 0.4,
    daysLeft: 5,
    target: '95% accuracy wall volley',
    xp: '+400 XP',
    colors: ['#00B4DB', '#0083B0'],
  },
  {
    id: 3,
    title: 'Core Stabilizer',
    category: 'Balance',
    progress: 0.9,
    daysLeft: 1,
    target: '2 min plank hold',
    xp: '+250 XP',
    colors: ['#8E2DE2', '#4A00E0'],
  },
];

const LEADERBOARD = [
  { rank: 1, name: 'Abhay Kumar', grade: 'A+', xp: '4,850 XP', isCurrentUser: false, avatar: require('../assets/student_soccer.png') },
  { rank: 2, name: 'Sarah Connor', grade: 'A', xp: '4,600 XP', isCurrentUser: false, avatar: require('../assets/student_tennis.jpg') },
  { rank: 3, name: 'Rohan Sharma', grade: 'A-', xp: '4,320 XP', isCurrentUser: false, avatar: require('../assets/student_parachute.png') },
  { rank: 4, name: 'Nikolas (You)', grade: 'A', xp: '4,150 XP', isCurrentUser: true, avatar: require('../assets/student_soccer.png') },
  { rank: 5, name: 'Emma Watson', grade: 'B+', xp: '3,800 XP', isCurrentUser: false, avatar: require('../assets/student_tennis.jpg') },
];

export default function ChallengeTab({ theme, isDarkMode }) {
  const [joinedChallenges, setJoinedChallenges] = useState([1]);

  const toggleJoin = (id) => {
    if (joinedChallenges.includes(id)) {
      setJoinedChallenges(joinedChallenges.filter(cId => cId !== id));
    } else {
      setJoinedChallenges([...joinedChallenges, id]);
    }
  };

  return (
    <View style={styles.challengeTabContent}>
      
      {/* Header Info */}
      <View style={styles.headerInfoBlock}>
        <Text style={[styles.tabTitle, { color: theme.textPrimary }]}>Arena Challenges</Text>
        <Text style={[styles.tabDesc, { color: theme.textSecondary }]}>
          Push your physical skills to the limit, earn MQ Coins and level up on the leaderboard.
        </Text>
      </View>

      {/* Stats Summary row */}
      <View style={[styles.statsSummaryCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        <View style={styles.statsSummaryItem}>
          <Text style={[styles.summaryVal, { color: '#FFCC00' }]}>Level 4</Text>
          <Text style={styles.summaryLabel}>Rank Status</Text>
        </View>
        <View style={styles.verticalDivider} />
        <View style={styles.statsSummaryItem}>
          <Text style={[styles.summaryVal, { color: theme.textPrimary }]}>4,150</Text>
          <Text style={styles.summaryLabel}>Total XP</Text>
        </View>
        <View style={styles.verticalDivider} />
        <View style={styles.statsSummaryItem}>
          <Text style={[styles.summaryVal, { color: '#22C55E' }]}>🪙 1,250</Text>
          <Text style={styles.summaryLabel}>MQ Coins</Text>
        </View>
      </View>

      {/* Active Challenges Slider */}
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Active Skill Challenges</Text>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.challengesScroll}
        contentContainerStyle={styles.challengesScrollContent}
      >
        {ACTIVE_CHALLENGES.map((challenge) => {
          const isJoined = joinedChallenges.includes(challenge.id);
          return (
            <View key={challenge.id} style={styles.challengeCard}>
              <LinearGradient
                colors={challenge.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.cardGlassCircle} />
              
              <View style={styles.challengeCardHeader}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{challenge.category}</Text>
                </View>
                <Text style={styles.xpTag}>{challenge.xp}</Text>
              </View>

              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <Text style={styles.challengeTarget}>Goal: {challenge.target}</Text>

              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBarWrapper}>
                  <View style={[styles.progressBarFill, { width: `${challenge.progress * 100}%` }]} />
                </View>
                <Text style={styles.progressText}>{Math.round(challenge.progress * 100)}%</Text>
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.daysLeftText}>{challenge.daysLeft} days left</Text>
                <TouchableOpacity
                  style={[
                    styles.joinBtn,
                    isJoined ? styles.joinedBtn : styles.unjoinedBtn
                  ]}
                  onPress={() => toggleJoin(challenge.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.joinBtnText, { color: isJoined ? '#121316' : '#FFFFFF' }]}>
                    {isJoined ? 'Active' : 'Join'}
                  </Text>
                  <Feather
                    name={isJoined ? 'check-circle' : 'plus'}
                    size={11}
                    color={isJoined ? '#121316' : '#FFFFFF'}
                    style={{ marginLeft: 4 }}
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Leaderboard Section */}
      <Text style={[styles.sectionTitle, { color: theme.textPrimary, marginTop: 16 }]}>
        Global Student Leaderboard
      </Text>

      <View style={[styles.leaderboardContainer, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        {LEADERBOARD.map((item) => (
          <View
            key={item.rank}
            style={[
              styles.leaderboardRow,
              item.isCurrentUser ? [styles.currentUserRow, { borderColor: isDarkMode ? '#FFCC00' : '#D8232A' }] : null
            ]}
          >
            <View style={styles.leaderboardLeft}>
              <Text style={[styles.rankText, { color: item.isCurrentUser ? '#FFCC00' : theme.textSecondary }]}>
                #{item.rank}
              </Text>
              <Image source={item.avatar} style={styles.userAvatar} />
              <Text
                style={[
                  styles.userName,
                  { color: theme.textPrimary, fontWeight: item.isCurrentUser ? '850' : '650' }
                ]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
            </View>

            <View style={styles.leaderboardRight}>
              <View style={styles.gradeBadge}>
                <Text style={styles.gradeText}>{item.grade}</Text>
              </View>
              <Text style={[styles.xpText, { color: item.isCurrentUser ? '#FFCC00' : theme.textPrimary }]}>
                {item.xp}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  challengeTabContent: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 24,
  },
  headerInfoBlock: {
    marginBottom: 16,
  },
  tabTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 6,
  },
  tabDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  statsSummaryCard: {
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 14,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
  },
  statsSummaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryVal: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  verticalDivider: {
    width: 0.8,
    height: 28,
    backgroundColor: 'rgba(156, 163, 175, 0.15)',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  challengesScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
    marginBottom: 20,
    width: SCREEN_WIDTH,
  },
  challengesScrollContent: {
    flexDirection: 'row',
    paddingRight: 40,
  },
  challengeCard: {
    width: 250,
    height: 180,
    borderRadius: 24,
    marginRight: 14,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'space-between',
  },
  cardGlassCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    right: -20,
    top: -20,
  },
  challengeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  categoryBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  xpTag: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },
  challengeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 6,
  },
  challengeTarget: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarWrapper: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 3,
    marginRight: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    width: 28,
    textAlign: 'right',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  daysLeftText: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 10,
    fontWeight: '700',
  },
  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1.2,
  },
  joinedBtn: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  unjoinedBtn: {
    backgroundColor: 'transparent',
    borderColor: '#FFFFFF',
  },
  joinBtnText: {
    fontSize: 9.5,
    fontWeight: '900',
  },
  leaderboardContainer: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 10,
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginVertical: 2.5,
  },
  currentUserRow: {
    backgroundColor: 'rgba(255, 204, 0, 0.08)',
    borderWidth: 1,
  },
  leaderboardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankText: {
    fontSize: 11,
    fontWeight: '800',
    width: 24,
  },
  userAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 8,
  },
  userName: {
    fontSize: 12,
  },
  leaderboardRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gradeBadge: {
    backgroundColor: 'rgba(156, 163, 175, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 12,
  },
  gradeText: {
    color: '#FFCC00',
    fontSize: 10,
    fontWeight: '900',
  },
  xpText: {
    fontSize: 11.5,
    fontWeight: '800',
    width: 60,
    textAlign: 'right',
  },
});
