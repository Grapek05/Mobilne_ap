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
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Pressable onPress={() => console.log("Kliknięto:", item.id)} style={styles.card}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
                        </View>
                        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.username}>@{item.username}</Text>
                    </Pressable>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" }, 
    header: { fontSize: 28, fontWeight: "900", marginHorizontal: 20, marginVertical: 20, color: "#ffffff" }, 
    centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#121212" },
    infoText: { marginTop: 12, fontSize: 16, color: "#bbbbbb" }, errorText: { fontSize: 16, color: "#cf6679", textAlign: "center" }, 
    listContent: { paddingHorizontal: 10, paddingBottom: 20 },
    row: { justifyContent: "space-between", paddingHorizontal: 10 },
    card: {
        backgroundColor: "#1e1e1e", padding: 20, marginVertical: 8,
        borderRadius: 20, elevation: 4, width: "48%", alignItems: "center"
    }, 
    avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#bb86fc", justifyContent: "center", alignItems: "center", marginBottom: 12 },
    avatarText: { fontSize: 28, fontWeight: "bold", color: "#121212" },
    name: { fontSize: 16, fontWeight: "bold", color: "#ffffff", textAlign: "center", marginBottom: 4 },
    username: { fontSize: 13, color: "#03dac6", textAlign: "center" }
});