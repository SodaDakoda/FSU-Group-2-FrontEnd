import { apiGet } from "./client";
import { getAdminToken } from "./admin";
import { API_BASE } from "./client";

export function fetchFaculty() {
  return apiGet("/api/faculty");
}

export function fetchFacultyById(id) {
  return apiGet(`/api/faculty/${id}`);
}

export async function createFaculty(data) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/faculty`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  
  const result = await res.json();
  if (!res.ok) throw new Error(result?.error || "Failed to create");
  return result;
}

export async function updateFaculty(id, data) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/faculty/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  
  const result = await res.json();
  if (!res.ok) throw new Error(result?.error || "Failed to update");
  return result;
}

export async function deleteFaculty(id) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/faculty/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });
  
  const result = await res.json();
  if (!res.ok) throw new Error(result?.error || "Failed to delete");
  return result;
}