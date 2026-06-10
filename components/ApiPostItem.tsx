import { Pressable, StyleSheet, Text, View } from "react-native";

type ApiPostItemProps = {
    id: number;
    title: string;
    body: string;
    onPress: () => void;
};

export default function ApiPostItem({ id, title, body, onPress }: ApiPostItemProps) {
    return (
        <Pressable onPress={onPress} style={styles.container}>
            <Text style={styles.idLabel}>Post #{id}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.body} numberOfLines={2}>
                {body}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: "#ffffff", padding: 16, marginHorizontal: 12, marginVertical: 6, borderRadius: 10, elevation: 2 },
    idLabel: { fontSize: 12, color: "#4A90E2", fontWeight: "bold", marginBottom: 4 },
    title: { fontSize: 16, fontWeight: "bold", marginBottom: 8, textTransform: "capitalize" },
    body: { fontSize: 14, color: "#555" },
});