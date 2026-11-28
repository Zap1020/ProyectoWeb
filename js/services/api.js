// Cambia DATA_SOURCE a "api" cuando exista un backend.
// Mantén las rutas y contratos de respuesta en los servicios de dominio.
export const API_CONFIG = {
  DATA_SOURCE: "json", // "json" | "api"
  BASE_URL: "https://api.tu-dominio.com",
  HEADERS: { "Content-Type": "application/json" }
};
export const api = {
  async get(path) {
    const response = await fetch(`${API_CONFIG.BASE_URL}${path}`, { headers: API_CONFIG.HEADERS });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    return response.json();
  },
  async post(path, payload) {
    const response = await fetch(`${API_CONFIG.BASE_URL}${path}`, {
      method: "POST", headers: API_CONFIG.HEADERS, body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    return response.json();
  }
};
export async function loadData(jsonPath, apiPath) {
  if (API_CONFIG.DATA_SOURCE === "api") return api.get(apiPath);
  const response = await fetch(new URL(jsonPath, import.meta.url));
  if (!response.ok) throw new Error(`No se pudo cargar ${jsonPath}`);
  return response.json();
}
