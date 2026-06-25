import axios from "axios";

// Ajusta esta URL si tu backend corre en otro host/puerto.
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  headers: { "Content-Type": "application/json" },
});

// Inyecta la credencial HTTP Basic guardada (Spring Security usa httpBasic).
export function setAuthHeader(basicToken) {
  if (basicToken) {
    api.defaults.headers.common["Authorization"] = `Basic ${basicToken}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

export default api;
