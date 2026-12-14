import { API_URL } from "./config";

export const MENU_URL = `${API_URL}/api/menu`;
export const FALLBACK_URL = `${import.meta.env.BASE_URL}products.json`;

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
}


export async function fetchMenu(signal) {
  try {
    return await getJson(MENU_URL, signal);
  } catch (error) {
    if (error.name === "AbortError") throw error;
    console.warn("API unavailable, using static menu:", error.message);
    return getJson(FALLBACK_URL, signal);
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