import { RouteProp } from "@react-navigation/native";
import { StyleSheet, Text, View } from "react-native";
import { RootStackParamList } from "../types/Navigation";

type DetailsScreenRouteProp = RouteProp<RootStackParamList, "Details">;
type DetailsScreenProps = {
  route: DetailsScreenRouteProp;
};

export default function DetailsScreen({ route }: DetailsScreenProps) {
  const { id, title, description, location, time, date, category } = route.params; 

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.categoryBadge}>{category}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.label}>Lokalizacja:</Text>
          <Text style={styles.value}>📍 {location}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Data:</Text>
          <Text style={styles.value}>📅 {date}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Godzina:</Text>
          <Text style={styles.value}>⏰ {time}</Text>
        </View>

        <Text style={styles.idInfo}>ID w bazie: {id}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f2f2f2", padding: 20 },
  card: { backgroundColor: "#fff", padding: 24, borderRadius: 16, width: "100%", elevation: 5, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6 },
  categoryBadge: { alignSelf: "flex-start", backgroundColor: "#e3f2fd", color: "#1565c0", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, fontSize: 12, fontWeight: "bold", marginBottom: 10, overflow: "hidden" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10, color: "#333" },
  description: { fontSize: 16, color: "#666", marginBottom: 20, fontStyle: "italic" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, borderTopWidth: 1, borderColor: "#eee" },
  label: { fontSize: 16, fontWeight: "600", color: "#444" },
  value: { fontSize: 16, color: "#4A90E2", fontWeight: "bold" },
  idInfo: { marginTop: 20, fontSize: 12, color: "#999", textAlign: "right" }
});