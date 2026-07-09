import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { VideoView, useVideoPlayer } from 'expo-video';

import SpeedDiagram from './diagrams/SpeedDiagram';
import HandEyeCoordinationDiagram from './diagrams/HandEyeCoordinationDiagram';
import BalanceDiagram from './diagrams/BalanceDiagram';
import LowerBodyStrengthDiagram from './diagrams/LowerBodyStrengthDiagram';
import BMIDiagram from './diagrams/BMIDiagram';
import UpperBodyStrengthDiagram from './diagrams/UpperBodyStrengthDiagram';
import LowerBodyFlexibilityDiagram from './diagrams/LowerBodyFlexibilityDiagram';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Challenges swiper data
const CHALLENGES = [
  {
    id: 1,
    title: "Join our squats\nchallenge",
    subtitle: "4.5 k+ athletes",
    badge: "Hot Challenge",
    colors: ['#FF7E40', '#FF4B2B'], // Vibrant Saffron/Orange-Red
    borderColor: '#FF4B2B',
    image: require('../assets/student_soccer.png'),
    plusText: "+",
    avatars: [
      require('../assets/student_soccer.png'),
      require('../assets/student_tennis.jpg'),
      require('../assets/student_parachute.png'),
    ]
  },
  {
    id: 2,
    title: "Speed soccer\ndribbling trial",
    subtitle: "3.2 k+ athletes",
    badge: "Trending Now",
    colors: ['#00B4DB', '#0083B0'], // Deep Electric Cyan-Blue
    borderColor: '#0083B0',
    image: require('../assets/student_tennis.jpg'),
    plusText: "+",
    avatars: [
      require('../assets/student_tennis.jpg'),
      require('../assets/student_parachute.png'),
      require('../assets/student_soccer.png'),
    ]
  },
  {
    id: 3,
    title: "Endurance tennis\ntarget test",
    subtitle: "1.8 k+ athletes",
    badge: "Skill Test",
    colors: ['#8E2DE2', '#4A00E0'], // Premium Deep Purple-Indigo
    borderColor: '#4A00E0',
    image: require('../assets/student_parachute.png'),
    plusText: "+",
    avatars: [
      require('../assets/student_parachute.png'),
      require('../assets/student_soccer.png'),
      require('../assets/student_tennis.jpg'),
    ]
  }
];

// Sports Growth Progress data mapped by attribute
const SPORT_GROWTH_DATA = {
  'Speed': [
    { month: 'Jan', score: 80, colors: ['#FF7E40', '#FF5E62'] },
    { month: 'Feb', score: 83, colors: ['#FF7E40', '#FF5E62'] },
    { month: 'Mar', score: 87, colors: ['#FF7E40', '#FF5E62'] },
    { month: 'Apr', score: 89, colors: ['#FF7E40', '#FF5E62'] },
    { month: 'May', score: 92, colors: ['#FF7E40', '#FF5E62'] },
    { month: 'Jun', score: 95, colors: ['#FF7E40', '#FF5E62'] },
  ],
  'Hand-eye Coordination': [
    { month: 'Jan', score: 75, colors: ['#00B4DB', '#0083B0'] },
    { month: 'Feb', score: 78, colors: ['#00B4DB', '#0083B0'] },
    { month: 'Mar', score: 81, colors: ['#00B4DB', '#0083B0'] },
    { month: 'Apr', score: 83, colors: ['#00B4DB', '#0083B0'] },
    { month: 'May', score: 86, colors: ['#00B4DB', '#0083B0'] },
    { month: 'Jun', score: 88, colors: ['#00B4DB', '#0083B0'] },
  ],
  'Balance': [
    { month: 'Jan', score: 70, colors: ['#8E2DE2', '#4A00E0'] },
    { month: 'Feb', score: 72, colors: ['#8E2DE2', '#4A00E0'] },
    { month: 'Mar', score: 75, colors: ['#8E2DE2', '#4A00E0'] },
    { month: 'Apr', score: 78, colors: ['#8E2DE2', '#4A00E0'] },
    { month: 'May', score: 80, colors: ['#8E2DE2', '#4A00E0'] },
    { month: 'Jun', score: 82, colors: ['#8E2DE2', '#4A00E0'] },
  ],
  'Lower Body Strength': [
    { month: 'Jan', score: 62, colors: ['#22C55E', '#11998e'] },
    { month: 'Feb', score: 65, colors: ['#22C55E', '#11998e'] },
    { month: 'Mar', score: 69, colors: ['#22C55E', '#11998e'] },
    { month: 'Apr', score: 71, colors: ['#22C55E', '#11998e'] },
    { month: 'May', score: 74, colors: ['#22C55E', '#11998e'] },
    { month: 'Jun', score: 78, colors: ['#22C55E', '#11998e'] },
  ],
  'BMI (BODY MASS INDEX)': [
    { month: 'Jan', score: 23.2, colors: ['#FFCC00', '#FF9933'] },
    { month: 'Feb', score: 23.0, colors: ['#FFCC00', '#FF9933'] },
    { month: 'Mar', score: 22.8, colors: ['#FFCC00', '#FF9933'] },
    { month: 'Apr', score: 22.6, colors: ['#FFCC00', '#FF9933'] },
    { month: 'May', score: 22.5, colors: ['#FFCC00', '#FF9933'] },
    { month: 'Jun', score: 22.4, colors: ['#FFCC00', '#FF9933'] },
  ],
  'Upper Body Strength': [
    { month: 'Jan', score: 70, colors: ['#FF4B2B', '#FF7E40'] },
    { month: 'Feb', score: 73, colors: ['#FF4B2B', '#FF7E40'] },
    { month: 'Mar', score: 76, colors: ['#FF4B2B', '#FF7E40'] },
    { month: 'Apr', score: 78, colors: ['#FF4B2B', '#FF7E40'] },
    { month: 'May', score: 81, colors: ['#FF4B2B', '#FF7E40'] },
    { month: 'Jun', score: 84, colors: ['#FF4B2B', '#FF7E40'] },
  ],
  'Lower Body Flexibility': [
    { month: 'Jan', score: 78, colors: ['#EC4899', '#FF4B2B'] },
    { month: 'Feb', score: 81, colors: ['#EC4899', '#FF4B2B'] },
    { month: 'Mar', score: 83, colors: ['#EC4899', '#FF4B2B'] },
    { month: 'Apr', score: 85, colors: ['#EC4899', '#FF4B2B'] },
    { month: 'May', score: 87, colors: ['#EC4899', '#FF4B2B'] },
    { month: 'Jun', score: 90, colors: ['#EC4899', '#FF4B2B'] },
  ],
};

