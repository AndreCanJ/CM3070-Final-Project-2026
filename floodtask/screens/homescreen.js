import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
  Animated,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Platform,
} from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function homescreen({ navigation, route }) {
  const [locationLabel, setLocationLabel] = useState('Detecting location...');
  const [loadingLocation, setLoadingLocation] = useState(true);

  useEffect(() => {
    getUserLocation();
    prepareNotifications();
  }, []);

  const prepareNotifications = async () => {
    try {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }
    } catch (error) {
      console.log('Notification channel setup error:', error);
    }
  };

  const getUserLocation = async () => {
    try {
      setLoadingLocation(true);

      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled) {
        setLocationLabel('Location services are disabled');
        setLoadingLocation(false);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setLocationLabel('Location permission denied');
        setLoadingLocation(false);
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = position.coords;

      try {
        const address = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (address && address.length > 0) {
          const place = address[0];
          const area =
            place.district ||
            place.subregion ||
            place.city ||
            place.region ||
            'Singapore';

          setLocationLabel(`${area}, Singapore`);
        } else {
          setLocationLabel(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        }
      } catch (geoError) {
        setLocationLabel(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      }
    } catch (error) {
      setLocationLabel('Unable to detect location');
    } finally {
      setLoadingLocation(false);
    }
  };

  const schedulePreparednessReminder = async () => {
    try {
      const currentPermissions = await Notifications.getPermissionsAsync();
      let status = currentPermissions.status;

      if (status !== 'granted') {
        const requested = await Notifications.requestPermissionsAsync();
        status = requested.status;
      }

      if (status !== 'granted') {
        Alert.alert(
          'Notifications Disabled',
          'Notification permission was not granted on this device.'
        );
        return;
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'FloodTask Reminder',
          body: 'Review your emergency checklist and flood safety guidance.',
          sound: true,
        },
        trigger: {
          type: 'timeInterval',
          seconds: 5,
          repeats: false,
        },
      });

      Alert.alert(
        'Reminder Scheduled',
        `Notification scheduled successfully. ID: ${notificationId}`
      );
    } catch (error) {
      console.log('scheduleNotificationAsync error:', error);
      Alert.alert(
        'Notification Error',
        `The local notification could not be scheduled.\n\n${String(error)}`
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <View style={styles.header}>
          <Text style={styles.title}>FloodTask SG</Text>
          <Text style={styles.subtitle}>Stay Prepared, Stay Safe</Text>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.sectionTitle}>Current Flood Status</Text>
          <Text style={styles.statusLevel}>Low Risk</Text>
          <Text style={styles.statusText}>
            No active flood emergency has been triggered or detected.
          </Text>
          <Text style={styles.statusText}>
            Continue monitoring alerts, review safety guidance, and complete preparedness tasks.
          </Text>

          <View style={styles.locationRow}>
            {loadingLocation && (
              <ActivityIndicator size="small" color="#EFFFF2" style={styles.loader} />
            )}
            <Text style={styles.location}>Location: {locationLabel}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actionsGrid}>
          <Action
            icon="📞"
            label="Emergency Contacts"
            color="#FF5A5F"
            onPress={() =>
              Alert.alert(
                'Emergency Contacts',
                'Police: 999\ Fire: 995\.'
              )
            }
          />

          <Action
            icon="📍"
            label="Evacuation Advice"
            color="#FF8C42"
            onPress={() =>
              Alert.alert(
                'Evacuation Advice',
                'Move to higher ground, avoid canals and flooded roads, and follow official emergency instructions.'
              )
            }
          />

          <Action
            icon="🏠"
            label="Shelter Guidance"
            color="#4D88FF"
            onPress={() =>
              Alert.alert(
                'Shelter Guidance',
                'Seek safe indoor shelter or a higher-level location. Avoid underground spaces if necessary.'
              )
            }
          />

          <Action
            icon="⚡"
            label="Electrical Safety"
            color="#F4B400"
            onPress={() =>
              Alert.alert(
                'Electrical Safety',
                'In outdoor areas, remember to stay away from exposed electrical outlets.'
              )
            }
          />

          <Action
            icon="🔔"
            label="Test Reminder"
            color="#6C63FF"
            onPress={schedulePreparednessReminder}
          />
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Flood Preparedness Reminder</Text>
          <Text style={styles.infoText}>
            Use the tabs below to read alerts, review resources, complete the emergency checklist, and track your badge progress in Achievements.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function Action({ icon, label, color, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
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
      <Animated.View
        style={[
          styles.action,
          { backgroundColor: color, transform: [{ scale }] },
        ]}
      >
        <Text style={styles.actionIcon}>{icon}</Text>
        <Text style={styles.actionText}>{label}</Text>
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
  header: {
    backgroundColor: '#0077B6',
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 18,
    marginBottom: 18,
    alignItems: 'center',
    elevation: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  subtitle: {
    color: '#E0F4FF',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 12,
  },
  statusCard: {
    backgroundColor: '#2ECC71',
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
  },
  statusLevel: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  statusText: {
    color: '#F4FFF7',
    marginBottom: 6,
    lineHeight: 20,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  loader: {
    marginRight: 8,
  },
  location: {
    fontStyle: 'italic',
    color: '#EFFFF2',
    flexShrink: 1,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  action: {
    width: '48%',
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginBottom: 12,
    minHeight: 110,
    justifyContent: 'center',
    elevation: 2,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    elevation: 2,
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 8,
  },
  infoText: {
    color: '#4B5563',
    lineHeight: 21,
    fontSize: 14,
  },
});