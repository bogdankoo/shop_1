import type { CartItem } from "@/types/cartTypes";
import type { FavoritesItem } from "@/types/favoritesTypes";
import {
  ShopPersisted,
  type ShopSessionSlice,
  type ShopState,
} from "@/types/storeTypes/storeTypes";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** Ключ полки гостя в `sessions` (не должен совпасть с реальным user id) */
export const GUEST_SESSION_KEY = "__guest__";

function emptySlice(): ShopSessionSlice {
  return { cart: [], favorites: [] };
}

function getSlice(
  sessions: Record<string, ShopSessionSlice>,
  activeKey: string,
): ShopSessionSlice {
  return sessions[activeKey] ?? emptySlice();
}

function migrateToSessionsShape(persisted: unknown): ShopPersisted {
  if (!persisted || typeof persisted !== "object") {
    return {
      sessions: { [GUEST_SESSION_KEY]: emptySlice() },
      activeKey: GUEST_SESSION_KEY,
    };
  }

  const root = persisted as Record<string, unknown>;
  const state =
    root.state && typeof root.state === "object"
      ? (root.state as Record<string, unknown>)
      : root;

  const hasNewShape =
    state.sessions &&
    typeof state.sessions === "object" &&
    typeof state.activeKey === "string";

  if (hasNewShape) {
    return {
      sessions: state.sessions as Record<string, ShopSessionSlice>,
      activeKey: state.activeKey as string,
    };
  }

  const cart = Array.isArray(state.cart) ? (state.cart as CartItem[]) : [];
  const favorites = Array.isArray(state.favorites)
    ? (state.favorites as FavoritesItem[])
    : [];

  return {
    sessions: { [GUEST_SESSION_KEY]: { cart, favorites } },
    activeKey: GUEST_SESSION_KEY,
  };
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      sessions: { [GUEST_SESSION_KEY]: emptySlice() },
      activeKey: GUEST_SESSION_KEY,

      setActiveSessionKey: (key) =>
        set((state) => ({
          activeKey: key,
          sessions: {
            ...state.sessions,
            [key]: state.sessions[key] ?? emptySlice(),
          },
        })),

      addToCart: (item) =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          const existing = slice.cart.find(
            (i) => i.id === item.id && i.size === item.size,
          );

          let nextCart: CartItem[];
          if (existing) {
            nextCart = slice.cart.map((i) =>
              i.id === item.id && i.size === item.size
                ? { ...i, quantity: i.quantity + 1 }
                : i,
            );
          } else {
            nextCart = [...slice.cart, { ...item, quantity: 1 }];
          }

          return {
            sessions: {
              ...state.sessions,
              [key]: { ...slice, cart: nextCart },
            },
          };
        }),

      removeFromCart: (id, size) =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          return {
            sessions: {
              ...state.sessions,
              [key]: {
                ...slice,
                cart: slice.cart.filter(
                  (i) => !(i.id === id && i.size === size),
                ),
              },
            },
          };
        }),

      clearCart: () =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          return {
            sessions: {
              ...state.sessions,
              [key]: { ...slice, cart: [] },
            },
          };
        }),

      updateQuantity: (id, size, quantity) =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          return {
            sessions: {
              ...state.sessions,
              [key]: {
                ...slice,
                cart: slice.cart.map((i) =>
                  i.id === id && i.size === size ? { ...i, quantity } : i,
                ),
              },
            },
          };
        }),

      addToFavorites: (item) =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          if (slice.favorites.some((f) => f.id === item.id)) return state;
          return {
            sessions: {
              ...state.sessions,
              [key]: {
                ...slice,
                favorites: [...slice.favorites, item],
              },
            },
          };
        }),

      removeFromFavorites: (id) =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          return {
            sessions: {
              ...state.sessions,
              [key]: {
                ...slice,
                favorites: slice.favorites.filter((f) => f.id !== id),
              },
            },
          };
        }),

      clearFavorites: () =>
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          return {
            sessions: {
              ...state.sessions,
              [key]: { ...slice, favorites: [] },
            },
          };
        }),

      toggleFavorite: (item) => {
        set((state) => {
          const key = state.activeKey;
          const slice = getSlice(state.sessions, key);
          const exists = slice.favorites.some((f) => f.id === item.id);
          const favorites = exists
            ? slice.favorites.filter((f) => f.id !== item.id)
            : [...slice.favorites, item];
          return {
            sessions: {
              ...state.sessions,
              [key]: { ...slice, favorites },
            },
          };
        });
      },
    }),
    {
      name: "shop-storage",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state): ShopPersisted => ({
        sessions: state.sessions,
        activeKey: state.activeKey,
      }),
      migrate: (persistedState) => migrateToSessionsShape(persistedState),
    },
  ),
);
