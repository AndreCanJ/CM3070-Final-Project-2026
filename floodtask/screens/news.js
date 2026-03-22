import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function NewsScreen({ navigation, route }) {
  const points = route?.params?.points || 0;
  const badges = route?.params?.badges || [];
  const progress = route?.params?.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const [readItems, setReadItems] = useState([]);

  const alerts = [
    {
      id: 1,
      text: '⚠️ Heavy rainfall expected across Singapore. Avoid low-lying areas.',
      severity: 'high',
    },
    {
      id: 2,
      text: '🌧️ PUB advises monitoring water levels in canals and drains.',
      severity: 'medium',
    },
    {
      id: 3,
      text: '⚠️ Flash flood risk in urban zones with poor drainage.',
      severity: 'high',
    },
    {
      id: 4,
      text: '🚧 Drainage improvement works ongoing in several districts.',
      severity: 'low',
    },
    {
      id: 5,
      text: '🌊 Avoid walking or driving through floodwaters for safety.',
      severity: 'high',
    },
    {
      id: 6,
      text: '📢 Stay tuned to official updates from national weather services.',
      severity: 'medium',
    },
    {
      id: 7,
      text: '🏠 Residents advised to secure belongings during heavy rain.',
      severity: 'low',
    },
  ];

  const markAsRead = (id) => {
    if (!readItems.includes(id)) {
      setReadItems((prev) => [...prev, id]);
    }
  };

  const readProgressPercent = Math.min((readItems.length / 3) * 100, 100);

  const claimRewards = () => {
    let newBadges = [...badges];
    let newPoints = points;
    let newProgress = {
      ...progress,
      alertsRead: Math.max(progress.alertsRead || 0, readItems.length),
    };

    if (readItems.length > 0) {
      newPoints += readItems.length * 2;
    }

    if (readItems.length >= 3 && !newBadges.includes('Well Read!')) {
      newBadges.push('Well Read!');
    }

    navigation.navigate('Home', {
      points: newPoints,
      badges: newBadges,
      progress: newProgress,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <View style={styles.header}>
          <Text style={styles.title}>News & Alerts</Text>
          <Text style={styles.subtitle}>
            Stay updated with flood risks and safety information
          </Text>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Awareness Progress</Text>
          <Text style={styles.progressText}>
            Alerts Read: {readItems.length} / 3
          </Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${readProgressPercent}%` }]}
            />
          </View>

          <Text style={styles.progressPercent}>
            {Math.floor(readProgressPercent)}%
          </Text>

          <View style={styles.rewardBox}>
            <Text style={styles.rewardTitle}>Badge Reward</Text>
            <Text style={styles.rewardText}>🏅 Well Read!</Text>
            <Text style={styles.rewardSubtext}>
              Unlock by reading at least 3 alerts
            </Text>
          </View>
        </View>

        {alerts.map((item) => {
          const isRead = readItems.includes(item.id);
          let bgColor = '#FFFFFF';

          if (item.severity === 'high') bgColor = '#FFE0B2';
          if (item.severity === 'medium') bgColor = '#FFF3CD';
          if (item.severity === 'low') bgColor = '#EAF4FF';
          if (isRead) bgColor = '#DFF6E4';

          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.card, { backgroundColor: bgColor }]}
              onPress={() => markAsRead(item.id)}
            >
              <Text style={styles.cardText}>{item.text}</Text>
              <Text style={styles.severityText}>
                Severity: {item.severity.toUpperCase()}
              </Text>
              {isRead && <Text style={styles.readTag}>✔ Read</Text>}
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity style={styles.rewardBtn} onPress={claimRewards}>
          <Text style={styles.rewardButtonText}>Claim Awareness Rewards</Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Reminder</Text>
          <Text style={styles.infoText}>
            Stay tuned to this space for future updates!
          </Text>
          <Text style={styles.infoText}>
            For official information, refer to the PUB Flood Service website.
          </Text>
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
  header: {
    backgroundColor: '#0077B6',
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
    alignItems: 'center',
    elevation: 2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: '#E0F4FF',
    textAlign: 'center',
    fontSize: 14,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },
  progressTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 6,
  },
  progressText: {
    color: '#5D6D7E',
    marginBottom: 10,
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#D6DBDF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
    borderRadius: 8,
  },
  progressPercent: {
    marginTop: 8,
    textAlign: 'right',
    color: '#34495E',
    fontWeight: '600',
  },
  rewardBox: {
    marginTop: 14,
    backgroundColor: '#F4F7FB',
    borderRadius: 12,
    padding: 12,
  },
  rewardTitle: {
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 4,
  },
  rewardText: {
    color: '#324A5F',
    fontWeight: '700',
    marginBottom: 4,
  },
  rewardSubtext: {
    color: '#5D6D7E',
    fontSize: 13,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 1,
  },
  cardText: {
    color: '#1F2D3D',
    lineHeight: 21,
  },
  severityText: {
    marginTop: 8,
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
  },
  readTag: {
    marginTop: 8,
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  rewardBtn: {
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  rewardButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    elevation: 1,
  },
  infoTitle: {
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    marginBottom: 6,
    color: '#4B5563',
    lineHeight: 19,
  },
});