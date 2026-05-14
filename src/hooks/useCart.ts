import { useShopStore } from "@/store/useShopStore";
import { CartItem } from "@/types/cartTypes";
import toast from "react-hot-toast";

export default function useCart() {
  const cart = useShopStore((s) => s.sessions[s.activeKey]?.cart ?? []);

  function addToCart(item: Omit<CartItem, "quantity">) {
    useShopStore.getState().addToCart(item);
    toast.success("Товар добавлен в корзину!");
  }

  function removeFromCart(id: string, size: number) {
    useShopStore.getState().removeFromCart(id, size);
    toast.success("Товар удален из корзины!");
  }

  function clearCart() {
    useShopStore.getState().clearCart();
    toast.success("Корзина очищена!");
  }

  function updateQuantity(id: string, size: number, quantity: number) {
    useShopStore.getState().updateQuantity(id, size, quantity);
  }

  return { cart, addToCart, removeFromCart, clearCart, updateQuantity };
}
