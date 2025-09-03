import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  TextInput,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { database } from "../firebase";  // <== Correct import path here
import { ref, set, get, child } from "firebase/database";

export default function SetMedication({ route }) {
  const { day, slotId, slotLabel } = route.params;

  const [customTime, setCustomTime] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const dbRef = ref(database);
        const snapshot = await get(child(dbRef, `medications/${day}/${slotId}`));
        if (snapshot.exists()) {
          const data = snapshot.val();
          setCustomTime(data.customTime || null);
          setNotes(data.notes || "");
        }
      } catch (error) {
        console.log("Firebase read error:", error);
      }
    }
    fetchData();
  }, []);

  const handleTimeChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) {
      const timeStr = selectedDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setCustomTime(timeStr);
    }
  };

  const handleSave = async () => {
    try {
      await set(ref(database, `medications/${day}/${slotId}`), {
        customTime,
        notes,
        updatedAt: Date.now(),
      });
      Alert.alert("Saved!", `Medication data saved to Firebase.`);
    } catch (error) {
      Alert.alert("Error", "Failed to save data.");
      console.log("Firebase save error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <MaterialCommunityIcons name="pill" size={28} color="#4A90E2" />
        <Text style={styles.header}>
          {day} - {slotLabel}
        </Text>
      </View>

      <Text style={styles.sub}>Slot ID: {slotId}</Text>

      <TouchableOpacity
        style={styles.customButton}
        onPress={() => setShowPicker(true)}
      >
        <MaterialCommunityIcons name="clock-outline" size={20} color="#fff" />
        <Text style={styles.customText}>
          {customTime ? `Time: ${customTime}` : "+ Add Custom Time"}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode="time"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleTimeChange}
        />
      )}

      <Text style={styles.notesLabel}>Custom Notes</Text>
      <TextInput
        style={styles.textInput}
        multiline
        placeholder="Add your notes or instructions here..."
        value={notes}
        onChangeText={setNotes}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <MaterialCommunityIcons
          name="content-save-outline"
          size={20}
          color="#fff"
        />
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef3f7",
    padding: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  sub: {
    fontSize: 16,
    marginBottom: 20,
    color: "#666",
  },
  customButton: {
    flexDirection: "row",
    backgroundColor: "#4A90E2",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
    marginBottom: 25,
  },
  customText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  notesLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    marginBottom: 8,
  },
  textInput: {
    height: 100,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#333",
    textAlignVertical: "top",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 30,
  },
  saveButton: {
    flexDirection: "row",
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
