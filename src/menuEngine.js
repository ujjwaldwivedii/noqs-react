import { API_URL } from "./config";

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
  return response.json();
}


export async function fetchMenu(signal) {
  try {
    return await getJson(`${API_URL}/api/menu`, signal);
  } catch (error) {
    if (error.name === "AbortError") throw error;
    console.warn("API unavailable, using static menu:", error.message);
    return getJson(`${import.meta.env.BASE_URL}products.json`, signal);
  }
}

export function filterMenu(items, query) {
  const term = query.trim().toLowerCase();
  if (term === "") return items;
  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term)
  );
}