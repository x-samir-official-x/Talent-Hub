import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ShopState {
  cart: string[];
  wishlist: string[];
  toggleCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      toggleCart: (id) => set({ cart: get().cart.includes(id) ? get().cart.filter(x => x !== id) : [...get().cart, id] }),
      toggleWishlist: (id) => set({ wishlist: get().wishlist.includes(id) ? get().wishlist.filter(x => x !== id) : [...get().wishlist, id] }),
      removeFromCart: (id) => set({ cart: get().cart.filter(x => x !== id) }),
      clearCart: () => set({ cart: [] }),
    }),
    { name: "talenthub-shop" }
  )
);
