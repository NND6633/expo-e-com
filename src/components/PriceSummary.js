import React from "react";
import { View, Text } from "react-native";

export default function PriceSummary({ total }) {
  return (
    <View
      style={{
        padding: 16,
        backgroundColor: "#0ea5e9",
        borderRadius: 12,
        marginTop: 10,
      }}
    >
      <Text style={{ fontSize: 18, color: "#fff", textAlign: "center" }}>
        Total: ${total.toFixed(2)}
      </Text>
    </View>
  );
}
