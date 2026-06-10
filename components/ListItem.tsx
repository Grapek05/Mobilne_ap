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
        { backgroundColor: isWorkshop ? "#1e2b22" : "#1e1e1e" }, // Zmiana koloru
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
  container: { padding: 16, marginHorizontal: 12, marginVertical: 8, borderRadius: 12, elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 4 },
  title: { fontSize: 18, fontWeight: "bold", color: "#ffffff", flex: 1 },
  categoryBadge: { backgroundColor: "#332940", color: "#bb86fc", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 12, fontWeight: "bold", overflow: "hidden" },
  speaker: { fontSize: 14, color: "#bbbbbb", marginBottom: 8, fontStyle: "italic" },
  detailsRow: { flexDirection: "row", justifyContent: "space-between" },
  location: { fontSize: 12, color: "#03dac6", fontWeight: "600" },
  date: { fontSize: 12, color: "#9e9e9e" }
});