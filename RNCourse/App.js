import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button, TextInput } from "react-native";

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer} >
        <TextInput style={styles.textInput} placeholder="Enter text here..."></TextInput>
        <Button title="Add Goal" onPress={() => alert("Button Clicked!")} />
      </View>
      <View>
        <Text>List of Goals </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer:{
    padding: 60,
  }
  ,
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
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textInput : {
    borderWidth: 1,
    borderColor: "black",
    width: "80%",
    padding: 8,
    marginRight: 8,
  }
});
