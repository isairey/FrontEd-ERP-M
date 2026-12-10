import axios from "axios";

/**
 * Bandera centralizada de integración:
 * - `true`: opera sobre el almacén mock local (`Heroica Ciudad de Tlaxiaco, Oaxaca`).
 * - `false`: consume directamente la API REST de Laravel (`/api/v1/...`).
 */
export const USE_MOCKS = true;

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("erp_access_token") || localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Simula latencia ligera en modo mock para validar estados de carga reales en la UI.
 * @param {number} [ms]
 */
export function simulateNetworkDelay(ms = 180) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default apiClient;
