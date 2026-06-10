import { View, Text, StyleSheet, Pressable } from "react-native";
import { Event } from "../types/Event";

type ListItemProps = { event: Event; onPress: () => void; };

export default function ListItem({ event, onPress }: ListItemProps) {
  // Dynamiczny kolor karty 
  const isWorkshop = event.category.toLowerCase() === "warsztaty";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: isWorkshop ? "#e8f5e9" : "#ffffff" }, // Zmiana koloru
        pressed && { opacity: 0.7 }
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.categoryBadge}>{event.category}</Text>
      </View>
      <Text style={styles.speaker}>🗣️ {event.speaker}</Text>
      <View style={styles.detailsRow}>
        <Text style={styles.location}>📍 {event.location}</Text>
        <Text style={styles.date}>📅 {event.date}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, marginHorizontal: 12, marginVertical: 8, borderRadius: 12, elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
  title: { fontSize: 18, fontWeight: "bold", color: "#333", flex: 1 },
  categoryBadge: { backgroundColor: "#e3f2fd", color: "#1565c0", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 12, fontWeight: "bold", overflow: "hidden" },
  speaker: { fontSize: 14, color: "#666", marginBottom: 8, fontStyle: "italic" },
  detailsRow: { flexDirection: "row", justifyContent: "space-between" },
  location: { fontSize: 12, color: "#4A90E2", fontWeight: "600" },
  date: { fontSize: 12, color: "#777" }
});