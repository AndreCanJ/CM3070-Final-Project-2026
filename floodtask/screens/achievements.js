import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function Achievements({ route = {} }) {
  const params = route?.params || {};

  const points = params.points || 0;
  const badges = params.badges || [];
  const progress = params.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const data = [
    {
      name: 'You are well prepared!',
      desc: 'Complete the emergency checklist',
      progress: progress.checklistCompleted ? 100 : 0,
      badgeName: 'Prepared!',
      icon: '🎒',
    },
    {
      name: 'Knowledge is power!',
      desc: 'Read 3 alerts',
      progress: Math.min(((progress.alertsRead || 0) / 3) * 100, 100),
      badgeName: 'Well Read!',
      icon: '🚨',
    },
    {
      name: 'I am flood aware!',
      desc: 'Score 2 or more in quiz',
      progress: Math.min(((progress.quizScore || 0) / 2) * 100, 100),
      badgeName: 'Flood Aware',
      icon: '🌊',
    },
    {
      name: 'Perfect Score!',
      desc: 'Get full marks in quiz',
      progress:
        progress.quizScore === 4
          ? 100
          : Math.min(((progress.quizScore || 0) / 4) * 100, 100),
      badgeName: 'Quiz Master',
      icon: '🏆',
    },
    {
      name: 'Resourceful!',
      desc: 'View the resources page',
      progress: progress.resourcesViewed ? 100 : 0,
      badgeName: 'Resource Explorer',
      icon: '📘',
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.subtitle}>
          Track your flood preparedness progress and unlock badges.
        </Text>

        <View style={styles.pointsCard}>
          <Text style={styles.pointsLabel}>Total Points</Text>
          <Text style={styles.pointsValue}>⭐ {points}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Unlocked Badges</Text>
          {badges.length > 0 ? (
            <View style={styles.badgesWrap}>
              {badges.map((badge, index) => (
                <View key={index} style={styles.badgeChip}>
                  <Text style={styles.badgeChipText}>🏅 {badge}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No badges unlocked yet.</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badge Progress</Text>
          {data.map((item, index) => {
            const earned = item.progress >= 100;

            return (
              <View
                key={index}
                style={[styles.card, earned ? styles.earnedCard : styles.lockedCard]}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>
                    {earned ? '🏅' : '🔒'} {item.name}
                  </Text>
                  <Text style={styles.cardIcon}>{item.icon}</Text>
                </View>

                <Text style={styles.cardDesc}>{item.desc}</Text>
                <Text style={styles.cardBadgeName}>Badge: {item.badgeName}</Text>

                <View style={styles.progressBarBackground}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${item.progress}%` },
                    ]}
                  />
                </View>

                <Text style={styles.percentText}>
                  {Math.floor(item.progress)}% complete
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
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
    textAlign: 'center',
    color: '#1F2D3D',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#5D6D7E',
    fontSize: 14,
    marginBottom: 20,
  },
  pointsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  pointsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 12,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badgeChip: {
    backgroundColor: '#E8F0FF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 8,
  },
  badgeChipText: {
    color: '#324A5F',
    fontWeight: '600',
  },
  emptyText: {
    color: '#7B8794',
    fontStyle: 'italic',
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  earnedCard: {
    backgroundColor: '#DFF6E4',
  },
  lockedCard: {
    backgroundColor: '#FFFFFF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2D3D',
    flex: 1,
  },
  cardIcon: {
    fontSize: 22,
    marginLeft: 10,
  },
  cardDesc: {
    fontSize: 13,
    color: '#5D6D7E',
    marginBottom: 4,
  },
  cardBadgeName: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 10,
    fontWeight: '500',
  },
  progressBarBackground: {
    height: 10,
    backgroundColor: '#D6DBDF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
    borderRadius: 8,
  },
  percentText: {
    marginTop: 8,
    fontSize: 12,
    color: '#34495E',
    fontWeight: '600',
  },
});