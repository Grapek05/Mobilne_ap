import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Post } from "../types/Post";
import ApiPostItem from "../components/ApiPostItem";
import { RootStackParamList } from "../types/Navigation";

type ApiPostsScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, "ApiPosts">;
};

export default function ApiPostsScreen({ navigation }: ApiPostsScreenProps) {
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setIsLoading(true);
                setError("");

                const response = await fetch("https://jsonplaceholder.typicode.com/posts");

                if (!response.ok) {
                    throw new Error("Ups!");
                }

                const data: Post[] = await response.json();

                setPosts(data.slice(0, 10));
            } catch (err) {
                setError("Brak połączenia z internetem lub serwer nie odpowiada 😢. Spróbuj ponownie później.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4A90E2" />
                <Text style={styles.infoText}>Trwa pobieranie postów...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Pobrane posty z API ({posts.length})</Text>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <ApiPostItem
                        id={item.id}
                        title={item.title}
                        body={item.body}
                        onPress={() => navigation.navigate("ApiPostDetails", { id: item.id })}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212", paddingTop: 20 },
    header: { fontSize: 20, fontWeight: "bold", marginHorizontal: 12, marginBottom: 12, color: "#ffffff" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#121212" },
    infoText: { marginTop: 12, fontSize: 16, color: "#bbbbbb" },
    errorText: { fontSize: 16, color: "#cf6679", textAlign: "center", fontWeight: "bold" },
});