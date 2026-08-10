// src/services/blogStorageService.js
//
// Admin dashboard se add kiye gaye blog posts yahan localStorage mein
// save hote hain. Baad mein backend aane pe in functions ke andar
// POST/GET API calls likhi ja sakti hain.

const STORAGE_KEY = "faiza-custom-blog-posts";

export function getCustomBlogPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

export function addCustomBlogPost(post) {
  const posts = getCustomBlogPosts();
  const updated = [...posts, post];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCustomBlogPost(slug) {
  const updated = getCustomBlogPosts().filter((p) => p.slug !== slug);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
