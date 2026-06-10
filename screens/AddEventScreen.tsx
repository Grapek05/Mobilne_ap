import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert, ScrollView } from "react-native";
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
    // Stany dla wszystkich pól formularza [cite: 925-929]
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [category, setCategory] = useState("");
    const [speaker, setSpeaker] = useState("");

    const handleAddEvent = () => {
        // Walidacja 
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

        // Przekazanie danych [cite: 934-939]
        route.params.onAddEvent({ title, description, location, date, time, category, speaker });

        Alert.alert("Sukces!", "Wydarzenie zostało pomyślnie dodane."); // 
        navigation.goBack(); // Powrót do listy
    };

    const handleClear = () => { // Przycisk wyczyść 
        setTitle(""); setDescription(""); setLocation(""); setDate(""); setTime(""); setCategory(""); setSpeaker("");
    };

    return (
        <ScrollView style={styles.container}>
            <TextInput placeholder="Tytuł wydarzenia" value={title} onChangeText={setTitle} style={styles.input} />
            <TextInput placeholder="Prelegent (Speaker)" value={speaker} onChangeText={setSpeaker} style={styles.input} />
            <TextInput placeholder="Opis" value={description} onChangeText={setDescription} style={styles.input} multiline />
            <TextInput placeholder="Lokalizacja" value={location} onChangeText={setLocation} style={styles.input} />
            <TextInput placeholder="Data (np. 2026-03-20)" value={date} onChangeText={setDate} style={styles.input} />
            <TextInput placeholder="Godzina (np. 15:00)" value={time} onChangeText={setTime} style={styles.input} />
            <TextInput placeholder="Kategoria (np. Warsztaty)" value={category} onChangeText={setCategory} style={styles.input} />

            <View style={styles.buttonContainer}>
                <Button title="Wyczyść formularz" onPress={handleClear} color="#d32f2f" />
                <Button title="Dodaj wydarzenie" onPress={handleAddEvent} color="#4CAF50" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", padding: 16 },
    input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "#fafafa" }, // [cite: 991-998]
    buttonContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, marginBottom: 40 }
});