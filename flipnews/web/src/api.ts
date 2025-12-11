import { User } from "./types/user";

const API = "http://localhost:4000";

interface AuthResponse {
  token?: string;
  user?: User;
  message?: string;
}

function authHeaders(extra: HeadersInit = {}): HeadersInit {
  const token = localStorage.getItem("token");
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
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
  _id: string,
  payload: {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }
): Promise<{ user?: User; message?: string }> {
  const r = await fetch(API + "/api/auth/profile", {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  });

  if (!r.ok) {
    try {
      return await r.json();
    } catch {
      return { message: "Erreur lors de la mise à jour du profil" };
    }
  }

  return r.json();
}

// Suppression de compte
export async function deleteAccount(
  _id: string
): Promise<{ message?: string }> {
  const r = await fetch(API + "/api/auth/delete", {
    method: "DELETE",
    headers: authHeaders()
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
  _id: string,
  file: File
): Promise<{ user?: User; message?: string }> {
  const form = new FormData();
  form.append("avatar", file);

  const r = await fetch(API + "/api/auth/avatar", {
    method: "POST",
    headers: authHeaders(),
    body: form
  });

  if (!r.ok) {
    try {
      return await r.json();
    } catch {
      return { message: "Erreur lors du changement d'avatar" };
    }
  }

  return r.json();
}

// NEWS

export async function searchNews(
  q: string,
  page: number,
  limit: number,
  category?: string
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
  if (category && category !== "ALL") params.set("category", category);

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
  const r = await fetch(API + "/api/sources", {
    headers: authHeaders()
  });
  const raw = await r.json();
  const sources = (raw as any[]).map((s: any) => ({
    ...s,
    rssUrl: s.url
  }));
  return { sources };
}

export async function createSource(input: {
  name: string;
  rssUrl: string;
  category?: string;
  enabled?: boolean;
}): Promise<{ source: any; message?: string }> {
  const r = await fetch(API + "/api/sources", {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({
      name: input.name,
      url: input.rssUrl,
      category: input.category,
      enabled: input.enabled ?? true
    })
  });
  return r.json();
}

export async function updateSourceApi(
  id: string,
  changes: { name?: string; rssUrl?: string; enabled?: boolean; category?: string }
): Promise<{ source?: any; message?: string }> {
  const body: any = {};
  if (changes.name !== undefined) body.name = changes.name;
  if (changes.rssUrl !== undefined) body.url = changes.rssUrl;
  if (changes.enabled !== undefined) body.enabled = changes.enabled;
  if (changes.category !== undefined) body.category = changes.category;

  const r = await fetch(API + "/api/sources/" + id, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(body)
  });
  return r.json();
}

export async function deleteSourceApi(id: string): Promise<void> {
  await fetch(API + "/api/sources/" + id, {
    method: "DELETE",
    headers: authHeaders()
  });
}

// FAVORITES

export async function getFavorites(): Promise<any[]> {
  const r = await fetch(API + "/api/favorites", {
    headers: authHeaders(),
  });
  return r.json();
}

export async function addFavorite(fav: {
  title: string;
  url: string;
  imageUrl?: string;
  sourceName?: string;
  publishedAt?: string;
}): Promise<any> {
  const r = await fetch(API + "/api/favorites", {
    method: "POST",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(fav),
  });
  return r.json();
}

export async function deleteFavorite(id: number): Promise<void> {
  await fetch(API + "/api/favorites/" + id, {
    method: "DELETE",
    headers: authHeaders(),
  });
}
