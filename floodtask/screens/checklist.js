import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function Checklist({ navigation, route }) {
  const points = route?.params?.points || 0;
  const badges = route?.params?.badges || [];
  const progress = route?.params?.progress || {
    checklistCompleted: false,
    alertsRead: 0,
    quizScore: 0,
    resourcesViewed: false,
  };

  const [items, setItems] = useState({
    water: false,
    flashlight: false,
    radio: false,
    firstAidKit: false,
    dryFood: false,
    batteries: false,
    documents: false,
    phoneCharger: false,
  });

  const toggleItem = (item) => {
    setItems((prevItems) => ({
      ...prevItems,
      [item]: !prevItems[item],
    }));
  };

  const checkedCount = Object.values(items).filter(Boolean).length;
  const totalItems = Object.keys(items).length;
  const completionPercent = Math.floor((checkedCount / totalItems) * 100);

  const completeChecklist = () => {
    const allChecked = Object.values(items).every((value) => value === true);

    let newPoints = points;
    let newBadges = [...badges];
    let newProgress = {
      ...progress,
      checklistCompleted: allChecked,
    };

    if (allChecked && !newBadges.includes('Prepared!')) {
      newBadges.push('Prepared!');
      newPoints += 20;
    }

    navigation.navigate('Home', {
      points: newPoints,
      badges: newBadges,
      progress: newProgress,
    });
  };

  const checklistItems = [
    { key: 'water', label: 'Water Bottles' },
    { key: 'flashlight', label: 'Flashlight' },
    { key: 'radio', label: 'Battery Radio' },
    { key: 'firstAidKit', label: 'First Aid Kit' },
    { key: 'dryFood', label: 'Dry Food' },
    { key: 'batteries', label: 'Extra Batteries' },
    { key: 'documents', label: 'Important Documents (Passports and health documents)' },
    { key: 'phoneCharger', label: 'Phone Charger / Power Bank' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>Emergency Checklist</Text>
        <Text style={styles.subtitle}>
          Build your emergency kit and unlock the preparedness badge.
        </Text>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Checklist Progress</Text>
          <Text style={styles.progressText}>
            {checkedCount} / {totalItems} items completed
          </Text>

          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${completionPercent}%` },
              ]}
            />
          </View>

          <Text style={styles.percentText}>{completionPercent}%</Text>
        </View>

        <View style={styles.rewardCard}>
          <Text style={styles.rewardTitle}>Badge Reward</Text>
          <Text style={styles.rewardText}>🏅 Prepared!</Text>
          <Text style={styles.rewardSubtext}>
            Awarded when all checklist items are completed.
          </Text>
          <Text style={styles.rewardPoints}>+20 points</Text>
        </View>

        <View style={styles.listCard}>
          {checklistItems.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.itemButton,
                items[item.key] && styles.itemButtonChecked,
              ]}
              onPress={() => toggleItem(item.key)}
            >
              <Text style={styles.itemText}>
                {items[item.key] ? '✅' : '⬜'} {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={completeChecklist}
        >
          <Text style={styles.completeButtonText}>Complete Task</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          Complete all items to earn your preparedness badge and update your
          achievements progress.
        </Text>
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
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    elevation: 3,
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
  percentText: {
    marginTop: 8,
    fontWeight: '600',
    color: '#34495E',
    textAlign: 'right',
  },
  rewardCard: {
    backgroundColor: '#EAF4FF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    elevation: 2,
  },
  rewardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 6,
  },
  rewardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#324A5F',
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
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
    elevation: 2,
  },
  itemButton: {
    backgroundColor: '#F1F3F6',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  itemButtonChecked: {
    backgroundColor: '#DFF6E4',
  },
  itemText: {
    fontSize: 15,
    color: '#1F2D3D',
    fontWeight: '500',
  },
  completeButton: {
    backgroundColor: '#2ECC71',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 13,
    lineHeight: 20,
  },
});