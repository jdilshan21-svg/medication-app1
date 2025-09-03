// screens/Monday.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const timeSlots = [
  { id: 'id16', label: 'Morning', icon: 'weather-sunset' },
  { id: 'id17', label: 'Noon', icon: 'silverware-fork-knife' },
  { id: 'id18', label: 'Night', icon: 'weather-night' },
];
const day = 'Saturday';

export default function Monday({ navigation }) {
  const day = 'Saturday';

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{day}'s Reminders</Text>
      {timeSlots.map((slot) => (
        <TouchableOpacity
          key={slot.id}
          style={styles.card}
          onPress={() =>
            navigation.navigate('SetMedication', {
              day,
              slotId: slot.id,
              slotLabel: slot.label,
            })
          }
        >
          <View style={styles.cardHeader}>
            <MaterialCommunityIcons name={slot.icon} size={24} color="#4A90E2" />
            <Text style={styles.slotText}>{slot.label}</Text>
          </View>
          <Text style={styles.note}>No medication set</Text>
          <Text style={styles.idText}>Slot ID: {slot.id}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  slotText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A90E2',
  },
  note: {
    fontSize: 14,
    color: '#666',
    marginTop: 6,
  },
  idText: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },
});