const DRILLS_DATA = {
  'Speed': {
    Indoor: [
      { id: 1, title: 'Wall Drills for Start Stride', duration: '8 mins', impact: '+3.0% Speed', image: require('../assets/student_soccer.png') },
      { id: 2, title: 'Reaction Sprint Starts', duration: '10 mins', impact: '+2.5% Acceleration', image: require('../assets/student_tennis.jpg') },
    ],
    Outdoor: [
      { id: 3, title: 'Cone Shuttle Run Agility', duration: '15 mins', impact: '+3.5% Agility', image: require('../assets/student_parachute.png') },
      { id: 4, title: 'Hill Acceleration Sprints', duration: '12 mins', impact: '+4.0% Velocity', image: require('../assets/student_soccer.png') },
    ],
  },
  'Hand-eye Coordination': {
    Indoor: [
      { id: 1, title: 'Tennis Ball Wall Volley', duration: '10 mins', impact: '+2.8% Tracking', image: require('../assets/student_tennis.jpg') },
      { id: 2, title: 'Balloon Juggling Reaction', duration: '8 mins', impact: '+2.0% Coordination', image: require('../assets/student_parachute.png') },
    ],
    Outdoor: [
      { id: 3, title: 'Rapid Target Throw Test', duration: '12 mins', impact: '+3.0% Accuracy', image: require('../assets/student_soccer.png') },
      { id: 4, title: 'Partner Ball Catch Drills', duration: '15 mins', impact: '+3.2% Reaction', image: require('../assets/student_tennis.jpg') },
    ],
  },
  'Balance': {
    Indoor: [
      { id: 1, title: 'Single-Leg Balance Board', duration: '12 mins', impact: '+2.5% Stability', image: require('../assets/student_parachute.png') },
      { id: 2, title: 'Core Cushion Hold', duration: '10 mins', impact: '+2.2% Balance', image: require('../assets/student_soccer.png') },
    ],
    Outdoor: [
      { id: 3, title: 'Slackline Balance Walk', duration: '15 mins', impact: '+3.8% Core Focus', image: require('../assets/student_tennis.jpg') },
      { id: 4, title: 'Ladder Balance Run', duration: '12 mins', impact: '+2.9% Footwork', image: require('../assets/student_parachute.png') },
    ],
  },
  'Lower Body Strength': {
    Indoor: [
      { id: 1, title: 'Bodyweight Squat Depth', duration: '10 mins', impact: '+3.2% Quad Drive', image: require('../assets/student_soccer.png') },
      { id: 2, title: 'Glute Bridge Single-Leg', duration: '8 mins', impact: '+2.4% Hamstring', image: require('../assets/student_tennis.jpg') },
    ],
    Outdoor: [
      { id: 3, title: 'Hill Squat Jumps', duration: '12 mins', impact: '+4.2% Explosive Power', image: require('../assets/student_parachute.png') },
      { id: 4, title: 'Park Bench Step-Ups', duration: '15 mins', impact: '+3.0% Glute Strength', image: require('../assets/student_soccer.png') },
    ],
  },
  'BMI (BODY MASS INDEX)': {
    Indoor: [
      { id: 1, title: 'HIIT Fat Burning Session', duration: '15 mins', impact: '-0.2 BMI Points', image: require('../assets/student_parachute.png') },
      { id: 2, title: 'Core Cardio Pilates', duration: '12 mins', impact: '+2.1% Agility', image: require('../assets/student_soccer.png') },
    ],
    Outdoor: [
      { id: 3, title: 'Agility Court Jogging', duration: '20 mins', impact: '-0.3 BMI Points', image: require('../assets/student_tennis.jpg') },
      { id: 4, title: 'Interval Running Drills', duration: '18 mins', impact: '-0.4 BMI Points', image: require('../assets/student_parachute.png') },
    ],
  },
  'Upper Body Strength': {
    Indoor: [
      { id: 1, title: 'Push-Up Form Masterclass', duration: '10 mins', impact: '+3.4% Chest Power', image: require('../assets/student_soccer.png') },
      { id: 2, title: 'Resistance Band Pull', duration: '12 mins', impact: '+2.8% Shoulder Grip', image: require('../assets/student_tennis.jpg') },
    ],
    Outdoor: [
      { id: 3, title: 'Playground Bar Pull-ups', duration: '12 mins', impact: '+4.5% Back Strength', image: require('../assets/student_parachute.png') },
      { id: 4, title: 'Outdoor Dip Stand Progress', duration: '15 mins', impact: '+3.6% Triceps Power', image: require('../assets/student_soccer.png') },
    ],
  },
  'Lower Body Flexibility': {
    Indoor: [
      { id: 1, title: 'Hamstring Sit & Reach Stretch', duration: '8 mins', impact: '+3.0° Stretch Range', image: require('../assets/student_tennis.jpg') },
      { id: 2, title: 'Hip Flexor Kneeling Stretch', duration: '10 mins', impact: '+2.5° Rotation', image: require('../assets/student_parachute.png') },
    ],
    Outdoor: [
      { id: 3, title: 'Active Dynamic Leg Swings', duration: '10 mins', impact: '+3.5° Hip Extension', image: require('../assets/student_soccer.png') },
      { id: 4, title: 'Outdoor Yoga Flexibility Flow', duration: '15 mins', impact: '+4.0° Overall ROM', image: require('../assets/student_tennis.jpg') },
    ],
  },
};

