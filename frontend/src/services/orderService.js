// src/services/orderService.js

import { API_BASE_URL } from "../config/api";
import { getToken } from "./authService";

export async function createOrder({ customerName, customerEmail, customerPhone, shippingAddress, items }) {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items, // [{ productId, quantity }]
    }),
  });

  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to place order.");
  return data.order;
}

// Admin-only — requires login
export async function getAllOrders() {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to load orders.");
  return data.orders;
}

// Admin-only — requires login
export async function updateOrderStatus(orderId, status) {
  const res = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to update order.");
  return data.order;
}
