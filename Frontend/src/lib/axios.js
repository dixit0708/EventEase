import axios from "axios";

/**
 * API client:
 * - Update baseURL for production
 * - Interceptors ready for auth token injection
 */
export const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ee_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
