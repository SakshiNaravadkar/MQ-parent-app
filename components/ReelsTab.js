import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { VideoView, useVideoPlayer } from 'expo-video';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Available viewport height = Total Screen Height (since top header is hidden and bottom floats over video)
const REEL_HEIGHT = SCREEN_HEIGHT;

const REELS_FEED = [
  { id: 1, studentName: 'Rahul Kumar', school: 'Candor International School', sport: 'Speed', title: 'Sprint Acceleration Start', date: 'Jun 18, 2026', duration: '15s', views: '142', likes: '34', videoUrl: require('../assets/video.mp4') },
  { id: 2, studentName: 'Aanya Sharma', school: 'Candor International School', sport: 'Hand-eye Coordination', title: 'Tennis Wall Volley Trial', date: 'Jun 17, 2026', duration: '18s', views: '98', likes: '21', videoUrl: require('../assets/video.mp4') },
  { id: 3, studentName: 'Kabir Singh', school: 'Candor International School', sport: 'Balance', title: 'Single-Leg Balance Board Hold', date: 'Jun 16, 2026', duration: '25s', views: '87', likes: '19', videoUrl: require('../assets/video.mp4') },
  { id: 4, studentName: 'Ishaan Verma', school: 'Candor International School', sport: 'Lower Body Strength', title: '18 inch Box Jump Max Height', date: 'Jun 13, 2026', duration: '12s', views: '210', likes: '52', videoUrl: require('../assets/video.mp4') },
  { id: 5, studentName: 'Diya Patel', school: 'Candor International School', sport: 'Upper Body Strength', title: 'Max Rep Pushup Assessment', date: 'Jun 11, 2026', duration: '22s', views: '185', likes: '45', videoUrl: require('../assets/video.mp4') },
];

function ReelItem({ reel, isActive }) {
  const videoSource = reel.videoUrl || require('../assets/video.mp4');
  
  // Initialize video player
  const player = useVideoPlayer(videoSource, (playerInstance) => {
    playerInstance.loop = true;
    playerInstance.muted = false;
    if (isActive) {
      playerInstance.play();
    } else {
      playerInstance.pause();
    }
  });

  // Control playback based on active status
  React.useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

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
    <View style={styles.reelContainer}>
      {/* Video Viewport */}
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        showsPlaybackControls={false}
        contentFit="cover"
      />

      {/* Dark Vignette Overlay at the bottom for readability */}
      <LinearGradient
        colors={['transparent', 'rgba(0, 0, 0, 0.45)', 'rgba(0, 0, 0, 0.85)']}
        style={styles.bottomVignette}
      />

      {/* Right side social overlay */}
      <View style={styles.reelsSideActions}>
        {/* Like */}
        <TouchableOpacity style={styles.reelsActionBtn} onPress={handleLike}>
          <Feather name="heart" size={28} color={liked ? '#FF3B30' : '#FFFFFF'} fill={liked ? '#FF3B30' : 'transparent'} />
          <Text style={styles.reelsActionText}>{likesCount}</Text>
        </TouchableOpacity>

        {/* Views */}
        <View style={styles.reelsActionBtn}>
          <Feather name="eye" size={28} color="#FFFFFF" />
          <Text style={styles.reelsActionText}>{reel.views}</Text>
        </View>

        {/* Share */}
        <TouchableOpacity style={styles.reelsActionBtn}>
          <Feather name="share-2" size={28} color="#FFFFFF" />
          <Text style={styles.reelsActionText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Details Overlay */}
      <View style={styles.reelsDetailsOverlay}>
        <Text style={styles.reelsStudentName}>@{reel.studentName.replace(/\s+/g, '').toLowerCase()}</Text>
        <Text style={styles.reelsSchoolText}>{reel.school}</Text>
        <Text style={styles.reelsVideoTitle}>{reel.title}</Text>
        <Text style={styles.reelsDateText}>{reel.sport} • {reel.date} • {reel.duration}</Text>
      </View>
    </View>
  );
}

export default function ReelsTab({ theme, isDarkMode }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View style={styles.reelsTabContent}>
      {/* Vertical Pager Scroll Feed */}
      <ScrollView
        vertical
        pagingEnabled
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.y / REEL_HEIGHT);
          if (index >= 0 && index < REELS_FEED.length) {
            setActiveIndex(index);
          }
        }}
        style={styles.feedScrollView}
      >
        {REELS_FEED.map((reel, index) => (
          <ReelItem
            key={reel.id}
            reel={reel}
            isActive={index === activeIndex}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  reelsTabContent: {
    width: SCREEN_WIDTH,
    height: REEL_HEIGHT,
    backgroundColor: '#000000',
  },
  feedScrollView: {
    flex: 1,
  },
  reelContainer: {
    width: SCREEN_WIDTH,
    height: REEL_HEIGHT,
    position: 'relative',
    backgroundColor: '#000000',
  },
  bottomVignette: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 180,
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
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  reelsDetailsOverlay: {
    position: 'absolute',
    bottom: 110,
    left: 20,
    right: 80,
    zIndex: 10,
  },
  reelsStudentName: {
    color: '#FFCC00',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 2,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  reelsSchoolText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  reelsVideoTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  reelsDateText: {
    color: 'rgba(229, 231, 235, 0.8)',
    fontSize: 11,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
