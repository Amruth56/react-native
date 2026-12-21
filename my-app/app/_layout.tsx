import { Stack } from "expo-router";
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList
} from "react-native";

const properties = [
  {
    id: 1,
    title: "John Doe",
    city: "New York",
    price: "$500,000",
  }, {
    id: 2,
    title: "Jane Smith",
    city: "Los Angeles",
    price: "$750,000",
  }, {
    id: 3,
    title: "Michael Johnson",
    city: "Chicago",
    price: "$600,000",
  }, {
    id: 4,
    title: "Emily Davis",
    city: "Houston",
    price: "$550,000",
  }
  
]

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20 }}>
        <Text>hjkhiuhbibiuhkbiugbikuhbkbikuhgiuohii</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="gray"
          style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
        />
        <TouchableOpacity
        
        onPress={() => 
          alert("Submit button pressed in")
        }
        style={{
          backgroundColor: "#2563eb",
          padding: 10,
          alignItems: "center",
          borderRadius: 5,
          marginTop: 5,
        }}>
          <Text style={{ color: "white", fontWeight: "semibold" }}>Submit</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={properties}
        // keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, backgroundColor: "#f1cfcf", borderRadius: 10, margin: 20 }}
        renderItem ={(item) => (
          <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: "#ccc" }}>
            <Text style={{ fontWeight: "bold" }}>{item.item.title}</Text>
            <Text style={{ color: "gray" }}>{item.item.city}</Text>
            <Text style={{ color: "green", fontWeight: "bold" }}>{item.item.price}</Text>
          </View>
        )}
        />
    </SafeAreaView>
  );
}
