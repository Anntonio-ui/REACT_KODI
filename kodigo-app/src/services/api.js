// src/services/api.js
import axios from "axios";
import { getToken } from "./auth"; // asegúrate de tener auth.js también en /services

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
// Mock de API
export async function fetchBootcamps() {
  return [
    { id: 1, name: "Fullstack JS", description: "Aprende JavaScript completo", duration: 12, price: 1200 },
    { id: 2, name: "React Avanzado", description: "React + Hooks + Redux", duration: 8, price: 800 },
    { id: 3, name: "Backend Node.js", description: "Crea APIs y servidores", duration: 10, price: 1000 },
  ];
}



