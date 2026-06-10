import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { Todo } from "../types/Todo";
import { useFetch } from "../hooks/useFetch";

export default function TodosScreen() {
    const { data: todos, isLoading, error } = useFetch<Todo[]>("https://jsonplaceholder.typicode.com/todos");

    if (isLoading) return <View style={styles.centered}><ActivityIndicator size="large" /><Text style={styles.infoText}>Ładowanie zadań...</Text></View>;
    if (error) return <View style={styles.centered}><Text style={styles.errorText}>{error}</Text></View>;
    if (!isLoading && !error && todos?.length === 0) return <View style={styles.centered}><Text>Brak zadań.</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Lista Zadań (To-Do)</Text>
            <FlatList
                data={(todos ?? []).slice(0, 20)}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.card, item.completed && styles.cardCompleted]}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={[styles.status, item.completed ? styles.textCompleted : styles.textPending]}>
                            {item.completed ? "✅ Wykonane" : "❌ Niewykonane"}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f2f2f2", paddingTop: 20 },
    header: { fontSize: 24, fontWeight: "bold", marginHorizontal: 12, marginBottom: 12 },
    centered: { flex: 1, justifyContent: "center", alignItems: "center" }, infoText: { marginTop: 12, fontSize: 16 },
    errorText: { fontSize: 16, color: "red" }, card: {
        backgroundColor: "#fff", padding: 16, marginHorizontal: 12, marginVertical: 6,
        borderRadius: 10, elevation: 2
    }, cardCompleted: { opacity: 0.7 }, title: { fontSize: 16, fontWeight: "bold", textTransform: "capitalize" },
    status: { marginTop: 8, fontSize: 14, fontWeight: "bold" }, textCompleted: { color: "green" }, textPending: { color: "red" }
});