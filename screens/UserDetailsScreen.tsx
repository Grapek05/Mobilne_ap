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
            <View style={styles.profileHeader}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{user.name.charAt(0)}</Text></View>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.username}>@{user.username}</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}><Text style={styles.statValue}>12</Text><Text style={styles.statLabel}>Posty</Text></View>
                <View style={styles.statBox}><Text style={styles.statValue}>245</Text><Text style={styles.statLabel}>Znajomi</Text></View>
                <View style={styles.statBox}><Text style={styles.statValue}>10</Text><Text style={styles.statLabel}>Zadania</Text></View>
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Dane kontaktowe</Text>
                <View style={styles.detailRow}><Text style={styles.icon}>📧</Text><Text style={styles.value}>{user.email}</Text></View>
                <View style={styles.detailRow}><Text style={styles.icon}>📞</Text><Text style={styles.value}>{user.phone}</Text></View>
                <View style={styles.detailRow}><Text style={styles.icon}>🌐</Text><Text style={styles.value}>{user.website}</Text></View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#121212" },
    infoText: { marginTop: 12, fontSize: 16, color: "#bbbbbb" },
    errorText: { fontSize: 16, color: "#cf6679" },
    profileHeader: { backgroundColor: "#1e1e1e", paddingTop: 60, paddingBottom: 30, alignItems: "center", borderBottomLeftRadius: 32, borderBottomRightRadius: 32, elevation: 6 },
    avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: "#bb86fc", justifyContent: "center", alignItems: "center", marginBottom: 16, borderWidth: 4, borderColor: "#121212" },
    avatarText: { fontSize: 40, fontWeight: "bold", color: "#121212" },
    name: { fontSize: 28, fontWeight: "900", color: "#ffffff", marginBottom: 4 },
    username: { fontSize: 16, color: "#03dac6", fontWeight: "bold" },
    statsContainer: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 24, paddingHorizontal: 16 },
    statBox: { alignItems: "center", backgroundColor: "#1e1e1e", paddingVertical: 16, paddingHorizontal: 24, borderRadius: 16, width: "30%" },
    statValue: { fontSize: 22, fontWeight: "bold", color: "#ffffff", marginBottom: 4 },
    statLabel: { fontSize: 12, color: "#bbbbbb", textTransform: "uppercase", fontWeight: "600" },
    card: { backgroundColor: "#1e1e1e", padding: 24, marginHorizontal: 20, borderRadius: 20, elevation: 4 },
    sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#bb86fc", marginBottom: 16 },
    detailRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
    icon: { fontSize: 20, marginRight: 16, width: 24, textAlign: "center" },
    value: { fontSize: 16, fontWeight: "500", color: "#dddddd" }
});