"use client";

export const AUTH_STORAGE_KEY = "quantra-auth-session";
export const AUTH_COOKIE_KEY = "quantra-auth-session";
const COOKIE_MAX_AGE = 60 * 60 * 8;

export const DEMO_CREDENTIALS = {
  email: "johndoe@gmail.com",
  password: "quantra123",
};

export function isAuthenticated() {
  if (typeof document === "undefined") {
    return false;
  }

  return document.cookie
    .split("; ")
    .some((cookie) => cookie === `${AUTH_COOKIE_KEY}=authenticated`);
}

export function createSession() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  window.localStorage.setItem(AUTH_STORAGE_KEY, "authenticated");
  document.cookie = `${AUTH_COOKIE_KEY}=authenticated; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

export function clearSession() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  document.cookie = `${AUTH_COOKIE_KEY}=; path=/; max-age=0; samesite=lax`;
}
