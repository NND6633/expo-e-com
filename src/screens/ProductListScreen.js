import React, { useEffect, useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";

const CACHE_KEY = "CACHED_PRODUCT_LIST_PAGE_1";

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  // 1. THÊM STATE MỚI
  const [hasMore, setHasMore] = useState(true);

  const { cartItems } = useCart();
  const { wishlistItems, isFavorite, toggleWishlist } = useWishlist();

  // (useLayoutEffect không đổi)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerButtonsContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate("Wishlist")}
            style={styles.headerButton}
          >
            <Text style={styles.cartIcon}>💖</Text>
            {wishlistItems.length > 0 && (
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{wishlistItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate("Cart")}
            style={styles.headerButton}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            {cartItems.length > 0 && (
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, cartItems, wishlistItems]);

  // (useEffect Debouncer không đổi)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchText]);

  // (useEffect loadCacheOnMount không đổi)
  useEffect(() => {
    const loadCacheOnMount = async () => {
      try {
        const cachedData = await AsyncStorage.getItem(CACHE_KEY);
        if (cachedData) {
          setProducts(JSON.parse(cachedData));
        }
      } catch (e) {
        console.error("Failed to load cache", e);
      }
    };
    loadCacheOnMount();
  }, []);

  // 2. CẬP NHẬT useEffect searchProducts
  useEffect(() => {
    const searchProducts = async () => {
      setLoading(true); 
      setSkip(0);
      setHasMore(true); // Reset lại `hasMore` mỗi khi tìm kiếm mới
      
      const newData = await fetchProducts(10, 0, debouncedSearch);
      
      if (newData.length < 10) {
        setHasMore(false); // Không còn trang nào nữa
      }
      
      setProducts(newData);
      setSkip(10);
      setLoading(false); 

      if (debouncedSearch === "") {
        try {
          await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(newData));
        } catch (e) {
          console.error("Failed to save cache", e);
        }
      }
    };
    searchProducts();
  }, [debouncedSearch]);


  // 3. CẬP NHẬT hàm loadMore
  const loadMore = async () => {
    const currentSearchTerm = debouncedSearch;
    // Bỏ qua nếu đang load HOẶC không còn gì để load
    if (loading || loadingMore || !hasMore) {
      return;
    }
    
    setLoadingMore(true);
    const newData = await fetchProducts(10, skip, currentSearchTerm);
    
    if (currentSearchTerm === debouncedSearch) {
      if (newData.length > 0) {
        setProducts((prev) => [...prev, ...newData]);
        setSkip(skip + 10);
      }
      
      if (newData.length < 10) {
        setHasMore(false); // Đây là trang cuối cùng
      }
    }
    setLoadingMore(false);
  };

  // (return)
  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        placeholder="🔍 Search products..."
        style={styles.searchBar}
        value={searchText}
        onChangeText={setSearchText}
      />

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} size="large" />
      ) : (
        <FlatList
          data={products}
          renderItem={({ item }) => {
            const isFav = isFavorite(item.id);
            return (
              <ProductCard
                product={item}
                onPress={() =>
                  navigation.navigate("ProductDetail", { product: item })
                }
                isFavorite={isFav}
                onToggleWishlist={() => toggleWishlist(item)}
              />
            );
          }}
          keyExtractor={(item) => item.id.toString()}
          
          // 4. CẬP NHẬT FlatList: Chỉ gọi loadMore NẾU hasMore là true
          onEndReached={hasMore ? loadMore : null}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loadingMore ? <ActivityIndicator /> : null}
        />
      )}
    </View>
  );
}

// (Styles không đổi)
const styles = StyleSheet.create({
  searchBar: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
  },
  headerButtonsContainer: {
    flexDirection: "row",
    marginRight: 15,
  },
  headerButton: {
    padding: 5,
    marginLeft: 10,
  },
  cartIcon: {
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