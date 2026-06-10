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
            <View style={styles.header}>
                <View style={styles.badge}><Text style={styles.id}>Post #{post.id}</Text></View>
                <Text style={styles.title}>{post.title}</Text>
                <View style={styles.authorRow}>
                    <View style={styles.avatar}><Text style={styles.avatarText}>U{post.userId}</Text></View>
                    <Text style={styles.author}>Autor: użytkownik {post.userId}</Text>
                </View>
            </View>

            <View style={styles.bodyContainer}>
                <Text style={styles.body}>{post.body}</Text>
            </View>

            <View style={styles.footer}>
                <View style={styles.commentsBadge}>
                    <Text style={styles.commentsIcon}>💬</Text>
                    <Text style={styles.commentsText}>{comments?.length ?? 0} komentarzy</Text>
                </View>
                <Button
                    title={isFavorite ? "♥ Usuń z ulubionych" : "♡ Dodaj do ulubionych"}
                    onPress={toggleFavorite}
                    color={isFavorite ? "#cf6679" : "#bb86fc"}
                />
            </View>
        </View >
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    centered: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#121212" },
    infoText: { marginTop: 12, fontSize: 16, color: "#bbbbbb" },
    errorText: { fontSize: 16, color: "#cf6679", textAlign: "center", marginHorizontal: 20 },
    header: { backgroundColor: "#1e1e1e", padding: 24, paddingTop: 40, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, elevation: 4 },
    badge: { alignSelf: "flex-start", backgroundColor: "#332940", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginBottom: 16 },
    id: { fontSize: 12, color: "#bb86fc", fontWeight: "bold" },
    title: { fontSize: 28, fontWeight: "900", marginBottom: 20, textTransform: "capitalize", color: "#ffffff", lineHeight: 36 },
    authorRow: { flexDirection: "row", alignItems: "center" },
    avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#03dac6", justifyContent: "center", alignItems: "center", marginRight: 12 },
    avatarText: { fontSize: 12, fontWeight: "bold", color: "#121212" },
    author: { fontSize: 15, color: "#bbbbbb", fontWeight: "600" },
    bodyContainer: { flex: 1, padding: 24 },
    body: { fontSize: 18, lineHeight: 30, color: "#eeeeee" },
    footer: { backgroundColor: "#1e1e1e", padding: 24, borderTopWidth: 1, borderColor: "#333333", flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    commentsBadge: { flexDirection: "row", alignItems: "center", backgroundColor: "#2c2c2c", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16 },
    commentsIcon: { fontSize: 16, marginRight: 6 },
    commentsText: { fontSize: 14, fontWeight: "bold", color: "#dddddd" }
});