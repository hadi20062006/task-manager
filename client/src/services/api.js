const DEFAULT_BASE = "http://localhost:4000";
const BASE_URL = import.meta.env.VITE_API_URL || DEFAULT_BASE;

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message = (data && data.error) || res.statusText || "Request failed";
    const err = new Error(message);
    throw err;
  }
  return data;
}

export function getTasks(filters = {}) {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.search) params.set("search", filters.search);
  const qs = params.toString() ? `?${params.toString()}` : "";
  return request(`/api/tasks${qs}`);
}

export function getTask(id) {
  return request(`/api/tasks/${id}`);
}

export function createTask(data) {
  return request(`/api/tasks`, { method: "POST", body: JSON.stringify(data) });
}

export function updateTask(id, data) {
  return request(`/api/tasks/${id}`, { method: "PATCH", body: JSON.stringify(data) });
}

export function deleteTask(id) {
  return request(`/api/tasks/${id}`, { method: "DELETE" });
}
