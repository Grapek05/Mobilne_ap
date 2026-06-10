import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from "react-native";
import { User } from "../types/User";
import { useFetch } from "../hooks/useFetch";

export default function UsersScreen() {
    const { data: users, isLoading, error } = useFetch<User[]>("https://jsonplaceholder.typicode.com/users");

    if (isLoading) return <View style={styles.centered}><ActivityIndicator size="large" /><Text style={styles.infoText}>Ładowanie użytkowników...</Text></View>;
    if (error) return <View style={styles.centered}><Text style={styles.errorText}>{error}</Text></View>;
    if (!isLoading && !error && users?.length === 0) return <View style={styles.centered}><Text>Brak danych do wyświetlenia.</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Użytkownicy</Text>
            <FlatList
                data={users ?? []}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Pressable onPress={() => console.log("Kliknięto:", item.id)} style={styles.card}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.username}>@{item.username}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                    </Pressable>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f2f2f2", paddingTop: 20 }, header:
        { fontSize: 24, fontWeight: "bold", marginHorizontal: 12, marginBottom: 12 }, centered: { flex: 1, justifyContent: "center", alignItems: "center" },
    infoText: { marginTop: 12, fontSize: 16 }, errorText: { fontSize: 16, color: "red", textAlign: "center" }, card: {
        backgroundColor: "#fff", padding: 16,
        marginHorizontal: 12, marginVertical: 6, borderRadius: 10, elevation: 2
    }, name: { fontSize: 18, fontWeight: "bold" },
    username: { fontSize: 14, color: "#666", marginTop: 4 }, email: { fontSize: 14, color: "#333", marginTop: 8 }
});