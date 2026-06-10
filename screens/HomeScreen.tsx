import { useState } from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";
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
      <View style={styles.headerRow}>
        <Text style={styles.header}>Wydarzenia</Text>
        <View style={{ gap: 5 }}>
          <Button title="👥 Użytkownicy" onPress={() => navigation.navigate("Users")} />
          <Button title="✅ Zadania (To-Do)" onPress={() => navigation.navigate("Todos")} />
          <Button title="🌐 API Posty" onPress={() => navigation.navigate("ApiPosts")} />
          <Button title="+ Dodaj" onPress={() => navigation.navigate("AddEvent", { onAddEvent: addEvent })} />
          <Button title="Pokaż ulubione posty" onPress={() => navigation.navigate("FavoritePosts")} />
        </View>
      </View>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }: { item: Event }) => (
          <ListItem event={item} onPress={() => navigation.navigate("Details", item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", paddingTop: 10 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginHorizontal: 16, marginBottom: 12 },
  header: { fontSize: 24, fontWeight: "bold", color: "#222" },
});