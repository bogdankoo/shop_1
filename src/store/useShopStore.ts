import { ShopState } from "@/types/storeTypes/storeTypes";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],

      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find(
            (i) => i.id === item.id && i.size === item.size,
          );

          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.id === item.id && i.size === item.size
                  ? { ...i, quantity: i.quantity + 1 }
                  : i,
              ),
            };
          }
          return { cart: [...state.cart, { ...item, quantity: 1 }] };
        }),

      removeFromCart: (id, size) =>
        set((state) => ({
          cart: state.cart.filter((i) => !(i.id === id && i.size === size)),
        })),

      clearCart: () => set({ cart: [] }),

      updateQuantity: (id, size, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.id === id && i.size === size ? { ...i, quantity } : i,
          ),
        })),

      addToFavorites: (item) =>
        set((state) => {
          if (state.favorites.some((f) => f.id === item.id)) return state;
          return { favorites: [...state.favorites, item] };
        }),

      removeFromFavorites: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),

      clearFavorites: () => set({ favorites: [] }),

      toggleFavorite: (item) => {
        const { favorites } = get();
        const exists = favorites.some((f) => f.id === item.id);

        if (exists) {
          set({
            favorites: favorites.filter((f) => f.id !== item.id),
          });
        } else {
          set({ favorites: [...favorites, item] });
        }
      },
    }),
    {
      name: "shop-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        favorites: state.favorites,
      }),
    },
  ),
);
