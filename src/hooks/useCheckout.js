import { useReducer, useEffect } from "react";
import { checkoutReducer, initialCheckoutState } from "../state/checkoutReducer";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const CHECKOUT_KEY = "noqs-checkout-v1";

function loadInitial() {
  const saved = loadFromStorage(CHECKOUT_KEY, null);
  const valid = saved && saved.form && typeof saved.step === "number";
  if (!valid) return initialCheckoutState;
  return {
    ...initialCheckoutState,
    ...saved,
    form: { ...initialCheckoutState.form, ...saved.form },
  };
}

export function useCheckout() {
  const [checkout, dispatch] = useReducer(checkoutReducer, initialCheckoutState, loadInitial);

  useEffect(() => {
    saveToStorage(CHECKOUT_KEY, checkout);
  }, [checkout]);

  return {
    checkout,
    openCheckout: () => dispatch({ type: "OPEN" }),
    closeCheckout: () => dispatch({ type: "CLOSE" }),
    setField: (field, value) => dispatch({ type: "SET_FIELD", field, value }),
    nextStep: () => dispatch({ type: "NEXT" }),
    prevStep: () => dispatch({ type: "BACK" }),
    finish: () => dispatch({ type: "FINISH" }),
    placeOrder: (summary) =>
      dispatch({
        type: "PLACE_ORDER",
        orderId: "NQ" + Date.now().toString().slice(-6),
        summary,
      }),
  };
}