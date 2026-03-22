import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

export default function Settings({ navigation, route }) {
  const points = route?.params?.points || 0;
  const badges = route?.params?.badges || [];
  const progress = route?.params?.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const [locationEnabled, setLocationEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const resetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset points, badges, and achievement progress?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            navigation.navigate('Home', {
              points: 0,
              badges: [],
              progress: {
                checklistCompleted: false,
                alertsRead: 0,
                quizScore: 0,
                resourcesViewed: false,
              },
            });
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>
          Adjust your preferences and manage your flood preparedness progress.
        </Text>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Current Profile</Text>
          <Text style={styles.summaryText}>⭐ Points: {points}</Text>
          <Text style={styles.summaryText}>🏅 Badges: {badges.length}</Text>
          <Text style={styles.summaryText}>
            📈 Checklist Completed: {progress.checklistCompleted ? 'Yes' : 'No'}
          </Text>
          <Text style={styles.summaryText}>
            🚨 Alerts Read: {progress.alertsRead}
          </Text>
          <Text style={styles.summaryText}>
            🧠 Quiz Score: {progress.quizScore}
          </Text>
          <Text style={styles.summaryText}>
            📘 Resources Viewed: {progress.resourcesViewed ? 'Yes' : 'No'}
          </Text>
        </View>

        <View style={styles.settingsCard}>
          <View style={styles.row}>
            <View>
              <Text style={styles.label}>Enable Location</Text>
              <Text style={styles.helper}>
                Use location-based preparedness support
              </Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.status}>
                {locationEnabled ? 'ON' : 'OFF'}
              </Text>
              <Switch
                value={locationEnabled}
                onValueChange={setLocationEnabled}
              />
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View>
              <Text style={styles.label}>Notifications</Text>
              <Text style={styles.helper}>
                Receive flood alerts and reminders
              </Text>
            </View>
            <View style={styles.rowRight}>
              <Text style={styles.status}>
                {notificationsEnabled ? 'ON' : 'OFF'}
              </Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={resetProgress}>
          <Text style={styles.resetText}>Reset Progress</Text>
        </TouchableOpacity>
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
    marginBottom: 8,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2D3D',
  },
  subtitle: {
    textAlign: 'center',
    color: '#5D6D7E',
    fontSize: 14,
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 10,
  },
  summaryText: {
    color: '#4B5563',
    marginBottom: 6,
    lineHeight: 20,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2D3D',
    marginBottom: 4,
  },
  helper: {
    fontSize: 12,
    color: '#6B7280',
    maxWidth: 220,
  },
  status: {
    marginRight: 10,
    fontWeight: 'bold',
    color: '#324A5F',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  resetButton: {
    backgroundColor: '#E74C3C',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 20,
    alignItems: 'center',
  },
  resetText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});