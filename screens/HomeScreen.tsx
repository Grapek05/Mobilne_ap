import { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/Navigation";
import { Event } from "../types/Event";
import { events as initialEvents } from "../data/events";
import ListItem from "../components/ListItem";

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [events, setEvents] = useState<Event[]>(initialEvents);

  const addEvent = (newEvent: Omit<Event, "id">) => {
    const eventToAdd: Event = { id: Date.now(), ...newEvent };
    setEvents((prevEvents) => [eventToAdd, ...prevEvents]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Text style={styles.header}>Odkrywaj wydarzenia</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navScroll} contentContainerStyle={styles.navScrollContent}>
          <TouchableOpacity style={styles.navChip} onPress={() => navigation.navigate("Users")}>
            <Text style={styles.navChipText}>👥 Użytkownicy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navChip} onPress={() => navigation.navigate("Todos")}>
            <Text style={styles.navChipText}>✅ Zadania</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navChip} onPress={() => navigation.navigate("ApiPosts")}>
            <Text style={styles.navChipText}>🌐 API Posty</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navChip} onPress={() => navigation.navigate("FavoritePosts")}>
            <Text style={styles.navChipText}>⭐ Ulubione posty</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }: { item: Event }) => (
          <ListItem event={item} onPress={() => navigation.navigate("Details", item)} />
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("AddEvent", { onAddEvent: addEvent })}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  topSection: { paddingTop: 60, paddingBottom: 15, backgroundColor: "#1e1e1e", borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
  header: { fontSize: 28, fontWeight: "900", color: "#ffffff", paddingHorizontal: 20, marginBottom: 16 },
  navScroll: { flexGrow: 0 },
  navScrollContent: { paddingHorizontal: 16, gap: 10 },
  navChip: { backgroundColor: "#332940", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: "#bb86fc" },
  navChipText: { color: "#bb86fc", fontWeight: "bold", fontSize: 14 },
  listContent: { paddingTop: 16, paddingBottom: 100 },
  fab: { position: "absolute", bottom: 30, right: 30, backgroundColor: "#03dac6", width: 64, height: 64, borderRadius: 32, justifyContent: "center", alignItems: "center", elevation: 8, shadowColor: "#03dac6", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
  fabText: { fontSize: 32, color: "#121212", fontWeight: "bold" }
});