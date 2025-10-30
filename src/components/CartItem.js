import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

export default function CartItem({ item, onRemove, onUpdate }) {
  return (
    <View
      style={{
        flexDirection: "row",
        padding: 10,
        backgroundColor: "#fff",
        marginBottom: 8,
        borderRadius: 8,
        alignItems: "center",
      }}
    >
      <Image source={{ uri: item.thumbnail }} style={{ width: 70, height: 70, borderRadius: 6 }} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
        <Text>${item.price}</Text>
        <View style={{ flexDirection: "row", marginTop: 5, alignItems: "center" }}>
          <TouchableOpacity onPress={() => onUpdate(item.id, Math.max(item.quantity - 1, 1))}>
            <Text style={{ fontSize: 18 }}>➖</Text>
          </TouchableOpacity>
          <Text style={{ marginHorizontal: 8 }}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => onUpdate(item.id, item.quantity + 1)}>
            <Text style={{ fontSize: 18 }}>➕</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={onRemove}>
        <Text style={{ fontSize: 16, color: "red" }}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}