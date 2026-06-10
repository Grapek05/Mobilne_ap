import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/Navigation";
import { useFetch } from "../hooks/useFetch";
import { User } from "../types/User";

type UserDetailsRouteProp = RouteProp<RootStackParamList, "UserDetails">;
type UserDetailsScreenProps = { route: UserDetailsRouteProp; };

export default function UserDetailsScreen({ route }: UserDetailsScreenProps) {
    const { id } = route.params;

    const { data: user, isLoading, error } = useFetch<User>(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (isLoading) return <View style={styles.centered}><ActivityIndicator size="large" /><Text style={styles.infoText}>Ładowanie szczegółów...</Text></View>;
    if (error) return <View style={styles.centered}><Text style={styles.errorText}>{error}</Text></View>;
    if (!user) return <View style={styles.centered}><Text>Nie znaleziono użytkownika.</Text></View>;

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.username}>@{user.username}</Text>
                <View style={styles.divider} />

                <Text style={styles.detailRow}>📧 Email: <Text style={styles.value}>{user.email}</Text></Text>
                <Text style={styles.detailRow}>📞 Telefon: <Text style={styles.value}>{user.phone}</Text></Text>
                <Text style={styles.detailRow}>🌐 Strona WWW: <Text style={styles.value}>{user.website}</Text></Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center" },
    infoText: { marginTop: 12, fontSize: 16 },
    errorText: { fontSize: 16, color: "red" },
    card: { backgroundColor: "#fff", padding: 24, borderRadius: 16, elevation: 4 },
    name: { fontSize: 26, fontWeight: "bold", color: "#222" },
    username: { fontSize: 16, color: "#666", marginBottom: 16 },
    divider: { height: 1, backgroundColor: "#eee", marginVertical: 16 },
    detailRow: { fontSize: 16, color: "#444", marginBottom: 10 },
    value: { fontWeight: "bold", color: "#333" }
});