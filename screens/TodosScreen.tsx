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
            <Text style={styles.header}>Lista Zadań</Text>
            <FlatList
                data={(todos ?? []).slice(0, 20)}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={[styles.card, item.completed && styles.cardCompleted]}>
                        <View style={styles.iconContainer}>
                            <Text style={styles.icon}>{item.completed ? "✅" : "⏳"}</Text>
                        </View>
                        <Text style={styles.title} numberOfLines={3}>{item.title}</Text>
                        <Text style={[styles.status, item.completed ? styles.textCompleted : styles.textPending]}>
                            {item.completed ? "Wykonane" : "Oczekujące"}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    header: { fontSize: 28, fontWeight: "900", marginHorizontal: 20, marginVertical: 20, color: "#ffffff" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#121212" }, infoText: { marginTop: 12, fontSize: 16, color: "#bbbbbb" },
    errorText: { fontSize: 16, color: "#cf6679" }, 
    listContent: { paddingHorizontal: 10, paddingBottom: 20 },
    row: { justifyContent: "space-between", paddingHorizontal: 10 },
    card: {
        backgroundColor: "#1e1e1e", padding: 16, marginVertical: 8,
        borderRadius: 16, elevation: 4, width: "48%", justifyContent: "space-between"
    }, 
    cardCompleted: { opacity: 0.6, backgroundColor: "#18261e" }, 
    iconContainer: { marginBottom: 12 },
    icon: { fontSize: 24 },
    title: { fontSize: 15, fontWeight: "bold", textTransform: "capitalize", color: "#ffffff", marginBottom: 10, lineHeight: 22 },
    status: { fontSize: 12, fontWeight: "bold", textTransform: "uppercase" }, 
    textCompleted: { color: "#03dac6" }, 
    textPending: { color: "#cf6679" }
});