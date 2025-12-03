import { User } from "./types/user";

const API = "http://localhost:4000";

interface AuthResponse {
  token?: string;
  user?: User;
  message?: string;
}

export async function register(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const r = await fetch(API + "/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  return r.json();
}

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const r = await fetch(API + "/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return r.json();
}

// Update profil (nom, email, mot de passe)
export async function updateProfile(
  id: string,
  payload: {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }
): Promise<{ user?: User; message?: string }> {
  const r = await fetch(API + "/api/auth/profile/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return r.json();
}

// Suppression de compte
export async function deleteAccount(
  id: string
): Promise<{ message?: string }> {
  const r = await fetch(API + "/api/auth/" + id, {
    method: "DELETE"
  });
  if (!r.ok && r.status !== 204) {
    try {
      return await r.json();
    } catch {
      return { message: "Erreur lors de la suppression du compte" };
    }
  }
  return {};
}

// Upload avatar (fichier)
export async function uploadAvatar(
  id: string,
  file: File
): Promise<{ user?: User; message?: string }> {
  const form = new FormData();
  form.append("avatar", file);

  const r = await fetch(API + "/api/auth/avatar/upload/" + id, {
    method: "POST",
    body: form
  });
  return r.json();
}

// NEWS

export async function searchNews(
  q: string,
  page: number,
  limit: number
): Promise<{
  articles: any[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  params.set("page", String(page));
  params.set("limit", String(limit));

  const r = await fetch(API + "/api/news?" + params.toString());
  return r.json();
}

export async function addNews(article: {
  title: string;
  description?: string;
  url: string;
  urlToImage?: string;
  source?: string;
}) {
  const r = await fetch(API + "/api/news", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article)
  });
  return r.json();
}

// SOURCES

export async function getSources(): Promise<{ sources: any[] }> {
  const r = await fetch(API + "/api/sources");
  return r.json();
}

export async function createSource(input: {
  name: string;
  rssUrl: string;
  enabled?: boolean;
}): Promise<{ source: any; message?: string }> {
  const r = await fetch(API + "/api/sources", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  return r.json();
}

export async function updateSourceApi(
  id: string,
  changes: { name?: string; rssUrl?: string; enabled?: boolean }
): Promise<{ source?: any; message?: string }> {
  const r = await fetch(API + "/api/sources/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes)
  });
  return r.json();
}

export async function deleteSourceApi(id: string): Promise<void> {
  await fetch(API + "/api/sources/" + id, {
    method: "DELETE"
  });
}
