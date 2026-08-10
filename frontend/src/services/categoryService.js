import { API_BASE_URL } from "../config/api";
import { getToken } from "./authService";

export async function getCategories() {
  const res = await fetch(`${API_BASE_URL}/categories`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to load categories.");
  return data.categories;
}

export async function createCategory(name) {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ name }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to add category.");
  return data.category;
}

export async function deleteCategory(id) {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to delete category.");
  return data;
}