import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const WISHLIST_STORAGE_KEY = "APP_WISHLIST";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // 1. Tải Wishlist từ AsyncStorage khi ứng dụng khởi động
  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const storedWishlist = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);
        if (storedWishlist !== null) {
          setWishlistItems(JSON.parse(storedWishlist));
        }
      } catch (e) {
        console.error("Failed to load wishlist.", e);
      }
    };
    loadWishlist();
  }, []);

  // 2. Lưu Wishlist vào AsyncStorage mỗi khi nó thay đổi
  useEffect(() => {
    const saveWishlist = async () => {
      try {
        await AsyncStorage.setItem(
          WISHLIST_STORAGE_KEY,
          JSON.stringify(wishlistItems)
        );
      } catch (e) {
        console.error("Failed to save wishlist.", e);
      }
    };
    saveWishlist();
  }, [wishlistItems]);

  // 3. Hàm chính: Thêm hoặc Xóa một sản phẩm
  const toggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const isFavorite = prev.find((p) => p.id === product.id);
      if (isFavorite) {
        // Xóa khỏi danh sách
        return prev.filter((p) => p.id !== product.id);
      } else {
        // Thêm vào danh sách
        return [...prev, product];
      }
    });
  };

  // 4. Hàm kiểm tra xem một ID đã có trong danh sách chưa
  const isFavorite = (productId) => {
    return wishlistItems.some((p) => p.id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlist, isFavorite }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlistContext = () => useContext(WishlistContext);