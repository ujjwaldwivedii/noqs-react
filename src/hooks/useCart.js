import { useReducer, useMemo, useEffect } from "react";
import { cartReducer, initialCartState } from "../state/cartReducer";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const CART_KEY = "noqs-cart-v1";

function loadInitialCart() {
  const saved = loadFromStorage(CART_KEY, null);
  return saved && Array.isArray(saved.items) ? saved : initialCartState;
}

export function useCart() {
  const [state, dispatch] = useReducer(cartReducer, initialCartState, loadInitialCart);
  const cart = state.items;
  useEffect(() => {
    saveToStorage(CART_KEY, state);
  }, [state]);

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