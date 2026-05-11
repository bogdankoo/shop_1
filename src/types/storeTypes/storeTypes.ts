import { CartItem } from "../cartTypes";
import { FavoritesItem } from "../favoritesTypes";

export interface ShopState {
  cart: CartItem[];
  favorites: FavoritesItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string, size: number) => void;
  clearCart: () => void;
  updateQuantity: (id: string, size: number, quantity: number) => void;
  addToFavorites: (item: FavoritesItem) => void;
  removeFromFavorites: (id: string) => void;
  clearFavorites: () => void;
  toggleFavorite: (item: FavoritesItem) => void;
}
