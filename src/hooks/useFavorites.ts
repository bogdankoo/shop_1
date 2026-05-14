import { useShopStore } from "@/store/useShopStore";
import { FavoritesItem } from "@/types/favoritesTypes";
import toast from "react-hot-toast";

export default function useFavorites() {
  const favorites = useShopStore(
    (s) => s.sessions[s.activeKey]?.favorites ?? [],
  );

  function addToFavorites(item: FavoritesItem) {
    useShopStore.getState().addToFavorites(item);

    toast.success("Товар добавлен в избранное!");
  }

  function removeFromFavorites(id: string) {
    useShopStore.getState().removeFromFavorites(id);
    toast.success("Товар удален из избранного!");
  }

  function clearFavorites() {
    useShopStore.getState().clearFavorites();
    toast.success("Избранное очищено!");
  }

  function toggleFavorite(item: FavoritesItem) {
    useShopStore.getState().toggleFavorite(item);
  }

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    clearFavorites,
    toggleFavorite,
  };
}
