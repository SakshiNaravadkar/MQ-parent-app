import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SPORTS_LIST = [
  'Speed',
  'Hand-eye Coordination',
  'Balance',
  'Lower Body Strength',
  'BMI (BODY MASS INDEX)',
  'Upper Body Strength',
  'Lower Body Flexibility',
];

const HOTSPOTS = {
  Head: {
    title: 'Cognitive Focus & Reaction',
    score: '92%',
    status: 'Excellent',
    desc: 'High alertness and rapid visual-motor reaction times. Perfect for tactical pivots.',
    color: '#22C55E',
  },
  Chest: {
    title: 'Cardiopulmonary Capacity',
    score: '78%',
    status: 'Optimal',
    desc: 'VO2 max estimated at 48 ml/kg/min. Strong aerobic foundation for endurance drills.',
    color: '#FFCC00',
  },
  Core: {
    title: 'Trunk Stability & Core Power',
    score: '85%',
    status: 'Excellent',
    desc: 'Powers rotation, balance, and core pivots essential for soccer kicks and tennis swings.',
    color: '#22C55E',
  },
  Legs: {
    title: 'Lower Body Explosive Power',
    score: '64%',
    status: 'Needs Training',
    desc: 'Slight muscle imbalance detected in left hamstring. Focus on single-leg squats.',
    color: '#FF9933',
  },
};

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

