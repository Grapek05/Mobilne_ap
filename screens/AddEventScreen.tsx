import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, ScrollView, Text } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/Navigation";

type AddEventScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "AddEvent">;
type AddEventScreenRouteProp = RouteProp<RootStackParamList, "AddEvent">;

type Props = {
    navigation: AddEventScreenNavigationProp;
    route: AddEventScreenRouteProp;
};

export default function AddEventScreen({ navigation, route }: Props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [category, setCategory] = useState("");
    const [speaker, setSpeaker] = useState("");

    const handleAddEvent = () => {
        if (title.length < 3) {
            Alert.alert("Błąd", "Tytuł musi mieć co najmniej 3 znaki.");
            return;
        }
        if (!date.trim()) {
            Alert.alert("Błąd", "Pole daty nie może być puste.");
            return;
        }
        if (!description || !location || !category || !speaker) {
            Alert.alert("Błąd", "Wypełnij wszystkie pola.");
            return;
        }

        route.params.onAddEvent({ title, description, location, date, time, category, speaker });

        Alert.alert("Sukces!", "Wydarzenie zostało pomyślnie dodane.");
        navigation.goBack();
    };

    const handleClear = () => {
        setTitle(""); setDescription(""); setLocation(""); setDate(""); setTime(""); setCategory(""); setSpeaker("");
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
            <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Podstawowe informacje</Text>
                <TextInput placeholder="Tytuł wydarzenia" value={title} onChangeText={setTitle} style={styles.input} placeholderTextColor="#888" />
                <TextInput placeholder="Prelegent (Speaker)" value={speaker} onChangeText={setSpeaker} style={styles.input} placeholderTextColor="#888" />
                <TextInput placeholder="Kategoria (np. Warsztaty)" value={category} onChangeText={setCategory} style={styles.input} placeholderTextColor="#888" />
                <TextInput placeholder="Opis" value={description} onChangeText={setDescription} style={[styles.input, styles.textArea]} multiline placeholderTextColor="#888" />
            </View>
            <View style={styles.sectionCard}>
                <Text style={styles.sectionHeader}>Czas i Miejsce</Text>
                <TextInput placeholder="Lokalizacja" value={location} onChangeText={setLocation} style={styles.input} placeholderTextColor="#888" />
                <View style={styles.row}>
                    <TextInput placeholder="Data (np. 2026-03-20)" value={date} onChangeText={setDate} style={[styles.input, styles.halfInput]} placeholderTextColor="#888" />
                    <TextInput placeholder="Godzina (np. 15:00)" value={time} onChangeText={setTime} style={[styles.input, styles.halfInput]} placeholderTextColor="#888" />
                </View>
            </View>

            <View style={styles.buttonContainer}>
                <Button title="Wyczyść formularz" onPress={handleClear} color="#cf6679" />
                <Button title="Dodaj wydarzenie" onPress={handleAddEvent} color="#03dac6" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#121212" },
    sectionCard: { backgroundColor: "#1e1e1e", padding: 20, marginHorizontal: 16, marginTop: 16, borderRadius: 16, elevation: 3 },
    sectionHeader: { fontSize: 18, fontWeight: "bold", color: "#bb86fc", marginBottom: 16 },
    row: { flexDirection: "row", justifyContent: "space-between" },
    halfInput: { width: "48%" },
    input: { borderWidth: 1, borderColor: "#333333", borderRadius: 12, padding: 14, marginBottom: 16, backgroundColor: "#121212", color: "#ffffff", fontSize: 16 },
    textArea: { height: 100, textAlignVertical: "top" },
    buttonContainer: { flexDirection: "row", justifyContent: "space-between", marginHorizontal: 16, marginTop: 24, marginBottom: 40 }
});