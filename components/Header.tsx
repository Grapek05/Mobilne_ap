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
    backgroundColor: "#4A90E2",
    alignItems: 'center',
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});