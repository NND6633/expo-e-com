import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import useCart from "../hooks/useCart";
import CartItem from "../components/CartItem";
import PriceSummary from "../components/PriceSummary";

export default function CartScreen() {
  const { cartItems, removeFromCart, updateQuantity, getTotal } = useCart();
  
  return (
    <View style={{ flex: 1, padding: 10 }}>
      {cartItems.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 50 }}>Your cart is empty 🛒</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={({ item }) => (
              <CartItem item={item} onRemove={() => removeFromCart(item.id)} onUpdate={updateQuantity} />
            )}
            keyExtractor={(item) => item.id.toString()}
          />
          <PriceSummary total={getTotal()} />
        </>
      )}
    </View>
  );
}