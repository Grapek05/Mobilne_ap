import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { getFavoritePostIds, clearFavoritePostIds } from "../services/favoritesStorage";
export default function FavoritePostsScreen() {
    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
    const loadFavorites = async () => {
        const ids = await getFavoritePostIds();
        setFavoriteIds(ids);
    };
    const clearFavorites = async () => {
        await clearFavoritePostIds();
        setFavoriteIds([]);
    };
    useEffect(() => {
        loadFavorites();
    }, []);
    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.header}>Twoje Ulubione</Text>
                <View style={styles.headerButtons}>
                    <Button title="Odśwież" onPress={loadFavorites} color="#03dac6" />
                </View>
            </View>
            
            <FlatList
                data={favoriteIds}
                keyExtractor={(item) => item.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.cardIcon}>⭐</Text>
                        <Text style={styles.cardText}>Post #{item}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>📭</Text>
                        <Text style={styles.emptyText}>Brak ulubionych postów. Dodaj coś, co wpadło Ci w oko!</Text>
                    </View>
                }
            />
            <View style={styles.floatingButtonContainer}>
                 <Button title="Wyczyść wszystko" onPress={clearFavorites} color="#cf6679" />
            </View>
        </View>
    );

}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    headerContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 30, paddingBottom: 20, backgroundColor: "#1e1e1e", borderBottomLeftRadius: 20, borderBottomRightRadius: 20, elevation: 4, marginBottom: 10 },
    header: { fontSize: 26, fontWeight: "900", color: "#ffffff" },
    headerButtons: { width: 100 },
    row: { justifyContent: "space-between", paddingHorizontal: 16 },
    card: { backgroundColor: "#1e1e1e", padding: 24, marginVertical: 8, borderRadius: 16, width: "48%", alignItems: "center", elevation: 2 },
    cardIcon: { fontSize: 32, marginBottom: 12 },
    cardText: { fontSize: 16, fontWeight: "bold", color: "#ffffff" },
    emptyState: { flex: 1, alignItems: "center", justifyContent: "center", marginTop: 100 },
    emptyIcon: { fontSize: 64, marginBottom: 16 },
    emptyText: { marginHorizontal: 32, fontSize: 16, color: "#bbbbbb", textAlign: "center", lineHeight: 24 },
    floatingButtonContainer: { position: "absolute", bottom: 30, left: 20, right: 20 }
});