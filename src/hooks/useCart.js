import { useReducer, useMemo } from "react";
import { cartReducer, initialCartState } from "../state/cartReducer";

export function useCart() {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);
  const cart = state.items;

  const addToCart = (product) => dispatch({ type: "ADD", product });
  const decreaseQuantity = (id) => dispatch({ type: "DECREASE", id });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", id });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  };
}