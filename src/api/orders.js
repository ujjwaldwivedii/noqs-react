import { API_URL, BRANCH_ID } from "../config";

export async function submitOrder({ form, cart }) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerName: form.name,
      phone: form.phone,
      branchId: BRANCH_ID,
      items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.details ? data.details.join(", ") : data.error || "Request failed");
  }
  return data;
}