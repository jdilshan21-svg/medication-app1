// screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const daysOfWeek = [
  'Monday', 'Tuesday', 'Wednesday',
  'Thursday', 'Friday', 'Saturday', 'Sunday',
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>💊 Weekly Medication Tracker</Text>

      {daysOfWeek.map((day, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => navigation.navigate(day)}
          activeOpacity={0.85}
          style={styles.cardWrapper}
        >
          <LinearGradient
            colors={['#ffffff', '#f1f4f8']}
            start={[0, 0]}
            end={[1, 1]}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons
                name="calendar-month-outline"
                size={26}
                color="#4A90E2"
              />
              <Text style={styles.dayText}>{day}</Text>
            </View>

            <View style={styles.reminderSection}>
              <Text style={styles.reminderText}>No reminders set</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 60,
    backgroundColor: '#e8eff5',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#34495e',
  },
  cardWrapper: {
    borderRadius: 28,
    marginBottom: 20,
    overflow: 'hidden',
    ...Platform.select({
      android: { elevation: 6 },
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 8,
      },
    }),
  },
  card: {
    borderRadius: 28,
    padding: 24,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 12,
  },
  dayText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2c3e50',
  },
  reminderSection: {
    marginTop: 8,
  },
  reminderText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
});
