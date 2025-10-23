// src/lib/api.js
import axios from "axios";

// Create Axios instances
const base =
  import.meta.env.VITE_API_BASE || 
  (window.location.hostname === 'localhost'
        ? 'http://localhost:5001/api'
        : '/api');

// Optional: log for clarity during dev
console.log("🧩 Using local API base =", base);

export const api = axios.create({
  baseURL: base,
  withCredentials: true,
});

if (import.meta.env.DEV) {
  console.log("🧩 Using API base =", base);
}

// If you ever need to hit non-API routes (like file uploads)
export const apiRoot = axios.create({
  baseURL: base.replace(/\/api$/, ""),
  withCredentials: true,
});


// ────────────────────────────────
// Example endpoints for Kuma site
// ────────────────────────────────

// 🟢 User login
export async function loginUser(email, password) {
  const res = await api.post("/login", { email, password });
  return res.data;
}

// 🟣 Get all Kuma articles
export async function getKumaArticles() {
  const res = await api.get("/kuma-articles");
  return res.data;
}

// 🔵 Get single article by slug
export async function getKumaArticleBySlug(slug) {
  const safeSlug = encodeURIComponent(slug.trim());
  const res = await api.get(`/kuma-articles/slug/${safeSlug}`);
  return res.data;
}

// 🟠 Create or update article (for admin/editor dashboards)
export async function saveKumaArticle(articleData) {
  const res = await api.post("/kuma-articles", articleData);
  return res.data;
}

// 🔴 Delete article (admin only)
export async function deleteKumaArticle(id) {
  const res = await api.delete(`/kuma-articles/${id}`);
  return res.data;
}
