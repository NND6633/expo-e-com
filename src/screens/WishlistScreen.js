import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import useWishlist from "../hooks/useWishlist";
import ProductCard from "../components/ProductCard";

export default function WishlistScreen({ navigation }) {
  const { wishlistItems, isFavorite, toggleWishlist } = useWishlist();

  return (
    <View style={styles.container}>
      {wishlistItems.length === 0 ? (
        <Text style={styles.emptyText}>Your wishlist is empty 💖</Text>
      ) : (
        <FlatList
          data={wishlistItems}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate("ProductDetail", { product: item })
              }
              // Thêm các props mới cho ProductCard
              isFavorite={isFavorite(item.id)}
              onToggleWishlist={() => toggleWishlist(item)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
  },
});