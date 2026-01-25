import { API_BASE } from "./client";

export const TOKEN_KEY = "adminToken";

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function loginAdmin({ email, password }) {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    // ignore
  }

  if (!res.ok) {
    // your backend uses { error: "..." }
    throw new Error(data?.error || "Invalid credentials.");
  }

  // backend returns { user, token }
  if (!data?.token) {
    throw new Error("Login succeeded but no token was returned.");
  }

  return data; // { user, token }
}

export async function registerAdmin({ email, password }) {
  const res = await fetch(`${API_BASE}/admin/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    // ignore
  }

  if (!res.ok) {
    throw new Error(data?.error || "Registration failed.");
  }

  if (!data?.token) {
    throw new Error("Registration succeeded but no token was returned.");
  }

  return data;
}
