const API_BASE_URL = "http://localhost:5000/api";

// Helper for fetch with authorization header
export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("rms_token");
  
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: token }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Error ${response.status}: ${response.statusText}`);
  }

  return data;
};

// API Services
export const authAPI = {
  login: (credentials) => apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  }),
  register: (userData) => apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  }),
};

export const usersAPI = {
  getAll: () => apiFetch("/users"),
  getById: (id) => apiFetch(`/users/${id}`),
  update: (id, data) => apiFetch(`/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/users/${id}`, { method: "DELETE" }),
};

export const resourceTypesAPI = {
  getAll: () => apiFetch("/resource-types"),
  create: (data) => apiFetch("/resource-types", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/resource-types/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/resource-types/${id}`, { method: "DELETE" }),
};

export const resourcesAPI = {
  getAll: () => apiFetch("/resources"),
  getById: (id) => apiFetch(`/resources/${id}`),
  create: (data) => apiFetch("/resources", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/resources/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/resources/${id}`, { method: "DELETE" }),
};

export const buildingsAPI = {
  getAll: () => apiFetch("/buildings"),
  getById: (id) => apiFetch(`/buildings/${id}`),
  create: (data) => apiFetch("/buildings", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/buildings/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/buildings/${id}`, { method: "DELETE" }),
};

export const bookingsAPI = {
  getAll: () => apiFetch("/bookings"),
  create: (data) => apiFetch("/bookings", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/bookings/${id}/status`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/bookings/${id}`, { method: "DELETE" }),
};

export const maintenanceAPI = {
  getAll: () => apiFetch("/maintenance"),
  create: (data) => apiFetch("/maintenance", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/maintenance/${id}/status`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/maintenance/${id}`, { method: "DELETE" }),
};

export const storageAPI = {
  getAll: () => apiFetch("/storage"),
  create: (data) => apiFetch("/storage", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/storage/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/storage/${id}`, { method: "DELETE" }),
};

export const facilitiesAPI = {
  getAll: () => apiFetch("/facilities"),
  create: (data) => apiFetch("/facilities", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/facilities/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/facilities/${id}`, { method: "DELETE" }),
};

export const cupboardsAPI = {
  getAll: () => apiFetch("/cupboards"),
  create: (data) => apiFetch("/cupboards", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/cupboards/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/cupboards/${id}`, { method: "DELETE" }),
};

export const shelvesAPI = {
  getAll: () => apiFetch("/shelves"),
  create: (data) => apiFetch("/shelves", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiFetch(`/shelves/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id) => apiFetch(`/shelves/${id}`, { method: "DELETE" }),
};
