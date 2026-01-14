import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
    const [age, setAge] = useState<string>("");
    const ageAsNumber = !isNaN(Number(age)) && age.length > 0 ? Number(age) : 0;
    const lowerLimit = ageAsNumber > 0 ? (220 - ageAsNumber) * 0.65 : 0;
    const upperLimit = ageAsNumber > 0 ? (220 - ageAsNumber) * 0.85 : 0;

    return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      
      <Text style={styles.label}>Enter your age:</Text>
      <TextInput
        style={styles.input}
        placeholder="Age"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={styles.result}>
        Lower limit: {lowerLimit.toFixed(2)} bpm
      </Text>
      <Text style={styles.result}>
        Upper limit: {upperLimit.toFixed(2)} bpm
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    width: "50%",
  },
  result: {
    fontSize: 16,
    marginVertical: 5,
  },
});

