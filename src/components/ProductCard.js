import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        marginVertical: 8,
        padding: 10,
        backgroundColor: "#fff",
        borderRadius: 10,
        elevation: 2,
      }}
      onPress={onPress}
    >
      <Image source={{ uri: product.thumbnail }} style={{ width: 80, height: 80, borderRadius: 8 }} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text numberOfLines={1} style={{ fontWeight: "bold", fontSize: 16 }}>
          {product.title}
        </Text>
        <Text numberOfLines={2} style={{ color: "#666" }}>
          {product.description}
        </Text>
        <Text style={{ fontWeight: "bold", marginTop: 4 }}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
}