const SPORTS_LIST = [
  'Speed',
  'Hand-eye Coordination',
  'Balance',
  'Lower Body Strength',
  'BMI (BODY MASS INDEX)',
  'Upper Body Strength',
  'Lower Body Flexibility',
];

// Student actual reels data for parents
const STUDENT_REELS = {
  'Speed': [
    { id: 1, title: 'Sprint Start Form Check', date: 'Jun 18, 2026', duration: '15s', views: '28', likes: '4', thumbnail: require('../assets/student_soccer.png'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: '10m Shuttle Sprint', date: 'Jun 15, 2026', duration: '20s', views: '42', likes: '8', thumbnail: require('../assets/student_parachute.png'), videoUrl: require('../assets/video.mp4') },
  ],
  'Hand-eye Coordination': [
    { id: 1, title: 'Tennis Volley Practice', date: 'Jun 17, 2026', duration: '18s', views: '31', likes: '5', thumbnail: require('../assets/student_tennis.jpg'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'Reaction Board Attempt', date: 'Jun 14, 2026', duration: '12s', views: '19', likes: '3', thumbnail: require('../assets/student_soccer.png'), videoUrl: require('../assets/video.mp4') },
  ],
  'Balance': [
    { id: 1, title: 'Left Leg Stance Test', date: 'Jun 16, 2026', duration: '25s', views: '22', likes: '6', thumbnail: require('../assets/student_parachute.png'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'Pivot Board Core Focus', date: 'Jun 12, 2026', duration: '15s', views: '15', likes: '2', thumbnail: require('../assets/student_tennis.jpg'), videoUrl: require('../assets/video.mp4') },
  ],
  'Lower Body Strength': [
    { id: 1, title: 'Squat Jump Depth Check', date: 'Jun 18, 2026', duration: '12s', views: '35', likes: '9', thumbnail: require('../assets/student_soccer.png'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'Box Jump Drive Test', date: 'Jun 13, 2026', duration: '15s', views: '27', likes: '7', thumbnail: require('../assets/student_parachute.png'), videoUrl: require('../assets/video.mp4') },
  ],
  'BMI (BODY MASS INDEX)': [
    { id: 1, title: 'Weekly Scale Check', date: 'Jun 18, 2026', duration: '10s', views: '14', likes: '1', thumbnail: require('../assets/student_parachute.png'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'HIIT Cardio Workout', date: 'Jun 01, 2026', duration: '30s', views: '48', likes: '12', thumbnail: require('../assets/student_tennis.jpg'), videoUrl: require('../assets/video.mp4') },
  ],
  'Upper Body Strength': [
    { id: 1, title: 'Max Form Pushup Run', date: 'Jun 17, 2026', duration: '22s', views: '54', likes: '15', thumbnail: require('../assets/student_soccer.png'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'Upper Body Cable Pulls', date: 'Jun 11, 2026', duration: '18s', views: '29', likes: '5', thumbnail: require('../assets/student_tennis.jpg'), videoUrl: require('../assets/video.mp4') },
  ],
  'Lower Body Flexibility': [
    { id: 1, title: 'Sit & Reach Stretch', date: 'Jun 18, 2026', duration: '15s', views: '18', likes: '4', thumbnail: require('../assets/student_tennis.jpg'), videoUrl: require('../assets/video.mp4') },
    { id: 2, title: 'Hip Flexor Deep Stretch', date: 'Jun 14, 2026', duration: '20s', views: '21', likes: '3', thumbnail: require('../assets/student_parachute.png'), videoUrl: require('../assets/video.mp4') },
  ],
};

// Reels Video Modal Component using expo-video
function ReelVideoModal({ isVisible, onClose, reel, isDarkMode }) {
  if (!reel) return null;

  const videoSource = reel.videoUrl || require('../assets/video.mp4');
  const player = useVideoPlayer(videoSource, (playerInstance) => {
    playerInstance.loop = true;
    playerInstance.muted = false;
    playerInstance.play();
  });

  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(parseInt(reel.likes) || 0);

  const handleLike = () => {
    if (liked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setLiked(!liked);
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.reelsModalContainer}>
        {/* Full screen VideoView */}
        <VideoView
          style={StyleSheet.absoluteFill}
          player={player}
          showsPlaybackControls={false}
          contentFit="cover"
        />

        {/* Back Button */}
        <TouchableOpacity style={styles.reelsBackButton} onPress={onClose}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Right side social overlay */}
        <View style={styles.reelsSideActions}>
          {/* Like */}
          <TouchableOpacity style={styles.reelsActionBtn} onPress={handleLike}>
            <Feather name="heart" size={26} color={liked ? '#FF3B30' : '#FFFFFF'} fill={liked ? '#FF3B30' : 'transparent'} />
            <Text style={styles.reelsActionText}>{likesCount}</Text>
          </TouchableOpacity>

          {/* Views */}
          <View style={styles.reelsActionBtn}>
            <Feather name="eye" size={26} color="#FFFFFF" />
            <Text style={styles.reelsActionText}>{reel.views}</Text>
          </View>

          {/* Share */}
          <TouchableOpacity style={styles.reelsActionBtn}>
            <Feather name="share-2" size={26} color="#FFFFFF" />
            <Text style={styles.reelsActionText}>Share</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Details Overlay */}
        <View style={styles.reelsDetailsOverlay}>
          <Text style={styles.reelsStudentName}>Student Action Reel</Text>
          <Text style={styles.reelsVideoTitle}>{reel.title}</Text>
          <Text style={styles.reelsDateText}>{reel.date} • {reel.duration}</Text>
        </View>
      </View>
    </Modal>
  );
}

export default function DashboardTab({
  theme,
  isDarkMode,
  selectedSport,
  setSelectedSport,
  setHomeTab,
}) {
  const [activeChallengeIndex, setActiveChallengeIndex] = useState(0);
  const challengeScrollRef = useRef(null);
  const sportsScrollRef = useRef(null);

  // Reels state
  const [selectedReel, setSelectedReel] = useState(null);
  const [reelsModalVisible, setReelsModalVisible] = useState(false);

  const handleOpenReel = (reel) => {
    setSelectedReel(reel);
    setReelsModalVisible(true);
  };

  const handleCloseReel = () => {
    setReelsModalVisible(false);
    setSelectedReel(null);
  };

  // Auto-scroll sports cards row when selectedSport changes
  useEffect(() => {
    const idx = SPORTS_LIST.indexOf(selectedSport);
    if (idx !== -1) {
      sportsScrollRef.current?.scrollTo({
        x: idx * 212,
        animated: true,
      });
    }
  }, [selectedSport]);

  // Challenges Swiper Autoslide loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChallengeIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % CHALLENGES.length;
        challengeScrollRef.current?.scrollTo({
          x: nextIndex * (SCREEN_WIDTH - 48),
          animated: true,
        });
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.dashboardTabContent}>

      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <View style={[styles.searchInputFieldWrapper, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <Feather name="search" size={18} color={isDarkMode ? '#9CA3AF' : '#6B7280'} style={{ marginRight: 10 }} />
          <TextInput
            placeholder="Search"
            placeholderTextColor={isDarkMode ? '#9CA3AF' : '#6B7280'}
            style={[styles.searchBarInput, { color: theme.textPrimary }]}
          />
        </View>
        <TouchableOpacity
          style={[styles.searchFilterBtn, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
          activeOpacity={0.7}
        >
          <Feather name="sliders" size={18} color={isDarkMode ? '#FFFFFF' : '#111827'} />
        </TouchableOpacity>
      </View>

      {/* Challenges Swiper */}
      <View style={styles.swiperOuterContainer}>
        <ScrollView
          ref={challengeScrollRef}
          horizontal
          pagingEnabled
          decelerationRate="fast"
          snapToInterval={SCREEN_WIDTH - 48}
          snapToAlignment="center"
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 48));
            if (index >= 0 && index < CHALLENGES.length) {
              setActiveChallengeIndex(index);
            }
          }}
          style={styles.swiperScrollView}
          contentContainerStyle={styles.swiperScrollContent}
        >
          {CHALLENGES.map((challenge) => (
            <View
              key={challenge.id}
              style={[
                styles.challengeBannerCard,
                {
                  width: SCREEN_WIDTH - 48,
                  marginRight: 0, // Paging alignment
                }
              ]}
            >
              <LinearGradient
                colors={challenge.colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />

              <View style={styles.cardGlassCircle} />

              <View style={styles.challengeCardLeft}>
                <View style={styles.challengeBadgeContainer}>
                  <Text style={styles.challengeBadgeText}>{challenge.badge}</Text>
                </View>

                <Text style={styles.challengeCardTitle}>{challenge.title}</Text>
                <Text style={styles.challengeCardSubtitle}>{challenge.subtitle}</Text>

                <View style={styles.challengeAvatarStack}>
                  {challenge.avatars.map((av, avIdx) => (
                    <Image
                      key={avIdx}
                      source={av}
                      style={[
                        styles.challengeStackAvatar,
                        {
                          zIndex: 3 - avIdx,
                          marginLeft: avIdx === 0 ? 0 : -12,
                          borderColor: 'rgba(255, 255, 255, 0.4)',
                        }
                      ]}
                    />
                  ))}
                  <View style={[styles.challengeStackPlusCircle, { marginLeft: -12, zIndex: 0, borderColor: 'rgba(255, 255, 255, 0.4)' }]}>
                    <Text style={styles.challengeStackPlusText}>{challenge.plusText}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.challengeImageContainer}>
                <Image
                  source={challenge.image}
                  style={styles.challengeCardImage}
                  resizeMode="cover"
                />
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.paginationDotsContainer}>
          {CHALLENGES.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.paginationDot,
                activeChallengeIndex === idx
                  ? styles.paginationDotActive
                  : null,
              ]}
            />
          ))}
        </View>
      </View>

      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary, marginTop: 12, marginBottom: 12 }]}>
        Student Sports Progress
      </Text>

      {/* Physical Skill Evaluation Cards Slider */}
      <ScrollView
        ref={sportsScrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={212}
        snapToAlignment="start"
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / 212);
          if (index >= 0 && index < SPORTS_LIST.length) {
            setSelectedSport(SPORTS_LIST[index]);
          }
        }}
        style={styles.sportsHorizontalScroll}
        contentContainerStyle={styles.sportsHorizontalScrollContent}
      >

        {/* Speed Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Speed');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Speed' ? '#FF7E40' : theme.borderColor,
              borderWidth: selectedSport === 'Speed' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(255, 126, 64, 0.15)' }]}>
              <Feather name="zap" size={14} color="#FF7E40" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Speed</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>A+</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>95%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+2.8%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '95%', backgroundColor: '#FF7E40' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>High stride rate & acceleration</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Speed');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#FF7E40' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#FF7E40" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Hand-eye Coordination Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Hand-eye Coordination');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Hand-eye Coordination' ? '#00B4DB' : theme.borderColor,
              borderWidth: selectedSport === 'Hand-eye Coordination' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(0, 180, 219, 0.15)' }]}>
              <Feather name="eye" size={14} color="#00B4DB" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Hand-eye Coordination</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>A-</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>88%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+1.5%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '88%', backgroundColor: '#00B4DB' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Excellent ball tracking & reaction</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Hand-eye Coordination');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#00B4DB' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#00B4DB" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Balance Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Balance');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Balance' ? '#8E2DE2' : theme.borderColor,
              borderWidth: selectedSport === 'Balance' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(142, 45, 226, 0.15)' }]}>
              <Feather name="compass" size={14} color="#8E2DE2" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Balance</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>B+</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>82%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+2.1%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '82%', backgroundColor: '#8E2DE2' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Strong core stability & control</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Balance');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#8E2DE2' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#8E2DE2" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Lower Body Strength Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Lower Body Strength');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Lower Body Strength' ? '#22C55E' : theme.borderColor,
              borderWidth: selectedSport === 'Lower Body Strength' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
              <Feather name="trending-up" size={14} color="#22C55E" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Lower Body Strength</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>B</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>78%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+3.4%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '78%', backgroundColor: '#22C55E' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Explosive jump drive & power</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Lower Body Strength');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#22C55E' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#22C55E" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* BMI Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('BMI (BODY MASS INDEX)');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'BMI (BODY MASS INDEX)' ? '#FFCC00' : theme.borderColor,
              borderWidth: selectedSport === 'BMI (BODY MASS INDEX)' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(255, 204, 0, 0.15)' }]}>
              <Feather name="info" size={14} color="#FFCC00" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>BMI (BODY MASS INDEX)</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>A</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>22.4</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+0.4</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '72%', backgroundColor: '#FFCC00' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Healthy weight range for agility</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('BMI (BODY MASS INDEX)');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#FFCC00' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#FFCC00" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Upper Body Strength Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Upper Body Strength');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Upper Body Strength' ? '#FF4B2B' : theme.borderColor,
              borderWidth: selectedSport === 'Upper Body Strength' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(255, 75, 43, 0.15)' }]}>
              <Feather name="award" size={14} color="#FF4B2B" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Upper Body Strength</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>B+</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>84%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+2.2%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '84%', backgroundColor: '#FF4B2B' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Chest press & shoulder stability</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Upper Body Strength');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#FF4B2B' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#FF4B2B" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Lower Body Flexibility Card */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setSelectedSport('Lower Body Flexibility');
          }}
          style={[
            styles.sportCard,
            {
              backgroundColor: theme.cardBackground,
              borderColor: selectedSport === 'Lower Body Flexibility' ? '#EC4899' : theme.borderColor,
              borderWidth: selectedSport === 'Lower Body Flexibility' ? 2 : 1,
            },
          ]}
        >
          <View style={styles.sportCardHeader}>
            <View style={[styles.sportIconBg, { backgroundColor: 'rgba(236, 72, 153, 0.15)' }]}>
              <Feather name="sliders" size={14} color="#EC4899" />
            </View>
            <Text style={[styles.sportCardTitle, { color: theme.textPrimary }]}>Lower Body Flexibility</Text>
          </View>
          <View style={styles.sportCardScoreRow}>
            <Text style={styles.sportCardGrade}>A</Text>
            <View style={styles.scoreAndBadgeWrapper}>
              <Text style={[styles.sportCardScore, { color: theme.textPrimary }]}>90%</Text>
              <View style={styles.improvementBadge}>
                <Feather name="trending-up" size={10} color="#22C55E" />
                <Text style={styles.improvementText}>+1.9%</Text>
              </View>
            </View>
          </View>
          <View style={styles.sportProgressBarContainer}>
            <View style={[styles.sportProgressBar, { width: '90%', backgroundColor: '#EC4899' }]} />
          </View>
          <Text style={[styles.sportCardDesc, { color: theme.textSecondary }]}>Hamstring range & joint agility</Text>
          <TouchableOpacity
            style={styles.checkReportBtn}
            onPress={(e) => {
              e.stopPropagation();
              setSelectedSport('Lower Body Flexibility');
              setHomeTab('STATS');
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.checkReportText, { color: '#EC4899' }]}>Check Report</Text>
            <Feather name="arrow-right" size={11} color="#EC4899" />
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>


      {/* Tactical Analysis Section */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary, marginTop: 16 }]}>
        {selectedSport} Analysis
      </Text>
      <View style={[styles.diagramCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        {selectedSport === 'Speed' && <SpeedDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'Hand-eye Coordination' && <HandEyeCoordinationDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'Balance' && <BalanceDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'Lower Body Strength' && <LowerBodyStrengthDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'BMI (BODY MASS INDEX)' && <BMIDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'Upper Body Strength' && <UpperBodyStrengthDiagram isDarkMode={isDarkMode} />}
        {selectedSport === 'Lower Body Flexibility' && <LowerBodyFlexibilityDiagram isDarkMode={isDarkMode} />}
      </View>

      {/* Dynamic Video Drills Section */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary, marginTop: 20 }]}>
        {selectedSport} Training Videos
      </Text>
      <Text style={[styles.videoSectionDesc, { color: theme.textSecondary }]}>
        Recommended indoor and outdoor drills to improve your {selectedSport} scores based on recent performance data.
      </Text>

      {/* Indoor Videos Section */}
      <View style={styles.videoSubSectionHeader}>
        <Feather name="home" size={14} color={isDarkMode ? '#FFCC00' : '#D8232A'} style={{ marginRight: 6 }} />
        <Text style={[styles.videoSubSectionTitle, { color: theme.textPrimary }]}>Indoor Videos</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.videosHorizontalScroll}
        contentContainerStyle={styles.videosHorizontalScrollContent}
      >
        {(DRILLS_DATA[selectedSport]?.Indoor || []).map((drill) => (
          <TouchableOpacity
            key={drill.id}
            style={[styles.videoCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
            activeOpacity={0.85}
          >
            <View style={styles.videoThumbnailWrapper}>
              <Image source={drill.image} style={styles.videoThumbnail} resizeMode="cover" />
              <View style={styles.videoPlayOverlay}>
                <Feather name="play-circle" size={32} color="#FFFFFF" />
              </View>
              <View style={styles.videoDurationBadge}>
                <Text style={styles.videoDurationText}>{drill.duration}</Text>
              </View>
            </View>
            <View style={styles.videoInfoBlock}>
              <Text style={[styles.videoTitle, { color: theme.textPrimary }]} numberOfLines={1}>
                {drill.title}
              </Text>
              <View style={styles.videoImpactWrapper}>
                <Feather name="trending-up" size={10} color="#22C55E" style={{ marginRight: 3 }} />
                <Text style={styles.videoImpactText}>{drill.impact}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Outdoor Videos Section */}
      <View style={styles.videoSubSectionHeader}>
        <Feather name="compass" size={14} color={isDarkMode ? '#FFCC00' : '#D8232A'} style={{ marginRight: 6 }} />
        <Text style={[styles.videoSubSectionTitle, { color: theme.textPrimary }]}>Outdoor Videos</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.videosHorizontalScroll}
        contentContainerStyle={styles.videosHorizontalScrollContent}
      >
        {(DRILLS_DATA[selectedSport]?.Outdoor || []).map((drill) => (
          <TouchableOpacity
            key={drill.id}
            style={[styles.videoCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
            activeOpacity={0.85}
          >
            <View style={styles.videoThumbnailWrapper}>
              <Image source={drill.image} style={styles.videoThumbnail} resizeMode="cover" />
              <View style={styles.videoPlayOverlay}>
                <Feather name="play-circle" size={32} color="#FFFFFF" />
              </View>
              <View style={styles.videoDurationBadge}>
                <Text style={styles.videoDurationText}>{drill.duration}</Text>
              </View>
            </View>
            <View style={styles.videoInfoBlock}>
              <Text style={[styles.videoTitle, { color: theme.textPrimary }]} numberOfLines={1}>
                {drill.title}
              </Text>
              <View style={styles.videoImpactWrapper}>
                <Feather name="trending-up" size={10} color="#22C55E" style={{ marginRight: 3 }} />
                <Text style={styles.videoImpactText}>{drill.impact}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {/* Student Action Highlights Section (For Parents) */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary, marginTop: 20 }]}>
        Student Highlights
      </Text>
      <Text style={[styles.reelsSectionDesc, { color: theme.textSecondary }]}>
        Parents' Corner: Watch highlight clips of your child's top performance attempts.
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.reelsHorizontalScroll}
        contentContainerStyle={styles.reelsHorizontalScrollContent}
      >
        {(STUDENT_REELS[selectedSport] || []).map((reel) => (
          <TouchableOpacity
            key={reel.id}
            style={[styles.reelCard, { borderColor: theme.borderColor }]}
            activeOpacity={0.85}
            onPress={() => handleOpenReel(reel)}
          >
            <Image source={reel.thumbnail} style={styles.reelThumbnail} resizeMode="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(0, 0, 0, 0.85)']}
              style={StyleSheet.absoluteFillObject}
            />

            {/* Play overlay in center */}
            <View style={styles.reelPlayBtn}>
              <Feather name="video" size={16} color="#FFFFFF" />
            </View>

            {/* Top likes indicator */}
            <View style={styles.reelLikesBadge}>
              <Feather name="heart" size={10} color="#FFCC00" style={{ marginRight: 2 }} />
              <Text style={styles.reelLikesText}>{reel.likes}</Text>
            </View>

            {/* Bottom Details Overlay */}
            <View style={styles.reelCardInfo}>
              <Text style={styles.reelCardTitle} numberOfLines={1}>
                {reel.title}
              </Text>
              <Text style={styles.reelCardMeta}>
                {reel.duration} • {reel.views} views
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Reels Player Modal */}
      {reelsModalVisible && (
        <ReelVideoModal
          isVisible={reelsModalVisible}
          onClose={handleCloseReel}
          reel={selectedReel}
          isDarkMode={isDarkMode}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  dashboardTabContent: {
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  searchBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 4,
  },
  searchInputFieldWrapper: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginRight: 10,
  },
  searchBarInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  searchFilterBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swiperOuterContainer: {
    marginBottom: 20,
    position: 'relative',
    alignItems: 'center',
  },
  swiperScrollView: {
    width: '100%',
  },
  swiperScrollContent: {
    paddingHorizontal: 0,
  },
  challengeBannerCard: {
    height: 190,
    borderRadius: 24,
    overflow: 'hidden',
    flexDirection: 'row',
    position: 'relative',
    padding: 20,
    alignItems: 'center',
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
  challengeCardLeft: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 2,
  },
  challengeBadgeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  challengeBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  challengeCardTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '900',
    lineHeight: 22,
    marginBottom: 4,
  },
  challengeCardSubtitle: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    marginBottom: 10,
  },
  challengeAvatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  challengeStackAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  challengeStackPlusCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeStackPlusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  challengeImageContainer: {
    width: 112,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  challengeCardImage: {
    width: 112,
    height: 112,
    borderRadius: 24,
  },
  paginationDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(156, 163, 175, 0.3)',
    marginHorizontal: 3,
  },
  paginationDotActive: {
    width: 14,
    backgroundColor: '#D8232A',
  },
  sportsHorizontalScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
    marginBottom: 16,
    width: SCREEN_WIDTH,
  },
  sportsHorizontalScrollContent: {
    flexDirection: 'row',
    paddingRight: 40,
  },
  sportCard: {
    width: 240,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginRight: 12,
    marginBottom: 4,
  },
  checkReportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 0.8,
    borderTopColor: 'rgba(156, 163, 175, 0.15)',
  },
  checkReportText: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  sportCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sportIconBg: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  sportCardTitle: {
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
    flexWrap: 'wrap',
  },
  sportCardScoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scoreAndBadgeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  improvementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 6,
  },
  improvementText: {
    color: '#22C55E',
    fontSize: 9,
    fontWeight: '850',
    marginLeft: 2,
  },
  sportCardGrade: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFCC00',
  },
  sportCardScore: {
    fontSize: 13,
    fontWeight: '700',
  },
  sportProgressBarContainer: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
    width: '100%',
    marginBottom: 8,
    overflow: 'hidden',
  },
  sportProgressBar: {
    height: '100%',
    borderRadius: 4,
  },
  sportCardDesc: {
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 13,
  },
  statsSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 12,
  },
  diagramCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  chartContainer: {
    borderRadius: 24,
    borderWidth: 1,
    paddingTop: 24,
    paddingBottom: 16,
    paddingHorizontal: 20,
    marginBottom: 20,
    height: 220,
    position: 'relative',
  },
  gridLinesContainer: {
    position: 'absolute',
    top: 24,
    bottom: 40,
    left: 20,
    right: 20,
    justifyContent: 'space-between',
    zIndex: 0,
  },
  gridLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 10,
  },
  gridLineLabel: {
    width: 35,
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '700',
    textAlign: 'right',
    paddingRight: 6,
  },
  gridLine: {
    flex: 1,
    height: 0.8,
    opacity: 0.5,
  },
  barsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginLeft: 35,
    height: '100%',
    paddingBottom: 20,
    zIndex: 1,
  },
  barColumn: {
    alignItems: 'center',
    width: '12%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barWrapper: {
    flex: 1,
    width: 14,
    backgroundColor: 'rgba(156, 163, 175, 0.1)',
    borderRadius: 7,
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
  },
  barFill: {
    width: '100%',
    borderRadius: 7,
  },
  barTooltip: {
    position: 'absolute',
    top: -18,
    backgroundColor: 'rgba(18, 19, 22, 0.85)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 2,
  },
  barTooltipText: {
    fontSize: 7.5,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  barLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 6,
  },
  aiTipsBox: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  aiTipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  aiTipsTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 8,
  },
  aiTipsText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: 12,
  },
  aiTipsActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  aiTipsActionText: {
    color: '#D8232A',
    fontSize: 12,
    fontWeight: '700',
    marginRight: 4,
  },
  videoSectionDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: 14,
  },
  videoSubSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 10,
  },
  videoSubSectionTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  videosHorizontalScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
    marginBottom: 20,
    width: SCREEN_WIDTH,
  },
  videosHorizontalScrollContent: {
    flexDirection: 'row',
    paddingRight: 40,
  },
  videoCard: {
    width: 220,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  videoThumbnailWrapper: {
    height: 110,
    width: '100%',
    position: 'relative',
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
  },
  videoPlayOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoDurationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  videoDurationText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  videoInfoBlock: {
    padding: 10,
  },
  videoTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 4,
  },
  videoImpactWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoImpactText: {
    color: '#22C55E',
    fontSize: 10,
    fontWeight: '800',
  },
  reelsSectionDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: 14,
  },
  reelsHorizontalScroll: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
    marginBottom: 20,
    width: SCREEN_WIDTH,
  },
  reelsHorizontalScrollContent: {
    flexDirection: 'row',
    paddingRight: 40,
  },
  reelCard: {
    width: 120,
    height: 190,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000000',
  },
  reelThumbnail: {
    width: '100%',
    height: '100%',
  },
  reelPlayBtn: {
    position: 'absolute',
    top: '40%',
    left: '38%',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
  },
  reelLikesBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 8,
  },
  reelLikesText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  reelCardInfo: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
  },
  reelCardTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 2,
  },
  reelCardMeta: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 8,
    fontWeight: '600',
  },
  reelsModalContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  reelsBackButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  reelsSideActions: {
    position: 'absolute',
    bottom: 120,
    right: 16,
    alignItems: 'center',
    zIndex: 10,
  },
  reelsActionBtn: {
    alignItems: 'center',
    marginBottom: 20,
    width: 50,
  },
  reelsActionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  reelsDetailsOverlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 80,
    zIndex: 10,
  },
  reelsStudentName: {
    color: '#FFCC00',
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  reelsVideoTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  reelsDateText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
