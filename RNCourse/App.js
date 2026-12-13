import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.dummyText}>Hello World</Text>
      <Button
        style={{ paddingTop: 10, color: "yellow" }}
        title="Press Me"
        onPress={() => alert("Button pressed!")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  dummyText: {
    padding: 3,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "black",
  },
});
