import { apiGet } from "./client";
import { getAdminToken } from "./admin";
import { API_BASE } from "./client";

export const fetchDepartments = () => apiGet("/api/departments");
export const fetchDepartmentById = (id) => apiGet(`/api/departments/${id}`);


export async function createDepartment(data) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/departments`, {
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

export async function updateDepartment(id, data) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/departments/${id}`, {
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

export async function deleteDepartment(id) {
  const token = getAdminToken();
  
  const res = await fetch(`${API_BASE}/api/departments/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });
  
  const result = await res.json();
  if (!res.ok) throw new Error(result?.error || "Failed to delete");
  return result;
} 