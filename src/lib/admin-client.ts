"use client";

const TOKEN_STORAGE_KEY = "aureliachem_admin_token";

let memoryToken: string | null = null;

export function setStoredAdminToken(token: string): boolean {
  memoryToken = token;
  let persisted = false;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      if (window.localStorage.getItem(TOKEN_STORAGE_KEY) === token) {
        persisted = true;
      }
    } catch {
      // localStorage may be blocked in restricted contexts
    }
    try {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      if (window.sessionStorage.getItem(TOKEN_STORAGE_KEY) === token) {
        persisted = true;
      }
    } catch {
      // sessionStorage may be blocked in restricted contexts
    }
  }
  return persisted;
}

export function getStoredAdminToken(): string | null {
  if (memoryToken) return memoryToken;
  if (typeof window !== "undefined") {
    try {
      const fromLocal = window.localStorage.getItem(TOKEN_STORAGE_KEY);
      if (fromLocal) {
        memoryToken = fromLocal;
        return fromLocal;
      }
    } catch {
      // ignore
    }
    try {
      const fromSession = window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
      if (fromSession) {
        memoryToken = fromSession;
        return fromSession;
      }
    } catch {
      // ignore
    }
  }
  return null;
}

export function clearStoredAdminToken(): void {
  memoryToken = null;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore
    }
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export async function adminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = getStoredAdminToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return fetch(input, {
    ...init,
    headers,
    credentials: "include",
  });
}
