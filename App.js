import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { CartProvider } from "./src/context/CartContext";
import { WishlistProvider } from "./src/context/WishlistContext"; // 1. Import

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider> {/* 2. Bọc ứng dụng */}
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </WishlistProvider> {/* 3. Đóng thẻ */}
    </CartProvider>
  );
}