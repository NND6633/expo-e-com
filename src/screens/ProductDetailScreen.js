import React, { useLayoutEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart, cartItems } = useCart();

  // 1. Lấy thêm 'wishlistItems' từ hook
  const { toggleWishlist, isFavorite, wishlistItems } = useWishlist();

  // Kiểm tra xem có favorite không
  const isFav = isFavorite(product.id);

  // 2. Cập nhật useLayoutEffect để thêm cả 2 nút
  useLayoutEffect(() => {
    navigation.setOptions({
      title: product.title,
      headerRight: () => (
        // Thêm View để chứa 2 nút
        <View style={styles.headerButtonsContainer}>
          {/* Nút đi đến Wishlist */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Wishlist")}
            style={styles.headerButton}
          >
            <Text style={styles.headerIcon}>💖</Text>
            {wishlistItems.length > 0 && (
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{wishlistItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Nút đi đến Cart */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={styles.headerButton}
          >
            <Text style={styles.headerIcon}>🛒</Text>
            {cartItems.length > 0 && (
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, cartItems, wishlistItems, product.title]); // 3. Thêm wishlistItems

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* 4. Thêm View chứa ảnh và nút trái tim */}
      <View>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />
        {/* 5. Nút trái tim (thêm/xóa wishlist) NẰM TRÊN ẢNH */}
        <TouchableOpacity
          style={styles.detailWishlistButton}
          onPress={() => toggleWishlist(product)}
        >
          <Text style={styles.detailWishlistIcon}>{isFav ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.description}>{product.description}</Text>
      <Text style={styles.price}>${product.price}</Text>

      {/* Nút Add to Cart (giữ nguyên) */}
      <TouchableOpacity
        onPress={() => addToCart(product)}
        style={styles.addToCartButton}
      >
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>

      {/* 6. Xóa nút "Add to Wishlist" lớn ở dưới (đã xóa) */}
    </ScrollView>
  );
}

// 7. Cập nhật StyleSheet
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 10,
  },
  // 8. Style cho nút trái tim TRÊN ẢNH
  detailWishlistButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderRadius: 20,
    padding: 8,
  },
  detailWishlistIcon: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  description: {
    color: "#666",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },
  addToCartButton: {
    backgroundColor: "#0ea5e9",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  addToCartText: {
    color: "#fff",
  },
  // 9. Xóa style cho nút wishlist LỚN (đã xóa)

  // 10. Style cho các nút trên HEADER
  headerButtonsContainer: {
    flexDirection: "row",
    marginRight: 15,
  },
  headerButton: {
    padding: 5,
    marginLeft: 10, // Thêm margin
  },
  headerIcon: {
    fontSize: 24,
  },
  badgeContainer: {
    position: "absolute",
    right: -6,
    top: -3,
    backgroundColor: "red",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
});