const SPORT_REPORTS = {
  'Speed': {
    title: 'Sprint & Acceleration Report',
    params: [
      { name: 'Max Sprint Velocity', value: '7.8', unit: 'm/s', status: 'Excellent', color: '#FF7E40', desc: 'Top speed recorded during the 30m sprint test.', icon: 'zap' },
      { name: 'Reaction Time', value: '142', unit: 'ms', status: 'Optimal', color: '#22C55E', desc: 'Time taken to initiate movement after the start signal.', icon: 'clock' },
      { name: 'Sprint Endurance', value: '88%', unit: 'Index', status: 'Good', color: '#3B82F6', desc: 'Ability to maintain top velocity across multiple trials.', icon: 'activity' },
      { name: 'Stride Frequency', value: '4.2', unit: 'steps/s', status: 'High', color: '#FF7E40', desc: 'Average step rate during maximum acceleration.', icon: 'repeat' }
    ],
    vitals: [
      { name: 'Peak Sprint HR', value: '172', unit: 'bpm', status: 'Normal Max', color: '#22C55E', desc: 'Highest heart rate recorded during sprint tests.' },
      { name: 'HR Recovery (1 min)', value: '45', unit: 'bpm drop', status: 'Excellent', color: '#22C55E', desc: 'Heart rate recovery speed after high-intensity runs.' }
    ]
  },
  'Hand-eye Coordination': {
    title: 'Visual Tracking & Reaction Report',
    params: [
      { name: 'Target Accuracy', value: '94%', unit: '', status: 'Excellent', color: '#00B4DB', desc: 'Percentage of successful catches in the coordination grid.', icon: 'target' },
      { name: 'Visual Latency', value: '180', unit: 'ms', status: 'Fast', color: '#22C55E', desc: 'Eye-to-hand tracking delay under rapid stimulation.', icon: 'eye' },
      { name: 'Bilateral Coordination', value: '91%', unit: 'Index', status: 'Optimal', color: '#3B82F6', desc: 'Symmetry in response speed between left and right hands.', icon: 'activity' },
      { name: 'Focus Convergence', value: '86%', unit: 'Score', status: 'High Focus', color: '#00B4DB', desc: 'Ability to sustain attention during rapid target trials.', icon: 'award' }
    ],
    vitals: [
      { name: 'Active Focus HR', value: '84', unit: 'bpm', status: 'Stable', color: '#22C55E', desc: 'Heart rate during cognitive coordination tests.' },
      { name: 'Cognitive Load FBS', value: '96', unit: 'mg/dL', status: 'Normal', color: '#22C55E', desc: 'Fasting glucose levels supporting mental stamina.' }
    ]
  },
  'Balance': {
    title: 'Postural Stability & Core Report',
    params: [
      { name: 'Sway Deviation', value: '1.8', unit: 'mm', status: 'Optimal', color: '#8E2DE2', desc: 'Average center-of-mass sway during single-leg balance.', icon: 'compass' },
      { name: 'Core Stability Index', value: '86/100', unit: '', status: 'Strong', color: '#22C55E', desc: 'Overall rating of core muscles engaging to hold posture.', icon: 'cpu' },
      { name: 'Dynamic Balance', value: '82%', unit: 'Index', status: 'Good', color: '#3B82F6', desc: 'Balance retention during directional ladder runs.', icon: 'activity' },
      { name: 'Ankle Joint Stability', value: '78%', unit: 'Score', status: 'Moderate', color: '#8E2DE2', desc: 'Strength of supporting ligaments in the ankle joint.', icon: 'sliders' }
    ],
    vitals: [
      { name: 'Resting Balance HR', value: '68', unit: 'bpm', status: 'Stable', color: '#22C55E', desc: 'Heart rate during static balance stance tests.' },
      { name: 'Blood Pressure', value: '118/78', unit: 'mmHg', status: 'Normal', color: '#22C55E', desc: 'Resting BP indicating healthy circulatory support.' }
    ]
  },
  'Lower Body Strength': {
    title: 'Explosive Leg Power Report',
    params: [
      { name: 'Squat 1-Rep Max', value: '105', unit: 'kg', status: 'Strong', color: '#22C55E', desc: 'Estimated maximum squat lift load based on reps.', icon: 'trending-up' },
      { name: 'Vertical Jump', value: '65', unit: 'cm', status: 'Excellent', color: '#FF7E40', desc: 'Height reached during explosive squat jumps.', icon: 'award' },
      { name: 'Explosive Drive Power', value: '92%', unit: 'Index', status: 'High Power', color: '#3B82F6', desc: 'Rate of force development during jump liftoff.', icon: 'zap' },
      { name: 'Leg Muscle Mass', value: '24.2', unit: 'kg', status: 'Optimal', color: '#22C55E', desc: 'Total muscular tissue load in both legs combined.', icon: 'activity' }
    ],
    vitals: [
      { name: 'Post-Lift Heart Rate', value: '144', unit: 'bpm', status: 'Normal Lift', color: '#22C55E', desc: 'Cardiac response immediately following max squat reps.' },
      { name: 'Lactate Threshold', value: '4.2', unit: 'mmol/L', status: 'Good', color: '#22C55E', desc: 'Systemic endurance threshold during heavy lifting.' }
    ]
  },
  'BMI (BODY MASS INDEX)': {
    title: 'Body Composition Report',
    params: [
      { name: 'Body Mass Index (BMI)', value: '22.4', unit: 'kg/m²', status: 'Normal Range', color: '#FFCC00', desc: 'Body mass ratio indicating a healthy weight range.', icon: 'info' },
      { name: 'Body Fat Percentage', value: '14.8%', unit: '', status: 'Athletic Range', color: '#FFCC00', desc: 'Percentage of adipose tissue relative to total mass.', icon: 'pie-chart' },
      { name: 'Basal Metabolism (BMR)', value: '1,740', unit: 'kcal/d', status: 'High Metabolic Rate', color: '#E11D48', desc: 'Resting caloric expenditure rate of body tissue.', icon: 'zap' },
      { name: 'Skeletal Muscle Mass', value: '58.2', unit: 'kg', status: 'Optimal', color: '#3B82F6', desc: 'Total mass of voluntary muscles supporting skeleton.', icon: 'cpu' }
    ],
    vitals: [
      { name: 'FBS (Blood Sugar)', value: '116', unit: 'mg/dL', status: 'Elevated ⚠️', color: '#EF4444', desc: 'Fasting blood glucose indicating slight insulin resistance.' },
      { name: 'HbA1c', value: '5.5', unit: '%', status: 'Good Control', color: '#22C55E', desc: 'Long-term average glucose levels over past 90 days.' }
    ]
  },
  'Upper Body Strength': {
    title: 'Upper Limb Tension & Strength Report',
    params: [
      { name: 'Push-Up Max (1 min)', value: '48', unit: 'reps', status: 'Excellent', color: '#FF4B2B', desc: 'Max push-up repetitions maintaining proper form.', icon: 'award' },
      { name: 'Grip Strength', value: '42', unit: 'kg', status: 'Optimal', color: '#8E2DE2', desc: 'Maximum crushing force measured by hand dynamometer.', icon: 'cpu' },
      { name: 'Pull-Up Max', value: '12', unit: 'reps', status: 'Good', color: '#00B4DB', desc: 'Max full-extension pull-ups achieved in one set.', icon: 'zap' },
      { name: 'Chest Press Ratio', value: '1.2', unit: 'x Body wt', status: 'High', color: '#FF4B2B', desc: 'Bench press strength relative to overall body weight.', icon: 'activity' }
    ],
    vitals: [
      { name: 'Cardiac Output', value: '5.2', unit: 'L/min', status: 'Optimal', color: '#22C55E', desc: 'Volume of blood pumped by the heart per minute.' },
      { name: 'Resting Heart Rate', value: '72', unit: 'bpm', status: 'Stable', color: '#22C55E', desc: 'Resting pulse rate supporting upper body activity.' }
    ]
  },
  'Lower Body Flexibility': {
    title: 'Range of Motion & Joint Flexibility Report',
    params: [
      { name: 'Sit & Reach Range', value: '+14', unit: 'cm', status: 'Excellent', color: '#EC4899', desc: 'Distance reached forward relative to baseline toe level.', icon: 'sliders' },
      { name: 'Hamstring Angle Limit', value: '115°', unit: '', status: 'Optimal', color: '#22C55E', desc: 'Max leg extension angle in straight leg raise test.', icon: 'award' },
      { name: 'Hip Rotation Range', value: '45°', unit: 'ROM', status: 'Good', color: '#3B82F6', desc: 'Active range of motion in external hip rotations.', icon: 'activity' },
      { name: 'Lower Back ROM', value: '38°', unit: 'ROM', status: 'Optimal', color: '#EC4899', desc: 'Flexibility of lumbar vertebrae during forward flexion.', icon: 'compass' }
    ],
    vitals: [
      { name: 'Flexibility Stance HR', value: '70', unit: 'bpm', status: 'Stable', color: '#22C55E', desc: 'Heart rate recorded during prolonged deep stretch tests.' },
      { name: 'Diastolic BP', value: '78', unit: 'mmHg', status: 'Normal', color: '#22C55E', desc: 'Resting diastolic pressure supporting tissue elasticity.' }
    ]
  }
};

