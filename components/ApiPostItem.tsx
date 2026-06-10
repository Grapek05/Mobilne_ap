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
            <View style={styles.headerRow}>
                <View style={styles.badge}><Text style={styles.idLabel}>#{id}</Text></View>
            </View>
            <Text style={styles.title} numberOfLines={2}>{title}</Text>
            <Text style={styles.body} numberOfLines={3}>
                {body}
            </Text>
            <Text style={styles.readMore}>Czytaj dalej →</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: "#1e1e1e", padding: 20, marginHorizontal: 16, marginVertical: 8, borderRadius: 16, elevation: 3 },
    headerRow: { flexDirection: "row", marginBottom: 12 },
    badge: { backgroundColor: "#332940", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
    idLabel: { fontSize: 12, color: "#bb86fc", fontWeight: "bold" },
    title: { fontSize: 18, fontWeight: "900", marginBottom: 8, textTransform: "capitalize", color: "#ffffff", lineHeight: 24 },
    body: { fontSize: 14, color: "#bbbbbb", lineHeight: 20, marginBottom: 12 },
    readMore: { fontSize: 14, color: "#03dac6", fontWeight: "bold", textAlign: "right" }
});