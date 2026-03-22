import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Animated,
  ScrollView,
} from 'react-native';

export default function ResourcesScreen({ navigation, route }) {
  const points = route?.params?.points || 0;
  const badges = route?.params?.badges || [];
  const progress = route?.params?.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const [userType, setUserType] = useState('Pedestrian');

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const earnBadge = () => {
    let newPoints = points;
    let newBadges = [...badges];
    let newProgress = {
      ...progress,
      resourcesViewed: true,
    };

    if (!newBadges.includes('Resource Explorer')) {
      newBadges.push('Resource Explorer');
      newPoints += 5;
    }

    navigation.navigate('Home', {
      points: newPoints,
      badges: newBadges,
      progress: newProgress,
    });
  };

  const getTips = () => {
    if (userType === 'Motorist') {
      return [
        'Avoid flooded roads above kerb height',
        'Drive slowly only if absolutely necessary',
        'Do not restart a stalled vehicle in floodwater',
        'Move to higher ground immediately if conditions worsen',
      ];
    }

    if (userType === 'Homeowner') {
      return [
        'Move valuables and appliances to higher ground',
        'Turn off electricity before evacuation if it is safe to do so',
        'Ensure nearby drains are not blocked',
        'Prepare emergency food, water, and medication',
      ];
    }

    return [
      'Avoid walking into floodwater',
      'Move to higher ground immediately',
      'Do not walk in fast-moving water',
      'Use a stick or stable object to check ground safety',
    ];
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.title}>Flood Safety Guide</Text>
          <Text style={styles.subtitleText}>
            Explore safety guidance and earn progress for learning flood preparedness.
          </Text>

          <View style={styles.selectorCard}>
            <Text style={styles.sectionTitle}>Choose Your Situation</Text>

            <View style={styles.selector}>
              <AnimatedButton
                text="🚶 Pedestrian"
                style={[
                  styles.selectorButton,
                  userType === 'Pedestrian' && styles.selectorButtonActive,
                ]}
                textStyle={[
                  styles.selectorText,
                  userType === 'Pedestrian' && styles.selectorTextActive,
                ]}
                onPress={() => setUserType('Pedestrian')}
              />
              <AnimatedButton
                text="🚗 Motorist"
                style={[
                  styles.selectorButton,
                  userType === 'Motorist' && styles.selectorButtonActive,
                ]}
                textStyle={[
                  styles.selectorText,
                  userType === 'Motorist' && styles.selectorTextActive,
                ]}
                onPress={() => setUserType('Motorist')}
              />
              <AnimatedButton
                text="🏠 Homeowner"
                style={[
                  styles.selectorButton,
                  userType === 'Homeowner' && styles.selectorButtonActive,
                ]}
                textStyle={[
                  styles.selectorText,
                  userType === 'Homeowner' && styles.selectorTextActive,
                ]}
                onPress={() => setUserType('Homeowner')}
              />
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Guidance for: {userType}</Text>
            {getTips().map((tip, i) => (
              <Text key={i} style={styles.tip}>
                • {tip}
              </Text>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            <Text style={styles.tip}>🚨 SPF (Singapore Police Force): 999</Text>
            <Text style={styles.tip}>🚑 Ambulance / Fire: 995</Text>
            <Text style={styles.tip}>🌧️ PUB Flood Hotline: 1800-284-6600</Text>
            <Text style={styles.tip}>📢 SCDF Non-Emergency: 1777</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Support & Community Help</Text>
            <Text style={styles.tip}>
              • Check on neighbours during floods where possible
            </Text>
            <Text style={styles.tip}>
              • Inform loved ones if you are affected by a flood event
            </Text>
            <Text style={styles.tip}>• Share verified alerts only</Text>
            <Text style={styles.tip}>• Follow official agency updates</Text>
          </View>

          <View style={styles.rewardCard}>
            <Text style={styles.rewardTitle}>Badge Reward</Text>
            <Text style={styles.rewardName}>🏅 Resource Explorer</Text>
            <Text style={styles.rewardSubtext}>
              Unlock by reviewing the flood safety guidance
            </Text>
            <Text style={styles.rewardPoints}>+5 points</Text>
          </View>

          <AnimatedButton
            text="✅ Mark as Learned"
            style={styles.rewardBtn}
            textStyle={styles.rewardBtnText}
            onPress={earnBadge}
          />
        </Animated.View>
      </View>
    </ScrollView>
  );
}

function AnimatedButton({ text, onPress, style, textStyle }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>
        <Text style={textStyle}>{text}</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F7FB',
    paddingVertical: 30,
    paddingHorizontal: 16,
  },
  contentBox: {
    width: '100%',
    maxWidth: 420,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#1F2D3D',
  },
  subtitleText: {
    textAlign: 'center',
    color: '#5D6D7E',
    fontSize: 14,
    marginBottom: 20,
  },
  selectorCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
  },
  selector: {
    marginTop: 6,
  },
  selectorButton: {
    backgroundColor: '#F0F2F5',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  selectorButtonActive: {
    backgroundColor: '#6C63FF',
  },
  selectorText: {
    color: '#1F2D3D',
    fontWeight: '600',
  },
  selectorTextActive: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1F2D3D',
    fontSize: 17,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
  },
  tip: {
    marginBottom: 8,
    color: '#4B5563',
    lineHeight: 20,
  },
  rewardCard: {
    backgroundColor: '#EAF4FF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 2,
  },
  rewardTitle: {
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 6,
    fontSize: 17,
  },
  rewardName: {
    color: '#324A5F',
    fontWeight: '700',
    marginBottom: 6,
  },
  rewardSubtext: {
    color: '#5D6D7E',
    marginBottom: 6,
  },
  rewardPoints: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  rewardBtn: {
    backgroundColor: '#2ECC71',
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 14,
    marginBottom: 8,
  },
  rewardBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});