import { View, Text, StyleSheet } from "react-native";

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50, // Dodany margines na górny pasek telefonu
    backgroundColor: "#1e1e1e",
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: "#333333",
  },
  title: {
    color: "#bb86fc",
    fontSize: 20,
    fontWeight: "bold",
  },
});