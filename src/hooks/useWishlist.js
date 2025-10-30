import { useWishlistContext } from "../context/WishlistContext";

// Hook này đơn giản là trả về context
// để các component khác có thể gọi `useWishlist()`
export default function useWishlist() {
  return useWishlistContext();
}