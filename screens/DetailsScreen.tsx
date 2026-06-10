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
      <View style={styles.banner}>
        <Text style={styles.categoryBadge}>{category}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.description}>{description}</Text>
        
        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>📍 Lokalizacja</Text>
            <Text style={styles.value}>{location}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>📅 Data</Text>
            <Text style={styles.value}>{date}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>⏰ Godzina</Text>
            <Text style={styles.value}>{time}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.idInfo}>ID: {id}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  banner: { backgroundColor: "#1e1e1e", paddingTop: 60, paddingBottom: 40, paddingHorizontal: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, elevation: 8 },
  content: { flex: 1, padding: 24, marginTop: 10 },
  categoryBadge: { alignSelf: "flex-start", backgroundColor: "#332940", color: "#bb86fc", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, fontSize: 14, fontWeight: "bold", marginBottom: 16, overflow: "hidden" },
  title: { fontSize: 32, fontWeight: "900", color: "#ffffff", lineHeight: 40 },
  description: { fontSize: 18, color: "#dddddd", marginBottom: 30, fontStyle: "italic", lineHeight: 28 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 16, justifyContent: "space-between" },
  gridItem: { backgroundColor: "#1e1e1e", padding: 16, borderRadius: 16, width: "47%", marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "600", color: "#bbbbbb", marginBottom: 8 },
  value: { fontSize: 18, color: "#03dac6", fontWeight: "bold" },
  footer: { marginTop: "auto", paddingTop: 20, borderTopWidth: 1, borderColor: "#333333", alignItems: "center" },
  idInfo: { fontSize: 14, color: "#666666", fontWeight: "bold" }
});