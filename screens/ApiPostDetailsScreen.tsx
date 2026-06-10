import { View, Text, StyleSheet, ActivityIndicator, Button } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/Navigation";
import { useFetch } from "../hooks/useFetch";
import { Post } from "../types/Post";
import { Comment } from "../types/Comment";
import { useEffect, useState } from "react";
import { addFavoritePostId, removeFavoritePostId, isFavoritePost, } from "../services/favoritesStorage";


type ApiPostDetailsRouteProp = RouteProp<RootStackParamList, "ApiPostDetails">;
type ApiPostDetailsScreenProps = { route: ApiPostDetailsRouteProp; };

export default function ApiPostDetailsScreen({ route }: ApiPostDetailsScreenProps) {
    const { id } = route.params;
    const [isFavorite, setIsFavorite] = useState<boolean>(false);
    useEffect(() => {
        const checkFavorite = async () => {
            const result = await isFavoritePost(id);
            setIsFavorite(result);
        };
        checkFavorite();
    }, [id]);
    const { data: post, isLoading: isPostLoading, error: postError } = useFetch<Post>(`https://jsonplaceholder.typicode.com/posts/${id}`);

    const { data: comments, isLoading: areCommentsLoading, error: commentsError } = useFetch<Comment[]>(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);

    const toggleFavorite = async () => {
        if (isFavorite) {
            await removeFavoritePostId(id);
            setIsFavorite(false);
        } else {
            await addFavoritePostId(id);
            setIsFavorite(true);
        }
    };

    if (isPostLoading || areCommentsLoading) return <View style={styles.centered}><ActivityIndicator size="large" /><Text style={styles.infoText}>Ładowanie danych...</Text></View>;
    if (postError || commentsError) return <View style={styles.centered}><Text style={styles.errorText}>{postError || commentsError}</Text></View>;
    if (!post) return <View style={styles.centered}><Text>Nie znaleziono posta.</Text></View>;

    return (
        <View style={styles.container}>
            <Text style={styles.id}>ID posta: {post.id}</Text>
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.author}>Autor: użytkownik {post.userId}</Text>
            <Text style={styles.body}>{post.body}</Text>

            <Text style={styles.comments}>
                Liczba komentarzy: {comments?.length ?? 0}
            </Text>
            <View style={styles.buttonContainer}>
                <Button
                    title={isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
                    onPress={toggleFavorite}
                    color={isFavorite ? "#FF6B6B" : "#4A90E2"}
                />
            </View>
        </View >
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#ffffff" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center" },
    infoText: { marginTop: 12, fontSize: 16 },
    errorText: { fontSize: 16, color: "red", textAlign: "center", marginHorizontal: 20 },
    id: { fontSize: 14, color: "#666", marginBottom: 8 },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 12, textTransform: "capitalize" },
    author: { fontSize: 15, color: "#555", marginBottom: 16 },
    body: { fontSize: 17, lineHeight: 26, color: "#333" },
    comments: { marginTop: 20, fontSize: 16, fontWeight: "bold", color: "#4A90E2" },
    buttonContainer: { marginTop: 24 },
});