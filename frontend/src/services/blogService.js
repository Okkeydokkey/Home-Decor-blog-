// src/services/blogService.js

import { API_BASE_URL, SERVER_BASE_URL } from "../config/api";
import { getToken } from "./authService";

function withImageUrl(post) {
  const img =
    post.image && post.image.startsWith("/uploads")
      ? `${SERVER_BASE_URL}${post.image}`
      : post.image;
  return { ...post, img };
}

export async function getAllBlogPosts() {
  const res = await fetch(`${API_BASE_URL}/blog`);
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to load posts.");
  return data.posts.map(withImageUrl);
}

export async function getBlogPostBySlug(slug) {
  const res = await fetch(`${API_BASE_URL}/blog/${slug}`);
  const data = await res.json();
  if (!data.success) return null;
  return withImageUrl(data.post);
}

// Used by the admin "Add New Blog" form.
export async function createBlogPost(formData) {
  const res = await fetch(`${API_BASE_URL}/blog`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to publish post.");
  return data.post;
}

// Used by the admin "Edit Blog" form.
export async function updateBlogPost(slug, formData) {
  const res = await fetch(`${API_BASE_URL}/blog/${slug}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to update post.");
  return data.post;
}

// Used by the admin "Manage Blogs" list.
export async function deleteBlogPost(slug) {
  const res = await fetch(`${API_BASE_URL}/blog/${slug}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Failed to delete post.");
  return data;
}
