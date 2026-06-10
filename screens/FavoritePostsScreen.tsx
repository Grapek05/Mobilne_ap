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
            <Text style={styles.header}>Ulubione posty</Text>
            <View style={styles.buttonsContainer}>
                <Button title="Odśwież" onPress={loadFavorites} />
                <Button title="Wyczyść ulubione" onPress={clearFavorites} color="red" />
            </View>
            <FlatList
                data={favoriteIds}
                keyExtractor={(item) => item.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.cardText}>Ulubiony post numer {item}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Brak ulubionych postów.</Text>
                }
            />
        </View>
    );

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        paddingTop: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: "bold",
        marginHorizontal: 12,
        marginBottom: 12,
    },
    buttonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 12,
        marginBottom: 12,
    },
    card: {
        backgroundColor: "#ffffff",
        padding: 16,
        marginHorizontal: 12,
        marginVertical: 6,
        borderRadius: 10,
        elevation: 2,
    },
    cardText: {
        fontSize: 16,
        fontWeight: "bold",
    },
    emptyText: {
        margin: 16,
        fontSize: 16,
        color: "#666",
        textAlign: "center",
    },
});