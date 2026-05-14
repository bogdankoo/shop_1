import { CartItem } from "../cartTypes";
import { FavoritesItem } from "../favoritesTypes";

export type ShopSessionSlice = {
  cart: CartItem[];
  favorites: FavoritesItem[];
};

/** Часть стора, которая уходит в localStorage */
export type ShopPersisted = Pick<ShopState, "sessions" | "activeKey">;

export interface ShopState {
  /** Все полки: guest + каждый userId */
  sessions: Record<string, ShopSessionSlice>;
  /** Какая полка сейчас активна (совпадает с ключом в `sessions`) */
  activeKey: string;
  setActiveSessionKey: (key: string) => void;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string, size: number) => void;
  clearCart: () => void;
  updateQuantity: (id: string, size: number, quantity: number) => void;
  addToFavorites: (item: FavoritesItem) => void;
  removeFromFavorites: (id: string) => void;
  clearFavorites: () => void;
  toggleFavorite: (item: FavoritesItem) => void;
}
