// src/services/productStorageService.js

const STORAGE_KEY = "faiza-custom-products";

export function getCustomProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

export function addCustomProduct(product) {
  const products = getCustomProducts();
  const updated = [...products, product];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCustomProduct(id) {
  const updated = getCustomProducts().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