export default function StatsTab({
  theme,
  isDarkMode,
  selectedSport,
  setSelectedSport,
  setHomeTab,
}) {
  const [statsBodyLayer, setStatsBodyLayer] = useState('Muscular');
  const [activeHotspot, setActiveHotspot] = useState('Core');
  const sportsScrollRef = useRef(null);

  // Auto-scroll sports cards row and sync 3D body parameters when selectedSport changes
  useEffect(() => {
    const idx = SPORTS_LIST.indexOf(selectedSport);
    if (idx !== -1) {
      sportsScrollRef.current?.scrollTo({
        x: idx * 212,
        animated: true,
      });
    }

    // Auto sync 3D model anatomical layer and hotspot
    switch (selectedSport) {
      case 'Speed':
        setStatsBodyLayer('Muscular');
        setActiveHotspot('Legs');
        break;
      case 'Hand-eye Coordination':
        setStatsBodyLayer('Nervous');
        setActiveHotspot('Head');
        break;
      case 'Balance':
        setStatsBodyLayer('Muscular');
        setActiveHotspot('Core');
        break;
      case 'Lower Body Strength':
        setStatsBodyLayer('Skeletal');
        setActiveHotspot('Legs');
        break;
      case 'BMI (BODY MASS INDEX)':
        setStatsBodyLayer('Full body');
        setActiveHotspot('Chest');
        break;
      case 'Upper Body Strength':
        setStatsBodyLayer('Muscular');
        setActiveHotspot('Chest');
        break;
      case 'Lower Body Flexibility':
        setStatsBodyLayer('Skeletal');
        setActiveHotspot('Legs');
        break;
      default:
        break;
    }
  }, [selectedSport]);

  return (
    <View style={styles.statsTabContent}>
      
      {/* Back Header Row */}
      <View style={styles.backHeaderRow}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}
          onPress={() => setHomeTab('DASHBOARD')}
          activeOpacity={0.7}
        >
          <Feather name="chevron-left" size={20} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.backHeaderTitle, { color: theme.textPrimary }]}>Physical Analysis Report</Text>
      </View>

      {/* Body System Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.bodySystemChipsContainer}
        contentContainerStyle={styles.bodySystemChipsContent}
      >
        {['Full body', 'Skin', 'Muscular', 'Skeletal', 'Organs', 'Vascular', 'Nervous', 'Lymphatic'].map((layer) => (
          <TouchableOpacity
            key={layer}
            style={[
              styles.bodySystemChipBtn,
              statsBodyLayer === layer ? styles.bodySystemChipBtnActive : { backgroundColor: theme.cardBackground, borderColor: theme.borderColor },
            ]}
            onPress={() => setStatsBodyLayer(layer)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.bodySystemChipLabel,
                statsBodyLayer === layer ? styles.bodySystemChipLabelActive : { color: theme.textSecondary },
              ]}
            >
              {layer}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 3D Human Body Model Chamber (Holographic Card) */}
      <View style={[styles.bodyVisualizationCard, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        
        {/* Glowing holographic ambient elements */}
        <View style={styles.holoRing1} />
        <View style={styles.holoRing2} />
        <View style={styles.holoGlowBlue} />
        
        {/* Anatomical Image */}
        <Image
          source={
            statsBodyLayer === 'Muscular'
              ? require('../assets/body_muscular.png')
              : statsBodyLayer === 'Skeletal'
              ? require('../assets/body_skeletal.png')
              : statsBodyLayer === 'Organs'
              ? require('../assets/body_organs.png')
              : statsBodyLayer === 'Nervous'
              ? require('../assets/body_nervous.png')
              : require('../assets/body_silhouette.png')
          }
          style={styles.anatomicalImage}
          resizeMode="contain"
        />

        {/* Interactive Hotspots */}
        {/* Head Hotspot */}
        <TouchableOpacity
          style={[styles.hotspotDot, { top: '12%', left: '50%' }]}
          onPress={() => setActiveHotspot('Head')}
          activeOpacity={0.7}
        >
          <View style={[styles.hotspotPulse, { borderColor: activeHotspot === 'Head' ? '#FFCC00' : '#22C55E' }]} />
          <View style={[styles.hotspotCore, { backgroundColor: activeHotspot === 'Head' ? '#FFCC00' : '#22C55E' }]} />
        </TouchableOpacity>

        {/* Chest Hotspot */}
        <TouchableOpacity
          style={[styles.hotspotDot, { top: '26%', left: '46%' }]}
          onPress={() => setActiveHotspot('Chest')}
          activeOpacity={0.7}
        >
          <View style={[styles.hotspotPulse, { borderColor: activeHotspot === 'Chest' ? '#FFCC00' : '#22C55E' }]} />
          <View style={[styles.hotspotCore, { backgroundColor: activeHotspot === 'Chest' ? '#FFCC00' : '#22C55E' }]} />
        </TouchableOpacity>

        {/* Core Hotspot */}
        <TouchableOpacity
          style={[styles.hotspotDot, { top: '38%', left: '51%' }]}
          onPress={() => setActiveHotspot('Core')}
          activeOpacity={0.7}
        >
          <View style={[styles.hotspotPulse, { borderColor: activeHotspot === 'Core' ? '#FFCC00' : '#22C55E' }]} />
          <View style={[styles.hotspotCore, { backgroundColor: activeHotspot === 'Core' ? '#FFCC00' : '#22C55E' }]} />
        </TouchableOpacity>

        {/* Legs Hotspot */}
        <TouchableOpacity
          style={[styles.hotspotDot, { top: '68%', left: '42%' }]}
          onPress={() => setActiveHotspot('Legs')}
          activeOpacity={0.7}
        >
          <View style={[styles.hotspotPulse, { borderColor: activeHotspot === 'Legs' ? '#FFCC00' : '#22C55E' }]} />
          <View style={[styles.hotspotCore, { backgroundColor: activeHotspot === 'Legs' ? '#FFCC00' : '#22C55E' }]} />
        </TouchableOpacity>
      </View>

      {/* HUD Info Box */}
      {activeHotspot && HOTSPOTS[activeHotspot] && (
        <View style={[styles.hotspotHudBox, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
          <View style={styles.hotspotHudHeader}>
            <View style={styles.hotspotTitleWrapper}>
              <View style={[styles.hotspotColorIndicator, { backgroundColor: HOTSPOTS[activeHotspot].color }]} />
              <Text style={[styles.hotspotHudTitle, { color: theme.textPrimary }]}>
                {HOTSPOTS[activeHotspot].title}
              </Text>
            </View>
            <View style={styles.hotspotScoreWrapper}>
              <Text style={[styles.hotspotHudScore, { color: HOTSPOTS[activeHotspot].color }]}>
                {HOTSPOTS[activeHotspot].score}
              </Text>
              <Text style={styles.hotspotHudScoreLabel}>
                {HOTSPOTS[activeHotspot].status}
              </Text>
            </View>
          </View>
          <Text style={[styles.hotspotHudDesc, { color: theme.textSecondary }]}>
            {HOTSPOTS[activeHotspot].desc}
          </Text>
        </View>
      )}

      {/* Sports Skill Cards Slider */}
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
        </TouchableOpacity>
      </ScrollView>



      {/* AI Coach Insights */}
      <View style={[styles.aiTipsBox, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
        <View style={styles.aiTipsHeader}>
          <Feather name="sparkles" size={16} color="#FFCC00" />
          <Text style={[styles.aiTipsTitle, { color: theme.textPrimary }]}>AI Coach Insights</Text>
        </View>
        <Text style={[styles.aiTipsText, { color: theme.textSecondary }]}>
          Nikolas shows outstanding lower body strength and jump explosive power (92%). However, single-leg shuttle balance training is recommended to enhance defensive pivots in basketball and avoid muscle strain.
        </Text>
        <View style={styles.aiTipsActionBtn}>
          <Text style={styles.aiTipsActionText}>Book agility session</Text>
          <Feather name="arrow-right" size={12} color="#D8232A" />
        </View>
      </View>

      {/* Parameters Section (Dynamic) */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary }]}>
        {SPORT_REPORTS[selectedSport]?.title || 'Body Composition (3D Analysis)'}
      </Text>
      
      <View style={styles.paramsGrid}>
        {(SPORT_REPORTS[selectedSport]?.params || []).map((param, pIdx) => (
          <View key={pIdx} style={[styles.paramCard3D, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
            <View style={styles.paramCardHeader}>
              <Text style={styles.paramCardTitle}>{param.name}</Text>
              <Feather name={param.icon || 'activity'} size={16} color={param.color} />
            </View>
            <Text style={[styles.paramCardValue, { color: theme.textPrimary }]}>
              {param.value} <Text style={styles.paramCardUnit}>{param.unit}</Text>
            </Text>
            <View style={styles.paramStatusBadge}>
              <Text style={[styles.paramStatusText, { color: param.color }]}>{param.status}</Text>
            </View>
            
            {param.name === 'Body Mass Index (BMI)' ? (
              <>
                {/* BMI Progress Line Slider (INCREASED HEIGHT) */}
                <View style={styles.sliderTrack}>
                  <View style={[styles.sliderTrackUnderweight, { flex: 18.5 }]} />
                  <View style={[styles.sliderTrackNormal, { flex: 6.5 }]} />
                  <View style={[styles.sliderTrackOverweight, { flex: 5 }]} />
                  <View style={[styles.sliderTrackObese, { flex: 10 }]} />
                  {/* Needle Indicator at 22.4 (INCREASED HEIGHT) */}
                  <View style={[styles.sliderNeedle, { left: '48%' }]} />
                </View>
                <View style={styles.sliderLabelsRow}>
                  <Text style={styles.sliderLabel}>18.5</Text>
                  <Text style={styles.sliderLabel}>25</Text>
                  <Text style={styles.sliderLabel}>30</Text>
                </View>
              </>
            ) : null}

            <Text style={[styles.paramCardDesc, { color: theme.textSecondary, marginTop: param.name === 'Body Mass Index (BMI)' ? 10 : 0 }]}>
              {param.desc}
            </Text>
          </View>
        ))}
      </View>

      {/* Vitals Section (Dynamic) */}
      <Text style={[styles.statsSectionTitle, { color: theme.textPrimary }]}>Clinical Vitals Relevance</Text>

      <View style={styles.vitalsRow}>
        {(SPORT_REPORTS[selectedSport]?.vitals || []).map((vital, vIdx) => (
          <View key={vIdx} style={[styles.vitalTile, { backgroundColor: theme.cardBackground, borderColor: theme.borderColor }]}>
            <Text style={styles.vitalLabel}>{vital.name}</Text>
            <Text style={[styles.vitalVal, { color: vital.color }]}>
              {vital.value} <Text style={styles.vitalUnit}>{vital.unit}</Text>
            </Text>
            <View style={styles.paramStatusBadge}>
              <Text style={[styles.paramStatusText, { color: vital.color, fontSize: 9, fontWeight: '850' }]}>
                {vital.status}
              </Text>
            </View>
            <Text style={[styles.vitalRangeText, { marginTop: 4 }]}>
              {vital.desc}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.assignTestsBtn, { backgroundColor: '#3B82F6', borderColor: '#3B82F6' }]}
        activeOpacity={0.8}
      >
        <Text style={styles.assignTestsBtnText}>Assign medical tests</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  statsTabContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    width: '100%',
  },
  backHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 4,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  backHeaderTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  bodySystemChipsContainer: {
    marginBottom: 16,
    width: '100%',
  },
  bodySystemChipsContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bodySystemChipBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  bodySystemChipBtnActive: {
    backgroundColor: '#FFCC00',
    borderColor: '#FFCC00',
  },
  bodySystemChipLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  bodySystemChipLabelActive: {
    color: '#121316',
  },
  bodyVisualizationCard: {
    height: 380,
    borderRadius: 24,
    position: 'relative',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
  },
  holoRing1: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 204, 0, 0.08)',
    transform: [{ scaleY: 0.3 }, { translateY: 220 }],
  },
  holoRing2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.15)',
    transform: [{ scaleY: 0.25 }, { translateY: 280 }],
  },
  holoGlowBlue: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    bottom: -30,
    opacity: 0.8,
  },
  anatomicalImage: {
    width: '90%',
    height: '92%',
    opacity: 0.95,
  },
  hotspotDot: {
    position: 'absolute',
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -14,
    marginTop: -14,
  },
  hotspotPulse: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    opacity: 0.7,
  },
  hotspotCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  hotspotHudBox: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  hotspotHudHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  hotspotTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotspotColorIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  hotspotHudTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  hotspotScoreWrapper: {
    alignItems: 'flex-end',
  },
  hotspotHudScore: {
    fontSize: 16,
    fontWeight: '900',
  },
  hotspotHudScoreLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  hotspotHudDesc: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  statsSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 12,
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
    width: 200,
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginRight: 12,
    marginBottom: 4,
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
  paramsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  paramCard3D: {
    width: '48%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
    justifyContent: 'space-between',
  },
  paramCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  paramCardTitle: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '700',
    flex: 1,
    marginRight: 4,
  },
  paramCardValue: {
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 4,
  },
  paramCardUnit: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  paramStatusBadge: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  paramStatusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  paramCardDesc: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500',
  },
  sliderTrack: {
    height: 12,
    borderRadius: 6,
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 6,
    position: 'relative',
    overflow: 'visible',
  },
  sliderTrackUnderweight: {
    backgroundColor: '#3B82F6',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  sliderTrackNormal: {
    backgroundColor: '#22C55E',
  },
  sliderTrackOverweight: {
    backgroundColor: '#FFCC00',
  },
  sliderTrackObese: {
    backgroundColor: '#EF4444',
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  sliderNeedle: {
    position: 'absolute',
    width: 4,
    height: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    top: -3,
    borderWidth: 1,
    borderColor: '#000000',
    zIndex: 5,
  },
  sliderLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  sliderLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  vitalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  vitalTile: {
    width: '48%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  vitalLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '700',
    letterSpacing: 0.2,
    marginBottom: 6,
  },
  vitalVal: {
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  vitalUnit: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  vitalRangeBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 2,
    marginBottom: 6,
    overflow: 'hidden',
  },
  vitalRangeIndicator: {
    height: '100%',
    borderRadius: 2,
  },
  vitalRangeText: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  assignTestsBtn: {
    width: '100%',
    height: 52,
    borderRadius: 26,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 24,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  assignTestsBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
