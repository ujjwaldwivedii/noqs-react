export const initialCheckoutState = {
  open: false,
  step: 1,
  form: { name: "", phone: "", table: "", notes: "" },
  orderId: null,
  summary: null,
};

export function checkoutReducer(state, action) {
  switch (action.type) {
    case "OPEN":
      return { ...state, open: true, step: 1, orderId: null, summary: null };
    case "CLOSE":
      return { ...state, open: false };
    case "SET_FIELD":
      return { ...state, form: { ...state.form, [action.field]: action.value } };
    case "NEXT":
      return { ...state, step: Math.min(state.step + 1, 2) };
    case "BACK":
      return { ...state, step: Math.max(state.step - 1, 1) };
    case "PLACE_ORDER":
      return { ...state, step: 3, orderId: action.orderId, summary: action.summary };
    case "FINISH":
      return initialCheckoutState;
    default:
      return state;
  }
}