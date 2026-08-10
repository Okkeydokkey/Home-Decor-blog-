// src/services/productService.js

import { API_BASE_URL, SERVER_BASE_URL } from "../config/api";
import { getToken } from "./authService";

function withImageUrl(product) {
  const image =
    product.image && product.image.startsWith("/uploads")
      ? `${SERVER_BASE_URL}${product.image}`
      : product.image;
  return { ...product, image, id: product._id };
}

export async function getProducts() {
  const res = await fetch(`${API_BASE_URL}/products`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to load products.");
  return data.products.map(withImageUrl);
}

export async function getProductById(id) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);
  const data = await res.json();
  if (!data.success) return null;
  return withImageUrl(data.product);
}

export async function getProductsByRoom(room) {
  const url =
    room && room !== "all"
      ? `${API_BASE_URL}/products?room=${room}`
      : `${API_BASE_URL}/products`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to load products.");
  return data.products.map(withImageUrl);
}

// Used by the admin "Add Product" form.
export async function createProduct(formData) {
  const res = await fetch(`${API_BASE_URL}/products`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to add product.");
  return data.product;
}

// Used by the admin "Edit Product" form.
export async function updateProduct(id, formData) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to update product.");
  return data.product;
}

// Used by the admin "Manage Products" list.
export async function deleteProduct(id) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to delete product.");
  return data;
}
